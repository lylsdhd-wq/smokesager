"""Blender 4.3 中检查银托连通、网格瑕疵、玻璃与酒面间隙、酒量，不改原文件。
命令见 README.md。--quantized 使用应用的导出精度；--strict 检出错误时退出。
"""
import argparse
import json
import sys
from collections import Counter
from itertools import combinations
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

parser = argparse.ArgumentParser()
parser.add_argument('--json', type=Path)
parser.add_argument('--strict', action='store_true')
parser.add_argument('--quantized', action='store_true')
parser.add_argument('--rays', type=int, default=192, help='azimuths at each horizontal section')
args = parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
UNIT = .013
out = dict(file=bpy.data.filepath, quantized=args.quantized, unit_cm=UNIT,
           components=[], silver_contacts=[], physical_contacts=[], clearances={})
errors = []
parts = []


def label(v):
    x,h,z = v
    return dict(x=round(float(x),4), h=round(float(h),4), z=round(float(z),4),
                angle=round(float(np.arctan2(x,z)),6), radius=round(float(np.hypot(x,z)),4))


def tree(points,faces):
    return BVHTree.FromPolygons(points.tolist(),faces.tolist(),all_triangles=True)


def crosses_corner(lhs,rhs):
    # One common vertex is allowed. Check if either opposite edge also goes
    # through the other triangle away from that shared corner.
    def passes(a,b):
        edge = b[:,2]-b[:,1]
        u,v = a[:,1]-a[:,0],a[:,2]-a[:,0]
        p = np.cross(edge,v)
        det = np.einsum('ij,ij->i',u,p)
        valid = abs(det)>1.e-9
        inv = np.divide(1.,det,out=np.zeros_like(det),where=valid)
        delta = b[:,1]-a[:,0]
        q = np.cross(delta,u)
        x = np.einsum('ij,ij->i',delta,p)*inv
        y = np.einsum('ij,ij->i',edge,q)*inv
        t = np.einsum('ij,ij->i',v,q)*inv
        return valid & (x>1.e-6) & (y>1.e-6) & (x+y<1.-1.e-6) & (t>1.e-6) & (t<1.-1.e-6)
    return passes(lhs,rhs) | passes(rhs,lhs)


def self_intersections(piece):
    # Chunk queries to avoid a multi-million pair list for the single-piece metal bowl.
    vertices,faces = piece.vertices,piece.faces
    examples = []
    total = 0
    for start in range(0,len(faces),4096):
        chunk = faces[start:start+4096]
        if len(chunk)==len(faces):
            query = piece.tree
        else:
            use,j = np.unique(chunk.ravel(),return_inverse=True)
            query = tree(vertices[use],j.reshape(-1,3))
        pair = np.asarray(query.overlap(piece.tree),dtype=np.int32)
        if not pair.size:
            continue
        pair[:,0] += start
        pair = pair[pair[:,0]<pair[:,1]]
        u,v = faces[pair[:,0]],faces[pair[:,1]]
        common = u[:,:,None]==v[:,None,:]
        count = common.sum(axis=(1,2))
        bad = count==0
        which = np.flatnonzero(count==1)
        if len(which):
            _,iu,iv = np.where(common[which])
            order = np.arange(3)
            def rotated(face,index):
                return vertices[face[which[:,None],(index[:,None]+order)%3]]
            bad[which] = crosses_corner(rotated(u,iu),rotated(v,iv))
        invalid = pair[bad]
        total += len(invalid)
        for a,b in invalid[:max(0,8-len(examples))]:
            examples.append(dict(a=piece.describe(a),b=piece.describe(b)))
    return total,examples


