# 选烟盒的货架：胡桃木开架，只有层板、藏在层板底下的暖光，一款放一盒，一层两盒。Blender 的 Cycles 光线追踪渲染（pip install bpy）
#   python3 shop.py <输出目录> <level | shade | 主题名=印张目录> [采样数] [缩放]。印张目录是 tools/prints.mjs 的输出
#   level：空的一层，上下边是层板下沿，叠起来就是一面墙；shade：一盒烟落在架子上的影子（半层宽，透明底，每款通用）；主题：架子灯光下的单独一盒，透明底。单位：1 = 1 厘米，x 往右、y 往里、z 往上
import bpy, sys, math
from mathutils import Vector
OUT,WHAT=sys.argv[1],sys.argv[2]; SPP=int(sys.argv[3]) if len(sys.argv)>3 else 160; K=float(sys.argv[4]) if len(sys.argv)>4 else 1
RW,RH,TH=17.0,12.6,1.1 # 一层的宽、高，层板厚
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; r=sc.render; r.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=SPP; c.use_denoising=True; c.max_bounces=7; c.glossy_bounces=4; c.sample_clamp_indirect=6; c.caustics_reflective=False; sc.view_settings.view_transform='Khronos PBR Neutral'; sc.view_settings.exposure=2.45
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.030,.024,.020,1); w.node_tree.nodes['Background'].inputs[1].default_value=.6
WARM=(1,.78,.54); PACKS=bpy.data.collections.new('packs')

