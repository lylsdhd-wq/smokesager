# 各个镜头
def xf(o,X,Y,Z,at,yaw=0):   # 盒子的三根轴各朝哪，再绕竖轴转一点
    o.rotation_mode='QUATERNION'; M=Matrix((X,Y,Z)).transposed(); o.rotation_quaternion=(Matrix.Rotation(math.radians(yaw),3,'Z')@M).to_quaternion(); o.location=at
def stand(back=False,at=(0,0),yaw=0):   # 竖立着摆，正面或背面朝镜头
    e,_=box(0); p=PBACK if back else PORT
    if not back: ax=((0,0,1),(-1,0,0),(0,-1,0)) if p else ((1,0,0),(0,0,1),(0,-1,0))
    else: ax=((0,0,1),(1,0,0),(0,1,0)) if p else ((1,0,0),(0,0,-1),(0,1,0))
    xf(e,*ax,(at[0],at[1],(L if p else W)/2),yaw); return e
def table(back=400,rim=False,rot=24):   # 只要桌面，铺满整张图，往后虚掉，没有桌边
    m,b,t=pbr('wood',(1,1,1),.3,0,.5); N=t.nodes.new; K=t.links.new
    def im(s,nc): i=N('ShaderNodeTexImage'); i.image=bpy.data.images.load('/tmp/v120/tex/wood_'+s+'.png',check_existing=True); i.interpolation='Cubic'; i.image.colorspace_settings.name='Non-Color' if nc else 'sRGB'; return i
    K(im('c',0).outputs[0],b.inputs['Base Color']); K(im('r',1).outputs[0],b.inputs['Roughness']); bp=N('ShaderNodeBump'); bp.inputs['Distance'].default_value=.012; bp.inputs['Strength'].default_value=.8; K(im('z',1).outputs[0],bp.inputs['Height']); K(bp.outputs[0],b.inputs['Normal'])
    bpy.ops.mesh.primitive_plane_add(size=1,location=(0,back-300,0)); o=bpy.context.object; o.scale=(900,600,1); bpy.ops.object.transform_apply(location=True,scale=True); o.data.materials.append(m); uv=o.data.uv_layers[0]; c,s=math.cos(math.radians(rot)),math.sin(math.radians(rot))
    for p in o.data.polygons:
        for li in p.loop_indices: v=o.data.vertices[o.data.loops[li].vertex_index].co; x,y=v.x*c+v.y*s,-v.x*s+v.y*c; uv.data[li].uv=(x/60+.37,y/45+.41)
    if rim: mould(back)
