// 桌上每件物品各用自己的轮廓。q、f、h 是桌面坐标、物件的底面和离桌高度（厘米）。
export const stoneShadow = `
  if(i==0) {
    // 矩形底座沿光线的投影是一个六边形。直接算它的三对边，旋转时角上不再有阶梯。
    mat2 turn=mat2(t.xy,vec2(-t.y,t.x));
    vec2 dir=turn*away, hit=turn*(q-f.xy)-dir*slope*h;
    // 开盖后仍站在桌上的内框高 1.40。
    float tall=mix(uTall.x,1.40,smoothstep(.0,.45,uCover.z-uTall.x));
    vec2 shift=dir*(slope*tall), r=f.zw-t.z, d=hit-shift*.5;
    vec2 edge=abs(d)-r-.5*abs(shift), ortho=vec2(-dir.y,dir.x);
    float boundary=max(length(max(edge,0.))+min(max(edge.x,edge.y),0.),abs(dot(d,ortho))-dot(r,abs(ortho)))-t.z;
    float blur=.16+.16*h+.23*tall;
    float shade=.92*(1.-smoothstep(-blur,.68*blur,boundary));
    // 用合页和外沿的高度投影整个盒盖。离桌越高，影子越虚。
    vec2 hinge=vec2(0.,uCover.y)+dir*slope*uCover.x;
    vec2 span=vec2(0.,uCover.w)+dir*slope*uCover.z-hinge;
    vec2 axis=vec2(-span.y,span.x)/max(length(span),.001);
    d=hit-hinge-.5*span;
    float lid=max(abs(d.y)-.5*abs(span.y),abs(dot(d,axis))-f.z*abs(axis.x));
    float pen=.25+.28*(h+uCover.z);
    shade=max(shade,.59*smoothstep(.12,1.8,abs(span.y))*(1.-smoothstep(-pen,pen,lid)));
    sun*=1.-shade;
  } else if(i==1) {
    // 椭圆底足的接触影比鼓腹窄。肩部的高投影比底影更软，随压杆台座一起移入移出。
    float shape=0., fit=uTall.y/6.2;
    for (int j=0;j<5;j++) {
      float z=float(j), y=h+(.19+1.265*z)*fit;
      vec2 r=j==0?f.zw:fit*(j==1?vec2(2.62,1.62):j==2?vec2(3.73,2.25):j==3?vec2(3.26,1.92):vec2(2.34,.68));
      float dist=box(q-away*y*slope,vec4(f.xy,r),t), soft=.19+y*.28;
      shape=max(shape,1.-smoothstep(-soft,soft,dist));
    }
    sun*=1.-shape*.84;
  } else {
    // 细柄、薄底足和较高的杯肚分开投影，杯脚周围仍然能透光。
    vec2 v=q-f.xy-away*slope*h;
    float base=length(v-away*slope*.106)-f.z;
    float along=clamp(dot(v,away)/max(slope,.001),0.,4.82);
    float edge=length(v-away*along*slope)-.218, blur=.14+.3*along;
    float bowl=length(v-away*(uTall.z*.665*slope));
    float shade=max(.90*(1.-smoothstep(-.097,.15,base)),.62*(1.-smoothstep(-blur,blur,edge))/(1.+along*.6));
    sun*=(1.-shade)*mix(.36,1.,smoothstep(.65,5.,bowl));
  }
`;