def mat(name): m=bpy.data.materials.new(name); m.use_nodes=True; return m,m.node_tree,m.node_tree.nodes['Principled BSDF']
def wood(turn=0): # 胡桃木：沿 x 拉长的木纹，薄薄一层哑光漆
    m,t,b=mat('walnut'); n=t.nodes; L=t.links.new; co=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Location'].default_value=(turn*7.3,turn*3.1,0); mp.inputs['Scale'].default_value=(.045,.5,.62); L(co.outputs['Object'],mp.inputs[0])
    a=n.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value=1.5; a.inputs['Detail'].default_value=9; a.inputs['Roughness'].default_value=.62; a.inputs['Distortion'].default_value=1.4; L(mp.outputs[0],a.inputs['Vector'])
    f=n.new('ShaderNodeMapping'); f.inputs['Scale'].default_value=(.35,9,11); L(co.outputs['Object'],f.inputs[0]); g=n.new('ShaderNodeTexNoise'); g.inputs['Scale'].default_value=1.2; g.inputs['Detail'].default_value=5; L(f.outputs[0],g.inputs['Vector'])
    mx=n.new('ShaderNodeMath'); mx.operation='MULTIPLY_ADD'; mx.inputs[1].default_value=.35; L(g.outputs[0],mx.inputs[0]); L(a.outputs[0],mx.inputs[2]); cr=n.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=.42; e[0].color=(.0085,.0036,.0020,1); e[1].position=.88; e[1].color=(.078,.031,.0135,1); q=e.new(.64); q.color=(.030,.0115,.0052,1); L(mx.outputs[0],cr.inputs[0]); L(cr.outputs[0],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=.46; b.inputs['Coat Weight'].default_value=.3; b.inputs['Coat Roughness'].default_value=.22; bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.16; bp.inputs['Distance'].default_value=.03; L(g.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal']); return m
def box(x0,x1,y0,y1,z0,z1,m,bev=.06):
    me=bpy.data.meshes.new('b'); v=[(x,y,z) for x in (x0,x1) for y in (y0,y1) for z in (z0,z1)]; me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); o=bpy.data.objects.new('b',me); sc.collection.objects.link(o); me.materials.append(m)
    if bev: d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=3
    return o
def lamp(x,y,z,sx,sy,power,col,to,only=None):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=power; l.color=col; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=(Vector(to)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False
    if only: o.light_linking.receiver_collection=only

# 烟盒：用印张贴图，照五个面的位置裁
def pack_mat(d):
    m,t,b=mat('pack'); n=t.nodes; L=t.links.new; im=n.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(d+'/sheet.png'); fo=n.new('ShaderNodeTexImage'); fo.image=bpy.data.images.load(d+'/foil.png'); fo.image.colorspace_settings.name='Non-Color'; sp=n.new('ShaderNodeSeparateColor'); L(fo.outputs[0],sp.inputs[0]); mx=n.new('ShaderNodeMath'); mx.operation='MAXIMUM'; L(sp.outputs[0],mx.inputs[0]); L(sp.outputs[1],mx.inputs[1])
    L(im.outputs[0],b.inputs['Base Color']); L(mx.outputs[0],b.inputs['Metallic']); mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.46; mr.inputs['To Max'].default_value=.26; L(mx.outputs[0],mr.inputs[0]); L(mr.outputs[0],b.inputs['Roughness']); b.inputs['Coat Weight'].default_value=1; b.inputs['Coat Roughness'].default_value=.045
    co=n.new('ShaderNodeTexCoord'); a=n.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value=.55; a.inputs['Detail'].default_value=2; L(co.outputs['Object'],a.inputs['Vector']); bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.10; bp.inputs['Distance'].default_value=.12; L(a.outputs[0],bp.inputs['Height']); L(bp.outputs[0],b.inputs['Coat Normal']); return m # 塑封：微微起伏
PW,PH,PD=5.5,8.8,2.3; SW,SH=2*(PW+PD),PH+PD
def pack_mesh(m):
    a,h,d=PW/2,PH,PD; me=bpy.data.meshes.new('pack'); v=[(-a,0,0),(a,0,0),(a,0,h),(-a,0,h),(-a,d,0),(a,d,0),(a,d,h),(-a,d,h)]; me.from_pydata(v,[],[(0,1,2,3),(1,5,6,2),(4,0,3,7),(3,2,6,7),(5,4,7,6)]); uv=me.uv_layers.new(); R=[(PD,0,PW,PH),(PD+PW,0,PD,PH),(0,0,PD,PH),(PD,PH,PW,PD),(2*PD+PW,0,PW,PH)]
    for (x,y,ww,hh),p in zip(R,me.polygons):
        for l,(u,q) in zip(p.loop_indices,[(0,1),(1,1),(1,0),(0,0)]): uv.data[l].uv=((x+u*ww)/SW,1-(y+q*hh)/SH)
    me.materials.append(m); return me
def put(me,x,y,z,lean=0): o=bpy.data.objects.new('pack',me); sc.collection.objects.link(o); PACKS.objects.link(o); o.location=(x,y,z); o.rotation_euler=(-lean,0,0); d=o.modifiers.new('b','BEVEL'); d.width=.05; d.segments=2
def shoot(n,wd,h,z,px,alpha=False,y0=0): # y0：画面宽高按哪个深度算
    ca=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',ca); sc.collection.objects.link(o); sc.camera=o; D=135; o.location=(0,y0-D,z); o.rotation_euler=(math.pi/2,0,0); ca.sensor_width=36; ca.sensor_fit='HORIZONTAL' if wd>=h else 'VERTICAL'; ca.sensor_height=36; ca.lens=36*D/(wd if wd>=h else h); ca.clip_end=1000; r.resolution_x=round(px*K); r.resolution_y=round(px*K*h/wd); r.film_transparent=alpha; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA' if alpha else 'RGB'; r.filepath=f'{OUT}/{n}.png'; bpy.ops.render.render(write_still=True)

for a in ((0,-44,62,90,30,3900,(.97,.975,1),(0,0,6)),(0,-120,35,130,13,5200,(1,.96,.92),(0,0,8))): lamp(*a,PACKS) # 烟盒单独补中性光；高处一条灯正好反在盒盖上，烫银才亮
lamp(-74,-46,20,9,70,2300,(1,.84,.66),(0,0,6)); lamp(80,-40,16,6,70,1300,(.84,.90,1),(0,0,6)); lamp(0,-70,95,60,30,1500,(1,.86,.70),(0,0,5)); lamp(0,-150,4,90,2.2,900,(1,.84,.66),(0,0,4)) # 两侧窄条柔光，一点点顶光
W1,W2=wood(1),wood(2); shelf=[box(-45,45,13,14.4,-2,RH+2,W2,0)]+[box(-45,45,0,13.4,z,z+TH,W1,.07) for z in (0,RH)]
lamp(0,1.0,RH-.02,62,.7,760,WARM,(0,2.8,3)); lamp(0,12.2,RH-.02,62,.5,420,WARM,(0,13,4))
if WHAT=='level': shoot('shelf',RW,RH,RH/2,1240)
elif WHAT=='shade':
    m,_,_=mat('p'); put(pack_mesh(m),0,1.2,TH+.01,.05); PACKS.objects[0].visible_camera=False
    for o in shelf: o.is_shadow_catcher=True
    shoot('shade',RW/2,RH,RH/2,400,True)
else:
    n,d=WHAT.split('='); put(pack_mesh(pack_mat(d)),0,1.2,TH+.01,.05)
    for o in shelf: o.visible_camera=False
    shoot('pack-'+n,5.8,9.1,TH+4.4,560,True,1.2)