class Component:
    def __init__(self,number,obj,kind,vertices,faces,source_ids,tags,defects):
        self.name = f'{obj.name}/{number}'
        self.kind = kind
        self.vertices = vertices
        self.faces = faces
        self.src = source_ids
        self.tags = tags
        self.lo = vertices.min(0)
        self.hi = vertices.max(0)
        self.tree = tree(vertices,faces)
        self.linked = set()

        # Check each triangulated edge exactly twice, with opposite winding.
        edges = np.vstack([faces[:,[0,1]],faces[:,[1,2]],faces[:,[2,0]]])
        small,large = np.sort(edges,axis=1).T.astype(np.int64)
        encoded = small*len(vertices)+large
        _,idx,counts = np.unique(encoded,return_inverse=True,return_counts=True)
        order = np.bincount(idx,weights=np.where(edges[:,0]==small,1,-1))
        f = vertices[faces]-vertices.mean(0)
        area = np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0])
        norm = np.linalg.norm(area,axis=1)
        volume = (area*f[:,0]).sum()/6
        count,examples = self_intersections(self)
        data = dict(name=self.name,kind=kind,triangles=len(faces),vertices=len(vertices),
                    bounds=[self.lo.round(4).tolist(),self.hi.round(4).tolist()],
                    materials=dict(Counter(tags.tolist())),volume=round(float(volume),7),
                    euler=int(len(vertices)-len(counts)+len(faces)),
                    nonmanifold_edges=int((counts!=2).sum()),misoriented_edges=int(((counts==2)&(order!=0)).sum()),
                    degenerate_faces=int((norm<1.e-8).sum()),component_crossings=count,
                    crossing_examples=examples,**defects)
        self.data = data
        self.issues = [k for k in ('nonmanifold_vertices','nonmanifold_edges','misoriented_edges',
                                    'invalid_normals','degenerate_faces','component_crossings') if data[k]]
        if not np.isfinite(volume) or volume<=0:
            self.issues.append('signed_volume')
        if self.issues:
            errors.append(self.name+' '+', '.join(self.issues))
            print('DEFECT',self.name,{k:data.get(k) for k in self.issues},examples[:1],flush=True)
        out['components'].append(data)

    def describe(self,i):
        return dict(tri=int(self.src[i]),material=str(self.tags[i]),
                    center=label(self.vertices[self.faces[i]].mean(axis=0)))


def visit(obj):
    if obj.type!='MESH' or obj.name.startswith('校样'):
        return
    ev = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    m = ev.to_mesh()
    m.calc_loop_triangles()
    pts = np.empty(len(m.vertices)*3,dtype=np.float32)
    m.vertices.foreach_get('co',pts)
    T = np.array(ev.matrix_world)
    world = pts.reshape(-1,3)@T[:3,:3].T+T[:3,3]
    # Blender is Z-up. In the generator X points right, Y up, Z to the viewer.
    if args.quantized:
        world = np.rint(world*2400)/2400
    xyz = world[:,[0,2,1]]*np.array([1.,1.,-1.])/UNIT
    if not np.isfinite(xyz).all():
        raise ValueError(obj.name+' has non-finite positions')
    ids = np.empty(len(m.loop_triangles)*3,dtype=np.int32)
    m.loop_triangles.foreach_get('vertices',ids)
    faces = ids.reshape(-1,3)
    keys = np.array([mat.name.rsplit('·',1)[-1].strip() for mat in m.materials])
    tags = keys[np.fromiter((f.material_index for f in m.loop_triangles),dtype=np.int32)]
    kind = 'glass' if 'outer' in keys else 'wine' if 'wine' in keys else 'silver'

    bm = bmesh.new()
    bm.from_mesh(m)
    bm.verts.index_update()
    bm.normal_update()
    groups = []
    assigned = np.full(len(xyz),-1,dtype=np.int32)
    for v in bm.verts:
        if assigned[v.index]>=0:
            continue
        number = len(groups)
        q = [v]
        assigned[v.index] = number
        bad = zero = 0
        for cur in q:
            bad += int(not cur.is_manifold)
            zero += int(not np.isfinite(cur.normal.length) or cur.normal.length<.5)
            for e in cur.link_edges:
                other = e.other_vert(cur)
                if assigned[other.index]<0:
                    q.append(other)
                    assigned[other.index] = number
        groups.append(dict(nonmanifold_vertices=bad,invalid_normals=zero))
    bm.free()
    ev.to_mesh_clear()
    owner = assigned[faces[:,0]]
    assert np.array_equal(owner,assigned[faces[:,1]]) and np.array_equal(owner,assigned[faces[:,2]])
    start = len(parts)
    for number,defects in enumerate(groups):
        select = np.flatnonzero(owner==number)
        if not len(select):
            errors.append(f'{obj.name}/{number}: loose vertices')
            continue
        use,local = np.unique(faces[select].ravel(),return_inverse=True)
        parts.append(Component(number,obj,kind,xyz[use],local.reshape(-1,3),select,tags[select],defects))
    print('PART',obj.name,'components',len(groups),'triangles',len(faces),
          'defects',sum(bool(c.issues) for c in parts[start:]),flush=True)


