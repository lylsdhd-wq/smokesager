import * as THREE from "three";

// 棉芯只有一股较宽的火。双黄焰的两股蓝根从同一喷头的两孔起焰。
// 网格只界定采样范围，深度取实际火舌，俯看时保留火口、压杆和烟头的遮挡。
export function softFlame(halfGap=0) {
  const wick=halfGap===0;
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false, premultipliedAlpha: true,
    uniforms: {
      uT: { value: 0 }, uOn: { value: 0 }, uPull: { value: 0 }, uLean: { value: 0 },
      uProfile: { value: new THREE.Vector4() }, uBreath: { value: new THREE.Vector3() },
      uHalfGap: { value: halfGap },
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
      uniform float uT, uOn, uPull, uHalfGap;
      uniform vec4 uProfile;
      uniform vec3 uBreath;

      // 气流扰动在两股火中一起往上走，底部各自从喷孔出来。以发光气体的密度
      // 累积颜色，不向轮廓描线，隔着蓝根和薄焰仍然能看清后面的机芯。
      vec4 tongue(vec3 p, float side, float height, vec3 current) {
        float q = p.y / height;
        if (q > 1.) return vec4(0.);
        float tilt = q*q;
        float spread = mix(uHalfGap,.16,smoothstep(0.,.47,p.y));
        float gap = spread - .072*smoothstep(.09,.67,q) + uProfile.w*tilt;
        float curl = sin(7.1*q-uT*5.4+side*1.4);
        vec2 c = vec2(side*gap + tilt*(uProfile.z+.037*curl) + current.x*q,
                      tilt*(.053*curl + .11*uPull) + current.y*q);
        float w = ${wick ? "(.113+.258*smoothstep(0.,.31,q))*pow(max(.0001,1.-q),.71)" : "(.042 + .189*smoothstep(.01,.342,q)) * pow(max(.0001,1.-q),.66)"};
        w *= 1. + (current.z + .051*curl)*smoothstep(.02,.51,q);
        vec2 d = (p.xz-c) * vec2(1.,.93) / max(.018,w);
        float r2 = dot(d,d);
        if (r2 > 6.) return vec4(0.);
        float rim = 1.-exp(-r2);
        float cap = 1.-smoothstep(.86,1.,q);
        float base = smoothstep(.0,.048,p.y);
        // 低位喷嘴的蓝焰从滑盖旁升起。刚擦亮和熄火时，过渡区随焰高缩短。
        float arch = (${wick ? ".388 + .279" : ".726 + .237"}*exp(-r2*1.9) + uBreath.y + .059*curl)*smoothstep(0.,1.84,height);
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
        for (int i=0;i<taps;i++) {
          float d = (float(i)+.5)*stride;
          vec3 p = entry + d*dir;
          if (p.y>max(a,b)) continue;
          float y = p.y;
          vec3 current = vec3(
            .091*sin(y*2.6-uT*9.) + .058*sin(y*4.9-uT*15.7+1.),
            .036*sin(y*3.2-uT*7.3+uBreath.x),
            .103*sin(y*4.2-uT*19.+uBreath.x)
          );
          vec4 sampleLight = ${wick ? "tongue(p,0.,a,current)" : "tongue(p,-1.,a,current) + tongue(p,1.,b,current)"};
          depth += sampleLight.a*d;
          light += sampleLight;
        }
        if (light.a < .0001 || on < .002) discard;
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
  return mesh;
}