def mould(back):   # 桌子远边的雕花金漆木框：一道珠子，一道斜刻的大圆棱，一道凹槽，一圈外唇。金漆磨掉的地方露出红棕底
    prof=[]   # (往外多远, 多高, 哪一种花)
    A=lambda cx,cz,r,a0,a1,n,k: [prof.append((cx+r*math.cos(math.radians(a0+(a1-a0)*i/n)),cz+r*math.sin(math.radians(a0+(a1-a0)*i/n)),k,i/n,cx,cz)) for i in range(n+1)]
    prof.append((0,0,0,0,0,0)); A(.26,.02,.17,180,0,12,1); prof.append((.50,-.10,0,0,0,0)); A(1.35,-.05,.78,170,0,26,2); prof.append((2.20,-.28,0,0,0,0)); A(2.45,-.28,.22,180,-60,12,0); prof.append((2.5,-1.4,0,0,0,0))
    X=np.arange(-34,34,.05); V=[]; k=len(prof)
    for x in X:
        for (y,z,kd,t,cx,cz) in prof:
            f=1.
            if kd==1: f=.55+.45*math.sqrt(max(0,1-(((x/.36)%1)*2-1)**2))
            if kd==2: p=(x/1.05+t*.75)%1; f=.86+.14*math.sqrt(max(0,1-(p*2-1)**2))
            V.append((float(x),back+(cx+(y-cx)*f if kd else y),(cz+(z-cz)*f if kd else z)))
    n=len(X); F=[(i*k+j,(i+1)*k+j,(i+1)*k+j+1,i*k+j+1) for i in range(n-1) for j in range(k-1)]
    me=bpy.data.meshes.new('mould'); me.from_pydata(V,[],F); [setattr(p,'use_smooth',True) for p in me.polygons]; o=bpy.data.objects.new('mould',me); sc.collection.objects.link(o)
    g,bb,tt=pbr('gilt',(.62,.34,.10),.50,.85,.5); N=tt.nodes.new; K=tt.links.new; co=N('ShaderNodeTexCoord'); a=N('ShaderNodeTexNoise'); a.inputs['Scale'].default_value=1.6; a.inputs['Detail'].default_value=8; K(co.outputs['Object'],a.inputs['Vector']); ge=N('ShaderNodeNewGeometry'); mr=N('ShaderNodeMapRange'); mr.inputs[1].default_value=.44; mr.inputs[2].default_value=.53; K(ge.outputs['Pointiness'],mr.inputs[0]); mu=N('ShaderNodeMath'); mu.operation='MULTIPLY_ADD'; K(mr.outputs[0],mu.inputs[0]); mu.inputs[1].default_value=.45; K(a.outputs[0],mu.inputs[2])
    cr=N('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].color=(.055,.018,.008,1); e[0].position=.52; e[1].color=(.36,.205,.075,1); e[1].position=.90; K(mu.outputs[0],cr.inputs[0]); K(cr.outputs[0],bb.inputs['Base Color']); m2=N('ShaderNodeMapRange'); m2.inputs[1].default_value=.55; m2.inputs[2].default_value=.78; K(mu.outputs[0],m2.inputs[0]); K(m2.outputs[0],bb.inputs['Metallic']); me.materials.append(g)
def plate(name,w,h,at,yaw=0,bend=0,tilt=0,parent=None):   # 一张纸片，平放，带一点翘
    mt=tex(name,D+name,bump=.003,grain=0,spec=.30); nx,ny=24,24; V=[(w*(i/nx-.5),h*(j/ny-.5),bend*((j/ny)**2.2)+abs(bend)*.25*((i/nx-.5)*2)**2) for j in range(ny+1) for i in range(nx+1)]; F=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F); uv=me.uv_layers.new()
    for p in me.polygons:
        p.use_smooth=True
        for li in p.loop_indices: v=me.vertices[me.loops[li].vertex_index].co; uv.data[li].uv=(v.x/w+.5,v.y/h+.5)
    me.materials.append(mt); o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.03; so.offset=-1; o.location=at; o.rotation_euler=(math.radians(tilt),0,math.radians(yaw)); o.parent=parent; return o
def far(): area((-30,90,46),(-6,60,0),40,40,E('FAR',9000),(1,.66,.36),gl=False)   # 远处一点暖光，让桌面往后慢慢暗下去
def hall(cam,dist=120,k=1.0,cx=0,cz=0,w=None):   # 虚化的大厅，正对着镜头放在远处
    m=bpy.data.materials.new('hall'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); i=t.nodes.new('ShaderNodeTexImage'); i.image=bpy.data.images.load('/tmp/v120/hall_blur.png'); e=t.nodes.new('ShaderNodeEmission'); e.inputs[1].default_value=k; o=t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(i.outputs[0],e.inputs[0]); t.links.new(e.outputs[0],o.inputs[0])
    bpy.ops.mesh.primitive_plane_add(size=1); q=bpy.context.object; q.data.materials.append(m); w=w or 80; q.scale=(w,w*9/16,1); R=cam.matrix_world.to_3x3(); q.matrix_world=Matrix.Translation(cam.location+R@Vector((cx,cz,-dist)))@R.to_4x4()@Matrix.Diagonal((w,w*9/16,1,1))