def contacts():
    silver = [c for c in parts if c.kind=='silver']
    glass, = [c for c in parts if c.kind=='glass']
    wine, = [c for c in parts if c.kind=='wine']
    socket = max(silver,key=lambda c:len(c.faces))
    for a,b in combinations(parts,2):
        if np.any(a.hi<b.lo) or np.any(a.lo>b.hi):
            continue
        hits = a.tree.overlap(b.tree)
        if not hits:
            continue
        if a.kind==b.kind=='silver':
            a.linked.add(b)
            b.linked.add(a)
            out['silver_contacts'].append(dict(a=a.name,b=b.name,tri_pairs=len(hits)))
            continue
        ta,tb = np.asarray(hits,dtype=np.int32).T
        p = a.vertices[a.faces[ta]].mean(1)
        q = b.vertices[b.faces[tb]].mean(1)
        center = (p+q)*.5
        tag_counts = Counter(str(a.tags[i])+'/'+str(b.tags[j]) for i,j in hits)
        entry = dict(a=a.name,b=b.name,tri_pairs=len(hits),materials=dict(tag_counts),
                     h_range=[round(float(center[:,1].min()),3),round(float(center[:,1].max()),3)],
                     examples=[dict(a=a.describe(i),b=b.describe(j)) for i,j in hits[:5]])
        out['physical_contacts'].append(entry)
        print('INTERSECTION',a.name,b.name,len(hits),entry['h_range'],dict(tag_counts),flush=True)
        errors.append(f'{a.name} vs {b.name}: {len(hits)} triangle crossings')
    reached = {socket}
    q = [socket]
    for node in q:
        for next_part in node.linked-reached:
            reached.add(next_part)
            q.append(next_part)
    missed = sorted(c.name for c in silver if c not in reached)
    out['silver_graph'] = dict(root=socket.name,parts=len(silver),connected=len(reached),detached=missed)
    if missed:
        errors.append('detached: '+', '.join(missed))
    print('METAL',len(reached),'/',len(silver),'connected to',socket.name,'detached',missed,flush=True)
    return socket,glass,wine


