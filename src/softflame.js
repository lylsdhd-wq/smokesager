import * as THREE from "three";

// 棉芯只有一股较宽的火。双黄焰的两股蓝根从同一喷头的两孔起焰。
// 网格只界定采样范围，深度取实际火舌，俯看时保留火口、压杆和烟头的遮挡。
// 火舌在每个高度上的中心、粗细、卷动，整张画面都一样，所以每帧在这里算一列，着色器按高度查，不用每个像素每一步重算。
const {sin} = Math, ramp = THREE.MathUtils.smoothstep;
function trace(u, sides, ROWS, list) {
  const T=u.uT.value, {x:a,y:b,z:lean,w:fork}=u.uProfile.value, {x:bx}=u.uBreath.value, gap0=u.uHalfGap.value, pull=u.uPull.value, wick=sides[0]===0;
  let n=0;
  for (const side of sides) for (let i=0;i<=ROWS;i++) {
    const q=i/ROWS, y=q*(side>0 ? b : a), tilt=q*q, curl=sin(7.1*q-T*5.4+side*1.4);
    const gap=gap0+(.16-gap0)*ramp(y,0,.47)-.072*ramp(q,.09,.67)+fork*tilt;
    const w=(wick ? .113+.258*ramp(q,0,.31) : .042+.189*ramp(q,.01,.342))*Math.pow(Math.max(.0001,1-q),wick ? .71 : .66);
    list[n++]=side*gap+tilt*(lean+.037*curl)+(.091*sin(y*2.6-T*9)+.058*sin(y*4.9-T*15.7+1))*q;
    list[n++]=tilt*(.053*curl+.11*pull)+.036*sin(y*3.2-T*7.3+bx)*q;
    list[n++]=Math.max(.018,w*(1+(.103*sin(y*4.2-T*19+bx)+.051*curl)*ramp(q,.02,.51)));
    list[n++]=curl;
  }
}
export function softFlame(halfGap=0) {
  const wick=halfGap===0, sides=wick ? [0] : [-1,1], ROWS=wick ? 160 : 96, rows=new Float32Array(sides.length*(ROWS+1)*4);
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false, premultipliedAlpha: true,
    uniforms: {
      uT: { value: 0 }, uOn: { value: 0 }, uPull: { value: 0 }, uLean: { value: 0 },
      uProfile: { value: new THREE.Vector4() }, uBreath: { value: new THREE.Vector3() },
      uHalfGap: { value: halfGap }, uRows: { value: rows },
    },
    vertexShader: `
      varying vec3 entry, ray;
      void main() {
        entry = position;
        vec4 view = modelViewMatrix * vec4(position,1.);
        ray = view.xyz * mat3(modelViewMatrix);
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      varying vec3 entry, ray;
      uniform mat4 modelViewMatrix, projectionMatrix;
      uniform float uOn;
      uniform vec4 uProfile, uRows[${sides.length*(ROWS+1)}];
      uniform vec3 uBreath;

      // 气流扰动在两股火中一起往上走，底部各自从喷孔出来。以发光气体的密度
      // 累积颜色，不向轮廓描线，隔着蓝根和薄焰仍然能看清后面的机芯。
      vec4 tongue(vec3 p, int first, float perHeight, float grown) {
        float q = p.y * perHeight;
        if (q > 1.) return vec4(0.);
        float at = max(q,0.)*${ROWS}., k = min(floor(at),${ROWS-1}.);
        int row = first+int(k);
        vec4 s = mix(uRows[row],uRows[row+1],at-k);
        float curl = s.w;
        vec2 d = (p.xz-s.xy) * vec2(1.,.93) / s.z;
        float r2 = dot(d,d);
        if (r2 > 6.) return vec4(0.);
        float rim = 1.-exp(-r2);
        float cap = 1.-smoothstep(.86,1.,q);
        float base = smoothstep(.0,.048,p.y);
        // 低位喷嘴的蓝焰从滑盖旁升起。刚擦亮和熄火时，过渡区随焰高缩短。
        float arch = (${wick ? ".388 + .279" : ".726 + .237"}*exp(-r2*1.9) + uBreath.y + .059*curl)*grown;
        float soot = (p.y-arch) / .54;
        float burn = smoothstep(-.26,.44,soot);
        float blue = base*(1.-smoothstep(-.36,.31,soot))*exp(-9.5*(r2-.72)*(r2-.72));
        float hot = smoothstep(-.17,.83,soot) * (1.-.66*rim) * (1.-.67*smoothstep(.70,1.,q));
        vec3 gold = mix(vec3(1.42,.35,.023),vec3(2.88,2.21,.72),hot);
        float density = (.83*exp(-1.32*r2*r2)+.094*exp(-1.16*r2))*base*cap;
        vec3 radiance = density*gold*burn + ${wick?"vec3(.035,.098,.29)":"vec3(.025,.105,.465)"}*blue;
        float weight = density*(.12+.88*burn) + .32*blue;
        return vec4(radiance,weight);
      }
      void main() {
        vec3 dir = normalize(ray);
        vec3 halfSize = vec3(.85,1.64,.52);
        vec3 path = (halfSize - sign(dir)*(entry-vec3(0.,1.64,0.))) / max(abs(dir), vec3(.00001));
        float span = min(path.x,min(path.y,path.z));
        float on = clamp(uOn,0.,1.);
        float a = uProfile.x, b = uProfile.y;
        vec4 light = vec4(0.);
        float depth = 0.;
        const int taps = 20;
        float stride = span/float(taps);
        float top = max(a,b);
        if (min(entry.y,entry.y+dir.y*span) > top || on < .002) discard; // 整条视线都在火尖上头
        float ka = 1./a, ${wick ? "ga = smoothstep(0.,1.84,a);" : "kb = 1./b, ga = smoothstep(0.,1.84,a), gb = smoothstep(0.,1.84,b);"}
        for (int i=0;i<taps;i++) {
          float d = (float(i)+.5)*stride;
          vec3 p = entry + d*dir;
          if (p.y>top) continue;
          vec4 sampleLight = ${wick ? "tongue(p,0,ka,ga)" : "tongue(p,0,ka,ga) + tongue(p,"+(ROWS+1)+",kb,gb)"};
          depth += sampleLight.a*d;
          light += sampleLight;
        }
        if (light.a < .0001) discard;
        vec4 clip = projectionMatrix*modelViewMatrix*vec4(entry+dir*(depth/light.a),1.);
        gl_FragDepth = .5*(clip.z/clip.w+1.);
        float energy = light.a*stride*on;
        float alpha = .73*(1.-exp(-energy*4.1));
        vec3 rgb = (light.rgb/light.a)*(1.-exp(-energy*6.8*uBreath.z));
        gl_FragColor = vec4(rgb,alpha);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.70,3.28,1.04).translate(0,1.64,0),material);
  mesh.renderOrder = 8;
  mesh.visible = false;
  mesh.onBeforeRender = () => trace(material.uniforms,sides,ROWS,rows);
  return mesh;
}