MESH=lambda f=lambda o:True: [o for o in bpy.data.objects if o.type=='MESH' and f(o)]
def lit(bx,s=1):   # 左边烛光一样的暖光照桌子和盒子；大柔光板只照盒子，让银字银花亮起来
    world((.55,.36,.22),.07); area((-22,-20,24),(0,0,4),12,16,6400*s,(1,.78,.54)); area((4,-46,26),(0,0,5),26,10,5200*s,(1,.93,.84),only=bx); area((24,12,18),(0,0,5),6,20,4200*s,(.80,.88,1),only=bx); area((-14,15,20),(0,4,0),14,5,3000*s,(1,.66,.34)); area((0,-78,20),(0,0,6),130,34,E('CARD',24000 if VER=='3' else 15000),(1,.95,.88),only=bx)
if SHOT in ('front','back'):   # 盒子平放在桌面上，从斜上方看，跟元梁那张桌上放着书的图一个看法
    bk=SHOT=='back'; p=PBACK if bk else PORT; e,_=box(0); ax={(0,0):((1,0,0),(0,1,0),(0,0,1)),(1,0):((1,0,0),(0,-1,0),(0,0,-1)),(0,1):((0,1,0),(-1,0,0),(0,0,1)),(1,1):((0,1,0),(1,0,0),(0,0,-1))}[(int(bk),int(bool(p)))]
    xf(e,*ax,(0,0,T+.01 if bk else .01),E('YAW',9 if not bk else -7)); bx=group('bx',MESH()); table(); tb=group('tb',MESH(lambda o:o.name not in bx.objects)); world((.55,.36,.22),.08)
    el=E('EL',54); cam=camera(sph(64,0,el,(0,0,T)),(0,E('AY',-.1),T),E('SPAN',17.5 if p else 11.8),.25,focus=63)
    area((-15,-3,15),(-1,0,0),8,10,E('TL',5200),(1,.83,.66),only=tb); area((-24,8,20),(0,0,1),10,16,E('SL',2600),(1,.80,.58),only=bx); area((6,16,24),(1,2,0),12,5,700,(1,.62,.32),gl=False)
    c=math.radians(el); area((E('MX',4 if bk else -10),62*math.cos(c),62*math.sin(c)),(0,0,T),E('MW',34),E('MH',22),E('MC',8200),(1,.95,.88),only=bx); area((26,-16,26),(0,0,1),10,24,E('SR',2600),(.92,.95,1),only=bx); area((-4,-44,9),(0,0,.8),40,10,E('FR',9500),(1,.97,.94),only=bx)
if SHOT=='pair':
    stand(False,(-4.2 if PORT else -3.75,0),9); stand(True,(4.2 if PORT else 6.35,.6),-9); bx=group('bx',MESH()); table(); lit(bx,E('LK',1.45)); cam=camera((0,-64,L*.5+E('CZ',13)),(0,0,L*.5-.15),L*(1.18 if PORT else 1.30),.25,focus=63); far()