def gaps(socket,glass,wine):
    # Horizontal radial rays, independent of camera projections. Negative means penetration.
    # The second test looks at physical glass and wine, not the projected visible waterline.
    inner = tree(glass.vertices,glass.faces[glass.tags=='inner'])
    outer = tree(glass.vertices,glass.faces[glass.tags=='outer'])
    def collect(name,values,axis='h'):
        arr = np.asarray(values)
        if not len(arr):
            errors.append('No intersections while measuring '+name)
            return
        d = arr[:,0]
        lo,mid,hi = np.percentile(d,[0,50,100])
        quant = np.around([lo,mid,hi],6).tolist()
        i,j = np.argmin(d),np.argmax(d)
        record = dict(samples=len(values),negative=int((d<0).sum()),min_median_max=quant,
                      axis=axis,min_at=arr[i,1:].round(6).tolist(),max_at=arr[j,1:].round(6).tolist(),
                      mm_min_median_max=np.around(np.array(quant)*UNIT*10,6).tolist())
        out['clearances'][name] = record
        print('GAP',name,'min/median/max',quant,'below 0',record['negative'],'min at '+axis+',angle',record['min_at'],flush=True)
        if lo<-.0002:
            errors.append(name+': negative clearance')

    headings = np.arange(args.rays)*2*np.pi/args.rays
    rays = [(float(t),(float(np.sin(t)),0.,float(np.cos(t)))) for t in headings]
    gs,gw,men = [],[],[]
    for h in np.arange(405.05,599.,.5):
        org = (0.,float(h),0.)
        for t,dirn in rays:
            _,_,_,r = socket.tree.ray_cast(org,dirn,240.)
            if r is None:
                continue
            _,_,_,radius = outer.ray_cast(org,dirn,240.)
            if radius is not None:
                gs.append((r-radius,h,t))
    top = wine.vertices[wine.faces[wine.tags=='wine']][:,:,1]
    level = top.min()
    ml = wine.data['volume']*UNIT**3
    out['wine_ml'] = ml
    print('MILLILITRES',ml,'HEIGHT',level*UNIT,flush=True)
    if abs(ml-16.312377)>.005 or abs(level*UNIT-7.143244)>.0005:
        errors.append('Wine fill or height does not equal half of the original pour')
    levels = np.unique(np.r_[np.arange(412.05,top.max(),.5),level-6.,level-2.,level-.01,level+.01,level+2.4,top.max()-.05])
    for h in levels:
        for t,dirn in rays:
            org = (0.,float(h),0.)
            _,_,_,radius = inner.ray_cast(org,dirn,240.)
            if radius is None:
                continue
            start = (dirn[0]*256.,float(h),dirn[2]*256.)
            _,_,_,d = wine.tree.ray_cast(start,(-dirn[0],0.,-dirn[2]),256.)
            if d is not None:
                (gw if h<level else men).append((radius-(256.-d),h,t))
    collect('silver_inner_minus_glass_outer',gs)
    collect('glass_inner_minus_wine',gw)
    collect('glass_inner_minus_meniscus',men)
    ears = next((c for c in parts if '环耳' in c.name),None)
    if ears is not None:
        nearest = []
        for p in ears.vertices:
            _,_,_,d = outer.find_nearest(p)
            if d is not None:
                nearest.append((d,p[1],np.arctan2(p[0],p[2])))
        collect('sampled_flower_to_glass_distance',nearest)
    # Undersides near the axis where radial measurements give a poor indication of seating.
    def floor(surface,rad,dirn):
        start = (dirn[0]*rad,399.,dirn[2]*rad)
        _,_,_,d = surface.ray_cast(start,(0.,1.,0.),36.)
        return None if d is None else 399.+d
    sg,gl = [],[]
    for t,dirn in rays[::4]:
        for r in np.arange(.05,32.,.5):
            base,g0,g1,liquid = [floor(o,r,dirn) for o in (socket.tree,outer,inner,wine.tree)]
            if base is not None and g0 is not None:
                sg.append((g0-base,r,t))
            if liquid is not None and g1 is not None:
                gl.append((liquid-g1,r,t))
    collect('floor_glass_minus_socket_at_radius_angle',sg,'radius')
    collect('floor_wine_minus_glass_at_radius_angle',gl,'radius')


for obj in sorted(bpy.context.scene.objects,key=lambda o:o.name):
    visit(obj)
gaps(*contacts())
out['errors'] = errors
print('RESULT',len(parts),'components,',len(errors),'errors',flush=True)
if args.json:
    args.json.write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
if args.strict and errors:
    raise RuntimeError('\n'.join(errors))