// 卧室小圆桌。透色层在石面下，实物倒影、柔光和火光全在同一个抛光平面上。
export const stoneTop = `
 vec2 uv = mat2(.976,-.218,.218,.976)*q/34. + vec2(.495,.56);
 float defocus = smoothstep(4.,22.,far);
 vec3 slab=texture2D(tSlab,uv,defocus*2.58-.31).rgb;
 float wear = slab.b;
 float mineral = mix(slab.r,slab.g,.32)-.5;
 // 浅色晶脉透暖白光，深色缓慢过渡到烟灰色，暗处留出卧室环境的反光。
 vec3 stoneColor = vec3(.506,.365,.274)*exp(mineral*vec3(1.45,1.58,1.76)) * mix(vec3(1.,.98,.93),vec3(.964,1.,1.074),wear);
 vec3 L = uKey-vec3(q.x,0.,q.y);
 float d2 = dot(L,L);
 vec2 center = q-vec2(-.64,1.52);
 float pool = exp(-dot(center,center)*.0038);
 for(int i=0;i<2;i++){
   vec4 sheet=i==0?uCard:uLeaf;
   if(sheet.w<.001)continue;
   vec2 halfSize=i==0?vec2(5.475,2.53):vec2(6.025,2.875);
   float r=box(q,vec4(sheet.xy,halfSize),vec4(cos(sheet.z),sin(sheet.z),.04,0.));
   float fringe=exp(-max(0.,r)*13.)*.79+exp(-max(0.,r)*3.15)*.16;
   ao*=1.-fringe*sheet.w;
   sun*=1.-fringe*sheet.w;
 }
 if(uRodK>0.){
   // 烟斗接近石面后才有投影。按银嘴收窄处的半径渐收，影子与倒影都跟随剩余长度。
   vec3 a=uRod[0], v=uRod[1]-a;
   float t=clamp(dot(q-a.xz,v.xz)/max(dot(v.xz,v.xz),.0001),0.,1.);
   vec3 axis=a+t*v;
   float radius=uRodR*mix(.52,1.,smoothstep(0.,2.3,(1.-t)*length(v)));
   float gap=max(axis.y-radius,0.), dist=length(q-axis.xz);
   vec2 tail=a.xz+away*slope*a.y, run=v.xz+away*slope*v.y;
   float k=clamp(dot(q-tail,run)/max(dot(run,run),.0001),0.,1.);
   float edge=length(q-tail-k*run)-radius, pen=.075+.24*gap;
   ao*=1.-.83*uRodK*exp(-max(0.,dist-radius*.64)*5.7-gap*4.1);
   sun*=1.-.81*uRodK*(1.-smoothstep(-pen,pen,edge));
   near=min(near,dist+gap);
 }
 vec3 lit = vec3(1.,.897,.81)*(326./d2)*(L.y*inversesqrt(d2))*sun*pool;
 vec3 c = stoneColor*(lit+uAmb*ao*mix(.91,.41,defocus))*uDim;
 // 倒影跟物体的底面相接，离开接触面后逐渐模糊；掠射时反射更强。
 float F = .047+.89*pow(1.-nv,5.);
 vec4 R = blurred(gl_FragCoord.xy/uRes,(.00097+.00135*min(near,6.))*uRes.y*(.91+.88*wear));
 float polish=mix(.98,.43,wear);
 float gloss=mix(.178,.355,smoothstep(.05,.84,1.-nv))*polish;
 c = c*(1.-gloss*R.a) + R.rgb*min(.58,F+.11)*polish*mix(.64,1.,ao);
 // 由桌面在视图中的正交基还原反射方向，在灯面求交。俯仰变化时高光沿桌面移动。
 vec2 ray = vec2(-V.x,dot(V.yz,vec2(N.z,-N.y)))/max(nv,.04);
 vec2 sky = mat2(.976,-.218,.218,.976)*(q+ray*10.+vec2(5.2,8.));
 vec2 panel = max(abs(sky)-vec2(.62,4.45),0.);
 float lamp = .87*exp(-dot(panel,panel)*1.37)+.82*exp(-dot(sky,sky*vec2(.062,.016)));
 float envLight = (1.-R.a)*mix(.38,1.,ao)*uDim*mix(1.,.46,wear);
 c += vec3(1.,.862,.697)*lamp*(F+.044)*envLight;
 // 低视角时，背景里的灯在桌面上投下狭长的暖光。
 vec2 haze = q+ray*6.+vec2(4.2,13.6);
 c += vec3(.96,.58,.29)*F*.64*exp(-dot(haze,haze*vec2(.155,.009)))*envLight;
 c += vec3(.003,.009,.017)*(1.-smoothstep(.01,.23,c.r))*ao*uDim;
 for(int i=0;i<2;i++){
   vec4 l=i==0?uFire:uEmber;
   if(l.w>0.){
     vec3 d=l.xyz-p;
     vec2 gleam=d.xz-ray*d.y;
     vec3 tint=i==0?vec3(1.,.46,.15):vec3(1.,.20,.04);
     float flash=exp(-dot(gleam,gleam)/(.14+.027*d.y*d.y));
     c+=tint*l.w*(stoneColor*2.31*max(d.y,0.)/max(length(d),.01)/(dot(d,d)+2.)+F*.46*flash*polish)*ao;
   }
 }
 gl_FragColor=vec4(c,uA*(1.-smoothstep(11.,31.,far)));
`;