if SHOT=='open':
    e,_=box(E('LIDA',148 if PORT else 114))
    if PORT: xf(e,(0,1,0),(-1,0,0),(0,0,1),(1.2,0,0),E('YAW',10)); at=sph(64,E('AZ',8),E('EL',50),(0,0,2)); cam=camera(at,(-3.1,.1,1.6),E('SPAN',14.6),.25,focus=62)
    else: xf(e,(1,0,0),(0,1,0),(0,0,1),(0,0,0),E('YAW',24)); at=sph(64,E('AZ',0),E('EL',33),(0,0,2)); cam=camera(at,(E('AX',-.2),E('AY',-.5),2.3),E('SPAN',17.2),.25,focus=62); far()
    FL=E('FLAP',0)
    def flap(th):   # 黑纸片连在合页那边，正面黑、背面白；th：往上掀多少度
        t=math.radians(th); o=plate('flap',12.05,5.75,(0,2.95-2.875*math.cos(t),HN+.06+2.875*math.sin(t)),0,.10,-th,e); w_,b_,t_=pbr('flapback',(.80,.79,.76),.6,0,.3); o.data.materials.append(w_); o.modifiers['s'].material_offset=1; o.modifiers['s'].material_offset_rim=1
    if FL==1: flap(0)
    elif FL==2: flap(E('TH',115)); plate('card_jp',10.95,5.06,(0,-.16,HN+.03),0,.10,0,e)
    else: plate('card_jp',10.95,5.06,(E('CX',3.9),E('CY',-7.5),.04),E('CR',-6),.22)
    bx=group('bx',MESH()); cg=group('cg',MESH(lambda o:o.name.startswith('cig'))); (floor(tuple([E('FL',.030)]*2+[E('FL',.030)*.96]),.5) if E('PLAIN',1) else table()); world((.55,.36,.22),.08)
    tb=group('tb',MESH(lambda o:o.name not in bx.objects)); area((-15,-5,17),(-1,0,0),8,10,5200,(1,.83,.66),only=tb); area((-20,-14,22),(0,0,1),12,14,1900,(1,.80,.58),only=bx); area((5,20,18),(1,2,0),12,5,1100,(1,.62,.32),gl=False)   # 左边烛光：桌子亮一点，盒子柔一点
    bn=group('bn',MESH(lambda o:not o.name.startswith('cig'))); k_=.38
    for g_,f_ in ((bn,1),(cg,k_)): area((20,2,36),(3,0,1),22,22,4200*f_,(1,.93,.86),only=g_); area((0,-60,46),(0,0,3),60,34,E('CARD',13000)*f_,(1,.94,.87),only=g_)
    area((0,-60,46),(0,0,3),60,34,9000,(1,.94,.87),gl=False,only=cg); area((-20,-20,40),(0,0,1),30,30,5000,(1,.92,.84),gl=False,only=cg)
    area((26,-10,20),(2,0,1),8,20,3600,(.90,.94,1),only=bx); area((14,-2,40),(4,0,1),30,14,1500,(1,.95,.88),only=cg); area((E('GX',60),E('GY',20),40),(4,0,1),34,14,500,(1,.95,.88),only=cg)
if SHOT=='photo':   # 跟元梁那张打开的照片同一个机位，抠白底
    e,_=box(E('LIDA',121)); r.film_transparent=True; world((.86,.93,1),E('WK',.50)); photocam()
    area((-2,4,30),(0,0,1),24,7,E('K1',6500),(.96,.98,1)); area((-26,-12,14),(0,0,1),5,20,E('K2',3600),(.95,.98,1)); area((24,-14,16),(0,0,1),4,16,E('K3',2600),(.95,.98,1)); area((0,-30,22),(0,0,2),22,3,E('K4',2600),(.96,.98,1))

if SHOT in ('one',):   # 一根烟：跟夫人那根一个角度，暗底
    th=math.radians(31.7); u=Vector((math.cos(th),0,-math.sin(th))); q=cigarette(); q.matrix_world=Matrix.Translation(-u*E('OFF',0))@Matrix.Rotation(th,4,'Y')@Matrix.Rotation(math.radians(E('ROLL',74)+90),4,'X')
    bpy.context.view_layer.update()
    cam=camera((0,-170,0),(0,0,0),E('SPAN',8.6),E('AP',.05),focus=170); world((.5,.55,.6),.10); up=Vector((math.sin(th),0,math.cos(th)))
    def strip(off,dist,w,h,p,col): at=up*off+Vector((0,-dist,0)); l=area(at,(0,0,0),w,h,p,col); z=(Vector((0,0,0))-at).normalized(); X=u; Y=(-z).cross(X).normalized(); l.rotation_euler=Matrix((X,Y,-z)).transposed().to_euler(); return l
    strip(40,30,90,14,E('K1',26000),(1,.96,.90)); strip(-40,26,90,12,E('K2',6000),(.84,.90,1)); strip(4,80,60,20,E('K3',7500),(1,.97,.94)); strip(46,-6,90,16,5200,(1,.93,.84))
    m,b,t=pbr('bg',(.030,.030,.031),.95,0,0); bpy.ops.mesh.primitive_plane_add(size=300,location=(0,40,0),rotation=(math.radians(90),0,0)); bpy.context.object.data.materials.append(m)
