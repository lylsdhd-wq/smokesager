/* three.js (MIT) https://threejs.org */
var Km=Object.defineProperty;var Kl=(i,t)=>{for(var e in t)Km(i,e,{get:t[e],enumerable:!0})};var De={"assets/sheet-c.webp":["0ee08bde",518696],"assets/sheet-f.webp":["8171773d",90102],"assets/env.webp":["3b97f376",42238],"assets/cave.webp":["f76df370",36596],"assets/film-d.webp":["9006158a",85354],"assets/arch.webp":["1d7723a4",248422],"assets/bg.webp":["4c482a6e",180396],"assets/board-d.webp":["7e1ef830",182112],"assets/cig-c.webp":["14a1323a",98332],"assets/cig-f.webp":["1068d319",48682],"assets/crown-c.webp":["4e9b023a",24076],"assets/crown-d.webp":["be44c629",76006],"assets/env-m.webp":["96fe1196",41778],"assets/foil-d.webp":["27ca79a6",67374],"assets/foley.wav":["ce1003c3",434092],"assets/inside-c.webp":["55adb3fb",73518],"assets/inside-f.webp":["6b1cc9ad",5628],"assets/kirby/cave.webp":["c93a7573",27956],"assets/kirby/cig-c.webp":["75f4d13f",52476],"assets/kirby/cig-f.webp":["2a475b93",22144],"assets/kirby/crowd.webp":["d369be2c",130264],"assets/kirby/env-m.webp":["1ecfff7a",41488],"assets/kirby/env.webp":["c8a19389",42418],"assets/kirby/face.webp":["abddd755",34030],"assets/kirby/inside-c.webp":["e92d80c6",74590],"assets/kirby/inside-f.webp":["46b8cd90",5846],"assets/kirby/logo-c.webp":["05e44ef9",68188],"assets/kirby/logo-fx.webp":["f9055eeb",9476],"assets/kirby/logo.webp":["2b80e7ee",19556],"assets/kirby/round.woff2":["f3289481",12920],"assets/kirby/sheet-c.webp":["7a5d51df",348846],"assets/kirby/sheet-f.webp":["d4bc045d",29216],"assets/kirby/zip-c.webp":["ed6713f2",58046],"assets/kirby/zip-d.webp":["5662697e",222752],"assets/logo.webp":["f6f183f7",24312],"assets/pack-kirby.webp":["6fdf5c38",57822],"assets/pack-queen.webp":["e46bb191",102410],"assets/pack-snake.webp":["47da5bbd",85706],"assets/queen-fx.webp":["8e21f2a9",111380],"assets/queen.webp":["09a4387d",582276],"assets/shade.webp":["b9f1ba2b",32512],"assets/shelf.webp":["99c5fce7",23886],"assets/sign.webp":["a3ef3b89",33298],"assets/snake/camo.webp":["e8055603",28992],"assets/snake/cave.webp":["e985fd8e",33436],"assets/snake/cig-c.webp":["22786d41",144060],"assets/snake/cig-f.webp":["4cc076b8",16856],"assets/snake/duo.webp":["229340d5",229568],"assets/snake/env-m.webp":["d41d71ff",38986],"assets/snake/env.webp":["a39333f1",39350],"assets/snake/face.webp":["483f6cf9",239060],"assets/snake/inside-c.webp":["9f83aa00",71888],"assets/snake/inside-f.webp":["5e6ba10e",6194],"assets/snake/logo-c.webp":["0c35a5e7",102300],"assets/snake/logo.webp":["a54d6c4a",25216],"assets/snake/sheet-c.webp":["227e391b",518902],"assets/snake/sheet-f.webp":["f4b8ea2f",38418],"assets/snake/slab.woff2":["483ed317",11356],"assets/snake/strokes.webp":["b1d55f3b",23852],"assets/snake/three.webp":["bcd77e7f",2192],"assets/snake/zip-c.webp":["01afb6e6",64092],"assets/snake/zip-d.webp":["7cc15572",237766],"assets/steel-d.webp":["43518a16",124154],"assets/zip-c.webp":["0153e853",240106],"assets/zip-d.webp":["754ecf6c",814556],"fonts/code.woff2":["f7ef3d51",7828],"fonts/gothic.woff2":["ccaed14b",98672],"fonts/num.woff2":["d855ed6d",5760],"fonts/title.woff2":["3ca4c58a",23588],"app.css":["b4c68a0f",17819]};var Re=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Qm={shelf:'<path d="M2 10.6h20M2 21.6h20"/><g fill="currentColor" stroke="none"><rect x="3.2" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="9.7" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="16.2" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="3.2" y="13.2" width="4.6" height="6.4" rx=".9"/><rect x="9.7" y="13.2" width="4.6" height="6.4" rx=".9"/><rect x="16.2" y="13.2" width="4.6" height="6.4" rx=".9"/></g>',close:'<path d="M18 6 6 18M6 6l12 12"/>',lighter:'<path d="M5 11.5h11V20a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 20z"/><path d="M7.5 11.5v-3h6v3"/><path d="M10.5 2c2 1.9 1.6 4-.2 4S8.7 4 10.5 2z"/><path d="m16 11.5 4-4.5"/>',palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>'};function jl(i){let t=document.createElement("template");return t.innerHTML=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Qm[i]}</svg>`,t.content.firstChild}function ii(i,t,e,n){let s=Re("button","btn"+(e?" "+e:""));return s.type="button",t&&s.append(jl(t)),i&&s.append(Re("span",null,i)),n&&s.addEventListener("click",n),s}document.addEventListener("pointerdown",i=>{let t=i.target.closest?.("button");if(!t||t.disabled)return;t.classList.add("is-pressed"),navigator.vibrate?.(6);let e=performance.now(),n=()=>{setTimeout(()=>t.classList.remove("is-pressed"),Math.max(0,120-(performance.now()-e))),removeEventListener("pointerup",n),removeEventListener("pointercancel",n)};addEventListener("pointerup",n),addEventListener("pointercancel",n)});var Xi=(i,t)=>{let e=Re("div","set-sec"),n=Re("div","set-group");return i&&e.append(Re("h3","set-h",i)),n.append(...t.filter(Boolean)),e.append(n),e},Ys=(...i)=>{let t=Re("div","set-pad");return t.append(...i.filter(Boolean)),t},t0="switch"in HTMLInputElement.prototype,Ql=(i,t,e)=>{let n=Re("label","set-row"),s=Object.assign(Re("input","set-sw"+(t0?"":" fb")),{type:"checkbox",checked:!!t()});return s.setAttribute("switch",""),s.onchange=()=>e(s.checked),n.append(Re("span","set-k",i),s),n},vf=(i,t,e)=>{let n=Re("div","seg");n.style.setProperty("--n",i.length);let s=()=>[...n.children].forEach((r,o)=>{let a=r.dataset.v===String(t());r.classList.toggle("on",a),r.setAttribute("aria-pressed",String(a)),a&&n.style.setProperty("--i",o)});for(let[r,o]of i){let a=ii(o,null,"",()=>(e(r),s()));a.dataset.v=String(r),n.append(a)}return s(),n},Ko=null;function yf(i,t){if(Ko)return;let e=Re("div","sheet-wrap"),n=Re("div","sheet"),s=Re("div","sheet-head"),r=Re("button","grab"),o=Re("div","sheet-body");n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),r.type="button",r.setAttribute("aria-label","\u6536\u8D77");let a=()=>history.back();r.onclick=a,s.append(r,ii("\u5B8C\u6210",null,"sm done",a)),n.append(s,o),e.append(n),i(o,n),document.body.append(e),history.pushState({sheet:1},""),Ko=()=>{Ko=null,e.classList.remove("on"),e.style.pointerEvents="none",t?.(),setTimeout(()=>e.remove(),440)},e.addEventListener("click",f=>f.target===e&&a()),n.addEventListener("keydown",f=>f.key==="Escape"&&a()),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("on")));let l=0,c=0,h=0,d=!1,u=!1;n.addEventListener("touchstart",f=>{u=f.touches.length>1||!!f.target.closest(".no-drag")||!s.contains(f.target)&&o.scrollTop>0,l=f.touches[0].clientY,c=performance.now(),h=0,d=!1},{passive:!0}),n.addEventListener("touchmove",f=>{u||(h=f.touches[0].clientY-l,!d&&h>6&&(d=!0,n.style.transition="none"),d&&(f.cancelable&&f.preventDefault(),n.style.transform=`translate3d(0, ${Math.max(0,h)}px, 0)`))},{passive:!1}),n.addEventListener("touchend",()=>{d&&(n.style.transition=n.style.transform="",(h>90||h/(performance.now()-c)>.6)&&a())})}addEventListener("popstate",()=>Ko?.());var e0=0,_f=1,n0=2;var Ld=1,i0=2,Ii=3,ns=0,Un=1,Oe=2,ts=0,hr=1,Pa=2,Mf=3,bf=4,Is=5,bs=100,s0=101,r0=102,o0=103,a0=104,l0=200,Ls=201,c0=202,h0=203,Fc=204,Fi=205,u0=206,f0=207,d0=208,p0=209,m0=210,g0=211,x0=212,v0=213,y0=214,Oc=0,Bc=1,zc=2,pr=3,kc=4,Hc=5,Vc=6,Gc=7,Dd=0,_0=1,M0=2,es=0,b0=1,S0=2,w0=3,E0=4,T0=5,A0=6,R0=7;var Ud=300,mr=301,gr=302,po=303,Wc=304,sl=306,vi=1e3,Es=1001,mo=1002,li=1003,C0=1004;var jo=1005;var an=1006,tc=1007;var ai=1008;var Wn=1009,Nd=1010,Fd=1011,go=1012,iu=1013,Ts=1014,Di=1015,Oi=1016,su=1017,ru=1018,xr=1020,Od=35902,Bd=1021,zd=1022,Rn=1023,kd=1024,Hd=1025,ur=1026,vr=1027,Vd=1028,ou=1029,Gd=1030,au=1031;var lu=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,qc=35840,Xc=35841,Yc=35842,Zc=35843,$c=36196,Jc=37492,Kc=37496,jc=37808,Qc=37809,th=37810,eh=37811,nh=37812,ih=37813,sh=37814,rh=37815,oh=37816,ah=37817,lh=37818,ch=37819,hh=37820,uh=37821,Ca=36492,fh=36494,dh=36495,Wd=36283,ph=36284,mh=36285,gh=36286;var Ia=2300,xh=2301,ec=2302,Sf=2400,wf=2401,Ef=2402;var P0=3200,I0=3201;var qd=0,L0=1,Qi="",An="srgb",Rr="srgb-linear",rl="linear",Ue="srgb";var Zs=7680;var Tf=519,D0=512,U0=513,N0=514,Xd=515,F0=516,O0=517,B0=518,z0=519,Af=35044,Cr=35048;var Rf="300 es",Ui=2e3,La=2001,is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,vh=180/Math.PI;function Pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function on(i,t,e){return Math.max(t,Math.min(e,i))}function k0(i,t){return(i%t+t)%t}function ic(i,t,e){return(1-e)*i+e*t}function to(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],y=s[7],E=s[2],S=s[5],A=s[8];return r[0]=o*x+a*_+l*E,r[3]=o*g+a*v+l*S,r[6]=o*m+a*y+l*A,r[1]=c*x+h*_+d*E,r[4]=c*g+h*v+d*S,r[7]=c*m+h*y+d*A,r[2]=u*x+f*_+p*E,r[5]=u*g+f*v+p*S,r[8]=u*m+f*y+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sc.makeScale(t,e)),this}rotate(t){return this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new ae;function Yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H0(){let i=Da("canvas");return i.style.display="block",i}var Cf={};function ao(i){i in Cf||(Cf[i]=!0,console.warn(i))}function V0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function G0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function W0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var be={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?rl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pf=[.64,.33,.3,.6,.15,.06],If=[.2126,.7152,.0722],Lf=[.3127,.329],Df=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);be.define({[Rr]:{primaries:Pf,whitePoint:Lf,transfer:rl,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:If,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:Pf,whitePoint:Lf,transfer:Ue,toXYZ:Df,fromXYZ:Uf,luminanceCoefficients:If,outputColorSpaceConfig:{drawingBufferColorSpace:An}}});var $s,yh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$s===void 0&&($s=Da("canvas")),$s.width=t.width,$s.height=t.height;let n=$s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},q0=0,Ua=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rc(s[o].image)):r.push(rc(s[o]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X0=0,gn=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Es,s=Es,r=an,o=ai,a=Rn,l=Wn,c=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Pr(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ud;gn.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,E=(m+1)/2,S=(h+u)/4,A=(d+x)/4,R=(p+g)/4;return v>y&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=A/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=R/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=R/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_h=class extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ua(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends _h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Na=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mh=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==p){let g=1-a,m=l*u+c*f+h*p+d*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let E=Math.sqrt(v),S=Math.atan2(E,m*_);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E}let y=a*_;if(l=l*g+u*y,c=c*g+f*y,h=h*g+p*y,d=d*g+x*y,g===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new D,Nf=new xn,As=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(eo),ta.subVectors(this.max,eo),Js.subVectors(t.a,eo),Ks.subVectors(t.b,eo),js.subVectors(t.c,eo),Yi.subVectors(Ks,Js),Zi.subVectors(js,Ks),ms.subVectors(Js,js);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ms.z,ms.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ms.z,0,-ms.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ms.y,ms.x,0];return!ac(e,Js,Ks,js,ta)||(e=[1,0,0,0,1,0,0,0,1],!ac(e,Js,Ks,js,ta))?!1:(ea.crossVectors(Yi,Zi),e=[ea.x,ea.y,ea.z],ac(e,Js,Ks,js,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new D,new D,new D,new D,new D,new D,new D,new D],si=new D,Qo=new As,Js=new D,Ks=new D,js=new D,Yi=new D,Zi=new D,ms=new D,eo=new D,ta=new D,ea=new D,gs=new D;function ac(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Y0=new As,no=new D,lc=new D,yr=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Y0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;no.subVectors(t,this.center);let e=no.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(no,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(no.copy(t.center).add(lc)),this.expandByPoint(no.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new D,cc=new D,na=new D,$i=new D,hc=new D,ia=new D,uc=new D,xo=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cc.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(cc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=$i.dot(this.direction),l=-$i.dot(na),c=$i.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cc).addScaledVector(na,u),f}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){hc.subVectors(e,t),ia.subVectors(n,t),uc.crossVectors(hc,ia);let o=this.direction.dot(uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,t);let l=a*this.direction.dot(ia.crossVectors($i,ia));if(l<0)return null;let c=a*this.direction.dot(hc.cross($i));if(c<0||l+c>o)return null;let h=-a*$i.dot(uc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,$0)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Ji.crossVectors(n,Vn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Ji.crossVectors(n,Vn)),Ji.normalize(),sa.crossVectors(Vn,Ji),s[0]=Ji.x,s[4]=sa.x,s[8]=Vn.x,s[1]=Ji.y,s[5]=sa.y,s[9]=Vn.y,s[2]=Ji.z,s[6]=sa.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],y=n[11],E=n[15],S=s[0],A=s[4],R=s[8],b=s[12],M=s[1],P=s[5],z=s[9],F=s[13],V=s[2],Z=s[6],H=s[10],et=s[14],G=s[3],N=s[7],J=s[11],j=s[15];return r[0]=o*S+a*M+l*V+c*G,r[4]=o*A+a*P+l*Z+c*N,r[8]=o*R+a*z+l*H+c*J,r[12]=o*b+a*F+l*et+c*j,r[1]=h*S+d*M+u*V+f*G,r[5]=h*A+d*P+u*Z+f*N,r[9]=h*R+d*z+u*H+f*J,r[13]=h*b+d*F+u*et+f*j,r[2]=p*S+x*M+g*V+m*G,r[6]=p*A+x*P+g*Z+m*N,r[10]=p*R+x*z+g*H+m*J,r[14]=p*b+x*F+g*et+m*j,r[3]=_*S+v*M+y*V+E*G,r[7]=_*A+v*P+y*Z+E*N,r[11]=_*R+v*z+y*H+E*J,r[15]=_*b+v*F+y*et+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=d*g*c-x*u*c+x*l*f-a*g*f-d*l*m+a*u*m,v=p*u*c-h*g*c-p*l*f+o*g*f+h*l*m-o*u*m,y=h*x*c-p*d*c+p*a*f-o*x*f-h*a*m+o*d*m,E=p*d*l-h*x*l-p*a*u+o*x*u+h*a*g-o*d*g,S=e*_+n*v+s*y+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=_*A,t[1]=(x*u*r-d*g*r-x*s*f+n*g*f+d*s*m-n*u*m)*A,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*A,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*A,t[4]=v*A,t[5]=(h*g*r-p*u*r+p*s*f-e*g*f-h*s*m+e*u*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*A,t[8]=y*A,t[9]=(p*d*r-h*x*r-p*n*f+e*x*f+h*n*m-e*d*m)*A,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*A,t[12]=E*A,t[13]=(h*x*s-p*d*s+p*n*u-e*x*u-h*n*g+e*d*g)*A,t[14]=(p*a*s-o*x*s-p*n*l+e*x*l+o*n*g-e*a*g)*A,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,_=l*c,v=l*h,y=l*d,E=n.x,S=n.y,A=n.z;return s[0]=(1-(x+m))*E,s[1]=(f+y)*E,s[2]=(p-v)*E,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(u+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+v)*A,s[9]=(g-_)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ri.copy(this);let c=1/r,h=1/o,d=1/a;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,e.setFromRotationMatrix(ri),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ui){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,p;if(a===Ui)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===La)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ui){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,p,x;if(a===Ui)p=(o+r)*d,x=-2*d;else if(a===La)p=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new D,ri=new Ee,Z0=new D(0,0,0),$0=new D(1,1,1),Ji=new D,sa=new D,Vn=new D,Ff=new Ee,Of=new xn,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Of.setFromEuler(this),this.setFromQuaternion(Of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J0=0,Bf=new D,tr=new xn,Ri=new Ee,ra=new D,io=new D,K0=new D,j0=new xn,zf=new D(1,0,0),kf=new D(0,1,0),Hf=new D(0,0,1),Vf={type:"added"},Q0={type:"removed"},er={type:"childadded",child:null},fc={type:"childremoved",child:null},Xn=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Nn,n=new xn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ae}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(kf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return Bf.copy(t).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(kf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(io,ra,this.up):Ri.lookAt(ra,io,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ri),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),er.child=t,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,K0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Xn.DEFAULT_UP=new D(0,1,0);Xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new D,Ci=new D,dc=new D,Pi=new D,nr=new D,ir=new D,Gf=new D,pc=new D,mc=new D,gc=new D,xc=new we,vc=new we,yc=new we,Ss=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Ci.subVectors(n,e),dc.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(Ci),l=oi.dot(dc),c=Ci.dot(Ci),h=Ci.dot(dc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xc.setScalar(0),vc.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Ci.subVectors(t,e),oi.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),oi.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,n),ir.subVectors(r,n),pc.subVectors(t,n);let l=nr.dot(pc),c=ir.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,s);let h=nr.dot(mc),d=ir.dot(mc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(nr,o);gc.subVectors(t,r);let f=nr.dot(gc),p=ir.dot(gc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ir,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Gf.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Gf,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},oa={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=k0(t,1),e=on(e,0,1),n=on(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return be.toWorkingColorSpace(this,s),this}setStyle(t,e=An){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let n=Zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return be.fromWorkingColorSpace(pn.copy(this),t),Math.round(on(pn.r*255,0,255))*65536+Math.round(on(pn.g*255,0,255))*256+Math.round(on(pn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.fromWorkingColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=An){be.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(oa);let n=ic(Ki.h,oa.h,e),s=ic(Ki.s,oa.s,e),r=ic(Ki.l,oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ie;ie.NAMES=Zd;var tg=0,ss=class extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Pr(),this.name="",this.blending=hr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Fi,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fc&&(n.blendSrc=this.blendSrc),this.blendDst!==Fi&&(n.blendDst=this.blendDst),this.blendEquation!==bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_r=class extends ss{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new D,aa=new lt,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=to(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=to(e,this.array)),e}setX(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=to(e,this.array)),e}setY(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=to(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=to(e,this.array)),e}setW(t,e){return this.normalized&&(e=Dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Dn(e,this.array),n=Dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Dn(e,this.array),n=Dn(n,this.array),s=Dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Dn(e,this.array),n=Dn(n,this.array),s=Dn(s,this.array),r=Dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Af&&(t.usage=this.usage),t}};var Fa=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oa=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},eg=0,jn=new Ee,Mc=new Xn,sr=new D,Gn=new As,so=new As,rn=new D,Te=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yd(t)?Oa:Fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Gn.min,so.min),Gn.expandByPoint(rn),rn.addVectors(Gn.max,so.max),Gn.expandByPoint(rn)):(Gn.expandByPoint(so.min),Gn.expandByPoint(so.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),rn.add(sr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let c=new D,h=new D,d=new D,u=new lt,f=new lt,p=new lt,x=new D,g=new D;function m(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(P),a[R].add(x),a[b].add(x),a[M].add(x),l[R].add(g),l[b].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,b=_.length;R<b;++R){let M=_[R],P=M.start,z=M.count;for(let F=P,V=P+z;F<V;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new D,y=new D,E=new D,S=new D;function A(R){E.fromBufferAttribute(s,R),S.copy(E);let b=a[R];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),y.crossVectors(S,b);let P=y.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,b=_.length;R<b;++R){let M=_[R],P=M.start,z=M.count;for(let F=P,V=P+z;F<V;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new $e(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new Ee,xs=new xo,la=new yr,qf=new D,ca=new D,ha=new D,ua=new D,bc=new D,fa=new D,Xf=new D,da=new D,he=class extends Xn{constructor(t=new Te,e=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(bc.fromBufferAttribute(d,t),o?fa.addScaledVector(bc,h):fa.addScaledVector(bc.sub(e),h))}e.add(fa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(la.containsPoint(xs.origin)===!1&&(xs.intersectSphere(la,qf)===null||xs.origin.distanceToSquared(qf)>(t.far-t.near)**2))&&(Wf.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Wf),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,E=v;y<E;y+=3){let S=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);s=pa(this,m,t,n,c,h,d,S,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=pa(this,o,t,n,c,h,d,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,E=v;y<E;y+=3){let S=y,A=y+1,R=y+2;s=pa(this,m,t,n,c,h,d,S,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,y=g+2;s=pa(this,o,t,n,c,h,d,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ng(i,t,e,n,s,r,o,a){let l;if(t.side===Un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ns,a),l===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(da);return c<e.near||c>e.far?null:{distance:c,point:da.clone(),object:i}}function pa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ca),i.getVertexPosition(l,ha),i.getVertexPosition(c,ua);let h=ng(i,t,e,n,ca,ha,ua,Xf);if(h){let d=new D;Ss.getBarycoord(Xf,ca,ha,ua,d),s&&(h.uv=Ss.getInterpolatedAttribute(s,a,l,c,d,new lt)),r&&(h.uv1=Ss.getInterpolatedAttribute(r,a,l,c,d,new lt)),o&&(h.normal=Ss.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};Ss.getNormal(ca,ha,ua,u.normal),h.face=u,h.barycoord=d}return h}var yo=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function p(x,g,m,_,v,y,E,S,A,R,b){let M=y/A,P=E/R,z=y/2,F=E/2,V=S/2,Z=A+1,H=R+1,et=0,G=0,N=new D;for(let J=0;J<H;J++){let j=J*P-F;for(let vt=0;vt<Z;vt++){let le=vt*M-z;N[x]=le*_,N[g]=j*v,N[m]=V,c.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[m]=S>0?1:-1,h.push(N.x,N.y,N.z),d.push(vt/A),d.push(1-J/R),et+=1}}for(let J=0;J<R;J++)for(let j=0;j<A;j++){let vt=u+j+Z*J,le=u+j+Z*(J+1),Q=u+(j+1)+Z*(J+1),dt=u+(j+1)+Z*J;l.push(vt,le,dt),l.push(le,Q,dt),G+=6}a.addGroup(f,G,b),f+=G,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function ig(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $d(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var sg={clone:Mr,merge:Tn},rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends ss{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rg,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=ig(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ba=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new D,Yf=new lt,Zf=new lt,mn=class extends Ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vh*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,Zf),e.subVectors(Zf,Yf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rr=-90,or=1,bh=class extends Xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new mn(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new mn(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new mn(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new mn(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new mn(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},za=class extends gn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:mr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sh=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new za(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new yo(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:ts});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=an),new bh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Sc=new D,ag=new D,lg=new ae,Li=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lg.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new yr,ma=new D,_o=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ui){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],_=s[13],v=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,g-f,y-m).normalize(),n[1].setComponents(l+r,u+c,g+f,y+m).normalize(),n[2].setComponents(l+o,u+h,g+p,y+_).normalize(),n[3].setComponents(l-o,u-h,g-p,y-_).normalize(),n[4].setComponents(l-a,u-d,g-x,y-v).normalize(),e===Ui)n[5].setComponents(l+a,u+d,g+x,y+v).normalize();else if(e===La)n[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cn=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*u-o;for(let v=0;v<c;v++){let y=v*d-r;p.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let v=_+c*m,y=_+c*(m+1),E=_+1+c*(m+1),S=_+1+c*m;f.push(v,y,S),f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ug=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ng=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ex=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,nx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ax=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ev=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Uv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ov=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Hv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:fg,alphamap_pars_fragment:dg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:xg,batching_pars_vertex:vg,batching_vertex:yg,begin_vertex:_g,beginnormal_vertex:Mg,bsdfs:bg,iridescence_fragment:Sg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Rg,color_fragment:Cg,color_pars_fragment:Pg,color_pars_vertex:Ig,color_vertex:Lg,common:Dg,cube_uv_reflection_fragment:Ug,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Fg,displacementmap_vertex:Og,emissivemap_fragment:Bg,emissivemap_pars_fragment:zg,colorspace_fragment:kg,colorspace_pars_fragment:Hg,envmap_fragment:Vg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Wg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:nx,envmap_vertex:Xg,fog_vertex:Yg,fog_pars_vertex:Zg,fog_fragment:$g,fog_pars_fragment:Jg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:jg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:tx,lights_pars_begin:ex,lights_toon_fragment:ix,lights_toon_pars_fragment:sx,lights_phong_fragment:rx,lights_phong_pars_fragment:ox,lights_physical_fragment:ax,lights_physical_pars_fragment:lx,lights_fragment_begin:cx,lights_fragment_maps:hx,lights_fragment_end:ux,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:dx,logdepthbuf_pars_vertex:px,logdepthbuf_vertex:mx,map_fragment:gx,map_pars_fragment:xx,map_particle_fragment:vx,map_particle_pars_fragment:yx,metalnessmap_fragment:_x,metalnessmap_pars_fragment:Mx,morphinstance_vertex:bx,morphcolor_vertex:Sx,morphnormal_vertex:wx,morphtarget_pars_vertex:Ex,morphtarget_vertex:Tx,normal_fragment_begin:Ax,normal_fragment_maps:Rx,normal_pars_fragment:Cx,normal_pars_vertex:Px,normal_vertex:Ix,normalmap_pars_fragment:Lx,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:Ux,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Fx,opaque_fragment:Ox,packing:Bx,premultiplied_alpha_fragment:zx,project_vertex:kx,dithering_fragment:Hx,dithering_pars_fragment:Vx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Wx,shadowmap_pars_fragment:qx,shadowmap_pars_vertex:Xx,shadowmap_vertex:Yx,shadowmask_pars_fragment:Zx,skinbase_vertex:$x,skinning_pars_vertex:Jx,skinning_vertex:Kx,skinnormal_vertex:jx,specularmap_fragment:Qx,specularmap_pars_fragment:tv,tonemapping_fragment:ev,tonemapping_pars_fragment:nv,transmission_fragment:iv,transmission_pars_fragment:sv,uv_pars_fragment:rv,uv_pars_vertex:ov,uv_vertex:av,worldpos_vertex:lv,background_vert:cv,background_frag:hv,backgroundCube_vert:uv,backgroundCube_frag:fv,cube_vert:dv,cube_frag:pv,depth_vert:mv,depth_frag:gv,distanceRGBA_vert:xv,distanceRGBA_frag:vv,equirect_vert:yv,equirect_frag:_v,linedashed_vert:Mv,linedashed_frag:bv,meshbasic_vert:Sv,meshbasic_frag:wv,meshlambert_vert:Ev,meshlambert_frag:Tv,meshmatcap_vert:Av,meshmatcap_frag:Rv,meshnormal_vert:Cv,meshnormal_frag:Pv,meshphong_vert:Iv,meshphong_frag:Lv,meshphysical_vert:Dv,meshphysical_frag:Uv,meshtoon_vert:Nv,meshtoon_frag:Fv,points_vert:Ov,points_frag:Bv,shadow_vert:zv,shadow_frag:kv,sprite_vert:Hv,sprite_frag:Vv},wt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},xi={basic:{uniforms:Tn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Tn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Tn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Tn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Tn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Tn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Tn([wt.points,wt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Tn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Tn([wt.common,wt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Tn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Tn([wt.sprite,wt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Tn([wt.common,wt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Tn([wt.lights,wt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};xi.physical={uniforms:Tn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ga={r:0,b:0,g:0},ys=new Nn,Gv=new Ee;function Wv(i,t,e,n,s,r,o){let a=new ie(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=p(_);y===null?m(a,l):y&&y.isColor&&(m(y,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let y=p(v);y&&(y.isCubeTexture||y.mapping===sl)?(h===void 0&&(h=new he(new yo(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Mr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(v.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(ys)),h.material.toneMapped=be.getTransfer(y.colorSpace)!==Ue,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new he(new cn(2,2),new Xe({name:"BackgroundMaterial",uniforms:Mr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=be.getTransfer(y.colorSpace)!==Ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,v){_.getRGB(ga,$d(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g}}function qv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,P,z,F,V){let Z=!1,H=d(F,z,P);r!==H&&(r=H,c(r.object)),Z=f(M,F,z,V),Z&&p(M,F,z,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(M,P,z,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,P,z){let F=z.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let Z=V[P.id];Z===void 0&&(Z={},V[P.id]=Z);let H=Z[F];return H===void 0&&(H=u(l()),Z[F]=H),H}function u(M){let P=[],z=[],F=[];for(let V=0;V<e;V++)P[V]=0,z[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,P,z,F){let V=r.attributes,Z=P.attributes,H=0,et=z.getAttributes();for(let G in et)if(et[G].location>=0){let J=V[G],j=Z[G];if(j===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),J===void 0||J.attribute!==j||j&&J.data!==j.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function p(M,P,z,F){let V={},Z=P.attributes,H=0,et=z.getAttributes();for(let G in et)if(et[G].location>=0){let J=Z[G];J===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let j={};j.attribute=J,J&&J.data&&(j.data=J.data),V[G]=j,H++}r.attributes=V,r.attributesNum=H,r.index=F}function x(){let M=r.newAttributes;for(let P=0,z=M.length;P<z;P++)M[P]=0}function g(M){m(M,0)}function m(M,P){let z=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;z[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),V[M]!==P&&(i.vertexAttribDivisor(M,P),V[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let z=0,F=P.length;z<F;z++)P[z]!==M[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function v(M,P,z,F,V,Z,H){H===!0?i.vertexAttribIPointer(M,P,z,V,Z):i.vertexAttribPointer(M,P,z,F,V,Z)}function y(M,P,z,F){x();let V=F.attributes,Z=z.getAttributes(),H=P.defaultAttributeValues;for(let et in Z){let G=Z[et];if(G.location>=0){let N=V[et];if(N===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),N!==void 0){let J=N.normalized,j=N.itemSize,vt=t.get(N);if(vt===void 0)continue;let le=vt.buffer,Q=vt.type,dt=vt.bytesPerElement,Mt=Q===i.INT||Q===i.UNSIGNED_INT||N.gpuType===iu;if(N.isInterleavedBufferAttribute){let ot=N.data,Gt=ot.stride,Vt=N.offset;if(ot.isInstancedInterleavedBuffer){for(let Wt=0;Wt<G.locationSize;Wt++)m(G.location+Wt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Wt=0;Wt<G.locationSize;Wt++)g(G.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Wt=0;Wt<G.locationSize;Wt++)v(G.location+Wt,j/G.locationSize,Q,J,Gt*dt,(Vt+j/G.locationSize*Wt)*dt,Mt)}else{if(N.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot,N.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ot=0;ot<G.locationSize;ot++)g(G.location+ot);i.bindBuffer(i.ARRAY_BUFFER,le);for(let ot=0;ot<G.locationSize;ot++)v(G.location+ot,j/G.locationSize,Q,J,j*dt,j/G.locationSize*ot*dt,Mt)}}else if(H!==void 0){let J=H[et];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(G.location,J);break;case 3:i.vertexAttrib3fv(G.location,J);break;case 4:i.vertexAttrib4fv(G.location,J);break;default:i.vertexAttrib1fv(G.location,J)}}}}_()}function E(){R();for(let M in n){let P=n[M];for(let z in P){let F=P[z];for(let V in F)h(F[V].object),delete F[V];delete P[z]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let z in P){let F=P[z];for(let V in F)h(F[V].object),delete F[V];delete P[z]}delete n[M.id]}function A(M){for(let P in n){let z=n[P];if(z[M.id]===void 0)continue;let F=z[M.id];for(let V in F)h(F[V].object),delete F[V];delete z[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Xv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Di&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:S}}function Zv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Li,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,v=_*4,y=m.clippingState||null;l.value=y,y=h(p,u,v,f);for(let E=0;E!==v;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function $v(i){let t=new WeakMap;function e(o,a){return a===po?o.mapping=mr:a===Wc&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===po||a===Wc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Sh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mo=class extends Ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lr=4,$f=[.125,.215,.35,.446,.526,.582],ws=20,wc=new Mo,Jf=new ie,Ec=null,Tc=0,Ac=0,Rc=!1,Ms=(1+Math.sqrt(5))/2,ar=1/Ms,Kf=[new D(-Ms,ar,0),new D(Ms,ar,0),new D(-ar,0,Ms),new D(ar,0,Ms),new D(0,Ms,-ar),new D(0,Ms,ar),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],br=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ec,Tc,Ac),this._renderer.xr.enabled=Rc,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:Oi,format:Rn,colorSpace:Rr,depthBuffer:!1},s=jf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jv(r)),this._blurMaterial=Kv(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,wc)}_sceneToCubeUV(t,e,n,s){let a=new mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Jf),h.toneMapping=es,h.autoClear=!1;let f=new _r({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),p=new he(new yo,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Jf),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;xa(s,_*v,m>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===mr||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;xa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,wc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kf[(s-r-1)%Kf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new he(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ws-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):ws;g>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let m=[],_=0;for(let A=0;A<ws;++A){let R=A/x,b=Math.exp(-R*R/2);m.push(b),A===0?_+=b:A<g&&(_+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let y=this._sizeLods[s],E=3*y*(s>v-lr?s-v+lr:0),S=4*(this._cubeSize-y);xa(e,E,S,3*y,2*y),l.setRenderTarget(e),l.render(d,wc)}};function Jv(i){let t=[],e=[],n=[],s=i,r=i-lr+1+$f.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-lr?l=$f[o-i+lr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),v=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let S=0;S<f;S++){let A=S%3*2/3-1,R=S>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(b,x*p*S),v.set(u,g*p*S);let M=[S,S,S,S,S,S];y.set(M,m*p*S)}let E=new Te;E.setAttribute("position",new $e(_,x)),E.setAttribute("uv",new $e(v,g)),E.setAttribute("faceIndex",new $e(y,m)),t.push(E),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jf(i,t,e){let n=new qn(i,t,e);return n.texture.mapping=sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Kv(i,t,e){let n=new Float32Array(ws),s=new D(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Qf(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function td(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function cu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===po||l===Wc,h=l===mr||l===gr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new br(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new br(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Qv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ao("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let E=_[v+0],S=_[v+1],A=_[v+2];u.push(E,S,S,A,A,E)}}else if(p!==void 0){let _=p.array;x=p.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let E=v+0,S=v+1,A=v+2;u.push(E,S,S,A,A,E)}}else return;let g=new(Yd(u)?Oa:Fa)(u,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function ey(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ny(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function iy(i,t,e){let n=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*d),A=new Na(S,y,E,d);A.type=Di,A.needsUpdate=!0;let R=v*4;for(let M=0;M<d;M++){let P=g[M],z=m[M],F=_[M],V=y*E*4*M;for(let Z=0;Z<P.count;Z++){let H=Z*R;f===!0&&(s.fromBufferAttribute(P,Z),S[V+H+0]=s.x,S[V+H+1]=s.y,S[V+H+2]=s.z,S[V+H+3]=0),p===!0&&(s.fromBufferAttribute(z,Z),S[V+H+4]=s.x,S[V+H+5]=s.y,S[V+H+6]=s.z,S[V+H+7]=0),x===!0&&(s.fromBufferAttribute(F,Z),S[V+H+8]=s.x,S[V+H+9]=s.y,S[V+H+10]=s.z,S[V+H+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new lt(y,E)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sy(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ka=class extends gn{constructor(t,e,n,s,r,o,a,l,c,h=ur){if(h!==ur&&h!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ur&&(n=Ts),n===void 0&&h===vr&&(n=xr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:li,this.minFilter=l!==void 0?l:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Kd=new gn,ed=new ka(1,1),jd=new Na,Qd=new Mh,tp=new za,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ol(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ry(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;od.set(n),i.uniformMatrix2fv(this.addr,!1,od),tn(e,n)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),tn(e,n)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),tn(e,n)}}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function _y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ed.compareFunction=Xd,r=ed):r=Kd,e.setTexture2D(t||r,s)}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qd,s)}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tp,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jd,s)}function wy(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return fy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return vy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ey(i,t){i.uniform1fv(this.addr,t)}function Ty(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Ay(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function Ry(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Cy(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Py(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Iy(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ly(i,t){i.uniform1iv(this.addr,t)}function Dy(i,t){i.uniform2iv(this.addr,t)}function Uy(i,t){i.uniform3iv(this.addr,t)}function Ny(i,t){i.uniform4iv(this.addr,t)}function Fy(i,t){i.uniform1uiv(this.addr,t)}function Oy(i,t){i.uniform2uiv(this.addr,t)}function By(i,t){i.uniform3uiv(this.addr,t)}function zy(i,t){i.uniform4uiv(this.addr,t)}function ky(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kd,r[o])}function Hy(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qd,r[o])}function Vy(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tp,r[o])}function Gy(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jd,r[o])}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Uy;case 35669:case 35673:return Ny;case 5125:return Fy;case 36294:return Oy;case 36295:return By;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wy(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wy(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function ad(i,t){i.seq.push(t),i.map[t.id]=t}function qy(i,t,e){let n=i.name,s=n.length;for(Cc.lastIndex=0;;){let r=Cc.exec(n),o=Cc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ad(e,c===void 0?new wh(a,i,t):new Eh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Th(a),ad(e,d)),e=d}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);qy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xy=37297,Yy=0;function Zy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var cd=new ae;function $y(i){be._getMatrix(cd,be.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case rl:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zy(i.getShaderSource(t),o)}else return s}function Jy(i,t){let e=$y(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ky(i,t){let e;switch(t){case b0:e="Linear";break;case S0:e="Reinhard";break;case w0:e="Cineon";break;case E0:e="ACESFilmic";break;case A0:e="AgX";break;case R0:e="Neutral";break;case T0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var va=new D;function jy(){be.getLuminanceCoefficients(va);let i=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function t_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lo(i){return i!==""}function ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(n_,s_)}var i_=new Map;function s_(i,t){let e=Yt[t];if(e===void 0){let n=i_.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ah(e)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(i){return i.replace(r_,o_)}function o_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function a_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ld?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===i0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function l_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case sl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:t="ENVMAP_MODE_REFRACTION";break}return t}function h_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dd:t="ENVMAP_BLENDING_MULTIPLY";break;case _0:t="ENVMAP_BLENDING_MIX";break;case M0:t="ENVMAP_BLENDING_ADD";break}return t}function u_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function f_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=a_(e),c=l_(e),h=c_(e),d=h_(e),u=u_(e),f=Qy(e),p=t_(r),x=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(lo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(lo).join(`
`),m.length>0&&(m+=`
`)):(g=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?Yt.tonemapping_pars_fragment:"",e.toneMapping!==es?Ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Jy("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=Ah(o),o=ud(o,e),o=fd(o,e),a=Ah(a),a=ud(a,e),a=fd(a,e),o=dd(o),a=dd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,y=_+m+a,E=ld(s,s.VERTEX_SHADER,v),S=ld(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(E).trim(),V=s.getShaderInfoLog(S).trim(),Z=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,S);else{let et=hd(s,E,"vertex"),G=hd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+et+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||V==="")&&(H=!1);H&&(P.diagnostics={runnable:Z,programLog:z,vertexShader:{log:F,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(E),s.deleteShader(S),R=new dr(s,x),b=e_(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Xy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}var d_=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=d_++,this.code=t,this.usedTimes=0}};function p_(i,t,e,n,s,r,o){let a=new vo,l=new Rh,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,z,F){let V=z.fog,Z=F.geometry,H=b.isMeshStandardMaterial?z.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),G=et&&et.mapping===sl?et.image.height:null,N=p[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,j=J!==void 0?J.length:0,vt=0;Z.morphAttributes.position!==void 0&&(vt=1),Z.morphAttributes.normal!==void 0&&(vt=2),Z.morphAttributes.color!==void 0&&(vt=3);let le,Q,dt,Mt;if(N){let oe=xi[N];le=oe.vertexShader,Q=oe.fragmentShader}else le=b.vertexShader,Q=b.fragmentShader,l.update(b),dt=l.getVertexShaderID(b),Mt=l.getFragmentShaderID(b);let ot=i.getRenderTarget(),Gt=i.state.buffers.depth.getReversed(),Vt=F.isInstancedMesh===!0,Wt=F.isBatchedMesh===!0,ee=!!b.map,ct=!!b.matcap,pt=!!et,L=!!b.aoMap,Ht=!!b.lightMap,mt=!!b.bumpMap,Dt=!!b.normalMap,yt=!!b.displacementMap,$t=!!b.emissiveMap,bt=!!b.metalnessMap,I=!!b.roughnessMap,w=b.anisotropy>0,q=b.clearcoat>0,nt=b.dispersion>0,ft=b.iridescence>0,tt=b.sheen>0,It=b.transmission>0,_t=w&&!!b.anisotropyMap,Nt=q&&!!b.clearcoatMap,se=q&&!!b.clearcoatNormalMap,gt=q&&!!b.clearcoatRoughnessMap,Pt=ft&&!!b.iridescenceMap,qt=ft&&!!b.iridescenceThicknessMap,Qt=tt&&!!b.sheenColorMap,Lt=tt&&!!b.sheenRoughnessMap,re=!!b.specularMap,zt=!!b.specularColorMap,ge=!!b.specularIntensityMap,k=It&&!!b.transmissionMap,Et=It&&!!b.thicknessMap,K=!!b.gradientMap,at=!!b.alphaMap,Rt=b.alphaTest>0,ht=!!b.alphaHash,Jt=!!b.extensions,Kt=es;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let Je={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:Q,defines:b.defines,customVertexShaderID:dt,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Wt,batchingColor:Wt&&F._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&F.instanceColor!==null,instancingMorph:Vt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Rr,alphaToCoverage:!!b.alphaToCoverage,map:ee,matcap:ct,envMap:pt,envMapMode:pt&&et.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:Ht,bumpMap:mt,normalMap:Dt,displacementMap:u&&yt,emissiveMap:$t,normalMapObjectSpace:Dt&&b.normalMapType===L0,normalMapTangentSpace:Dt&&b.normalMapType===qd,metalnessMap:bt,roughnessMap:I,anisotropy:w,anisotropyMap:_t,clearcoat:q,clearcoatMap:Nt,clearcoatNormalMap:se,clearcoatRoughnessMap:gt,dispersion:nt,iridescence:ft,iridescenceMap:Pt,iridescenceThicknessMap:qt,sheen:tt,sheenColorMap:Qt,sheenRoughnessMap:Lt,specularMap:re,specularColorMap:zt,specularIntensityMap:ge,transmission:It,transmissionMap:k,thicknessMap:Et,gradientMap:K,opaque:b.transparent===!1&&b.blending===hr&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:Rt,alphaHash:ht,combine:b.combine,mapUv:ee&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Ht&&x(b.lightMap.channel),bumpMapUv:mt&&x(b.bumpMap.channel),normalMapUv:Dt&&x(b.normalMap.channel),displacementMapUv:yt&&x(b.displacementMap.channel),emissiveMapUv:$t&&x(b.emissiveMap.channel),metalnessMapUv:bt&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:_t&&x(b.anisotropyMap.channel),clearcoatMapUv:Nt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(b.sheenRoughnessMap.channel),specularMapUv:re&&x(b.specularMap.channel),specularColorMapUv:zt&&x(b.specularColorMap.channel),specularIntensityMapUv:ge&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:Et&&x(b.thicknessMap.channel),alphaMapUv:at&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Dt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(ee||at),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Gt,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:ee&&b.map.isVideoTexture===!0&&be.getTransfer(b.map.colorSpace)===Ue,decodeVideoTextureEmissive:$t&&b.emissiveMap.isVideoTexture===!0&&be.getTransfer(b.emissiveMap.colorSpace)===Ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===Un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&b.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=p[b.type],P;if(M){let z=xi[M];P=sg.clone(z.uniforms)}else P=b.uniforms;return P}function E(b,M){let P;for(let z=0,F=h.length;z<F;z++){let V=h[z];if(V.cacheKey===M){P=V,++P.usedTimes;break}}return P===void 0&&(P=new f_(i,M,b,r),h.push(P)),P}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:R}}function m_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,p,x,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(d,u,f,p,x,g){let m=o(d,u,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||g_),n.length>1&&n.sort(u||md),s.length>1&&s.sort(u||md)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function x_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gd,i.set(n,[o])):s>=r.length?(o=new gd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function v_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ie};break;case"SpotLight":e={position:new D,direction:new D,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var __=0;function M_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b_(i){let t=new v_,e=y_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Ee,o=new Ee;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,v=0,y=0,E=0,S=0,A=0;c.sort(M_);for(let b=0,M=c.length;b<M;b++){let P=c[b],z=P.color,F=P.intensity,V=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*F,d+=z.g*F,u+=z.b*F;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],F);A++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,G=e.get(P);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=P.shadow.matrix,_++}n.directional[f]=H,f++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(z).multiplyScalar(F),H.distance=V,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[x]=H;let et=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,et.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=et.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=Z,y++}x++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(z).multiplyScalar(F),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=H,g++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let et=P.shadow,G=e.get(P);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,G.shadowCameraNear=et.camera.near,G.shadowCameraFar=et.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=P.shadow.matrix,v++}n.point[p]=H,p++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(F),H.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[m]=H,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==E||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=f,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=E,R.numLightProbes=A,n.version=__++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function xd(i){let t=new b_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function S_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xd(i),t.set(s,[a])):r>=o.length?(a=new xd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ph=class extends ss{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ih=class extends ss{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function T_(i,t,e){let n=new _o,s=new lt,r=new lt,o=new we,a=new Ph({depthPacking:I0}),l=new Ih,c={},h=e.maxTextureSize,d={[ns]:Un,[Un]:ns,[Oe]:Oe},u=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:w_,fragmentShader:E_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ld;let m=this.type;this.render=function(S,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ts),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=m!==Ii&&this.type===Ii,V=m===Ii&&this.type!==Ii;for(let Z=0,H=S.length;Z<H;Z++){let et=S[Z],G=et.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let N=G.getFrameExtents();if(s.multiply(N),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,G.mapSize.y=r.y)),G.map===null||F===!0||V===!0){let j=this.type!==Ii?{minFilter:li,magFilter:li}:{};G.map!==null&&G.map.dispose(),G.map=new qn(s.x,s.y,j),G.map.texture.name=et.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let J=G.getViewportCount();for(let j=0;j<J;j++){let vt=G.getViewport(j);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),z.viewport(o),G.updateMatrices(et,j),n=G.getFrustum(),y(A,R,G.camera,et,this.type)}G.isPointLightShadow!==!0&&this.type===Ii&&_(G,R),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,P)};function _(S,A){let R=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new qn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,R,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,R,f,x,null)}function v(S,A,R,b){let M=null,P=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=M.uuid,F=A.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let Z=V[F];Z===void 0&&(Z=M.clone(),V[F]=Z,A.addEventListener("dispose",E)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Ii?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=i.properties.get(M);z.light=R}return M}function y(S,A,R,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ii)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let F=t.update(S),V=S.material;if(Array.isArray(V)){let Z=F.groups;for(let H=0,et=Z.length;H<et;H++){let G=Z[H],N=V[G.materialIndex];if(N&&N.visible){let J=v(S,N,b,M);S.onBeforeShadow(i,S,A,R,F,J,G),i.renderBufferDirect(R,null,F,J,S,G),S.onAfterShadow(i,S,A,R,F,J,G)}}}else if(V.visible){let Z=v(S,V,b,M);S.onBeforeShadow(i,S,A,R,F,Z,null),i.renderBufferDirect(R,null,F,Z,S,null),S.onAfterShadow(i,S,A,R,F,Z,null)}}let z=S.children;for(let F=0,V=z.length;F<V;F++)y(z[F],A,R,b,M)}function E(S){S.target.removeEventListener("dispose",E);for(let R in c){let b=c[R],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var A_={[Oc]:Bc,[zc]:Vc,[kc]:Gc,[pr]:Hc,[Bc]:Oc,[Vc]:zc,[Gc]:kc,[Hc]:pr};function R_(i,t){function e(){let k=!1,Et=new we,K=null,at=new we(0,0,0,0);return{setMask:function(Rt){K!==Rt&&!k&&(i.colorMask(Rt,Rt,Rt,Rt),K=Rt)},setLocked:function(Rt){k=Rt},setClear:function(Rt,ht,Jt,Kt,Je){Je===!0&&(Rt*=Kt,ht*=Kt,Jt*=Kt),Et.set(Rt,ht,Jt,Kt),at.equals(Et)===!1&&(i.clearColor(Rt,ht,Jt,Kt),at.copy(Et))},reset:function(){k=!1,K=null,at.set(-1,0,0,0)}}}function n(){let k=!1,Et=!1,K=null,at=null,Rt=null;return{setReversed:function(ht){if(Et!==ht){let Jt=t.get("EXT_clip_control");Et?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let Kt=Rt;Rt=null,this.setClear(Kt)}Et=ht},getReversed:function(){return Et},setTest:function(ht){ht?ot(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(ht){K!==ht&&!k&&(i.depthMask(ht),K=ht)},setFunc:function(ht){if(Et&&(ht=A_[ht]),at!==ht){switch(ht){case Oc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case zc:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Hc:i.depthFunc(i.GEQUAL);break;case Vc:i.depthFunc(i.GREATER);break;case Gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=ht}},setLocked:function(ht){k=ht},setClear:function(ht){Rt!==ht&&(Et&&(ht=1-ht),i.clearDepth(ht),Rt=ht)},reset:function(){k=!1,K=null,at=null,Rt=null,Et=!1}}}function s(){let k=!1,Et=null,K=null,at=null,Rt=null,ht=null,Jt=null,Kt=null,Je=null;return{setTest:function(oe){k||(oe?ot(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(oe){Et!==oe&&!k&&(i.stencilMask(oe),Et=oe)},setFunc:function(oe,ce,ei){(K!==oe||at!==ce||Rt!==ei)&&(i.stencilFunc(oe,ce,ei),K=oe,at=ce,Rt=ei)},setOp:function(oe,ce,ei){(ht!==oe||Jt!==ce||Kt!==ei)&&(i.stencilOp(oe,ce,ei),ht=oe,Jt=ce,Kt=ei)},setLocked:function(oe){k=oe},setClear:function(oe){Je!==oe&&(i.clearStencil(oe),Je=oe)},reset:function(){k=!1,Et=null,K=null,at=null,Rt=null,ht=null,Jt=null,Kt=null,Je=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,E=null,S=null,A=new ie(0,0,0),R=0,b=!1,M=null,P=null,z=null,F=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=et>=1):G.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=et>=2);let N=null,J={},j=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),le=new we().fromArray(j),Q=new we().fromArray(vt);function dt(k,Et,K,at){let Rt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(k,ht),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<K;Jt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(Et+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return ht}let Mt={};Mt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(pr),mt(!1),Dt(_f),ot(i.CULL_FACE),L(ts);function ot(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Gt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Vt(k,Et){return d[k]!==Et?(i.bindFramebuffer(k,Et),d[k]=Et,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Et),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function Wt(k,Et){let K=f,at=!1;if(k){K=u.get(Et),K===void 0&&(K=[],u.set(Et,K));let Rt=k.textures;if(K.length!==Rt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Jt=Rt.length;ht<Jt;ht++)K[ht]=i.COLOR_ATTACHMENT0+ht;K.length=Rt.length,at=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,at=!0);at&&i.drawBuffers(K)}function ee(k){return p!==k?(i.useProgram(k),p=k,!0):!1}let ct={[bs]:i.FUNC_ADD,[s0]:i.FUNC_SUBTRACT,[r0]:i.FUNC_REVERSE_SUBTRACT};ct[o0]=i.MIN,ct[a0]=i.MAX;let pt={[l0]:i.ZERO,[Ls]:i.ONE,[c0]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[m0]:i.SRC_ALPHA_SATURATE,[d0]:i.DST_COLOR,[u0]:i.DST_ALPHA,[h0]:i.ONE_MINUS_SRC_COLOR,[Fi]:i.ONE_MINUS_SRC_ALPHA,[p0]:i.ONE_MINUS_DST_COLOR,[f0]:i.ONE_MINUS_DST_ALPHA,[g0]:i.CONSTANT_COLOR,[x0]:i.ONE_MINUS_CONSTANT_COLOR,[v0]:i.CONSTANT_ALPHA,[y0]:i.ONE_MINUS_CONSTANT_ALPHA};function L(k,Et,K,at,Rt,ht,Jt,Kt,Je,oe){if(k===ts){x===!0&&(Gt(i.BLEND),x=!1);return}if(x===!1&&(ot(i.BLEND),x=!0),k!==Is){if(k!==g||oe!==b){if((m!==bs||y!==bs)&&(i.blendEquation(i.FUNC_ADD),m=bs,y=bs),oe)switch(k){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.ONE,i.ONE);break;case Mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,v=null,E=null,S=null,A.set(0,0,0),R=0,g=k,b=oe}return}Rt=Rt||Et,ht=ht||K,Jt=Jt||at,(Et!==m||Rt!==y)&&(i.blendEquationSeparate(ct[Et],ct[Rt]),m=Et,y=Rt),(K!==_||at!==v||ht!==E||Jt!==S)&&(i.blendFuncSeparate(pt[K],pt[at],pt[ht],pt[Jt]),_=K,v=at,E=ht,S=Jt),(Kt.equals(A)===!1||Je!==R)&&(i.blendColor(Kt.r,Kt.g,Kt.b,Je),A.copy(Kt),R=Je),g=k,b=!1}function Ht(k,Et){k.side===Oe?Gt(i.CULL_FACE):ot(i.CULL_FACE);let K=k.side===Un;Et&&(K=!K),mt(K),k.blending===hr&&k.transparent===!1?L(ts):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let at=k.stencilWrite;a.setTest(at),at&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),$t(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function Dt(k){k!==e0?(ot(i.CULL_FACE),k!==P&&(k===_f?i.cullFace(i.BACK):k===n0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),P=k}function yt(k){k!==z&&(H&&i.lineWidth(k),z=k)}function $t(k,Et,K){k?(ot(i.POLYGON_OFFSET_FILL),(F!==Et||V!==K)&&(i.polygonOffset(Et,K),F=Et,V=K)):Gt(i.POLYGON_OFFSET_FILL)}function bt(k){k?ot(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function I(k){k===void 0&&(k=i.TEXTURE0+Z-1),N!==k&&(i.activeTexture(k),N=k)}function w(k,Et,K){K===void 0&&(N===null?K=i.TEXTURE0+Z-1:K=N);let at=J[K];at===void 0&&(at={type:void 0,texture:void 0},J[K]=at),(at.type!==k||at.texture!==Et)&&(N!==K&&(i.activeTexture(K),N=K),i.bindTexture(k,Et||Mt[k]),at.type=k,at.texture=Et)}function q(){let k=J[N];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qt(k){le.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),le.copy(k))}function Lt(k){Q.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Q.copy(k))}function re(k,Et){let K=c.get(Et);K===void 0&&(K=new WeakMap,c.set(Et,K));let at=K.get(k);at===void 0&&(at=i.getUniformBlockIndex(Et,k.name),K.set(k,at))}function zt(k,Et){let at=c.get(Et).get(k);l.get(Et)!==at&&(i.uniformBlockBinding(Et,at,k.__bindingPointIndex),l.set(Et,at))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,J={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,v=null,y=null,E=null,S=null,A=new ie(0,0,0),R=0,b=!1,M=null,P=null,z=null,F=null,V=null,le.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Gt,bindFramebuffer:Vt,drawBuffers:Wt,useProgram:ee,setBlending:L,setMaterial:Ht,setFlipSided:mt,setCullFace:Dt,setLineWidth:yt,setPolygonOffset:$t,setScissorTest:bt,activeTexture:I,bindTexture:w,unbindTexture:q,compressedTexImage2D:nt,compressedTexImage3D:ft,texImage2D:Pt,texImage3D:qt,updateUBOMapping:re,uniformBlockBinding:zt,texStorage2D:se,texStorage3D:gt,texSubImage2D:tt,texSubImage3D:It,compressedTexSubImage2D:_t,compressedTexSubImage3D:Nt,scissor:Qt,viewport:Lt,reset:ge}}function vd(i,t,e,n){let s=C_(n);switch(e){case Bd:return i*t;case kd:return i*t;case Hd:return i*t*2;case Vd:return i*t/s.components*s.byteLength;case ou:return i*t/s.components*s.byteLength;case Gd:return i*t*2/s.components*s.byteLength;case au:return i*t*2/s.components*s.byteLength;case zd:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case lu:return i*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:case Zc:return Math.max(i,16)*Math.max(t,8)/4;case qc:case Yc:return Math.max(i,8)*Math.max(t,8)/2;case $c:case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ca:case fh:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wd:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mh:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C_(i){switch(i){case Wn:case Nd:return{byteLength:1,components:1};case go:case Fd:case Oi:return{byteLength:2,components:1};case su:case ru:return{byteLength:2,components:4};case Ts:case iu:case Di:return{byteLength:4,components:1};case Od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function P_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return f?new OffscreenCanvas(I,w):Da("canvas")}function x(I,w,q){let nt=1,ft=bt(I);if((ft.width>q||ft.height>q)&&(nt=q/Math.max(ft.width,ft.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let tt=Math.floor(nt*ft.width),It=Math.floor(nt*ft.height);d===void 0&&(d=p(tt,It));let _t=w?p(tt,It):d;return _t.width=tt,_t.height=It,_t.getContext("2d").drawImage(I,0,0,tt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+tt+"x"+It+")."),_t}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,w,q,nt,ft=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let tt=w;if(w===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),w===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),w===i.RGBA){let It=ft?rl:be.getTransfer(nt);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=It===Ue?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(I,w){let q;return I?w===null||w===Ts||w===xr?q=i.DEPTH24_STENCIL8:w===Di?q=i.DEPTH32F_STENCIL8:w===go&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ts||w===xr?q=i.DEPTH_COMPONENT24:w===Di?q=i.DEPTH_COMPONENT32F:w===go&&(q=i.DEPTH_COMPONENT16),q}function E(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==li&&I.minFilter!==an?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),R(w),w.isVideoTexture&&h.delete(w)}function A(I){let w=I.target;w.removeEventListener("dispose",A),M(w)}function R(I){let w=n.get(I);if(w.__webglInit===void 0)return;let q=I.source,nt=u.get(q);if(nt){let ft=nt[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(I),Object.keys(nt).length===0&&u.delete(q)}n.remove(I)}function b(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let q=I.source,nt=u.get(q);delete nt[w.__cacheKey],o.memory.textures--}function M(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let ft=0;ft<w.__webglFramebuffer[nt].length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[nt][ft]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let q=I.textures;for(let nt=0,ft=q.length;nt<ft;nt++){let tt=n.get(q[nt]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(q[nt])}n.remove(I)}let P=0;function z(){P=0}function F(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function V(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Z(I,w){let q=n.get(I);if(I.isVideoTexture&&yt(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){let nt=I.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(q,I,w);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function H(I,w){let q=n.get(I);if(I.version>0&&q.__version!==I.version){Q(q,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function et(I,w){let q=n.get(I);if(I.version>0&&q.__version!==I.version){Q(q,I,w);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function G(I,w){let q=n.get(I);if(I.version>0&&q.__version!==I.version){dt(q,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let N={[vi]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},J={[li]:i.NEAREST,[C0]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},j={[D0]:i.NEVER,[z0]:i.ALWAYS,[U0]:i.LESS,[Xd]:i.LEQUAL,[N0]:i.EQUAL,[B0]:i.GEQUAL,[F0]:i.GREATER,[O0]:i.NOTEQUAL};function vt(I,w){if(w.type===Di&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===an||w.magFilter===tc||w.magFilter===jo||w.magFilter===ai||w.minFilter===an||w.minFilter===tc||w.minFilter===jo||w.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,N[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,N[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,N[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,J[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,J[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===li||w.minFilter!==jo&&w.minFilter!==ai||w.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function le(I,w){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let nt=w.source,ft=u.get(nt);ft===void 0&&(ft={},u.set(nt,ft));let tt=V(w);if(tt!==I.__cacheKey){ft[tt]===void 0&&(ft[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ft[tt].usedTimes++;let It=ft[I.__cacheKey];It!==void 0&&(ft[I.__cacheKey].usedTimes--,It.usedTimes===0&&b(w)),I.__cacheKey=tt,I.__webglTexture=ft[tt].texture}return q}function Q(I,w,q){let nt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=i.TEXTURE_3D);let ft=le(I,w),tt=w.source;e.bindTexture(nt,I.__webglTexture,i.TEXTURE0+q);let It=n.get(tt);if(tt.version!==It.__version||ft===!0){e.activeTexture(i.TEXTURE0+q);let _t=be.getPrimaries(be.workingColorSpace),Nt=w.colorSpace===Qi?null:be.getPrimaries(w.colorSpace),se=w.colorSpace===Qi||_t===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let gt=x(w.image,!1,s.maxTextureSize);gt=$t(w,gt);let Pt=r.convert(w.format,w.colorSpace),qt=r.convert(w.type),Qt=v(w.internalFormat,Pt,qt,w.colorSpace,w.isVideoTexture);vt(nt,w);let Lt,re=w.mipmaps,zt=w.isVideoTexture!==!0,ge=It.__version===void 0||ft===!0,k=tt.dataReady,Et=E(w,gt);if(w.isDepthTexture)Qt=y(w.format===vr,w.type),ge&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Qt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Qt,gt.width,gt.height,0,Pt,qt,null));else if(w.isDataTexture)if(re.length>0){zt&&ge&&e.texStorage2D(i.TEXTURE_2D,Et,Qt,re[0].width,re[0].height);for(let K=0,at=re.length;K<at;K++)Lt=re[K],zt?k&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Lt.width,Lt.height,Pt,qt,Lt.data):e.texImage2D(i.TEXTURE_2D,K,Qt,Lt.width,Lt.height,0,Pt,qt,Lt.data);w.generateMipmaps=!1}else zt?(ge&&e.texStorage2D(i.TEXTURE_2D,Et,Qt,gt.width,gt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Pt,qt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Qt,gt.width,gt.height,0,Pt,qt,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){zt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Qt,re[0].width,re[0].height,gt.depth);for(let K=0,at=re.length;K<at;K++)if(Lt=re[K],w.format!==Rn)if(Pt!==null)if(zt){if(k)if(w.layerUpdates.size>0){let Rt=vd(Lt.width,Lt.height,w.format,w.type);for(let ht of w.layerUpdates){let Jt=Lt.data.subarray(ht*Rt/Lt.data.BYTES_PER_ELEMENT,(ht+1)*Rt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,ht,Lt.width,Lt.height,1,Pt,Jt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Lt.width,Lt.height,gt.depth,Pt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Qt,Lt.width,Lt.height,gt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Lt.width,Lt.height,gt.depth,Pt,qt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Qt,Lt.width,Lt.height,gt.depth,0,Pt,qt,Lt.data)}else{zt&&ge&&e.texStorage2D(i.TEXTURE_2D,Et,Qt,re[0].width,re[0].height);for(let K=0,at=re.length;K<at;K++)Lt=re[K],w.format!==Rn?Pt!==null?zt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Qt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?k&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Lt.width,Lt.height,Pt,qt,Lt.data):e.texImage2D(i.TEXTURE_2D,K,Qt,Lt.width,Lt.height,0,Pt,qt,Lt.data)}else if(w.isDataArrayTexture)if(zt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Qt,gt.width,gt.height,gt.depth),k)if(w.layerUpdates.size>0){let K=vd(gt.width,gt.height,w.format,w.type);for(let at of w.layerUpdates){let Rt=gt.data.subarray(at*K/gt.data.BYTES_PER_ELEMENT,(at+1)*K/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,gt.width,gt.height,1,Pt,qt,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Pt,qt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,gt.width,gt.height,gt.depth,0,Pt,qt,gt.data);else if(w.isData3DTexture)zt?(ge&&e.texStorage3D(i.TEXTURE_3D,Et,Qt,gt.width,gt.height,gt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Pt,qt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Qt,gt.width,gt.height,gt.depth,0,Pt,qt,gt.data);else if(w.isFramebufferTexture){if(ge)if(zt)e.texStorage2D(i.TEXTURE_2D,Et,Qt,gt.width,gt.height);else{let K=gt.width,at=gt.height;for(let Rt=0;Rt<Et;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Qt,K,at,0,Pt,qt,null),K>>=1,at>>=1}}else if(re.length>0){if(zt&&ge){let K=bt(re[0]);e.texStorage2D(i.TEXTURE_2D,Et,Qt,K.width,K.height)}for(let K=0,at=re.length;K<at;K++)Lt=re[K],zt?k&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Pt,qt,Lt):e.texImage2D(i.TEXTURE_2D,K,Qt,Pt,qt,Lt);w.generateMipmaps=!1}else if(zt){if(ge){let K=bt(gt);e.texStorage2D(i.TEXTURE_2D,Et,Qt,K.width,K.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,qt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Qt,Pt,qt,gt);g(w)&&m(nt),It.__version=tt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function dt(I,w,q){if(w.image.length!==6)return;let nt=le(I,w),ft=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let tt=n.get(ft);if(ft.version!==tt.__version||nt===!0){e.activeTexture(i.TEXTURE0+q);let It=be.getPrimaries(be.workingColorSpace),_t=w.colorSpace===Qi?null:be.getPrimaries(w.colorSpace),Nt=w.colorSpace===Qi||It===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let se=w.isCompressedTexture||w.image[0].isCompressedTexture,gt=w.image[0]&&w.image[0].isDataTexture,Pt=[];for(let at=0;at<6;at++)!se&&!gt?Pt[at]=x(w.image[at],!0,s.maxCubemapSize):Pt[at]=gt?w.image[at].image:w.image[at],Pt[at]=$t(w,Pt[at]);let qt=Pt[0],Qt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),re=v(w.internalFormat,Qt,Lt,w.colorSpace),zt=w.isVideoTexture!==!0,ge=tt.__version===void 0||nt===!0,k=ft.dataReady,Et=E(w,qt);vt(i.TEXTURE_CUBE_MAP,w);let K;if(se){zt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,re,qt.width,qt.height);for(let at=0;at<6;at++){K=Pt[at].mipmaps;for(let Rt=0;Rt<K.length;Rt++){let ht=K[Rt];w.format!==Rn?Qt!==null?zt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,0,0,ht.width,ht.height,Qt,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,re,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,0,0,ht.width,ht.height,Qt,Lt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt,re,ht.width,ht.height,0,Qt,Lt,ht.data)}}}else{if(K=w.mipmaps,zt&&ge){K.length>0&&Et++;let at=bt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,re,at.width,at.height)}for(let at=0;at<6;at++)if(gt){zt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Pt[at].width,Pt[at].height,Qt,Lt,Pt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,re,Pt[at].width,Pt[at].height,0,Qt,Lt,Pt[at].data);for(let Rt=0;Rt<K.length;Rt++){let Jt=K[Rt].image[at].image;zt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,0,0,Jt.width,Jt.height,Qt,Lt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,re,Jt.width,Jt.height,0,Qt,Lt,Jt.data)}}else{zt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Qt,Lt,Pt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,re,Qt,Lt,Pt[at]);for(let Rt=0;Rt<K.length;Rt++){let ht=K[Rt];zt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,0,0,Qt,Lt,ht.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Rt+1,re,Qt,Lt,ht.image[at])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),tt.__version=ft.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Mt(I,w,q,nt,ft,tt){let It=r.convert(q.format,q.colorSpace),_t=r.convert(q.type),Nt=v(q.internalFormat,It,_t,q.colorSpace),se=n.get(w),gt=n.get(q);if(gt.__renderTarget=w,!se.__hasExternalTextures){let Pt=Math.max(1,w.width>>tt),qt=Math.max(1,w.height>>tt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,tt,Nt,Pt,qt,w.depth,0,It,_t,null):e.texImage2D(ft,tt,Nt,Pt,qt,0,It,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Dt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ft,gt.__webglTexture,0,mt(w)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ft,gt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(I,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let nt=w.depthTexture,ft=nt&&nt.isDepthTexture?nt.type:null,tt=y(w.stencilBuffer,ft),It=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=mt(w);Dt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,tt,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,I)}else{let nt=w.textures;for(let ft=0;ft<nt.length;ft++){let tt=nt[ft],It=r.convert(tt.format,tt.colorSpace),_t=r.convert(tt.type),Nt=v(tt.internalFormat,It,_t,tt.colorSpace),se=mt(w);q&&Dt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Nt,w.width,w.height):Dt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,Nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(w.depthTexture);nt.__renderTarget=w,(!nt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let ft=nt.__webglTexture,tt=mt(w);if(w.depthTexture.format===ur)Dt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(w.depthTexture.format===vr)Dt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Vt(I){let w=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){let ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",ft)};nt.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=nt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Gt(w.__webglFramebuffer,I)}else if(q){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=i.createRenderbuffer(),ot(w.__webglDepthbuffer[nt],I,!1);else{let ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ot(w.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(I,w,q){let nt=n.get(I);w!==void 0&&Mt(nt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Vt(I)}function ee(I){let w=I.texture,q=n.get(I),nt=n.get(w);I.addEventListener("dispose",A);let ft=I.textures,tt=I.isWebGLCubeRenderTarget===!0,It=ft.length>1;if(It||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=w.version,o.memory.textures++),tt){q.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[_t]=[];for(let Nt=0;Nt<w.mipmaps.length;Nt++)q.__webglFramebuffer[_t][Nt]=i.createFramebuffer()}else q.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let _t=0;_t<w.mipmaps.length;_t++)q.__webglFramebuffer[_t]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(It)for(let _t=0,Nt=ft.length;_t<Nt;_t++){let se=n.get(ft[_t]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Dt(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<ft.length;_t++){let Nt=ft[_t];q.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let se=r.convert(Nt.format,Nt.colorSpace),gt=r.convert(Nt.type),Pt=v(Nt.internalFormat,se,gt,Nt.colorSpace,I.isXRRenderTarget===!0),qt=mt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Pt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),vt(i.TEXTURE_CUBE_MAP,w);for(let _t=0;_t<6;_t++)if(w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)Mt(q.__webglFramebuffer[_t][Nt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt);else Mt(q.__webglFramebuffer[_t],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let _t=0,Nt=ft.length;_t<Nt;_t++){let se=ft[_t],gt=n.get(se);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),vt(i.TEXTURE_2D,se),Mt(q.__webglFramebuffer,I,se,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),g(se)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_t=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,nt.__webglTexture),vt(_t,w),w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)Mt(q.__webglFramebuffer[Nt],I,w,i.COLOR_ATTACHMENT0,_t,Nt);else Mt(q.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,_t,0);g(w)&&m(_t),e.unbindTexture()}I.depthBuffer&&Vt(I)}function ct(I){let w=I.textures;for(let q=0,nt=w.length;q<nt;q++){let ft=w[q];if(g(ft)){let tt=_(I),It=n.get(ft).__webglTexture;e.bindTexture(tt,It),m(tt),e.unbindTexture()}}}let pt=[],L=[];function Ht(I){if(I.samples>0){if(Dt(I)===!1){let w=I.textures,q=I.width,nt=I.height,ft=i.COLOR_BUFFER_BIT,tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(I),_t=w.length>1;if(_t)for(let Nt=0;Nt<w.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Nt=0;Nt<w.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);let se=n.get(w[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,q,nt,0,0,q,nt,ft,i.NEAREST),l===!0&&(pt.length=0,L.length=0,pt.push(i.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(pt.push(tt),L.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Nt=0;Nt<w.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);let se=n.get(w[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function mt(I){return Math.min(s.maxSamples,I.samples)}function Dt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function yt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function $t(I,w){let q=I.colorSpace,nt=I.format,ft=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Rr&&q!==Qi&&(be.getTransfer(q)===Ue?(nt!==Rn||ft!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=et,this.setTextureCube=G,this.rebindTextures=Wt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Dt}function I_(i,t){function e(n,s=Qi){let r,o=be.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===su)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nd)return i.BYTE;if(n===Fd)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===iu)return i.INT;if(n===Ts)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===Bd)return i.ALPHA;if(n===zd)return i.RGB;if(n===Rn)return i.RGBA;if(n===kd)return i.LUMINANCE;if(n===Hd)return i.LUMINANCE_ALPHA;if(n===ur)return i.DEPTH_COMPONENT;if(n===vr)return i.DEPTH_STENCIL;if(n===Vd)return i.RED;if(n===ou)return i.RED_INTEGER;if(n===Gd)return i.RG;if(n===au)return i.RG_INTEGER;if(n===lu)return i.RGBA_INTEGER;if(n===Ea||n===Ta||n===Aa||n===Ra)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Xc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$c||n===Jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$c||n===Jc)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ih)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ah)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ch)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uh)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ca||n===fh||n===dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ca)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wd||n===ph||n===mh||n===gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Lh=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pe=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},L_={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:D_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends is{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=new Dh,g=e.getContextAttributes(),m=null,_=null,v=[],y=[],E=new lt,S=null,A=new mn;A.viewport=new we;let R=new mn;R.viewport=new we;let b=[A,R],M=new Lh,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let dt=v[Q];return dt===void 0&&(dt=new co,v[Q]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Q){let dt=v[Q];return dt===void 0&&(dt=new co,v[Q]=dt),dt.getGripSpace()},this.getHand=function(Q){let dt=v[Q];return dt===void 0&&(dt=new co,v[Q]=dt),dt.getHandSpace()};function F(Q){let dt=y.indexOf(Q.inputSource);if(dt===-1)return;let Mt=v[dt];Mt!==void 0&&(Mt.update(Q.inputSource,Q.frame,c||o),Mt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<v.length;Q++){let dt=y[Q];dt!==null&&(y[Q]=null,v[Q].disconnect(dt))}P=null,z=null,x.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,_=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let dt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new qn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let dt=null,Mt=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=g.stencil?vr:ur,Mt=g.stencil?xr:Ts);let Gt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new qn(u.textureWidth,u.textureHeight,{format:Rn,type:Wn,depthTexture:new ka(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(Q){for(let dt=0;dt<Q.removed.length;dt++){let Mt=Q.removed[dt],ot=y.indexOf(Mt);ot>=0&&(y[ot]=null,v[ot].disconnect(Mt))}for(let dt=0;dt<Q.added.length;dt++){let Mt=Q.added[dt],ot=y.indexOf(Mt);if(ot===-1){for(let Vt=0;Vt<v.length;Vt++)if(Vt>=y.length){y.push(Mt),ot=Vt;break}else if(y[Vt]===null){y[Vt]=Mt,ot=Vt;break}if(ot===-1)break}let Gt=v[ot];Gt&&Gt.connect(Mt)}}let H=new D,et=new D;function G(Q,dt,Mt){H.setFromMatrixPosition(dt.matrixWorld),et.setFromMatrixPosition(Mt.matrixWorld);let ot=H.distanceTo(et),Gt=dt.projectionMatrix.elements,Vt=Mt.projectionMatrix.elements,Wt=Gt[14]/(Gt[10]-1),ee=Gt[14]/(Gt[10]+1),ct=(Gt[9]+1)/Gt[5],pt=(Gt[9]-1)/Gt[5],L=(Gt[8]-1)/Gt[0],Ht=(Vt[8]+1)/Vt[0],mt=Wt*L,Dt=Wt*Ht,yt=ot/(-L+Ht),$t=yt*-L;if(dt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX($t),Q.translateZ(yt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Gt[10]===-1)Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let bt=Wt+yt,I=ee+yt,w=mt-$t,q=Dt+(ot-$t),nt=ct*ee/I*bt,ft=pt*ee/I*bt;Q.projectionMatrix.makePerspective(w,q,nt,ft,bt,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function N(Q,dt){dt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(dt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let dt=Q.near,Mt=Q.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),M.near=R.near=A.near=dt,M.far=R.far=A.far=Mt,(P!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,z=M.far),A.layers.mask=Q.layers.mask|2,R.layers.mask=Q.layers.mask|4,M.layers.mask=A.layers.mask|R.layers.mask;let ot=Q.parent,Gt=M.cameras;N(M,ot);for(let Vt=0;Vt<Gt.length;Vt++)N(Gt[Vt],ot);Gt.length===2?G(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),J(Q,M,ot)};function J(Q,dt,Mt){Mt===null?Q.matrix.copy(dt.matrixWorld):(Q.matrix.copy(Mt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(dt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=vh*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let j=null;function vt(Q,dt){if(h=dt.getViewerPose(c||o),p=dt,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ot=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let Vt=0;Vt<Mt.length;Vt++){let Wt=Mt[Vt],ee=null;if(f!==null)ee=f.getViewport(Wt);else{let pt=d.getViewSubImage(u,Wt);ee=pt.viewport,Vt===0&&(t.setRenderTargetTextures(_,pt.colorTexture,u.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(_))}let ct=b[Vt];ct===void 0&&(ct=new mn,ct.layers.enable(Vt),ct.viewport=new we,b[Vt]=ct),ct.matrix.fromArray(Wt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Wt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ee.x,ee.y,ee.width,ee.height),Vt===0&&(M.matrix.copy(ct.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(ct)}let Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let Vt=d.getDepthInformation(Mt[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(t,Vt,s.renderState)}}for(let Mt=0;Mt<v.length;Mt++){let ot=y[Mt],Gt=v[Mt];ot!==null&&Gt!==void 0&&Gt.update(ot,dt,c||o)}j&&j(Q,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}let le=new Jd;le.setAnimationLoop(vt),this.setAnimationLoop=function(Q){j=Q},this.dispose=function(){}}},_s=new Nn,N_=new Ee;function F_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,$d(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Un&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Un&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,_s.copy(y),_s.x*=-1,_s.y*=-1,_s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(_s)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Un&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(p(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let E=v.program;n.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function h(_){let v=d();_.__bindingPointIndex=v;let y=i.createBuffer(),E=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let v=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,A=y.length;S<A;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=R.length;b<M;b++){let P=R[b];if(f(P,S,b,E)===!0){let z=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],V=0;for(let Z=0;Z<F.length;Z++){let H=F[Z],et=x(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,z+V,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,V),V+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,v,y,E){let S=_.value,A=v+"_"+y;if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:E[A]=S.clone(),!0;{let R=E[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function p(_){let v=_.uniforms,y=0,E=16;for(let A=0,R=v.length;A<R;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,P=b.length;M<P;M++){let z=b[M],F=Array.isArray(z.value)?z.value:[z.value];for(let V=0,Z=F.length;V<Z;V++){let H=F[V],et=x(H),G=y%E,N=G%et.boundary,J=G+N;y+=N,J!==0&&E-J<et.storage&&(y+=E-J),z.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=et.storage}}}let S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ha=class{constructor(t={}){let{canvas:e=H0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=An,this.toneMapping=es,this.toneMappingExposure=1;let y=this,E=!1,S=0,A=0,R=null,b=-1,M=null,P=new we,z=new we,F=null,V=new ie(0),Z=0,H=e.width,et=e.height,G=1,N=null,J=null,j=new we(0,0,H,et),vt=new we(0,0,H,et),le=!1,Q=new _o,dt=!1,Mt=!1,ot=new Ee,Gt=new Ee,Vt=new D,Wt=new we,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function pt(){return R===null?G:1}let L=n;function Ht(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),L===null){let O="webgl2";if(L=Ht(O,T),L===null)throw Ht(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let mt,Dt,yt,$t,bt,I,w,q,nt,ft,tt,It,_t,Nt,se,gt,Pt,qt,Qt,Lt,re,zt,ge,k;function Et(){mt=new Qv(L),mt.init(),zt=new I_(L,mt),Dt=new Yv(L,mt,t,zt),yt=new R_(L,mt),Dt.reverseDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),$t=new ny(L),bt=new m_,I=new P_(L,mt,yt,bt,Dt,zt,$t),w=new $v(y),q=new jv(y),nt=new cg(L),ge=new qv(L,nt),ft=new ty(L,nt,$t,ge),tt=new sy(L,ft,nt,$t),Qt=new iy(L,Dt,I),gt=new Zv(bt),It=new p_(y,w,q,mt,Dt,ge,gt),_t=new F_(y,bt),Nt=new x_,se=new S_(mt),qt=new Wv(y,w,q,yt,tt,f,l),Pt=new T_(y,tt,Dt),k=new O_(L,$t,Dt,yt),Lt=new Xv(L,mt,$t),re=new ey(L,mt,$t),$t.programs=It.programs,y.capabilities=Dt,y.extensions=mt,y.properties=bt,y.renderLists=Nt,y.shadowMap=Pt,y.state=yt,y.info=$t}Et();let K=new Uh(y,L);this.xr=K,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(H,et,!1))},this.getSize=function(T){return T.set(H,et)},this.setSize=function(T,O,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,et=O,e.width=Math.floor(T*G),e.height=Math.floor(O*G),W===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(H*G,et*G).floor()},this.setDrawingBufferSize=function(T,O,W){H=T,et=O,G=W,e.width=Math.floor(T*W),e.height=Math.floor(O*W),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(j)},this.setViewport=function(T,O,W,X){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,O,W,X),yt.viewport(P.copy(j).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(vt)},this.setScissor=function(T,O,W,X){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,O,W,X),yt.scissor(z.copy(vt).multiplyScalar(G).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){yt.setScissorTest(le=T)},this.setOpaqueSort=function(T){N=T},this.setTransparentSort=function(T){J=T},this.getClearColor=function(T){return T.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(T=!0,O=!0,W=!0){let X=0;if(T){let B=!1;if(R!==null){let ut=R.texture.format;B=ut===lu||ut===au||ut===ou}if(B){let ut=R.texture.type,it=ut===Wn||ut===Ts||ut===go||ut===xr||ut===su||ut===ru,Ft=qt.getClearColor(),Ot=qt.getClearAlpha(),te=Ft.r,Zt=Ft.g,Ut=Ft.b;it?(p[0]=te,p[1]=Zt,p[2]=Ut,p[3]=Ot,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=te,x[1]=Zt,x[2]=Ut,x[3]=Ot,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}O&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Nt.dispose(),se.dispose(),bt.dispose(),w.dispose(),q.dispose(),tt.dispose(),ge.dispose(),k.dispose(),It.dispose(),K.dispose(),K.removeEventListener("sessionstart",Yo),K.removeEventListener("sessionend",Mi),Ye.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=$t.autoReset,O=Pt.enabled,W=Pt.autoUpdate,X=Pt.needsUpdate,B=Pt.type;Et(),$t.autoReset=T,Pt.enabled=O,Pt.autoUpdate=W,Pt.needsUpdate=X,Pt.type=B}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Jt(T){let O=T.target;O.removeEventListener("dispose",Jt),Kt(O)}function Kt(T){Je(T),bt.remove(T)}function Je(T){let O=bt.get(T).programs;O!==void 0&&(O.forEach(function(W){It.releaseProgram(W)}),T.isShaderMaterial&&It.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,W,X,B,ut){O===null&&(O=ee);let it=B.isMesh&&B.matrixWorld.determinant()<0,Ft=He(T,O,W,X,B);yt.setMaterial(X,it);let Ot=W.index,te=1;if(X.wireframe===!0){if(Ot=ft.getWireframeAttribute(W),Ot===void 0)return;te=2}let Zt=W.drawRange,Ut=W.attributes.position,ue=Zt.start*te,xe=(Zt.start+Zt.count)*te;ut!==null&&(ue=Math.max(ue,ut.start*te),xe=Math.min(xe,(ut.start+ut.count)*te)),Ot!==null?(ue=Math.max(ue,0),xe=Math.min(xe,Ot.count)):Ut!=null&&(ue=Math.max(ue,0),xe=Math.min(xe,Ut.count));let ye=xe-ue;if(ye<0||ye===1/0)return;ge.setup(B,X,Ft,W,Ot);let Fe,fe=Lt;if(Ot!==null&&(Fe=nt.get(Ot),fe=re,fe.setIndex(Fe)),B.isMesh)X.wireframe===!0?(yt.setLineWidth(X.wireframeLinewidth*pt()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(B.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),yt.setLineWidth(Bt*pt()),B.isLineSegments?fe.setMode(L.LINES):B.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else B.isPoints?fe.setMode(L.POINTS):B.isSprite&&fe.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)fe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))fe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Bt=B._multiDrawStarts,bn=B._multiDrawCounts,_e=B._multiDrawCount,Ln=Ot?nt.get(Ot).bytesPerElement:1,kn=bt.get(X).currentProgram.getUniforms();for(let sn=0;sn<_e;sn++)kn.setValue(L,"_gl_DrawID",sn),fe.render(Bt[sn]/Ln,bn[sn])}else if(B.isInstancedMesh)fe.renderInstances(ue,ye,B.count);else if(W.isInstancedBufferGeometry){let Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,bn=Math.min(W.instanceCount,Bt);fe.renderInstances(ue,ye,bn)}else fe.render(ue,ye)};function oe(T,O,W){T.transparent===!0&&T.side===Oe&&T.forceSinglePass===!1?(T.side=Un,T.needsUpdate=!0,Hs(T,O,W),T.side=ns,T.needsUpdate=!0,Hs(T,O,W),T.side=Oe):Hs(T,O,W)}this.compile=function(T,O,W=null){W===null&&(W=T),m=se.get(W),m.init(O),v.push(m),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==W&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let X=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ut=B.material;if(ut)if(Array.isArray(ut))for(let it=0;it<ut.length;it++){let Ft=ut[it];oe(Ft,W,B),X.add(Ft)}else oe(ut,W,B),X.add(ut)}),v.pop(),m=null,X},this.compileAsync=function(T,O,W=null){let X=this.compile(T,O,W);return new Promise(B=>{function ut(){if(X.forEach(function(it){bt.get(it).currentProgram.isReady()&&X.delete(it)}),X.size===0){B(T);return}setTimeout(ut,10)}mt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ce=null;function ei(T){ce&&ce(T)}function Yo(){Ye.stop()}function Mi(){Ye.start()}let Ye=new Jd;Ye.setAnimationLoop(ei),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(T){ce=T,K.setAnimationLoop(T),T===null?Ye.stop():Ye.start()},K.addEventListener("sessionstart",Yo),K.addEventListener("sessionend",Mi),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,R),m=se.get(T,v.length),m.init(O),v.push(m),Gt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(Gt),Mt=this.localClippingEnabled,dt=gt.init(this.clippingPlanes,Mt),g=Nt.get(T,_.length),g.init(),_.push(g),K.enabled===!0&&K.isPresenting===!0){let ut=y.xr.getDepthSensingMesh();ut!==null&&pi(ut,O,-1/0,y.sortObjects)}pi(T,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(N,J),ct=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ct&&qt.addToRenderList(g,T),this.info.render.frame++,dt===!0&&gt.beginShadows();let W=m.state.shadowsArray;Pt.render(W,T,O),dt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,B=g.transmissive;if(m.setupLights(),O.isArrayCamera){let ut=O.cameras;if(B.length>0)for(let it=0,Ft=ut.length;it<Ft;it++){let Ot=ut[it];Zr(X,B,T,Ot)}ct&&qt.render(T);for(let it=0,Ft=ut.length;it<Ft;it++){let Ot=ut[it];ks(g,T,Ot,Ot.viewport)}}else B.length>0&&Zr(X,B,T,O),ct&&qt.render(T),ks(g,T,O);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,O),ge.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],dt===!0&&gt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function pi(T,O,W,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Q.intersectsSprite(T)){X&&Wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Gt);let it=tt.update(T),Ft=T.material;Ft.visible&&g.push(T,it,Ft,W,Wt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Q.intersectsObject(T))){let it=tt.update(T),Ft=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Wt.copy(T.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Wt.copy(it.boundingSphere.center)),Wt.applyMatrix4(T.matrixWorld).applyMatrix4(Gt)),Array.isArray(Ft)){let Ot=it.groups;for(let te=0,Zt=Ot.length;te<Zt;te++){let Ut=Ot[te],ue=Ft[Ut.materialIndex];ue&&ue.visible&&g.push(T,it,ue,W,Wt.z,Ut)}}else Ft.visible&&g.push(T,it,Ft,W,Wt.z,null)}}let ut=T.children;for(let it=0,Ft=ut.length;it<Ft;it++)pi(ut[it],O,W,X)}function ks(T,O,W,X){let B=T.opaque,ut=T.transmissive,it=T.transparent;m.setupLightsView(W),dt===!0&&gt.setGlobalState(y.clippingPlanes,W),X&&yt.viewport(P.copy(X)),B.length>0&&mi(B,O,W),ut.length>0&&mi(ut,O,W),it.length>0&&mi(it,O,W),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Zr(T,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new qn(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Oi:Wn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let ut=m.state.transmissionRenderTarget[X.id],it=X.viewport||P;ut.setSize(it.z,it.w);let Ft=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(V),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),ct&&qt.render(W);let Ot=y.toneMapping;y.toneMapping=es;let te=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),dt===!0&&gt.setGlobalState(y.clippingPlanes,X),mi(T,W,X),I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ut=0,ue=O.length;Ut<ue;Ut++){let xe=O[Ut],ye=xe.object,Fe=xe.geometry,fe=xe.material,Bt=xe.group;if(fe.side===Oe&&ye.layers.test(X.layers)){let bn=fe.side;fe.side=Un,fe.needsUpdate=!0,$r(ye,W,X,Fe,fe,Bt),fe.side=bn,fe.needsUpdate=!0,Zt=!0}}Zt===!0&&(I.updateMultisampleRenderTarget(ut),I.updateRenderTargetMipmap(ut))}y.setRenderTarget(Ft),y.setClearColor(V,Z),te!==void 0&&(X.viewport=te),y.toneMapping=Ot}function mi(T,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ut=T.length;B<ut;B++){let it=T[B],Ft=it.object,Ot=it.geometry,te=X===null?it.material:X,Zt=it.group;Ft.layers.test(W.layers)&&$r(Ft,O,W,Ot,te,Zt)}}function $r(T,O,W,X,B,ut){T.onBeforeRender(y,O,W,X,B,ut),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,O,W,X,T,ut),B.transparent===!0&&B.side===Oe&&B.forceSinglePass===!1?(B.side=Un,B.needsUpdate=!0,y.renderBufferDirect(W,O,X,B,T,ut),B.side=ns,B.needsUpdate=!0,y.renderBufferDirect(W,O,X,B,T,ut),B.side=Oe):y.renderBufferDirect(W,O,X,B,T,ut),T.onAfterRender(y,O,W,X,B,ut)}function Hs(T,O,W){O.isScene!==!0&&(O=ee);let X=bt.get(T),B=m.state.lights,ut=m.state.shadowsArray,it=B.state.version,Ft=It.getParameters(T,B.state,ut,O,W),Ot=It.getProgramCacheKey(Ft),te=X.programs;X.environment=T.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(T.isMeshStandardMaterial?q:w).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,te===void 0&&(T.addEventListener("dispose",Jt),te=new Map,X.programs=te);let Zt=te.get(Ot);if(Zt!==void 0){if(X.currentProgram===Zt&&X.lightsStateVersion===it)return ne(T,Ft),Zt}else Ft.uniforms=It.getUniforms(T),T.onBeforeCompile(Ft,y),Zt=It.acquireProgram(Ft,Ot),te.set(Ot,Zt),X.uniforms=Ft.uniforms;let Ut=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=gt.uniform),ne(T,Ft),X.needsLights=bi(T),X.lightsStateVersion=it,X.needsLights&&(Ut.ambientLightColor.value=B.state.ambient,Ut.lightProbe.value=B.state.probe,Ut.directionalLights.value=B.state.directional,Ut.directionalLightShadows.value=B.state.directionalShadow,Ut.spotLights.value=B.state.spot,Ut.spotLightShadows.value=B.state.spotShadow,Ut.rectAreaLights.value=B.state.rectArea,Ut.ltc_1.value=B.state.rectAreaLTC1,Ut.ltc_2.value=B.state.rectAreaLTC2,Ut.pointLights.value=B.state.point,Ut.pointLightShadows.value=B.state.pointShadow,Ut.hemisphereLights.value=B.state.hemi,Ut.directionalShadowMap.value=B.state.directionalShadowMap,Ut.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ut.spotShadowMap.value=B.state.spotShadowMap,Ut.spotLightMatrix.value=B.state.spotLightMatrix,Ut.spotLightMap.value=B.state.spotLightMap,Ut.pointShadowMap.value=B.state.pointShadowMap,Ut.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Zt,X.uniformsList=null,Zt}function We(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=dr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function ne(T,O){let W=bt.get(T);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function He(T,O,W,X,B){O.isScene!==!0&&(O=ee),I.resetTextureUnits();let ut=O.fog,it=X.isMeshStandardMaterial?O.environment:null,Ft=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Rr,Ot=(X.isMeshStandardMaterial?q:w).get(X.envMap||it),te=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!W.morphAttributes.position,ue=!!W.morphAttributes.normal,xe=!!W.morphAttributes.color,ye=es;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=y.toneMapping);let Fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=Fe!==void 0?Fe.length:0,Bt=bt.get(X),bn=m.state.lights;if(dt===!0&&(Mt===!0||T!==M)){let je=T===M&&X.id===b;gt.setState(X,T,je)}let _e=!1;X.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==bn.state.version||Bt.outputColorSpace!==Ft||B.isBatchedMesh&&Bt.batching===!1||!B.isBatchedMesh&&Bt.batching===!0||B.isBatchedMesh&&Bt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Bt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Bt.instancing===!1||!B.isInstancedMesh&&Bt.instancing===!0||B.isSkinnedMesh&&Bt.skinning===!1||!B.isSkinnedMesh&&Bt.skinning===!0||B.isInstancedMesh&&Bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Bt.instancingMorph===!1&&B.morphTexture!==null||Bt.envMap!==Ot||X.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==gt.numPlanes||Bt.numIntersection!==gt.numIntersection)||Bt.vertexAlphas!==te||Bt.vertexTangents!==Zt||Bt.morphTargets!==Ut||Bt.morphNormals!==ue||Bt.morphColors!==xe||Bt.toneMapping!==ye||Bt.morphTargetsCount!==fe)&&(_e=!0):(_e=!0,Bt.__version=X.version);let Ln=Bt.currentProgram;_e===!0&&(Ln=Hs(X,O,B));let kn=!1,sn=!1,gi=!1,Y=Ln.getUniforms(),de=Bt.uniforms;if(yt.useProgram(Ln.program)&&(kn=!0,sn=!0,gi=!0),X.id!==b&&(b=X.id,sn=!0),kn||M!==T){yt.buffers.depth.getReversed()?(ot.copy(T.projectionMatrix),G0(ot),W0(ot),Y.setValue(L,"projectionMatrix",ot)):Y.setValue(L,"projectionMatrix",T.projectionMatrix),Y.setValue(L,"viewMatrix",T.matrixWorldInverse);let $n=Y.map.cameraPosition;$n!==void 0&&$n.setValue(L,Vt.setFromMatrixPosition(T.matrixWorld)),Dt.logarithmicDepthBuffer&&Y.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Y.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,sn=!0,gi=!0)}if(B.isSkinnedMesh){Y.setOptional(L,B,"bindMatrix"),Y.setOptional(L,B,"bindMatrixInverse");let je=B.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Y.setValue(L,"boneTexture",je.boneTexture,I))}B.isBatchedMesh&&(Y.setOptional(L,B,"batchingTexture"),Y.setValue(L,"batchingTexture",B._matricesTexture,I),Y.setOptional(L,B,"batchingIdTexture"),Y.setValue(L,"batchingIdTexture",B._indirectTexture,I),Y.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Y.setValue(L,"batchingColorTexture",B._colorsTexture,I));let me=W.morphAttributes;if((me.position!==void 0||me.normal!==void 0||me.color!==void 0)&&Qt.update(B,W,Ln),(sn||Bt.receiveShadow!==B.receiveShadow)&&(Bt.receiveShadow=B.receiveShadow,Y.setValue(L,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(de.envMap.value=Ot,de.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(de.envMapIntensity.value=O.environmentIntensity),sn&&(Y.setValue(L,"toneMappingExposure",y.toneMappingExposure),Bt.needsLights&&Ke(de,gi),ut&&X.fog===!0&&_t.refreshFogUniforms(de,ut),_t.refreshMaterialUniforms(de,X,G,et,m.state.transmissionRenderTarget[T.id]),dr.upload(L,We(Bt),de,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(dr.upload(L,We(Bt),de,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Y.setValue(L,"center",B.center),Y.setValue(L,"modelViewMatrix",B.modelViewMatrix),Y.setValue(L,"normalMatrix",B.normalMatrix),Y.setValue(L,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let je=X.uniformsGroups;for(let $n=0,Jn=je.length;$n<Jn;$n++){let Zo=je[$n];k.update(Zo,Ln),k.bind(Zo,Ln)}}return Ln}function Ke(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function bi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,O,W){bt.get(T.texture).__webglTexture=O,bt.get(T.depthTexture).__webglTexture=W;let X=bt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let W=bt.get(T);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,W=0){R=T,S=O,A=W;let X=!0,B=null,ut=!1,it=!1;if(T){let Ot=bt.get(T);if(Ot.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Ot.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Ot.__hasExternalTextures)I.rebindTextures(T,bt.get(T.texture).__webglTexture,bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(Ot.__boundDepthTexture!==Ut){if(Ut!==null&&bt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let te=T.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(it=!0);let Zt=bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?B=Zt[O][W]:B=Zt[O],ut=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?B=bt.get(T).__webglMultisampledFramebuffer:Array.isArray(Zt)?B=Zt[W]:B=Zt,P.copy(T.viewport),z.copy(T.scissor),F=T.scissorTest}else P.copy(j).multiplyScalar(G).floor(),z.copy(vt).multiplyScalar(G).floor(),F=le;if(yt.bindFramebuffer(L.FRAMEBUFFER,B)&&X&&yt.drawBuffers(T,B),yt.viewport(P),yt.scissor(z),yt.setScissorTest(F),ut){let Ot=bt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ot.__webglTexture,W)}else if(it){let Ot=bt.get(T.texture),te=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.__webglTexture,W||0,te)}b=-1},this.readRenderTargetPixels=function(T,O,W,X,B,ut,it){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&it!==void 0&&(Ft=Ft[it]),Ft){yt.bindFramebuffer(L.FRAMEBUFFER,Ft);try{let Ot=T.texture,te=Ot.format,Zt=Ot.type;if(!Dt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&W>=0&&W<=T.height-B&&L.readPixels(O,W,X,B,zt.convert(te),zt.convert(Zt),ut)}finally{let Ot=R!==null?bt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,O,W,X,B,ut,it){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&it!==void 0&&(Ft=Ft[it]),Ft){let Ot=T.texture,te=Ot.format,Zt=Ot.type;if(!Dt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-X&&W>=0&&W<=T.height-B){yt.bindFramebuffer(L.FRAMEBUFFER,Ft);let Ut=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.bufferData(L.PIXEL_PACK_BUFFER,ut.byteLength,L.STREAM_READ),L.readPixels(O,W,X,B,zt.convert(te),zt.convert(Zt),0);let ue=R!==null?bt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,ue);let xe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await V0(L,xe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ut),L.deleteBuffer(Ut),L.deleteSync(xe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,W=0){T.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-W),B=Math.floor(T.image.width*X),ut=Math.floor(T.image.height*X),it=O!==null?O.x:0,Ft=O!==null?O.y:0;I.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,it,Ft,B,ut),yt.unbindTexture()},this.copyTextureToTexture=function(T,O,W=null,X=null,B=0){T.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,W=null);let ut,it,Ft,Ot,te,Zt,Ut,ue,xe,ye=T.isCompressedTexture?T.mipmaps[B]:T.image;W!==null?(ut=W.max.x-W.min.x,it=W.max.y-W.min.y,Ft=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,te=W.min.y,Zt=W.isBox3?W.min.z:0):(ut=ye.width,it=ye.height,Ft=ye.depth||1,Ot=0,te=0,Zt=0),X!==null?(Ut=X.x,ue=X.y,xe=X.z):(Ut=0,ue=0,xe=0);let Fe=zt.convert(O.format),fe=zt.convert(O.type),Bt;O.isData3DTexture?(I.setTexture3D(O,0),Bt=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Bt=L.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Bt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let bn=L.getParameter(L.UNPACK_ROW_LENGTH),_e=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ln=L.getParameter(L.UNPACK_SKIP_PIXELS),kn=L.getParameter(L.UNPACK_SKIP_ROWS),sn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ye.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,te),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Zt);let gi=T.isDataArrayTexture||T.isData3DTexture,Y=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let de=bt.get(T),me=bt.get(O),je=bt.get(de.__renderTarget),$n=bt.get(me.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,je.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Jn=0;Jn<Ft;Jn++)gi&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(T).__webglTexture,B,Zt+Jn),T.isDepthTexture?(Y&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(O).__webglTexture,B,xe+Jn),L.blitFramebuffer(Ot,te,ut,it,Ut,ue,ut,it,L.DEPTH_BUFFER_BIT,L.NEAREST)):Y?L.copyTexSubImage3D(Bt,B,Ut,ue,xe+Jn,Ot,te,ut,it):L.copyTexSubImage2D(Bt,B,Ut,ue,xe+Jn,Ot,te,ut,it);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Y?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Bt,B,Ut,ue,xe,ut,it,Ft,Fe,fe,ye.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Bt,B,Ut,ue,xe,ut,it,Ft,Fe,ye.data):L.texSubImage3D(Bt,B,Ut,ue,xe,ut,it,Ft,Fe,fe,ye):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Ut,ue,ut,it,Fe,fe,ye.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Ut,ue,ye.width,ye.height,Fe,ye.data):L.texSubImage2D(L.TEXTURE_2D,B,Ut,ue,ut,it,Fe,fe,ye);L.pixelStorei(L.UNPACK_ROW_LENGTH,bn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_e),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ln),L.pixelStorei(L.UNPACK_SKIP_ROWS,kn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,sn),B===0&&O.generateMipmaps&&L.generateMipmap(Bt),yt.unbindTexture()},this.copyTextureToTexture3D=function(T,O,W=null,X=null,B=0){return T.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,W,X,B)},this.initRenderTarget=function(T){bt.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,yt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Sr=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var bo=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var So=class extends ss{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Va=new D,Ga=new D,yd=new Ee,ro=new xo,ya=new yr,Pc=new D,_d=new D,Nh=class extends Xn{constructor(t=new Te,e=new So){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Va.fromBufferAttribute(e,s-1),Ga.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Va.distanceTo(Ga);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;yd.copy(s).invert(),ro.copy(t.ray).applyMatrix4(yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),_=h.getX(x+1),v=_a(this,t,ro,l,m,_);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=_a(this,t,ro,l,x,g);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=_a(this,t,ro,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=_a(this,t,ro,l,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _a(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Va.fromBufferAttribute(o,s),Ga.fromBufferAttribute(o,r),e.distanceSqToSegment(Va,Ga,Pc,_d)>n)return;Pc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Pc);if(!(l<t.near||l>t.far))return{distance:l,point:_d.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Md=new D,bd=new D,Wa=class extends Nh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Md.fromBufferAttribute(e,s),bd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Md.distanceTo(bd);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qa=class extends gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],o=[],a=new D,l=new Ee;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(on(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(on(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wo=class extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fh=class extends wo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ma=new D,Ic=new hu,Lc=new hu,Dc=new hu,rs=class extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),c=Ma);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ic.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,g),Lc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,g),Dc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Lc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Dc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function B_(i,t){let e=1-i;return e*e*t}function z_(i,t){return 2*(1-i)*i*t}function k_(i,t){return i*i*t}function ho(i,t,e,n){return B_(i,t)+z_(i,e)+k_(i,n)}function H_(i,t){let e=1-i;return e*e*e*t}function V_(i,t){let e=1-i;return 3*e*e*i*t}function G_(i,t){return 3*(1-i)*i*i*t}function W_(i,t){return i*i*i*t}function uo(i,t,e,n,s){return H_(i,t)+V_(i,e)+G_(i,n)+W_(i,s)}var Xa=class extends Qn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(t,s.x,r.x,o.x,a.x),uo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oh=class extends Qn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(t,s.x,r.x,o.x,a.x),uo(t,s.y,r.y,o.y,a.y),uo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends Qn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bh=class extends Qn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Qn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Qn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y),ho(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Sd(a,l.x,c.x,h.x,d.x),Sd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:Fh,CatmullRomCurve3:rs,CubicBezierCurve:Xa,CubicBezierCurve3:Oh,EllipseCurve:wo,LineCurve:Ya,LineCurve3:Bh,QuadraticBezierCurve:Za,QuadraticBezierCurve3:$a,SplineCurve:Ja}),zh=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ka[s.type]().fromJSON(s))}return this}},wr=class extends zh{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ya(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Za(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xa(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new wo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},os=class i extends Te{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=on(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,u=new lt,f=new D,p=new D,x=new D,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let v=n+_*h*s,y=Math.sin(v),E=Math.cos(v);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*y,d.y=t[S].y,d.z=t[S].x*E,o.push(d.x,d.y,d.z),u.x=_/e,u.y=S/(t.length-1),a.push(u.x,u.y);let A=l[3*S+0]*y,R=l[3*S+1],b=l[3*S+0]*E;c.push(A,R,b)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,E=y,S=y+t.length,A=y+t.length+1,R=y+1;r.push(E,S,R),r.push(A,R,S)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var as=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yi=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function _(){let y=new D,E=new D,S=0,A=(e-t)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,P=M*(e-t)+t;for(let z=0;z<=s;z++){let F=z/s,V=F*l+a,Z=Math.sin(V),H=Math.cos(V);E.x=P*Z,E.y=-M*n+g,E.z=P*H,d.push(E.x,E.y,E.z),y.set(Z,A,H).normalize(),u.push(y.x,y.y,y.z),f.push(F,1-M),b.push(p++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=x[b][R],P=x[b+1][R],z=x[b+1][R+1],F=x[b][R+1];(t>0||b!==0)&&(h.push(M,P,F),S+=3),(e>0||b!==r-1)&&(h.push(P,z,F),S+=3)}c.addGroup(m,S,0),m+=S}function v(y){let E=p,S=new lt,A=new D,R=0,b=y===!0?t:e,M=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),p++;let P=p;for(let z=0;z<=s;z++){let V=z/s*l+a,Z=Math.cos(V),H=Math.sin(V);A.x=b*H,A.y=g*M,A.z=b*Z,d.push(A.x,A.y,A.z),u.push(0,M,0),S.x=Z*.5+.5,S.y=H*.5*M+.5,f.push(S.x,S.y),p++}for(let z=0;z<s;z++){let F=E+z,V=P+z;y===!0?h.push(V,V+1,F):h.push(V+1,V,F),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kh=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new D,y=new D,E=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],v),f(e[S+1],y),f(e[S+2],E),l(v,y,E,_)}function l(_,v,y,E){let S=E+1,A=[];for(let R=0;R<=S;R++){A[R]=[];let b=_.clone().lerp(y,R/S),M=v.clone().lerp(y,R/S),P=S-R;for(let z=0;z<=P;z++)z===0&&R===S?A[R][z]=b:A[R][z]=b.clone().lerp(M,z/P)}for(let R=0;R<S;R++)for(let b=0;b<2*(S-R)-1;b++){let M=Math.floor(b/2);b%2===0?(u(A[R][M+1]),u(A[R+1][M]),u(A[R][M])):(u(A[R][M+1]),u(A[R+1][M+1]),u(A[R+1][M]))}}function c(_){let v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new D;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=g(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(y,1-E)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],E=o[_+4],S=Math.max(v,y,E),A=Math.min(v,y,E);S>.9&&A<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let _=new D,v=new D,y=new D,E=new D,S=new lt,A=new lt,R=new lt;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),E.copy(_).add(v).add(y).divideScalar(3);let P=g(E);x(S,M+0,_,P),x(A,M+2,v,P),x(R,M+4,y,P)}}function x(_,v,y,E){E<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Eo=class extends wr{constructor(t){super(t),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wr().fromJSON(s))}return this}},q_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ep(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=J_(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)d=i[p],u=i[p+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return To(r,o,e,a,l,f,0),o}};function ep(i,t,e,n,s){let r,o;if(s===a1(i,t,e,n)>0)for(r=t;r<e;r+=n)o=wd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=wd(r,i[r],i[r+1],o);return o&&al(o,o.next)&&(Ro(o),o=o.next),o}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(al(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function To(i,t,e,n,s,r,o){if(!i)return;!o&&r&&e1(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Y_(i,n,s,r):X_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Z_(Rs(i),t,e),To(i,t,e,n,s,r,2)):o===2&&$_(i,t,e,n,s,r):To(Rs(i),t,e,n,s,r,1);break}}}function X_(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&cr(s,a,r,l,o,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Y_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=Hh(f,p,t,e,n),_=Hh(x,g,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&cr(a,h,l,d,c,u,v.x,v.y)&&Ve(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&cr(a,h,l,d,c,u,y.x,y.y)&&Ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&cr(a,h,l,d,c,u,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&cr(a,h,l,d,c,u,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Z_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!al(s,r)&&np(s,n,n.next,r)&&Ao(s,r)&&Ao(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ro(n),Ro(n.next),n=i=r),n=n.next}while(n!==i);return Rs(n)}function $_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s1(o,a)){let l=ip(o,a);o=Rs(o,o.next),l=Rs(l,l.next),To(o,t,e,n,s,r,0),To(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function J_(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ep(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(i1(c));for(s.sort(K_),r=0;r<s.length;r++)e=j_(s[r],e);return e}function K_(i,t){return i.x-t.x}function j_(i,t){let e=Q_(i,t);if(!e)return t;let n=ip(e,i);return Rs(n,n.next),Rs(e,e.next)}function Q_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&cr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ao(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&t1(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function t1(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function e1(i,t,e,n){let s=i;do s.z===0&&(s.z=Hh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n1(s)}function n1(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Hh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function i1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function s1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!r1(i,t)&&(Ao(i,t)&&Ao(t,i)&&o1(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||al(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function al(i,t){return i.x===t.x&&i.y===t.y}function np(i,t,e,n){let s=Sa(Ve(i,t,e)),r=Sa(Ve(i,t,n)),o=Sa(Ve(e,n,i)),a=Sa(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&ba(i,e,t)||r===0&&ba(i,n,t)||o===0&&ba(e,i,n)||a===0&&ba(e,t,n))}function ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sa(i){return i>0?1:i<0?-1:0}function r1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&np(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ao(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function o1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ip(i,t){let e=new Vh(i.i,i.x,i.y),n=new Vh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(i,t,e,n){let s=new Vh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function a1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fo=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ed(t),Td(n,t);let o=t.length;e.forEach(Ed);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Td(n,e[l]);let a=q_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ed(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ja=class i extends Te{constructor(t=new Eo([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:l1,v,y=!1,E,S,A,R;m&&(v=m.getSpacedPoints(h),y=!0,u=!1,E=m.computeFrenetFrames(h,!1),S=new D,A=new D,R=new D),u||(g=0,f=0,p=0,x=0);let b=a.extractPoints(c),M=b.shape,P=b.holes;if(!fo.isClockWise(M)){M=M.reverse();for(let ct=0,pt=P.length;ct<pt;ct++){let L=P[ct];fo.isClockWise(L)&&(P[ct]=L.reverse())}}let F=fo.triangulateShape(M,P),V=M;for(let ct=0,pt=P.length;ct<pt;ct++){let L=P[ct];M=M.concat(L)}function Z(ct,pt,L){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(pt,L)}let H=M.length,et=F.length;function G(ct,pt,L){let Ht,mt,Dt,yt=ct.x-pt.x,$t=ct.y-pt.y,bt=L.x-ct.x,I=L.y-ct.y,w=yt*yt+$t*$t,q=yt*I-$t*bt;if(Math.abs(q)>Number.EPSILON){let nt=Math.sqrt(w),ft=Math.sqrt(bt*bt+I*I),tt=pt.x-$t/nt,It=pt.y+yt/nt,_t=L.x-I/ft,Nt=L.y+bt/ft,se=((_t-tt)*I-(Nt-It)*bt)/(yt*I-$t*bt);Ht=tt+yt*se-ct.x,mt=It+$t*se-ct.y;let gt=Ht*Ht+mt*mt;if(gt<=2)return new lt(Ht,mt);Dt=Math.sqrt(gt/2)}else{let nt=!1;yt>Number.EPSILON?bt>Number.EPSILON&&(nt=!0):yt<-Number.EPSILON?bt<-Number.EPSILON&&(nt=!0):Math.sign($t)===Math.sign(I)&&(nt=!0),nt?(Ht=-$t,mt=yt,Dt=Math.sqrt(w)):(Ht=yt,mt=$t,Dt=Math.sqrt(w/2))}return new lt(Ht/Dt,mt/Dt)}let N=[];for(let ct=0,pt=V.length,L=pt-1,Ht=ct+1;ct<pt;ct++,L++,Ht++)L===pt&&(L=0),Ht===pt&&(Ht=0),N[ct]=G(V[ct],V[L],V[Ht]);let J=[],j,vt=N.concat();for(let ct=0,pt=P.length;ct<pt;ct++){let L=P[ct];j=[];for(let Ht=0,mt=L.length,Dt=mt-1,yt=Ht+1;Ht<mt;Ht++,Dt++,yt++)Dt===mt&&(Dt=0),yt===mt&&(yt=0),j[Ht]=G(L[Ht],L[Dt],L[yt]);J.push(j),vt=vt.concat(j)}for(let ct=0;ct<g;ct++){let pt=ct/g,L=f*Math.cos(pt*Math.PI/2),Ht=p*Math.sin(pt*Math.PI/2)+x;for(let mt=0,Dt=V.length;mt<Dt;mt++){let yt=Z(V[mt],N[mt],Ht);ot(yt.x,yt.y,-L)}for(let mt=0,Dt=P.length;mt<Dt;mt++){let yt=P[mt];j=J[mt];for(let $t=0,bt=yt.length;$t<bt;$t++){let I=Z(yt[$t],j[$t],Ht);ot(I.x,I.y,-L)}}}let le=p+x;for(let ct=0;ct<H;ct++){let pt=u?Z(M[ct],vt[ct],le):M[ct];y?(A.copy(E.normals[0]).multiplyScalar(pt.x),S.copy(E.binormals[0]).multiplyScalar(pt.y),R.copy(v[0]).add(A).add(S),ot(R.x,R.y,R.z)):ot(pt.x,pt.y,0)}for(let ct=1;ct<=h;ct++)for(let pt=0;pt<H;pt++){let L=u?Z(M[pt],vt[pt],le):M[pt];y?(A.copy(E.normals[ct]).multiplyScalar(L.x),S.copy(E.binormals[ct]).multiplyScalar(L.y),R.copy(v[ct]).add(A).add(S),ot(R.x,R.y,R.z)):ot(L.x,L.y,d/h*ct)}for(let ct=g-1;ct>=0;ct--){let pt=ct/g,L=f*Math.cos(pt*Math.PI/2),Ht=p*Math.sin(pt*Math.PI/2)+x;for(let mt=0,Dt=V.length;mt<Dt;mt++){let yt=Z(V[mt],N[mt],Ht);ot(yt.x,yt.y,d+L)}for(let mt=0,Dt=P.length;mt<Dt;mt++){let yt=P[mt];j=J[mt];for(let $t=0,bt=yt.length;$t<bt;$t++){let I=Z(yt[$t],j[$t],Ht);y?ot(I.x,I.y+v[h-1].y,v[h-1].x+L):ot(I.x,I.y,d+L)}}}Q(),dt();function Q(){let ct=s.length/3;if(u){let pt=0,L=H*pt;for(let Ht=0;Ht<et;Ht++){let mt=F[Ht];Gt(mt[2]+L,mt[1]+L,mt[0]+L)}pt=h+g*2,L=H*pt;for(let Ht=0;Ht<et;Ht++){let mt=F[Ht];Gt(mt[0]+L,mt[1]+L,mt[2]+L)}}else{for(let pt=0;pt<et;pt++){let L=F[pt];Gt(L[2],L[1],L[0])}for(let pt=0;pt<et;pt++){let L=F[pt];Gt(L[0]+H*h,L[1]+H*h,L[2]+H*h)}}n.addGroup(ct,s.length/3-ct,0)}function dt(){let ct=s.length/3,pt=0;Mt(V,pt),pt+=V.length;for(let L=0,Ht=P.length;L<Ht;L++){let mt=P[L];Mt(mt,pt),pt+=mt.length}n.addGroup(ct,s.length/3-ct,1)}function Mt(ct,pt){let L=ct.length;for(;--L>=0;){let Ht=L,mt=L-1;mt<0&&(mt=ct.length-1);for(let Dt=0,yt=h+g*2;Dt<yt;Dt++){let $t=H*Dt,bt=H*(Dt+1),I=pt+Ht+$t,w=pt+mt+$t,q=pt+mt+bt,nt=pt+Ht+bt;Vt(I,w,q,nt)}}}function ot(ct,pt,L){l.push(ct),l.push(pt),l.push(L)}function Gt(ct,pt,L){Wt(ct),Wt(pt),Wt(L);let Ht=s.length/3,mt=_.generateTopUV(n,s,Ht-3,Ht-2,Ht-1);ee(mt[0]),ee(mt[1]),ee(mt[2])}function Vt(ct,pt,L,Ht){Wt(ct),Wt(pt),Wt(Ht),Wt(pt),Wt(L),Wt(Ht);let mt=s.length/3,Dt=_.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);ee(Dt[0]),ee(Dt[1]),ee(Dt[3]),ee(Dt[1]),ee(Dt[2]),ee(Dt[3])}function Wt(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function ee(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return c1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ka[s.type]().fromJSON(s)),new i(n,t.options)}},l1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-d),new lt(u,1-p),new lt(x,1-m)]:[new lt(a,1-l),new lt(h,1-d),new lt(f,1-p),new lt(g,1-m)]}};function c1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qa=class i extends kh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var tl=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,d=new D,u=new D;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,_=(s+1)*f+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Er=class i extends Te{constructor(t=new $a(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new lt,h=new D,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),_(),m()}function g(v){h=t.getPointAt(v/e,h);let y=o.normals[v],E=o.binormals[v];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,R=Math.sin(A),b=-Math.cos(A);l.x=b*y.x+R*E.x,l.y=b*y.y+R*E.y,l.z=b*y.z+R*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let E=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),A=(s+1)*v+y,R=(s+1)*(v-1)+y;p.push(E,S,R),p.push(S,A,R)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ke=class extends ss{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qd,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vn=class extends ke{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function wa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function h1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gh=class extends Tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sf,endingEnd:Sf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wf:r=t,a=2*e-n;break;case Ef:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wf:o=t,l=2*n-e;break;case Ef:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[c+E]+v*o[l+E]+y*o[d+E];return r}},Wh=class extends Tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},qh=class extends Tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case xh:e=this.InterpolantFactoryMethodLinear;break;case ec:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return xh;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&h1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=xh;var Cs=class extends ci{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ia;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends ci{};Xh.prototype.ValueTypeName="color";var Yh=class extends ci{};Yh.prototype.ValueTypeName="number";var Zh=class extends Tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},el=class extends ci{InterpolantFactoryMethodLinear(t){return new Zh(this.times,this.values,this.getValueSize(),t)}};el.prototype.ValueTypeName="quaternion";el.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ci{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ia;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var $h=class extends ci{};$h.prototype.ValueTypeName="vector";var Jh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},u1=new Jh,Kh=class{constructor(t){this.manager=t!==void 0?t:u1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kh.DEFAULT_MATERIAL_NAME="__DEFAULT";var jh=class extends Xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Uc=new Ee,Ad=new D,Rd=new D,Qh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rd),e.updateMatrixWorld(),Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cd=new Ee,oo=new D,Nc=new D,tu=class extends Qh{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),oo.setFromMatrixPosition(t.matrixWorld),n.position.copy(oo),Nc.copy(n.position),Nc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nc),n.updateMatrixWorld(),s.makeTranslation(-oo.x,-oo.y,-oo.z),Cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd)}},Ar=class extends jh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var nl=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var uu="\\[\\]\\.:\\/",f1=new RegExp("["+uu+"]","g"),fu="[^"+uu+"]",d1="[^"+uu.replace("\\.","")+"]",p1=/((?:WC+[\/:])*)/.source.replace("WC",fu),m1=/(WCOD+)?/.source.replace("WCOD",d1),g1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),x1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),v1=new RegExp("^"+p1+m1+g1+x1+"$"),y1=["material","materials","bones","map"],eu=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(f1,"")}static parseTrackName(t){let e=v1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=eu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hb=new Float32Array(1);var Pd=new Ee,il=class{constructor(t,e,n=0,s=1/0){this.ray=new xo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(t,e=!0,n=[]){return nu(t,this,n,e),n.sort(Id),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)nu(t[s],this,n,e);return n.sort(Id),n}};function Id(i,t){return i.distance-t.distance}function nu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nu(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ct=5.5,At=8.8,jt=2.3,sp=At-2.35,_1=At-1.05,rp=2*(Ct+jt),Lr=rp,Dr=At+jt,ui={left:{x:0,y:0,w:jt,h:At},front:{x:jt,y:0,w:Ct,h:At},right:{x:jt+Ct,y:0,w:jt,h:At},back:{x:2*jt+Ct,y:0,w:Ct,h:At},top:{x:jt,y:At,w:Ct,h:jt},bottom:{x:2*jt+Ct,y:At,w:Ct,h:jt}},Io=i=>sp+(_1-sp)*Math.min(1,Math.max(0,(jt/2-i)/jt)),du=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Co=(i=0,t=.09,e=!1)=>gu(Ct,jt,i,t,e);function gu(i,t,e,n,s,r=5){let o=2*(i+t),a=i/2-e,l=t/2-e,c=Math.max(.02,n-e),h=[],d=(g,m,_,v,y,E,S,A,R)=>{for(let b=0;b<=R;b++){let M=b/R;h.push({x:g+(_-g)*M,z:m+(v-m)*M,nx:y,nz:E,u:S+(A-S)*M})}},u=(g,m,_,v)=>{for(let y=1;y<r;y++){let E=_+Math.PI/2*(y/r),S=Math.cos(E),A=Math.sin(E);h.push({x:g+S*c,z:m+A*c,nx:S,nz:A,u:v-n+2*n*(y/r)})}},f=s?60:1,p=s?24:1;d(-a,-l+c,-a,l-c,-1,0,n,t-n,p);let x=(g,m,_,v,y)=>{let E=Math.atan2(_[1],_[0]),S=Math.atan2(v[1],v[0]);for(;S-E>Math.PI;)S-=2*Math.PI;for(;S-E<-Math.PI;)S+=2*Math.PI;for(let A=1;A<r;A++){let R=A/r,b=E+(S-E)*R,M=Math.cos(b),P=Math.sin(b);h.push({x:g+M*c,z:m+P*c,nx:M,nz:P,u:y-n+2*n*R})}};return x(-a+c,l-c,[-1,0],[0,1],t),d(-a+c,l,a-c,l,0,1,t+n,t+i-n,f),x(a-c,l-c,[0,1],[1,0],t+i),d(a,l-c,a,-l+c,1,0,t+i+n,2*t+i-n,p),x(a-c,-l+c,[1,0],[0,-1],2*t+i),d(a-c,-l,-a+c,-l,0,-1,2*t+i+n,o-n,f),x(-a+c,-l+c,[0,-1],[-1,0],o),h.push({x:-a,z:-l+c,nx:-1,nz:0,u:o+n}),h}var Us=class{constructor(){this.p=[],this.n=[],this.uv=[],this.t=[],this.c=[],this.e=[],this.i=[]}v(t,e,n,s,r,o,a,l,c,h,d,u=1,f=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.uv.push(a,l),this.t.push(c,h,d),this.c.push(u,u,u),this.e.push(f),this.p.length/3-1}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}tri(t,e,n){this.i.push(t,e,n)}build(){let t=new Te;return t.setAttribute("position",new Xt(this.p,3)),t.setAttribute("normal",new Xt(this.n,3)),t.setAttribute("uv",new Xt(this.uv,2)),t.setAttribute("aT",new Xt(this.t,3)),t.setAttribute("color",new Xt(this.c,3)),this.e.some(Boolean)&&t.setAttribute("aE",new Xt(this.e,1)),t.setIndex(this.i),t}},Ds=(i,t)=>[i/Lr,1-t/Dr];function Bi({inset:i=0,y0:t,y1:e,capTop:n=!1,capBottom:s=!1,inside:r=!1,fine:o=!1,shade:a=null,skip:l=null,bevel:c=.07,rows:h=0}){let d=new Us,u=Co(i,.09,o),f=r?-1:1,p=[],x=E=>s?t(E)+c:t(E),g=E=>n?e(E)-c:e(E),m=E=>u.map(S=>{let A=E(S),[R,b]=Ds(S.u,At-A),M=a?a(S,A):1;return d.v(S.x,A,S.z,S.nx*f,0,S.nz*f,R,b,S.nz,0,-S.nx,M)}),_=h||(a?6:1);for(let E=0;E<=_;E++)p.push(m(S=>x(S)+(g(S)-x(S))*(E/_)));let v=(E,S)=>{for(let A=0;A+1<u.length;A++)l&&l(u[A],u[A+1])||(r?d.quad(E[A],S[A],S[A+1],E[A+1]):d.quad(E[A],E[A+1],S[A+1],S[A]))};for(let E=0;E<p.length-1;E++)v(p[E],p[E+1]);let y=E=>{let S=E?1:-1,A=E?At-0:0,R=E?e(u[0]):t(u[0]),b=null,M=4;for(let H=0;H<=M;H++){let et=Math.PI/2*(H/M),G=c*(1-Math.cos(et)),N=R-S*c*(1-Math.sin(et)),J=u.map(j=>{let[vt,le]=Ds(j.u,At-N),Q=[j.nx*Math.cos(et),S*Math.sin(et),j.nz*Math.cos(et)];return d.v(j.x-j.nx*G,N,j.z-j.nz*G,Q[0]*f,Q[1]*f,Q[2]*f,vt,le,j.nz,0,-j.nx)});b&&(E?v(b,J):v(J,b)),b=J}let P=E?ui.top:ui.bottom,z=u.map(H=>{let et=H.x-H.nx*c,G=H.z-H.nz*c,[N,J]=Ds(P.x+et+Ct/2,P.y+(E?G+jt/2:jt/2-G));return d.v(et,R,G,0,S*f,0,N,J,1,0,0)}),[F,V]=Ds(P.x+Ct/2,P.y+jt/2),Z=d.v(0,R,0,0,S*f,0,F,V,1,0,0);for(let H=0;H+1<z.length;H++)E!==r?d.tri(Z,z[H],z[H+1]):d.tri(Z,z[H+1],z[H])};return n&&y(!0),s&&y(!1),d.build()}var ll=[0,.02,.045,.08,.125,.18,.25],Po=.05,M1=.085,pu=i=>Po*Math.max(0,1-i/.25)**2,mu=i=>.3*Math.max(0,1-i/.06);function b1(){let i=Ct/2,t=jt/2,e=M1,n=[],s=9,r=[[[-1,0],[0,1],jt,0],[[0,1],[1,0],Ct,jt],[[1,0],[0,-1],jt,jt+Ct],[[0,-1],[-1,0],Ct,2*jt+Ct]],o=(l,c,h,d,u,f,p,x)=>n.push({x:l,z:c,bx:h[0]*Math.cos(f)+d[0]*Math.sin(f),bz:h[1]*Math.cos(f)+d[1]*Math.sin(f),nx:h[0]*Math.cos(u)+d[0]*Math.sin(u),nz:h[1]*Math.cos(u)+d[1]*Math.sin(u),u:p,e:x});for(let[l,c,h,d]of r){let u=l[0]*(l[0]?i:0)-c[0]*(h/2),f=l[1]*(l[1]?t:0)-c[1]*(h/2),p=h-2*e;for(let m of[...ll,p/2,...[...ll].reverse().map(_=>p-_)]){let _=Math.min(m,p-m),v=m<p/2?-1:1;o(u+c[0]*(e+m),f+c[1]*(e+m),l,c,v*pu(_),0,d+e+m,mu(_))}let x=u+c[0]*(h-e)-l[0]*e,g=f+c[1]*(h-e)-l[1]*e;for(let m=1;m<s;m++){let _=m/s,v=Math.PI/2*_;o(x+e*(l[0]*Math.cos(v)+c[0]*Math.sin(v)),g+e*(l[1]*Math.cos(v)+c[1]*Math.sin(v)),l,c,Po+(Math.PI/2-2*Po)*_,v,d+h-e+2*e*_,.3+.7*Math.sin(Math.PI*_))}}let a=n[0];return n.push({...a,u:rp+e}),n}function xu({y0:i,y1:t,top:e=!1}){let n=new Us,s=b1(),r=.07,o=e?1:-1,a=e?t:i,l=e?i:t,c=a(s[0]),h=[],d=(_,v,y,E,S,A,R,b,M)=>n.v(v,y,E,_.nx*Math.cos(S),o*Math.sin(S),_.nz*Math.cos(S),A,R,_.nz,0,-_.nx,b,M),u=(_,v,y,E,S=0)=>s.map(A=>d(A,A.x-A.bx*S,_(A),A.z-A.bz*S,v,...Ds(A.u,At-_(A)),y,Math.max(A.e,E)));for(let[_,v]of[[0,.1],[.008,.3],[.02,.74],[.045,.94],[.09,1]])h.push(u(y=>l(y)+o*_,0,v,0));for(let _ of[...ll].reverse())h.push(u(()=>c-o*(r+_),pu(_),1,mu(_)));for(let _=1;_<=8;_++){let v=_/8,y=Math.PI/2*v;h.push(u(()=>c-o*r*(1-Math.sin(y)),Po+(Math.PI/2-2*Po)*v,1,.3+.7*Math.sin(Math.PI*v),r*(1-Math.cos(y))))}let f=(_,v)=>{for(let y=0;y+1<s.length;y++)e?n.quad(_[y],_[y+1],v[y+1],v[y]):n.quad(_[y],v[y],v[y+1],_[y+1])};for(let _=0;_+1<h.length;_++)f(h[_],h[_+1]);let p=e?ui.top:ui.bottom,x=_=>s.map(v=>{let y=r+_,E=Math.max(-Ct/2+y,Math.min(Ct/2-y,v.x)),S=Math.max(-jt/2+y,Math.min(jt/2-y,v.z)),A=_?{...v,nx:v.nx,nz:v.nz}:v;return d(A,E,c,S,Math.PI/2-pu(_),...Ds(p.x+E+Ct/2,p.y+(e?S+jt/2:jt/2-S)),1,mu(_))}),g=null;for(let _ of ll){let v=x(_);g&&f(g,v),g=v}let m=n.v(0,c,0,0,o,0,...Ds(p.x+Ct/2,p.y+jt/2),1,0,0);for(let _=0;_+1<g.length;_++)e?n.tri(m,g[_],g[_+1]):n.tri(m,g[_+1],g[_]);return n.build()}function cl({a:i,b:t,y:e,up:n=!0,fine:s=!1,skip:r=null}){let o=new Us,a=Co(i,.09,s),l=Co(t,.09,s),c=n?1:-1,h=a.map(u=>o.v(u.x,e(u),u.z,0,c,0,0,0,1,0,0)),d=l.map((u,f)=>o.v(u.x,e(a[f]),u.z,0,c,0,0,0,1,0,0));for(let u=0;u+1<a.length;u++)r&&r(a[u],a[u+1])||(n?o.quad(h[u],h[u+1],d[u+1],d[u]):o.quad(h[u],d[u],d[u+1],h[u+1]));return o.build()}var op=(i,t)=>i.nz<-.5&&t.nz<-.5,hl=i=>i.nz>.5?At-.78-1.02*(1-du(1.72,2.3,Math.abs(i.x))):Math.abs(i.nx)>.5?At-.78-.5*du(.2,-1.1,i.z):At-.78,S1=i=>.035*Math.sin(i*23.1)+.025*Math.sin(i*61.7+1.3)+.018*Math.sin(i*139.3),vu=i=>{let t=i.nz>.5?At-2:i.nz<-.5?At-.42:At-2+1.5*du(.95,-.1,i.z);return Math.min(At-.32,t+(i.nz<-.5?0:S1(i.u)))};function ap(i,t,e){return Bi({inset:e,y0:()=>i-t/2,y1:()=>i+t/2,fine:!0})}function lp(i){let t=String(i).padStart(7,"0").slice(0,7).split("").map(Number),e=t.reduce((r,o,a)=>r+o*(a%2?1:3),0);t.push((10-e%10)%10);let n=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],s=n.map(r=>r.replace(/./g,o=>o==="0"?"1":"0"));return{digits:t.join(""),bits:"101"+t.slice(0,4).map(r=>n[r]).join("")+"01010"+t.slice(4).map(r=>s[r]).join("")+"101"}}var w1=[{n:16,data:12,ecc:12},{n:18,data:18,ecc:14},{n:20,data:22,ecc:18}];function cp(i){let t=[];for(let _=0;_<i.length;_++)/\d/.test(i[_])&&/\d/.test(i[_+1]||"")?(t.push(130+ +i.substr(_,2)),_++):t.push(i.charCodeAt(_)+1);let e=w1.find(_=>_.data>=t.length);if(!e)return null;for(t.length<e.data&&t.push(129);t.length<e.data;){let _=t.length+1,v=149*_%253+1,y=129+v;t.push(y<=254?y:y-254)}let n=[],s=[];for(let _=0,v=1;_<255;_++)n[_]=v,s[v]=_,v<<=1,v&256&&(v^=301);let r=(_,v)=>_&&v?n[(s[_]+s[v])%255]:0,o=[1];for(let _=1;_<=e.ecc;_++){let v=Array(o.length+1).fill(0);o.forEach((y,E)=>{v[E]^=y,v[E+1]^=r(y,n[_])}),o=v}let a=Array(e.ecc).fill(0);for(let _ of t){let v=_^a.shift();a.push(0);for(let y=0;y<e.ecc;y++)a[y]^=r(o[y+1],v)}let l=t.concat(a),c=e.n-2,h=Array.from({length:c},()=>Array(c).fill(null)),d=(_,v,y,E)=>{_<0&&(_+=c,v+=4-(c+4)%8),v<0&&(v+=c,_+=4-(c+4)%8),h[_][v]=l[y]>>7-E&1},u=(_,v,y)=>[[-2,-2],[-2,-1],[-1,-2],[-1,-1],[-1,0],[0,-2],[0,-1],[0,0]].forEach(([E,S],A)=>d(_+E,v+S,y,A)),f=(_,v)=>_.forEach(([y,E],S)=>d(y,E,v,S)),p=4,x=0,g=0;do{p===c&&x===0&&f([[c-1,0],[c-1,1],[c-1,2],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),p===c-2&&x===0&&c%4&&f([[c-3,0],[c-2,0],[c-1,0],[0,c-4],[0,c-3],[0,c-2],[0,c-1],[1,c-1]],g++),p===c-2&&x===0&&c%8===4&&f([[c-3,0],[c-2,0],[c-1,0],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),p===c+4&&x===2&&!(c%8)&&f([[c-1,0],[c-1,c-1],[0,c-3],[0,c-2],[0,c-1],[1,c-3],[1,c-2],[1,c-1]],g++);do p<c&&x>=0&&h[p][x]===null&&u(p,x,g++),p-=2,x+=2;while(p>=0&&x<c);p+=1,x+=3;do p>=0&&x<c&&h[p][x]===null&&u(p,x,g++),p+=2,x-=2;while(p<c&&x>=0);p+=3,x+=1}while(p<c||x<c);h[c-1][c-1]===null&&(h[c-1][c-1]=h[c-2][c-2]=1,h[c-1][c-2]=h[c-2][c-1]=0);let m=e.n;return Array.from({length:m},(_,v)=>Array.from({length:m},(y,E)=>E===0||v===m-1?1:v===0?E%2?0:1:E===m-1?v%2?1:0:h[v-1][E-1]))}var ul=4.4,$b=Math.sqrt(Ct*At*100/4831.75),Ur=.03528,Lo='"Gothic","Hiragino Kaku Gothic ProN",sans-serif',fl='"Title","Times New Roman",serif',yu='"Code",monospace',hp='"Num","Futura",sans-serif',Nr=["\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5468\u308A\u306E|\u4EBA\u306E|\u5065\u5EB7\u306B|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u5065\u5EB7\u5897\u9032\u6CD5\u3067|\u7981\u3058\u3089\u308C\u3066\u3044\u308B|\u5834\u6240\u3067\u306F|\u55AB\u7159\u3067\u304D\u307E\u305B\u3093\u3002","\u671B\u307E\u306A\u3044|\u53D7\u52D5\u55AB\u7159\u304C|\u751F\u3058\u306A\u3044\u3088\u3046\u3001|\u5C4B\u5916\u3084|\u5BB6\u5EAD\u3067\u3082|\u5468\u56F2\u306E|\u72B6\u6CC1\u306B|\u914D\u616E\u3059\u308B\u3053\u3068\u304C\u3001|\u5065\u5EB7\u5897\u9032\u6CD5\u4E0A\u3001|\u7FA9\u52D9\u4ED8\u3051\u3089\u308C\u3066|\u3044\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u3042\u306A\u305F\u3060\u3051\u3067\u306A\u304F\u3001|\u5468\u308A\u306E\u4EBA\u304C|\u80BA\u304C\u3093\u3001|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3001|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3082|\u9AD8\u3081\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5B50\u4F9B\u306E|\u5065\u5EB7\u306B\u3082|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u305F\u3070\u3053\u306E|\u8AA4\u98F2\u3092|\u9632\u3050\u305F\u3081\u3001|\u4E73\u5E7C\u5150\u306E|\u624B\u304C|\u5C4A\u304B\u306A\u3044|\u6240\u306B|\u4FDD\u7BA1\u30FB\u5EC3\u68C4\u3092\u3002","\u598A\u5A20\u4E2D\u306E|\u55AB\u7159\u306F\u3001|\u80CE\u5150\u306E|\u767A\u80B2\u4E0D\u5168\u306E|\u307B\u304B\u3001|\u65E9\u7523\u3084|\u51FA\u751F\u4F53\u91CD\u306E|\u6E1B\u5C11\u3001|\u4E73\u5E7C\u5150|\u7A81\u7136\u6B7B|\u75C7\u5019\u7FA4\u306E|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],Fr=["\u55AB\u7159\u306F\u3001|\u69D8\u3005\u306A|\u75BE\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u3001|\u3042\u306A\u305F\u306E|\u5065\u5EB7\u5BFF\u547D\u3092|\u77ED\u304F\u3059\u308B|\u304A\u305D\u308C\u304C|\u3042\u308A\u307E\u3059\u3002|\u30CB\u30B3\u30C1\u30F3\u306B\u306F|\u4F9D\u5B58\u6027\u304C|\u3042\u308A\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u80BA\u304C\u3093\u3092|\u306F\u3058\u3081\u3001|\u3042\u306A\u305F\u304C|\u69D8\u3005\u306A|\u304C\u3093\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u52D5\u8108\u786C\u5316\u3084|\u8840\u6813\u5F62\u6210\u50BE\u5411\u3092|\u5F37\u3081\u3001|\u3042\u306A\u305F\u304C|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3084|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u80BA\u6C17\u816B\u306A\u3069|\u6162\u6027\u9589\u585E\u6027|\u80BA\u75BE\u60A3|\uFF08\uFF23\uFF2F\uFF30\uFF24\uFF09\u306B|\u306A\u308A\u3001|\u547C\u5438\u56F0\u96E3\u3068\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u6B6F\u5468\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],Or="20\u6B73\u672A\u6E80\u306E|\u8005\u306E|\u55AB\u7159\u306F\u3001|\u6CD5\u5F8B\u3067|\u7981\u3058\u3089\u308C\u3066|\u3044\u307E\u3059\u3002",E1=["\u30CB\u30B3\u30C1\u30F3\u30FB\u30BF\u30FC\u30EB\u306E","\u6442\u53D6\u91CF\u306F\u3001\u5438\u3044\u65B9\u306B\u3088\u308A","\u88FD\u54C1\u306B\u8868\u793A\u3055\u308C\u305F","\u5024\u3068\u306F\u7570\u306A\u308A\u307E\u3059\u3002"],Be=(i,t)=>{let e=document.createElement("canvas");return e.width=Math.round(i),e.height=Math.round(t),e},T1=i=>{let t=parseInt(i.slice(1),16),e=n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return .2126*e(t>>16)+.7152*e(t>>8&255)+.0722*e(t&255)},Uo=i=>T1(i)>.2?"#0b0b0d":"#ffffff",_u={gold:"#ff0000",silver:"#00ff00",holo:"#0000ff",none:"#000000",emboss:"#000000"},Do=class{constructor(t,e=null){this.S=t,this.only=e;let n=(e?ui[e].w:Lr)*t,s=(e?ui[e].h:Dr)*t;this.color=Be(n,s),this.foil=Be(n,s),this.relief=Be(n/2,s/2)}close(){for(let t of[this.color,this.foil,this.relief])t.width=t.height=0}panel(t,e){if(this.only&&this.only!==t)return;let n=ui[t],s=this.S,r=this.only?n.x:0,o=this.only?n.y:0;for(let[a,l,c]of[["color",this.color,s],["foil",this.foil,s],["relief",this.relief,s/2]]){let h=l.getContext("2d");h.save(),h.setTransform(c,0,0,c,(n.x-r)*c,(n.y-o)*c),h.beginPath(),h.rect(0,0,n.w,n.h),h.clip(),h.imageSmoothingQuality="high",e(h,a,n),h.restore()}}stamp(t,e,n){let s=n.img.width*n.k*(n.kx||1),r=n.img.height*n.k,o=n.x-s/2,a=n.y-r/2;if(e==="color"){n.fx!=="emboss"&&t.drawImage(n.img,o,a,s,r);return}if(e==="relief"){if(n.fx!=="emboss")return;t.drawImage(this.tint(n,"#ff0000"),o,a,s,r);return}n.fx!=="emboss"&&t.drawImage(n.plate&&n.fx==="auto"?n.plate:n.edgePlate&&n.fx!=="none"?n.edgePlate:this.tint(n,_u[n.fx]||"#000"),o,a,s,r)}tint(t,e){let n=e;if(t.cache||={},t.cache[n])return t.cache[n];let s=Math.min(1,1e3/t.img.width),r=Be(t.img.width*s,t.img.height*s),o=r.getContext("2d");return o.drawImage(t.img,0,0,r.width,r.height),o.globalCompositeOperation="source-in",o.fillStyle=e,o.fillRect(0,0,r.width,r.height),t.cache={[n]:r},r}draw(t,e,n){let s=t.base,r=e.ink?.(t)||Uo(s),o=e.title||fl,a=(u,f,p)=>{u.fillStyle=f==="color"?s:"#000",u.fillRect(0,0,p.w,p.h)},l=(u,f,p,x,g,m,_={})=>{let v=_.fx||"none";u.font=`${_.weight||500} ${m}px ${_.font||Lo}`,u.textAlign=_.align||"left",u.textBaseline=_.baseline||"alphabetic","letterSpacing"in u&&(u.letterSpacing=(_.track||0)*m+"px");let y=_.max,E=1,S=u.measureText(p).width;return y&&S>y&&(E=y/S),u.save(),u.translate(x,g),u.scale(E,_.keep?1:E),u.fillStyle=f==="color"?v==="none"?_.color||r:v==="gold"?"#e9c877":"#dfe6ee":f==="foil"?_u[v]:v==="none"?"#000":"#b00000",(f!=="relief"||v!=="none")&&u.fillText(p,0,0),u.restore(),"letterSpacing"in u&&(u.letterSpacing="0px"),Math.min(S,y||S)},c=(u,f,p,x,g,m,_={})=>l(u,f,t.brand,p,x,g,{font:o,weight:700,fx:t.brandFx,align:"center",track:.04,max:m,..._}),h=(u,f,p)=>{u.fillStyle=u.strokeStyle=f==="color"?t.brandFx==="gold"?"#e9c877":"#e6edf5":f==="foil"?_u[t.brandFx]:"#b00000",p(u)},d=(u,f,p)=>({g:u,plate:f,p,sheet:this,S:this.S,cfg:t,base:s,ink:r,art:n,put:x=>this.stamp(u,f,x),text:(...x)=>l(u,f,...x),brand:(...x)=>c(u,f,...x),logo:(...x)=>en(u,...x),plated:x=>h(u,f,x),notice:(x,g,m,_)=>this.block(u,f,x,g,m,_)});this.panel("front",(u,f,p)=>{a(u,f,p),e.front(d(u,f,p))}),this.panel("back",(u,f,p)=>{a(u,f,p),e.back(d(u,f,p))}),this.panel("left",(u,f,p)=>{a(u,f,p),e.side(d(u,f,p),"left"),u.translate(jt,0),u.rotate(Math.PI/2),E1.forEach((x,g)=>l(u,f,x,2.5,.665+g*.35,7.7*Ur,{track:.02})),l(u,f,"\u30BF\u30FC\u30EB",6.3,.98,7.7*Ur),l(u,f,t.tar+"mg",8.52,.98,7.7*Ur,{align:"right"}),l(u,f,"\u30CB\u30B3\u30C1\u30F3",6.3,1.36,7.7*Ur),l(u,f,t.nic.toFixed(1)+"mg",8.52,1.36,7.7*Ur,{align:"right"})}),this.panel("right",(u,f,p)=>{if(a(u,f,p),e.side(d(u,f,p),"right"),f==="color"&&(up(u,.52,.56,r,"\u7D19","\u7BB1"),up(u,1.42,.56,r,"\u30D7\u30E9","\u30D5\u30A3\u30EB\u30E0")),u.translate(0,At),u.rotate(-Math.PI/2),f==="color"){let x=lp(t.jan),g=.0264,m=x.bits.length*g,_=.52,v=.42;u.fillStyle="#fff",u.fillRect(_-.17,v-.07,m+.34,1.12),u.fillStyle="#0b0b0d",[...x.bits].forEach((y,E)=>{y==="1"&&u.fillRect(_+E*g,v,g*1.02,E<3||E>63||E>30&&E<36?.86:.76)});for(let[y,E]of[[0,x.digits.slice(0,4)],[1,x.digits.slice(4)]])[...E].forEach((S,A)=>l(u,f,S,_+(y?36:3)*g+(A+.5)*7*g,v+.97,.235,{font:hp,align:"center",color:"#0b0b0d"}))}l(u,f,"\u304A\u554F\u3044\u5408\u308F\u305B\u5148  0120-000-000",.36,1.86,.19,{max:2.15}),e.mark(d(u,f,p),"side"),l(u,f,(t.kana?t.kana+"\u30FB":"")+"\u30DC\u30C3\u30AF\u30B9  "+t.count+"\u672C\u5165",2.92,1.3,.22,{max:3.4}),l(u,f,t.maker,2.92,1.66,.2,{font:o,weight:700,track:.08,max:3.4})}),this.panel("top",(u,f,p)=>{a(u,f,p),e.top(d(u,f,p))}),this.panel("bottom",(u,f,p)=>{if(a(u,f,p),f==="color"){let x=t.code?cp(t.code):[],g=.92/x.length;u.fillStyle=r,x.forEach((m,_)=>m.forEach((v,y)=>{v&&(u.beginPath(),u.arc(.42+(y+.5)*g,.42+(_+.5)*g,g*.46,0,7),u.fill())}))}l(u,f,t.code.replace(/(...)(?=.)/g,"$1 "),.4,1.68,.24,{font:yu,max:1.6,keep:!0}),e.mark(d(u,f,p),"bottom"),l(u,f,"BOX",2.78,1.5,.2,{font:hp,align:"center",track:.2}),l(u,f,"\u8CDE\u5473\u671F\u9650",4.45,.72,.25,{align:"center",fx:t.brandFx}),l(u,f,t.best,4.45,1.13,.33,{font:yu,align:"center"}),l(u,f,t.lot,4.45,1.5,.33,{font:yu,align:"center"})})}block(t,e,n,s,r,{ink:o,glow:a,edge:l=.055,edgeInk:c=a,blur:h=1}){if(e!=="color")return;let d=.34,u=Ct-.46,f=r-s,p=null;for(let g=0;g<=1.5;g+=.125){let m=n.flatMap(([v,y],E)=>{let S=(y-g)*Ur;return t.font=`400 ${S}px ${Lo}`,A1(t,v,u,S).map((A,R)=>({ln:A,s:S,gap:E&&!R?S*.34:0}))}),_=m.reduce((v,y)=>v+y.s*1.2+y.gap,0);(!p||p.h>f&&_<p.h||_<=f&&m.length<p.lines.length)&&(p={lines:m,h:_,pt:n[0][1]-g})}this.typePt=p.pt;let x=Math.min(1,f/p.h);t.textAlign="left",t.textBaseline="alphabetic",t.lineJoin="round";for(let g of[0,1,2]){let m=r-p.h*x;t.shadowColor=a,t.shadowBlur=[.34,.1,0][g]*this.S*h,t.fillStyle=o,t.globalAlpha=1;for(let _ of p.lines)m+=(_.s*1.2+_.gap)*x,t.font=`400 ${_.s}px ${Lo}`,g===2&&(t.strokeStyle=c,t.lineWidth=_.s*l,t.strokeText(_.ln,d,m-_.s*.24)),t.fillText(_.ln,d,m-_.s*.24)}t.shadowBlur=0,t.shadowColor="transparent"}},Ns=null,Mu=new Map,bu=i=>{Ns=i,Mu.clear()};function en(i,t,e,n){if(!Ns)return 0;let s=String(i.fillStyle),r=s[0]==="#"?Mu.get(s):null;if(!r){r=Be(Ns.width,Ns.height);let a=r.getContext("2d");a.drawImage(Ns,0,0),a.globalCompositeOperation="source-in",a.fillStyle=s[0]==="#"?s:"#e9c877",a.fillRect(0,0,r.width,r.height),s[0]==="#"&&Mu.set(s,r)}let o=n*Ns.height/Ns.width;return i.drawImage(r,t-n/2,e-o*.46,n,o),o}function A1(i,t,e,n){let s=t.split("|"),r=a=>i.measureText(a).width-(/[、。]$/.test(a)?n*.3:0),o=Array(s.length+1).fill(null);o[s.length]=[0,0,[]];for(let a=s.length-1;a>=0;a--)for(let l=a+1,c="";l<=s.length;l++){c+=s[l-1];let h=r(c);if(h>e&&l>a+1)break;let d=o[l];if(!d)continue;let u=[d[0]+1,d[1]+(l===s.length?0:((e-h)/n)**2),[c,...d[2]]];(!o[a]||u[0]<o[a][0]||u[0]===o[a][0]&&u[1]<o[a][1])&&(o[a]=u)}return o[0][2]}var ls=i=>{let t=parseInt(i.slice(1),16);return e=>`rgba(${t>>16},${t>>8&255},${t&255},${e})`};function up(i,t,e,n,s,r){let a=s==="\u30D7\u30E9";i.save(),i.translate(t,e),i.rotate(-Math.PI/2),i.strokeStyle=i.fillStyle=n,i.lineWidth=.05,i.lineJoin="round";for(let l of[0,Math.PI])i.save(),i.rotate(l),i.beginPath(),a?(i.moveTo(-.26,.06),i.lineTo(-.26,-.26),i.lineTo(.26-.1,-.26)):i.arc(0,0,.26,Math.PI*.98,Math.PI*1.78),i.stroke(),i.beginPath(),a?(i.moveTo(.26+.03,-.26),i.lineTo(.26-.12,-.26-.09),i.lineTo(.26-.12,-.26+.09)):(i.translate(.26*Math.cos(Math.PI*1.78),.26*Math.sin(Math.PI*1.78)),i.rotate(Math.PI*.28),i.moveTo(.12,0),i.lineTo(-.03,-.09),i.lineTo(-.03,.09)),i.closePath(),i.fill(),i.restore();i.textAlign="center",i.textBaseline="middle",i.font=`700 ${a?.2:.25}px ${Lo}`,i.fillText(s,0,.015),i.font=`500 0.12px ${Lo}`,i.fillText(r,0,.26+.12),i.restore()}function Br(i,t,e,n){i.beginPath(),i.lineWidth=n*.13,i.lineCap="round";for(let s=0;s<6;s++){let r=s*Math.PI/3,o=Math.cos(r),a=Math.sin(r);i.moveTo(t,e),i.lineTo(t+o*n,e+a*n);for(let[l,c]of[[.5,.34],[.76,.22]])for(let h of[-1,1]){let d=r+h*.95;i.moveTo(t+o*n*l,e+a*n*l),i.lineTo(t+o*n*l+Math.cos(d)*n*c,e+a*n*l+Math.sin(d)*n*c)}}i.stroke()}var No=(i,t=0,e=12)=>{let n=Array.from({length:10},(r,o)=>{let a=o*Math.PI/5-Math.PI/2+t,l=i*(o%2?.545:1.14);return[Math.cos(a)*l,Math.sin(a)*l]}),s=[];return n.forEach((r,o)=>{let a=n[(o+9)%10],l=n[(o+1)%10],c=o%2?.22:.4,h=[r[0]+(a[0]-r[0])*c,r[1]+(a[1]-r[1])*c],d=[r[0]+(l[0]-r[0])*c,r[1]+(l[1]-r[1])*c];for(let u=0;u<=e;u++){let f=u/e,p=1-f;s.push([p*p*h[0]+2*p*f*r[0]+f*f*d[0],p*p*h[1]+2*p*f*r[1]+f*f*d[1]])}}),s};function zi(i,t,e,n,s=0){i.beginPath(),No(n,s,5).forEach(([r,o],a)=>i[a?"lineTo":"moveTo"](t+r,e+o)),i.closePath(),i.fill()}function fp(i,t,e,n){let s=Be(256,256),r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.fillStyle=r.strokeStyle=e,r.globalAlpha=n;for(let[o,a,l]of[[64,64,40],[192,192,40],[192,64,9],[64,192,9]])i(r,o,a,l);return s}function dp(i,t,e){let r=Math.round(2284.8),o=3.15*272,a=Be(640,r),l=Be(640,r),c=a.getContext("2d"),h=l.getContext("2d"),d=i.tip==="theme",u=(E,S,A)=>{let R=P=>[1,3,5].map(z=>parseInt(P.slice(z,z+2),16)),b=R(E),M=R(S);return"#"+b.map((P,z)=>Math.round(P+(M[z]-P)*A).toString(16).padStart(2,"0")).join("")},f={gold:["#c08a35","#ffe9ac","#e2b458"],silver:["#aeb9c6","#ffffff","#cfd8e2"],none:null}[i.ring],p=t.paper||u(i.base,"#ffffff",.9),x=(E,S=!0)=>{E(c,"c"),S&&E(h,"f")},g=(E,S,A)=>{if(!f)return u(i.base,"#ffffff",.5);let R=E.createLinearGradient(0,0,640,0);for(let b=0;b<=8;b++)R.addColorStop(b/8,f[[0,1,2,1][b%4]]);return R},m=(E,S)=>S==="c"?g(E):f?"#0044bb":"#00c800";c.fillStyle=d?p:"#fbfaf6",c.fillRect(0,0,640,r),h.fillStyle="#00c800",h.fillRect(0,0,640,r);for(let E=o;E<r;E+=7)c.fillStyle=`rgba(110,112,120,${E%14<7?.045:.085})`,c.fillRect(0,E,640,3);c.fillStyle={theme:i.base,cork:"#d98f45",white:"#fdfcf8",black:"#16161a"}[i.tip],c.fillRect(0,0,640,o);let _=7,v=()=>(_=_*16807%2147483647)/2147483647;if(i.tip==="cork")for(let E=0;E<620;E++)c.fillStyle=v()<.68?"rgba(255,214,150,.42)":"rgba(142,78,28,.3)",c.beginPath(),c.ellipse(v()*640,v()*o,4+v()*14,4+v()*10,v()*3,0,7),c.fill();if(d){let E={g:c,f:h,both:x,foil:m,metal:f,light:p,cw:640,tip:o,art:e,cfg:i};t.cigTip(E),t.cigBand(E);for(let S=0;S<9;S++)for(let A=0;A<4;A++)c.globalAlpha=.1,c.fillStyle=c.strokeStyle=i.base,t.motif(c,(A+S%2/2)*640/4+60,o+210+S*142,30),c.globalAlpha=1}else f&&x((E,S)=>{E.fillStyle=m(E,S),E.fillRect(0,o-40,640,20),E.fillRect(0,o-12,640,6)});c.fillStyle="rgba(0,0,0,.09)",c.fillRect(640/2,0,2,r),c.fillStyle=d||i.tip==="black"?"rgba(255,255,255,.4)":"rgba(60,36,14,.5)";for(let[E,S]of(t.holes||[1.22,1.32]).entries())for(let A=6;A<640;A+=20)c.beginPath(),c.arc(A+(E%2?10:0),S*272,2.1,0,7),c.fill();let y=d?i.base:"#27406e";return c.textAlign="center",c.fillStyle=y,t.cigName({g:c,both:x,foil:m,metal:f,name:y,cw:640,tip:o,theme:d,art:e,cfg:i}),{color:a,foil:l}}function Su(i,t){let e=Be(256,256),n=e.getContext("2d"),s=11,r=()=>(s=s*16807%2147483647)/2147483647;n.fillStyle=i==="filter"?"#e4e0d6":"#5a3517",n.fillRect(0,0,256,256);for(let o=0;o<(i==="filter"?2600:420);o++){let a=r()*256,l=r()*256,c=r()*7,h=i==="filter"?4:14+r()*26;n.strokeStyle=i==="filter"?r()<.5?"rgba(255,255,255,.75)":"rgba(120,112,96,.42)":["#9c6631","#7a4a20","#3a210d","#b98445"][r()*4|0],n.lineWidth=i==="filter"?1:3+r()*4,n.beginPath(),n.moveTo(a,l),n.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h),n.stroke()}if(t){let o=n.createRadialGradient(128,122,6,128,128,62);o.addColorStop(0,"#5a4a44"),o.addColorStop(.7,"#8d7c70"),o.addColorStop(1,"#b9aa9b"),n.save(),n.shadowColor="rgba(255,255,255,.9)",n.shadowOffsetY=3,n.shadowBlur=2,n.fillStyle=o,zi(n,128,128,54,0),n.restore()}return n.strokeStyle="#fbfaf6",n.lineWidth=9,n.beginPath(),n.arc(128,128,125,0,7),n.stroke(),e}var zr=`
vec3 mh3(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
float mn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mh3(i).x, mh3(i + vec2(1., 0.)).x, f.x), mix(mh3(i + vec2(0., 1.)).x, mh3(i + vec2(1., 1.)).x, f.x), f.y); }
float mn3(vec3 p){ float k = floor(p.z), f = p.z - k; f = f * f * (3. - 2. * f); return mix(mn(p.xy + k * 17.3), mn(p.xy + (k + 1.) * 17.3), f); }
vec3 sandAt(vec2 p){ vec2 c = floor(p), f = p - c, id = c; float d = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), r = o + mh3(c + o).xy - f; float e = dot(r, r); if (e < d) { d = e; id = c + o; } } return mh3(id + 71.) * 2. - 1.; }
vec3 sand(vec2 q){ // q\uFF1A\u5398\u7C73\u3002\u4E00\u7C92\u5927\u7EA6 0.1 \u6BEB\u7C73\uFF1B\u79BB\u8FDC\u4E86\u5C31\u5E76\u6210\u5927\u4E00\u70B9\u7684\u7C92\uFF0C\u4E0D\u4F1A\u95EA\u6210\u96EA\u82B1
 float s = .0085, l = max(log2(max(length(dFdx(q)), length(dFdy(q))) * 1.25 / s), 0.), k = floor(l); return mix(sandAt(q / (s * exp2(k))), sandAt(q / (s * exp2(k + 1.)) + 17.), l - k); }
float hair(vec2 q){ // \u62C9\u4E1D\uFF1Aq.x \u987A\u7740\u7EB9\uFF0Cq.y \u6A2A\u8FC7\u7EB9\uFF0C\u5398\u7C73\u3002\u4E09\u79CD\u7C97\u7EC6\uFF0C\u7EC6\u5230\u770B\u4E0D\u6E05\u5C31\u6DE1\u6389
 float px = max(length(vec2(dFdx(q.y), dFdy(q.y))), 1e-5), v = 0., w = 60., k = .55; for (int i = 0; i < 3; i++) { v += (mn(vec2(q.x * (.5 + float(i) * .9) + float(i) * 7.3, q.y * w)) - .5) * k * (1. - smoothstep(.3, .9, px * w)); w *= 2.3; k = .8; } return v; }`,R1=`
 { vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .16), a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary, .25)); }`,C1=(i,t)=>`
 { float L = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (L > ${i.toFixed(2)}) outgoingLight *= (${i.toFixed(2)} + ${(t-i).toFixed(2)} * (1. - exp((${i.toFixed(2)} - L) / ${(t-i).toFixed(2)}))) / L; }
#include <opaque_fragment>`,pp=i=>i.replace("varying vec3 vNormal","centroid varying vec3 vNormal");function Fn(i,{key:t,cm:e=[1,1],dir:n="u",hair:s=0,run:r=1,from:o=.62,to:a=1.2,pars:l="",shade:c="",light:h="",after:d="",vertex:u="",vpars:f=""}={}){return s&&(i.defines={...i.defines,USE_UV:""}),i.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <normal_pars_vertex>",pp(Yt.normal_pars_vertex)).replace("#include <common>",`#include <common>
varying vec3 vPos;`+f).replace("#include <begin_vertex>",`#include <begin_vertex>
 vPos = position;`+u),p.fragmentShader=p.fragmentShader.replace("#include <normal_pars_fragment>",pp(Yt.normal_pars_fragment)).replace("#include <common>",`#include <common>
varying vec3 vPos;${zr}${l}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${s?`{ vec2 q = vUv * vec2(${e[0].toFixed(3)}, ${e[1].toFixed(3)}) * vec2(${(n==="u"?r:1).toFixed(2)}, ${(n==="u"?1:r).toFixed(2)}); float b = hair(${n==="u"?"q":"q.yx"}); mat3 fr = getTangentFrame(-vViewPosition, nonPerturbedNormal, vUv); normal = normalize(normal + fr[${n==="u"?1:0}] * b * ${s.toFixed(3)}); roughnessFactor *= 1. + b * .5; diffuseColor.rgb *= 1. + b * .16; }`:""}${c}`).replace("#include <lights_physical_fragment>","#include <lights_physical_fragment>"+R1+h).replace("#include <opaque_fragment>",d+C1(o,a))},i.customProgramCacheKey=()=>"metal-"+t,i}var dl=(i,t,e=.26)=>`
 { float sv = ${t}; if (sv > .02) { vec3 g = sand(${i}); normal = normalize(normal + g * ${e.toFixed(2)} * sv); roughnessFactor = mix(roughnessFactor, .27 + .12 * g.x, sv); diffuseColor.rgb *= 1. + (.16 * g.y - .05) * sv; } }`;var pl=[["matte","\u54D1\u5149"],["gloss","\u4EAE\u819C"],["pearl","\u73E0\u5149"],["rainbow","\u6781\u5149"],["ice","\u788E\u51B0"],["wave","\u6C34\u6CE2"],["star","\u661F\u5C18"],["prism","\u68F1\u955C"]];function mp(){let i={uPlate:{value:null},uFilm:{value:4},uAmt:{value:.6}},t=new vn({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.06,vertexColors:!0});return t.userData.u=i,t.onBeforeCompile=e=>{Object.assign(e.uniforms,i);let n=s=>s.replace("varying vec3 vNormal","centroid varying vec3 vNormal");e.vertexShader=e.vertexShader.replace("#include <normal_pars_vertex>",n(Yt.normal_pars_vertex)).replace("#include <common>",`#include <common>
attribute vec3 aT; attribute float aE; centroid varying vec3 vT; centroid varying float vE;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vT = normalMatrix * aT; vE = aE;`),e.fragmentShader=e.fragmentShader.replace("#include <normal_pars_fragment>",n(Yt.normal_pars_fragment)).replace("#include <common>",`#include <common>
${zr}
centroid varying vec3 vT; centroid varying float vE; uniform sampler2D uPlate; /* \u7EA2\uFF1A\u70EB\u94F6\uFF0C\u7EFF\uFF1A\u956D\u5C04\uFF0C\u84DD\uFF1A\u538B\u51F8\u7684\u5B57\uFF0C\u900F\u660E\uFF1A\u8B66\u793A\u6587\u5360\u7684\u5730\u65B9 */ uniform float uFilm, uAmt;
vec3 rainbow(float t){ return .5 + .5 * cos(6.28318 * (t + vec3(0., .33, .67))); }
float h11(float n){ return fract(sin(n * 127.1) * 43758.5453); }
vec2 h22(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
vec3 plate(vec2 uv){ return vec3(0., texture2D(uPlate, uv).rg); }
float lift(vec2 uv){ vec4 f = texture2D(uPlate, uv); return f.b + .22 * clamp(f.r + f.g, 0., 1.); }
vec4 laminate(vec2 q, float a, float b){ // colour, strength
  if (uFilm < 1.5) return vec4(0.);
  if (uFilm < 2.5) return vec4(mix(vec3(1.), rainbow(a * 1.6 + b + q.y * .05), .4), .3);
  if (uFilm < 3.5) return vec4(rainbow(a * 2.6 + b * 1.4 + q.x * .07 + q.y * .05), .5 + .5 * smoothstep(-.4, .6, sin((q.x * .5 + q.y) * .9 + a * 9.)));
  if (uFilm < 4.5) {
    vec2 g = q * 2.3, c = floor(g), f = fract(g); float d1 = 9., d2 = 9.; vec2 id = vec2(0.), near = vec2(0.);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)); vec2 r = o + h22(c + o) - f; float d = dot(r, r); if (d < d1) { d2 = d1; d1 = d; id = c + o; near = r; } else if (d < d2) d2 = d; }
    vec2 r = h22(id + 7.3); float an = r.x * 6.283, t = a * cos(an) + b * sin(an) + .16 * dot(near, vec2(cos(an * 1.7), sin(an * 1.7)));
    float edge = 1. - smoothstep(.0, .055, sqrt(d2) - sqrt(d1));
    return vec4(mix(rainbow(t * 2.4 + r.y), vec3(.62, .88, 1.10), .90 + edge * .1), .05 + 1.15 * pow(.5 + .5 * cos(t * 15. + r.y * 6.28), 7.) + edge * .16);
  }
  if (uFilm < 5.5) {
    float w = sin(q.y * 2.6 + 1.6 * sin(q.x * 1.3 + .5 * sin(q.y * .9))) + .5 * sin(q.x * 3.1 + q.y * 1.7);
    return vec4(rainbow(a * 2.2 + w * .22 + b), .12 + .95 * pow(.5 + .5 * sin(w * 2.6 + a * 10. + b * 6.), 3.));
  }
  if (uFilm < 6.5) {
    vec3 col = rainbow(a * 1.8 + b + q.y * .08) * .22; float s = .5;
    for (int k = 0; k < 2; k++) { float z = k == 0 ? 2.6 : 7.; vec2 g = q * z, c = floor(g), r = h22(c + float(k) * 19.); vec2 f = fract(g) - .2 - .6 * r; float rad = k == 0 ? .1 + .13 * r.y : .16; float tw = pow(.5 + .5 * cos((a * cos(r.x * 6.28) + b * sin(r.y * 6.28)) * 16. + r.x * 40.), 4.); col += (1. - smoothstep(rad * .7, rad, length(f))) * tw * mix(rainbow(r.x + a * 2.), vec3(1.), .3) * 2.; }
    return vec4(col, 1.);
  }
  float n = floor(q.x * 4.5 + q.y * 1.2), r = h11(n); return vec4(rainbow(a * 3. + r * .5 + b), .1 + pow(.5 + .5 * cos(a * 15. + r * 6.28), 4.));
}`).replace("#include <map_fragment>",`#include <map_fragment>
 vec3 fk = plate(vMapUv); float inkL = dot(sampledDiffuseColor.rgb, vec3(.3, .59, .11)); float metalK = clamp(fk.r + fk.g, 0., 1.);
 vec3 goldC = mix(vec3(.42, .23, .05), vec3(1., .76, .32), smoothstep(.0, .55, inkL)), silvC = mix(vec3(.36, .41, .50), vec3(.97, .98, 1.), smoothstep(.04, .5, inkL)); float paleK = 1.; { float hi = max(sampledDiffuseColor.r, max(sampledDiffuseColor.g, sampledDiffuseColor.b)), sat = (hi - min(sampledDiffuseColor.r, min(sampledDiffuseColor.g, sampledDiffuseColor.b))) / max(hi, .001); silvC = mix(silvC, sampledDiffuseColor.rgb * 1.55 + .035, smoothstep(.12, .5, sat) * .85); paleK = metalK * (1. - smoothstep(.12, .42, sat)) * smoothstep(.42, .78, inkL); /* \u53EA\u6709\u7EAF\u94F6\u7684\u7B94\uFF1B\u753B\u91CC\u7684\u738B\u51A0\u989C\u8272\u6DF1\uFF0C\u4E0D\u6492 */ }
 diffuseColor.rgb = mix(diffuseColor.rgb, goldC, fk.r); diffuseColor.rgb = mix(diffuseColor.rgb, silvC, fk.g); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.25 + .03, fk.b);
 vec4 pk = texture2D(uPlate, vMapUv); float up = pk.b;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = uFilm < .5 ? .62 : .46; roughnessFactor = mix(roughnessFactor, .2, metalK); roughnessFactor = mix(roughnessFactor, .28, fk.b * .8);").replace("#include <metalnessmap_fragment>","float metalnessFactor = clamp(metalK * .6 + fk.b * .42, 0., 1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec2 dx = dFdx(vMapUv), dy = dFdy(vMapUv); float h0 = lift(vMapUv); vec2 dh = vec2(lift(vMapUv + dx) - h0, lift(vMapUv + dy) - h0) * .016;
   vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 g = sign(det) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(det) * normal - g); }${dl("vMapUv * vec2(15.6, 11.1)","paleK")}`).replace("#include <clearcoat_normal_fragment_maps>","clearcoatNormal = mix(clearcoatNormal, normal, step(.001, up)); clearcoatNormal = normalize(clearcoatNormal);").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.clearcoat = max(uFilm < .5 ? 0. : uFilm < 1.5 ? 1. : .55, up); material.clearcoatRoughness = mix(uFilm < 1.5 ? .05 : .12, .04, up); material.clearcoat *= 1. - .8 * paleK; /* \u70EB\u94F6\u538B\u5728\u819C\u5916\u9762\uFF0C\u6C99\u6C99\u7684\uFF0C\u4E0D\u7F69\u4EAE\u819C */
 { float bend = clamp(vE, 0., 1.); material.clearcoat *= 1. - .45 * bend; material.clearcoatRoughness = mix(material.clearcoatRoughness, .36, bend); /* \u6298\u75D5\u4E0A\u7684\u819C\u6563\u4E00\u70B9 */
   vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .18); /* \u4E00\u4E2A\u50CF\u7D20\u91CC\u6CD5\u7EBF\u8F6C\u4E86\u591A\u5C11\uFF0C\u5C31\u7CCA\u591A\u5C11\uFF0C\u53CD\u5149\u4E0D\u4F1A\u788E\u6210\u4E00\u8282\u4E00\u8282 */
   float a = material.clearcoatRoughness * material.clearcoatRoughness; material.clearcoatRoughness = min(1., pow(a * a + vary, .25)); a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary, .25)); }`).replace("#include <opaque_fragment>",`
 { vec3 V = normalize(vViewPosition), T = normalize(vT), B = normalize(cross(normal, T)); vec3 Hv = normalize(V + normalize(vec3(-.35, .55, .8)));
   float a = dot(Hv, T), b = dot(Hv, B), lit = pow(max(dot(normal, Hv), 0.), 3.); vec2 q = vMapUv * vec2(15.6, 11.1);
   vec4 lam = laminate(q, a, b); lam.a *= 1. - .72 * pk.a; float plain = 1. - clamp(metalK + fk.b, 0., 1.);
   outgoingLight += lam.rgb * lam.a * uAmt * (.1 + .9 * lit) * (.42 * plain + .3 * metalK) * (.45 + .55 * smoothstep(.0, .35, inkL));
   vec2 s = h22(floor(q * 74.)); float gl = pow(.5 + .5 * cos((a * cos(s.x * 6.28) + b * sin(s.x * 6.28)) * 34. + s.y * 44.), 22.);
   outgoingLight += mix(rainbow(a * 2.4 + b * 1.2 + q.x * .12 + q.y * .1), vec3(.42, .72, 1.08), .74) * fk.b * (.07 + .27 * lit) + gl * (fk.b * .42 + (metalK - paleK) * .1) * (.25 + lit); }
outgoingLight = min(outgoingLight, vec3(1.9));
#include <opaque_fragment>`)},t}function gp(i){return()=>new Xe({transparent:!0,depthWrite:!1,side:Oe,toneMapped:!1,blending:Is,blendSrc:Ls,blendDst:Fi,uniforms:{uS:{value:i},uCr:{value:0},uFade:{value:1}},vertexShader:`attribute vec3 aT; varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform float uCr;
vec3 n3(vec3 p){ return vec3(sin(p.y * 2.3 + p.z * 1.7) + sin(p.x * 4.1 - p.y * 3.3), sin(p.z * 2.9 + p.x * 1.9) + sin(p.y * 5.1 + p.x * 2.7), sin(p.x * 2.1 + p.y * 2.6) + sin(p.z * 4.4 - p.x * 3.7)); }
void main(){ vUv = uv; vec3 p = position; p += n3(p) * .17 * uCr; p.xz *= 1. - .28 * uCr; p.y += (sin(p.x * 3.1) + sin(p.z * 4.7 + p.x)) * .22 * uCr; vec3 nn = normalize(normal + n3(p * 1.6) * .34 * uCr); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * nn; vT = normalMatrix * aT; vP = mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform sampler2D uS; uniform float uCr, uFade; float aa = 0.; // \u4E00\u4E2A\u50CF\u7D20\u91CC\u53CD\u5149\u65B9\u5411\u8F6C\u4E86\u591A\u5C11\uFF1A\u8F6C\u5F97\u591A\u7684\u5730\u65B9\uFF08\u68F1\u4E0A\uFF09\u706F\u7BA1\u81EA\u5DF1\u7CCA\u5F00\uFF0C\u4E0D\u788E\u6210\u4E00\u8282\u4E00\u8282
float band(float x, float c, float w, float soft){ soft += aa; return smoothstep(w + soft, w - soft, abs(x - c)) * min(1., (w + .02) / (w + .02 + aa * .5)); }
float lamps(vec3 R){ float az = atan(R.x, R.z), el = asin(clamp(R.y, -1., 1.)), s = az + el * .55; float up = smoothstep(-.75, .15, el) * smoothstep(1.35, .8, el);
 float v = band(s, -1.13, .062, .012) + band(s, -.985, .012, .006) * .7 + band(s, -.30, .05, .012) * .85 + band(s, -.20, .010, .005) * .5 + band(s, .36, .035, .01) * .7 + band(s, .92, .07, .014) + band(s, 1.09, .012, .006) * .6 + band(s, 1.9, .10, .02) * .9 + band(s, 2.16, .02, .01) * .6 + band(s, -1.95, .09, .02) * .8 + band(s, -2.7, .06, .02) * .7 + band(s, 2.85, .05, .02) * .6;
 return v * up + smoothstep(.98, 1.12, el) * smoothstep(1.45, 1.3, el) * 1.1 + band(el, .66, .05, .02) * smoothstep(.6, 0., abs(R.x)) * .5; }
void main(){
 vec3 N = normalize(vN), T = normalize(vT), V = normalize(-vP); float flipN = dot(N, V) < 0. ? -1. : 1.; vec4 pl = texture2D(uS, vec2(vUv.x, 1. - vUv.y)); vec2 g = pl.rg * vec2(1., -1.) * (1. + uCr * 1.5); vec3 B = cross(N, T); N = normalize(N - T * g.x - B * g.y) * flipN;
 vec3 R = reflect(-V, N); float nv = clamp(dot(N, V), 0., 1.), F = .05 + .95 * pow(1. - nv, 5.); vec2 fo = pl.ba; float two = 1. + fo.r * 1.3;
 aa = min(.5 * (length(dFdx(R)) + length(dFdy(R))), .5); float key = lamps(R), sky = .35 + .65 * smoothstep(-.5, .9, R.y);
 float spec = key * (.085 + F * 1.9) * two + sky * (F * .30 + .0008) * two + fo.g * (.022 + key * .22) + uCr * key * .30;
 float veil = .0012 * two + uCr * .03 + fo.g * .008; spec = min(spec, 1.7); gl_FragColor = vec4((vec3(.95, .975, 1.) * spec + vec3(.82, .88, .96) * veil) * uFade, clamp(veil * 2. + spec * .55, 0., .92) * uFade); }`})}var P1="smokesager",Hr=typeof De>"u"?{}:De,xp="queen",wu=i=>xp=i,cs=i=>i+(Hr[i]?"?v="+Hr[i][0]:""),Eu=(i,t=xp)=>{let e="assets/"+t+"/"+i;return cs(Hr[e]?e:"assets/"+i)},Vr=i=>Eu(i+".webp"),kr=i=>new URL(i,location.href).href,I1=i=>new Promise(t=>setTimeout(t,i)),Fo=new Map,vp=new Set,ml=import.meta.url,gl=globalThis.caches?caches.open(P1).catch(()=>null):Promise.resolve(null);async function xl(i){let t=await gl,e=new Set(t?(await t.keys()).map(n=>n.url):[]);return Object.keys(Hr).filter(n=>(!/^assets\/[^/]+\//.test(n)||n.startsWith("assets/"+i+"/"))&&!e.has(kr(cs(n))))}async function yp(i,t){for(let e=0;;e++){let n=0,s,r=new AbortController,o=()=>{clearTimeout(s),s=setTimeout(()=>r.abort(),15e3)};try{o();let a=await fetch(i,{signal:r.signal}),l=a.headers.get("content-type")||"";if(!a.ok||l.includes("text/html"))throw Error(i+" "+a.status);let c=[];if(a.body)for(let u=a.body.getReader();;){let{done:f,value:p}=await u.read();if(f)break;o(),c.push(p),n+=p.length,t(p.length)}else c.push(await a.arrayBuffer());let h=new Blob(c,{type:l}),d=await gl;if(!h.size)throw Error(i+" \u7A7A\u7684");return d&&await d.put(kr(i),new Response(h,{headers:{"content-type":l}})).then(()=>vp.add(i),()=>{}),h}catch(a){if(t(-n),e>=3)throw a;await I1(500*2**e)}finally{clearTimeout(s)}}}function vl(i,t){let e=i.reduce((o,a)=>o+Hr[a][1],0)||1,n=[],s=0,r=o=>{s+=o,t(Math.min(1,s/e))};for(let o of i){let a=cs(o);Fo.set(a,new Promise((l,c)=>n.push(()=>yp(a,r).then(l,c)))),Fo.get(a).catch(()=>{})}for(let o=0;o<6;o++)(async()=>{for(;n.length;)await n.shift()()})();return Promise.all(Fo.values()).then(()=>{for(let o of vp)Fo.delete(o)})}async function ki(i){let t=Fo.get(i);if(t)return t;let e=await(await gl)?.match(kr(i));return e?e.blob():yp(i,()=>{})}async function Tu(){let i=await gl;if(!i)return;let t=await fetch("./",{cache:"no-cache"});if(!t.ok||!(await t.clone().text()).includes(new URL(ml).search.slice(1)))return;await i.match(ml)||await i.add(ml),await i.put(kr("./"),t);let e=new Set([ml,...Object.keys(Hr).map(n=>kr(cs(n)))]);for(let n of await i.keys())n.url!==kr("./")&&!e.has(n.url)&&await i.delete(n);navigator.storage?.persist?.().catch(()=>{})}async function _p(i){let t=await ki(Vr(i));try{return await createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let e=new Image,n=URL.createObjectURL(t);return e.src=n,await e.decode(),URL.revokeObjectURL(n),e}}var yl=i=>(i.wrapS=i.wrapT=vi,i.repeat.set(1,-1),i.offset.set(0,1),i);async function fi(i,{mips:t=!0,srgb:e=!0,aniso:n=4}={}){let s=await _p(i),r=new gn(s);return r.flipY=!1,e&&(r.colorSpace=An),r.generateMipmaps=t,t||(r.minFilter=an),r.anisotropy=n,r.aspect=s.height/s.width,r.needsUpdate=!0,r.onUpdate=()=>{s.close?.(),r.onUpdate=null},yl(r)}function yn(i,{srgb:t=!0,up:e=!0}={}){let n=new qa(i);return t&&(n.colorSpace=An),n.anisotropy=4,n.wrapS=n.wrapT=vi,e&&(n.flipY=!1,yl(n)),n}var Gr=i=>{i&&(i.userData.rt?.dispose(),i.dispose())};function Mp(i,t){let e=`uniform sampler2D t; uniform vec2 px; float q(vec2 o){ vec2 p = vec2(v.x, V) * .5; p = clamp(p, px * .5, .5 - px * .5); return texture2D(t, p + o * .5).r; }
`,n=l=>e.replace("V)",l?"1. - v.y)":"v.y)"),s={normal:t.mat(n(!0)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(vec2(-d(q(vec2(0.))), d(q(vec2(1., 0.)))) * .5 + .5, 1., 1.); }",{t:{value:null},px:{value:new lt}}),orm:t.mat(n(!0)+"void main(){ gl_FragColor = vec4(q(vec2(1.)), q(vec2(0., 1.)), 1., 1.); }",{t:{value:null},px:{value:new lt}}),planes:t.mat(n(!1)+"void main(){ gl_FragColor = vec4(q(vec2(0.)), q(vec2(1., 0.)), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new lt}}),slopes:t.mat(n(!1)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(d(q(vec2(0.))), d(q(vec2(1., 0.))), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new lt}}),mask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ float m = texture2D(t, vec2(v.x, v.y)).r; gl_FragColor = vec4(m, mix(.80, .24, m), m, 1.); }",{t:{value:null},px:{value:new lt}}),merge:t.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 a = texture2D(t, v).rgb, b = texture2D(u, v).rgb; gl_FragColor = vec4(a.g, a.b, b.r, b.g); }",{t:{value:null},u:{value:null},px:{value:new lt}}),cigmask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb; gl_FragColor = vec4(c.b / .733, c.g, c.b / .733, 1.); }",{t:{value:null},px:{value:new lt}})},r=(l,c,h,d=!0)=>new qn(l,c,{type:h?Oi:Wn,format:Rn,depthBuffer:!1,generateMipmaps:d,minFilter:d?ai:an,magFilter:an,wrapS:vi,wrapT:vi,anisotropy:4}),o=(l,c,h,d)=>{let u=s[l];u.uniforms.t.value=c;let f=c.image;return u.uniforms.px.value.set(1/f.width,1/f.height),d&&(u.uniforms.u.value=d),t.run(u,h),i.setRenderTarget(null),h.texture.userData.rt=h,h.texture},a=async l=>{let c=await _p(l),h=new gn(c);return h.flipY=!1,h.generateMipmaps=!1,h.minFilter=h.magFilter=an,h.needsUpdate=!0,{t:h,w:c.width,h:c.height,done:()=>{h.dispose(),c.close?.()}}};return{raw:a,out:r,pass:o,async relief(l){let c=await a(l),h=o("normal",c.t,r(c.w/2,c.h/2,!0)),d=o("orm",c.t,r(c.w/2,c.h/2,!1));return c.done(),[h,d]},async planes(l){let c=await a(l),h=o("planes",c.t,r(c.w/2,c.h/2,!1));return c.done(),h},async slopes(l){let c=await a(l),h=o("slopes",c.t,r(c.w/2,c.h/2,!0,!1));return c.done(),h},async mask(l){let c=await a(l),h=o("mask",c.t,r(c.w,c.h,!1));return c.done(),yl(h)},merge(l,c){let h=yn(l,{srgb:!1}),d=yn(c,{srgb:!1}),u=o("merge",h,r(l.width,l.height,!1),d);return h.dispose(),d.dispose(),u},cigmask(l){let c=yn(l,{srgb:!1}),h=o("cigmask",c,r(l.width,l.height,!1));return c.dispose(),yl(h)}}}var L1="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",Fs=(i,t,e={})=>new qn(Math.max(1,i|0),Math.max(1,t|0),{type:Oi,format:Rn,depthBuffer:!1,minFilter:an,magFilter:an,generateMipmaps:!1,...e});function bp(i){let t=new he(new cn(2,2)),e=new Sr,n=new Mo(-1,1,1,-1,0,1);return t.frustumCulled=!1,e.add(t),{mat:(s,r)=>new Xe({vertexShader:L1,fragmentShader:`precision highp float; varying vec2 v;
`+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1}),run(s,r){t.material=s,i.setRenderTarget(r),i.render(e,n)},geo:t.geometry}}var Au="float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }";function Sp(i,t){let e=(a,l)=>Fs(a,a,{type:Wn,generateMipmaps:!0,minFilter:ai,wrapS:l,wrapT:l,anisotropy:4}),n=e(1024,mo),s=e(256,vi),r=t.mat(Au+`float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.5 + sn(p*2.03+3.7)*.27 + sn(p*4.1+7.1)*.15 + sn(p*8.3+1.9)*.08; }
void main(){ vec2 q = (v - .5) * 40.; float grain = sf(q * .55 + 3.), vein = pow(1. - abs(sf(q * .32 + sf(q * .8) * 1.4) * 2. - 1.), 9.) * smoothstep(.35, .75, sf(q * .21 + 9.)); gl_FragColor = vec4(grain, vein, sn(q * 11.) * .6 + h(floor(q * 25.6)) * .4, 1.); }`,{}),o=t.mat(Au+`float pn(vec2 p, float w, float s){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 a = mod(i, w) + s, c = mod(i + 1., w) + s; return mix(mix(h(a), h(vec2(c.x, a.y)), f.x), mix(h(vec2(a.x, c.y)), h(c), f.x), f.y); } float pf(float w, float s){ float r = 0., k = .5; for (int i = 0; i < 5; i++) { r += pn(v * w, w, s) * k; w *= 2.; k *= .5; s += 17.3; } return r / .97; }
void main(){ gl_FragColor = vec4(pf(4., 1.), pf(5., 41.), pf(8., 83.), pf(3., 127.)); }`,{});return t.run(r,n),t.run(o,s),r.dispose(),o.dispose(),i.setRenderTarget(null),{stone:n,cloud:s}}async function _l(i,t,e,n="env"){let s=await e.raw(n),r=Fs(s.w,s.h),o=t.mat("uniform sampler2D t; void main(){ vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); gl_FragColor = vec4(c / (1. - c * .985), 1.); }",{t:{value:s.t}});t.run(o,r),r.texture.mapping=po;let a=new br(i),l=a.fromEquirectangular(r.texture);return a.dispose(),r.dispose(),o.dispose(),s.done(),i.setRenderTarget(null),l}var Ml=new D(-6.2,8.2,9);async function wp(i,t,e,n){let s=await fi("cave",{mips:!1}),r=new Pe;r.matrixAutoUpdate=!1,t.add(r);let o=new he(new cn(150,120),new Xe({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:s},uDim:{value:1},uBeam:{value:new D}},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 p; uniform sampler2D t; uniform float uDim; uniform vec3 uBeam; void main(){ float y = abs(p.y) + .2, x = p.x / 34. + .5; float low = smoothstep(.5, -.9, p.y); vec3 c = vec3(0.); if (low < .002) c = 7. * texture2D(t, vec2(1. - abs(mod(x, 2.) - 1.), .998 - min(y / 25.4, .995))).rgb; else for (int i = 0; i < 5; i++) { float k = (float(i) - 2.) * 1.5, yy = max(y + k * low * (.28 + y * .13), .05), xx = x + (mod(float(i), 2.) - .5) * low * .012 * k; c += 1.4 * texture2D(t, vec2(1. - abs(mod(xx, 2.) - 1.), .998 - min(yy / 25.4, .995))).rgb; } c *= mix(1., .40 * exp(-y * .16), low) / 7.; /* \u5730\u5E73\u7EBF\u4EE5\u4E0B\u662F\u5730\u9762\u6620\u51FA\u6765\u7684\uFF1A\u6697\u3001\u7AD6\u7740\u7CCA\u5F00\uFF0C\u5F80\u4E0B\u6CA1\u8FDB\u9ED1\u91CC */ c *= mix(1.22, .46, smoothstep(2., 30., y)) * mix(.42, 1., smoothstep(1.25, .25, abs(x - .5) * 1.6)); vec2 d = normalize(vec2(.62, -.78)), o = p - vec2(-17., 30.); float al = dot(o, d), ac = dot(o, vec2(-d.y, d.x)); float beam = exp(-ac * ac / (3. + al * al * .035)) * smoothstep(0., 9., al) * smoothstep(46., 10., al); gl_FragColor = vec4((c * .60 + uBeam * beam * .75) * uDim, 1.); }"}));o.position.z=-30,o.renderOrder=-3,r.add(o);let a=()=>Array.from({length:3},()=>new we(0,0,0,0)),l={tR:{value:null},tA:{value:null},tB:{value:null},tC:{value:null},tS:{value:n.texture},uRes:{value:new lt(1,1)},uA:{value:1},uDim:{value:1},uFoot:{value:a()},uTurn:{value:a()},uTall:{value:new D},uKey:{value:Ml.clone()},uAmb:{value:new D},uDark:{value:new D},uPale:{value:new D},uVein:{value:new D},uFire:{value:new we(0,0,0,0)},uEmber:{value:new we(0,0,0,0)}},c=new he(new cn(130,110).rotateX(-Math.PI/2),new Xe({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:l,vertexShader:"varying vec3 p; varying vec3 w; varying vec3 n; void main(){ p = position; n = normalMatrix * vec3(0., 1., 0.); vec4 m = modelViewMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 p; varying vec3 w; varying vec3 n; uniform sampler2D tR, tA, tB, tC, tS; uniform vec2 uRes; uniform float uA, uDim; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber; uniform vec3 uKey, uTall, uAmb, uDark, uPale, uVein;
vec3 four(sampler2D t, vec2 uv, vec2 o){ return min((texture2D(t, uv + o).rgb + texture2D(t, uv - o).rgb + texture2D(t, uv + vec2(o.x, -o.y)).rgb + texture2D(t, uv - vec2(o.x, -o.y)).rgb) * .25, 2.2); }
vec3 blurred(vec2 uv, float px){ float l = clamp(log2(max(px, 1.) / 2.), 0., 3.); vec2 e = 1. / uRes; if (l < 1.) return mix(four(tR, uv, e * 1.5), four(tA, uv, e * vec2(3., 4.)), l); if (l < 2.) return mix(four(tA, uv, e * vec2(3., 4.)), four(tB, uv, e * vec2(6., 8.)), l - 1.); return mix(four(tB, uv, e * vec2(6., 8.)), four(tC, uv, e * vec2(12., 16.)), l - 2.); }
float box(vec2 q, vec4 f, vec4 t){ vec2 d = q - f.xy; d = vec2(d.x * t.x - d.y * t.y, d.x * t.y + d.y * t.x); vec2 e = abs(d) - f.zw + t.z; return length(max(e, 0.)) + min(max(e.x, e.y), 0.) - t.z; }
void main(){
 vec2 q = p.xz; float ao = 1., near = 40., sun = 1.; vec2 away = normalize(q - uKey.xz); float slope = length(q - uKey.xz) / uKey.y;
 for (int i = 0; i < 3; i++) { vec4 f = uFoot[i], t = uTurn[i]; if (f.z <= 0.) continue; float s = max(box(q, f, t), 0.), h = t.w; near = min(near, s + h); ao *= 1. - .92 * exp(-s * mix(3.2, .5, clamp(h * .3, 0., 1.)) - h * .5) - .35 * exp(-s * .55 - h * .3);
  float tall = (i == 0 ? uTall.x : i == 1 ? uTall.y : uTall.z), shade = 0.; for (int k = 0; k < 6; k++) { float y = h + tall * (float(k) + .5) / 6., pen = .10 + y * .16; shade = max(shade, smoothstep(pen, -pen * .6, box(q - away * y * slope, f, t))); } sun *= 1. - shade * .93; }
 ao = clamp(ao, 0., 1.); vec3 V = normalize(-w), N = normalize(n); float nv = clamp(abs(dot(N, V)), 0., 1.);
 vec3 s = texture2D(tS, q / 40. + .5).rgb; float grain = s.r, vein = s.g, rough = .35 + grain * .9 + vein * .8, F = .055 + .945 * pow(1. - nv, 5.);
 vec3 R = blurred(gl_FragCoord.xy / uRes, (.0012 + .0036 * min(near, 6.)) * rough * uRes.y * 1.9);
 vec3 stone = mix(uDark, uPale, grain * .75) + vein * uVein + (s.b - .5) * .006;
 vec3 L = uKey - vec3(q.x, 0., q.y); float d2 = dot(L, L), pool = exp(-dot(q - vec2(-.6, -.4), q - vec2(-.6, -.4)) * .010); vec3 lit = vec3(1., .965, .90) * (205. / d2) * (L.y / sqrt(d2)) * pool * sun;
 vec3 c = stone * (lit * 1.05 + uAmb * ao) * uDim; c += R * (F * 1.25 + .10) * mix(1., .72, vein) * mix(.55, 1., ao);
 for (int i = 0; i < 2; i++) { vec4 l = i == 0 ? uFire : uEmber; if (l.w > 0.) { vec3 d = l.xyz - p; float r2 = dot(d, d); c += (i == 0 ? vec3(1., .46, .13) : vec3(1., .20, .04)) * l.w * (stone * 3.2 + .0025) * max(d.y, 0.) / (sqrt(r2) * (r2 + 2.)) * ao; } }
 float far = length(q * vec2(.62, 1.)); gl_FragColor = vec4(c, uA * smoothstep(27., 9., far)); }`}));c.renderOrder=-2,r.add(c);let h=i.getContext(),d=h.getInternalformatParameter(h.RENDERBUFFER,h.RGBA16F,h.SAMPLES)||[],u=Math.min(4,d.length?Math.max(...d):0),f,p,x=[],g=[],m={w:0,h:0},_=()=>({value:new lt}),v=()=>({value:null}),y=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = vec3(0.); float n = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 c = min(texture2D(t, v + (vec2(x, y) * 2. - 1.) * px).rgb, 24.); float l = max(c.r, max(c.g, c.b)), k = 1. / (1. + l * .4); s += c * (smoothstep(.85, 2.2, l) + .012) * k; n += k; } gl_FragColor = vec4(s / n, 1.); }",{t:v(),px:_()}),E=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = texture2D(t, v).rgb * 4.; s += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(s / 8., 1.); }",{t:v(),px:_()}),S=e.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 s = 2. * (texture2D(u, v + px).rgb + texture2D(u, v - px).rgb + texture2D(u, v + vec2(px.x, -px.y)).rgb + texture2D(u, v - vec2(px.x, -px.y)).rgb) + texture2D(u, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(0., px.y) * 2.).rgb + texture2D(u, v - vec2(0., px.y) * 2.).rgb; gl_FragColor = vec4(texture2D(t, v).rgb + s / 12., 1.); }",{t:v(),u:v(),px:_()}),A=e.mat(Au+`uniform sampler2D t, b; uniform float uT;
vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)), s = .8 - .04; if (p < s) return c; float d = 1. - s, n = 1. - d * d / (p + d - s); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
void main(){ vec3 c = texture2D(t, v).rgb + texture2D(b, v).rgb * .16; vec2 e = v - .5; c *= 1. - .58 * smoothstep(.25, .95, length(e * vec2(.9, 1.05)) * 1.25); c = neutral(max(c * 1.16, 0.));
 c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c = mix(c, c * c * (3. - 2. * c), .16); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c += (h(v * 911. + fract(uT)) - .5) * .012; gl_FragColor = vec4(c, 1.); }`,{t:v(),b:v(),uT:{value:0}}),R=()=>{f?.dispose(),p?.dispose(),[...x,...g.flat()].forEach(F=>F.dispose()),x=[],g=[]},b=new Ee,M=new Ee,P=(F,V,Z)=>{F.uniforms.t.value=V.texture,F.uniforms.px.value.set(1/V.width,1/V.height),e.run(F,Z)};return{world:r,U:l,back:o,table:c,last:A,res:m,dress:({beam:F=[.075,.115,.15],amb:V=[.2,.3,.4],stone:Z=[.01,.0125,.017,.036,.046,.06,.03,.046,.062]},H)=>{o.material.uniforms.uBeam.value.fromArray(F),l.uAmb.value.fromArray(V),l.uDark.value.fromArray(Z),l.uPale.value.fromArray(Z,3),l.uVein.value.fromArray(Z,6),H&&(o.material.uniforms.t.value.dispose(),o.material.uniforms.t.value=H)},get full(){return f},size(F,V,Z){let H=Math.round(F*Z),et=Math.round(V*Z);if(!(H===m.w&&et===m.h)){i.setPixelRatio(1),i.setSize(H,et,!1),m.w=H,m.h=et,R(),f=Fs(H,et,{depthBuffer:!0,samples:u}),p=Fs(H/2,et/2,{depthBuffer:!0}),x=[4,8,16].map(G=>Fs(H/G,et/G));for(let G=0,N=H/2,J=et/2;G<5;G++,N/=2,J/=2)g.push([Fs(N,J),Fs(N,J)]);l.uRes.value.set(H,et),[l.tR.value,l.tA.value,l.tB.value,l.tC.value]=[p,...x].map(G=>G.texture)}},render(F,V,Z,{mirror:H=!0,hide:et=[]}={}){b.makeRotationX(V),r.matrix.copy(b),c.position.y=o.position.y=Z;let G=Math.max(0,Math.min(1,(V+.1)/.13));if(l.uA.value=G,c.visible=G>.01,i.setClearColor(0,1),H&&G>.01&&V>.005){M.makeScale(1,-1,1),M.elements[13]=2*Z,r.matrix.multiply(M),c.visible=!1;let J=et.map(vt=>vt.visible);et.forEach(vt=>vt.visible=!1),t.updateMatrixWorld(!0),i.setRenderTarget(p),i.render(t,F),et.forEach((vt,le)=>vt.visible=J[le]),c.visible=!0,r.matrix.copy(b);let j=p;for(let vt of x)P(E,j,vt),j=vt}t.updateMatrixWorld(!0),i.setRenderTarget(f),i.render(t,F),P(y,f,g[0][0]);for(let J=1;J<5;J++)P(E,g[J-1][0],g[J][0]);let N=g[4][0];for(let J=3;J>=0;J--)S.uniforms.t.value=g[J][0].texture,S.uniforms.u.value=N.texture,S.uniforms.px.value.set(1/N.width,1/N.height),e.run(S,g[J][1]),N=g[J][1];A.uniforms.t.value=f.texture,A.uniforms.b.value=N.texture,e.run(A,null)}}}var Yn=56,Ru=5.6,bl=30,Sl=class{constructor(t,e){let n=this.g=new Te,s=[];this.pos=new $e(new Float32Array(Yn*6),3).setUsage(Cr),this.k=new $e(new Float32Array(Yn*8),4).setUsage(Cr),n.setAttribute("position",this.pos),n.setAttribute("k",this.k),this.m=new $e(new Float32Array(Yn*2),1).setUsage(Cr),n.setAttribute("m",this.m);for(let l=0;l<Yn-1;l++)s.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);n.setIndex(s);let r={transparent:!0,depthWrite:!1,toneMapped:!1,side:Oe,blending:Is,blendSrc:Ls,blendDst:Fi};this.u={t:{value:e.texture},uT:{value:0},uGlow:{value:0},uTint:{value:new D(1,1,1)}},this.line=new he(n,new Xe({...r,uniforms:this.u,vertexShader:"attribute vec4 k; attribute float m; varying vec4 q; varying float far; void main(){ q = k; far = m; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec4 q; varying float far; uniform sampler2D t; uniform float uT, uGlow; uniform vec3 uTint;
void main(){ float w = q.w, x = q.x / w, a = q.y, e = uT - a, old = smoothstep(.25, 1.7, a); // e\uFF1A\u8FD9\u4E00\u6BB5\u662F\u54EA\u4E00\u523B\u5192\u51FA\u6765\u7684\uFF0C\u7EB9\u8DEF\u8DDF\u7740\u5B83\u8D70
 vec4 n = textureLod(t, vec2(x * .10 + .3, e * .115), 2.4); float bend = (n.r - .5) * 1.5 + (textureLod(t, vec2(x * .22 + .7, e * .27 + a * .03), 2.4).g - .5) * .8; float y = x + bend * old;
 float line = exp(-pow(x * w / (.030 + a * .022), 2.)) * (1. - smoothstep(.5, 1.6, a) * .75);
 float r = textureLod(t, vec2(y * .30 + .1, e * .085 + .4), 2.4).b, r2 = textureLod(t, vec2(y * .52 - a * .02, e * .16), 2.4).a; float silk = pow(1. - abs(r * 2. - 1.), 7.) + .55 * pow(1. - abs(r2 * 2. - 1.), 9.);
 float body = exp(-y * y * 3.4) * smoothstep(1., .55, abs(x)); float d = line * .62 + old * body * (.13 + silk * .62); d *= q.z * smoothstep(.05, .7, far) * smoothstep(0., .95, far - y * y * .45 + (n.a - .5) * 1.3 * old) * /* \u65AD\u53E3\uFF1A\u79BB\u65AD\u5F00\u5904\u8D8A\u8FD1\u8D8A\u6DE1\uFF0C\u4E24\u8FB9\u5148\u6CA1\u3001\u4E2D\u95F4\u540E\u6CA1\uFF0C\u518D\u88AB\u4E91\u7EB9\u54AC\u788E\uFF0C\u4E0D\u4F1A\u662F\u4E00\u5200\u5207\u5E73 */ smoothstep(${Ru.toFixed(1)}, 1.8, a) * smoothstep(0., .05, a);
 vec3 c = mix(vec3(.34, .42, .54), vec3(.55, .62, .72), clamp(silk * .6 + line, 0., 1.)) * uTint + vec3(1., .30, .07) * uGlow * exp(-a * 7.); d = min(d, .8); gl_FragColor = vec4(c * d, d); }`})),this.line.frustumCulled=!1,this.line.renderOrder=6,this.line.visible=!1,t.add(this.line);let o=this.pg=new nl,a=new cn(1,1);o.index=a.index,o.setAttribute("position",a.attributes.position),o.setAttribute("uv",a.attributes.uv),this.a=new bo(new Float32Array(bl*4),4).setUsage(Cr),this.b=new bo(new Float32Array(bl*4),4).setUsage(Cr),o.setAttribute("A",this.a),o.setAttribute("B",this.b),this.cloud=new he(o,new Xe({...r,uniforms:{t:{value:e.texture},uTint:this.u.uTint},vertexShader:"attribute vec4 A, B; varying vec2 v; varying vec3 q; void main(){ v = uv; q = B.yzw; vec4 m = modelViewMatrix * vec4(A.xyz, 1.); float c = cos(B.x), s = sin(B.x); m.xy += mat2(c, s, -s, c) * position.xy * A.w; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying vec3 q; uniform sampler2D t; uniform vec3 uTint; // q\uFF1A\u6D53\u5EA6\u3001\u6D3B\u4E86\u591A\u5C11\u3001\u968F\u673A\u6570
void main(){ vec2 p = v - .5; float r = length(p) * 2.; if (r >= 1. || q.x < .002) discard; vec2 s = vec2(q.z, q.z * 1.7); vec4 a = textureLod(t, p * vec2(.30, .24) + s + q.y * .06, 1.6); vec4 b = textureLod(t, p * vec2(.62, .46) + s * 2.3 - q.y * .12 + (a.rg - .5) * .34, 1.);
 float n = a.r * .55 + b.g * .45, m = 1. - r; float e = mix(.34, .60, q.y), silk = pow(1. - abs(b.b * 2. - 1.), 3.); float d = smoothstep(e, e + .62, n * .70 + m * .42) * smoothstep(0., .75, m) * (.55 + .75 * silk); d *= q.x; float lit = clamp(.45 + (textureLod(t, p * vec2(.30, .24) + s + q.y * .06 + vec2(-.030, .040), 1.6).r - a.r) * -2.4 + p.y * .3, 0., 1.); vec3 c = mix(vec3(.17, .24, .34), vec3(.52, .60, .70), lit) * uTint; gl_FragColor = vec4(c * d, d); }`})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=7,this.cloud.visible=!1,t.add(this.cloud),this.path=[],this.p=[],this.row=Array.from({length:Yn},()=>({a:0,x:0,y:0,z:0,w:0,s:0}))}trail(t,e,n){let s=this.path;for(s.length||(this.born=t),n*=Math.min(1,(t-this.born)/1.1),!s.length||t-s[0].t>.05?s.unshift({t,x:e.x,y:e.y,z:e.z,s:n}):Object.assign(s[0],{x:e.x,y:e.y,z:e.z,s:n});s.length>2&&t-s[s.length-1].t>Ru+.2;)s.pop()}puff(t,e,n,s,r,o,a,l,c,h){this.p.length>=bl&&this.p.shift(),this.p.push({x:t,y:e,z:n,vx:s,vy:r,vz:o,size:a,grow:l,life:c,dens:h,age:0,r:Math.random()*6.3,w:(Math.random()-.5)*.35,k:Math.random()})}step(t,e){let n=t/1e3,s=this.path,r=!1;if(this.u.uT.value=e,s.length>1&&s.some(o=>o.s>.01)){r=!0;for(let l=0,c=0;l<Yn;l++){let h=(l/(Yn-1))**1.25*Ru,d=e-h;for(;c<s.length-2&&s[c+1].t>d;)c++;let u=s[c],f=s[c+1],p=Math.max(0,Math.min(1,(u.t-d)/Math.max(1e-4,u.t-f.t))),x=Math.min(1,h/2.2),g=d,m=u.x+(f.x-u.x)*p+x*x*(Math.sin(g*.9+h*.7)*.75+Math.sin(g*1.9+1.3)*.42+Math.sin(g*3.7+h)*.16*x),_=u.y+(f.y-u.y)*p+h*(2.7-.15*h)+.03,v=u.z+(f.z-u.z)*p,y=.16+1.75*x**1.7+h*.1,E=d<s[s.length-1].t?0:u.s+(f.s-u.s)*p;Object.assign(this.row[l],{a:h,x:m,y:_,z:v,w:y,s:E})}let o=this.row,a=(l,c,h)=>{let d=Math.max(0,Math.min(1,(l-c)/(h-c)));return d*d*(3-2*d)};for(let l=0;l<5;l++)for(let c=1;c<Yn-1;c++){let h=o[c],d=o[c-1],u=o[c+1],f=Math.min(.5,h.a*.45),p=(h.a-d.a)/(u.a-d.a);h.x+=(d.x+(u.x-d.x)*p-h.x)*f,h.y+=(d.y+(u.y-d.y)*p-h.y)*f}for(let l=0;l<Yn;l++){let c=o[l],h=o[Math.max(0,l-1)],d=o[Math.min(Yn-1,l+1)],u=(d.y-h.y)/(d.a-h.a),f=1-a(c.w,.22,.6)*(1-a(u,.5,2));c.k=c.s*Math.min(1,Math.sqrt(3.4/Math.max(Math.hypot(u,(d.x-h.x)/(d.a-h.a)),.1))),c.m=3*Math.min(f,Math.min(1,c.s*4)),c.l=l?Math.hypot(c.x-h.x,c.y-h.y)/(c.w*.8+.12):0}for(let l=1;l<Yn;l++)o[l].m=Math.min(o[l].m,o[l-1].m+o[l].l);for(let l=Yn-2;l>=0;l--)o[l].m=Math.min(o[l].m,o[l+1].m+o[l+1].l);for(let l=0;l<Yn;l++){let c=o[l];for(let h of[0,1])this.pos.setXYZ(l*2+h,c.x+(h?c.w:-c.w),c.y,c.z),this.k.setXYZW(l*2+h,h?c.w:-c.w,c.a,c.k,c.w),this.m.setX(l*2+h,c.m)}this.m.needsUpdate=!0,this.pos.needsUpdate=this.k.needsUpdate=!0}if(this.line.visible=r,this.p=this.p.filter(o=>(o.age+=n)<o.life),this.cloud.visible=this.p.length>0,this.p.length){r=!0;for(let o=0;o<bl;o++){let a=this.p[o];if(!a){this.b.setXYZW(o,0,0,1,0),this.a.setXYZW(o,0,0,0,0);continue}let l=Math.exp(-n*1.05),c=a.age/a.life;a.vx=a.vx*l+Math.sin(e*.8+a.k*9+a.y*.4)*n*.55,a.vy=a.vy*l+.62*n,a.vz*=l,a.x+=a.vx*n,a.y+=a.vy*n,a.z+=a.vz*n,a.r+=a.w*n,this.a.setXYZW(o,a.x,a.y,a.z,a.size+a.grow*(1-Math.exp(-a.age*.9))),this.b.setXYZW(o,a.r,a.dens*Math.min(1,c*9)*(1-c)**1.15,c,a.k)}this.a.needsUpdate=this.b.needsUpdate=!0}return r}clear(){this.path.length=0,this.p.length=0,this.line.visible=this.cloud.visible=!1}};var Ep=async i=>{let t=new Image;t.src=await i,await t.decode();let e=Be(t.naturalWidth,t.naturalHeight);return e.getContext("2d").drawImage(t,0,0),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),e};function D1(i){let e=Math.round(100*i.height/i.width),n=Be(100,e),s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,100,e);let r=s.getImageData(0,0,100,e).data,o=100,a=0,l=e,c=0;for(let h=3;h<r.length;h+=4)if(r[h]>24){let d=(h-3)/4%100,u=(h-3)/4/100|0;o=Math.min(o,d),a=Math.max(a,d),l=Math.min(l,u),c=Math.max(c,u)}return[o/100,l/e,(a+1)/100,(c+1)/e]}var Cu=async i=>bu(await Ep(i("logo")));async function Tp(i,t){let e=await Promise.all(i.sources.map(async s=>{let r=await Ep(t(s));return[s,{img:r,box:D1(r)}]})),n=Object.fromEntries(e);return bu(n.logo.img),n}var Pu={};Kl(Pu,{COLORS:()=>F1,FIXED:()=>N1,LOOK:()=>U1,back:()=>q1,cigBand:()=>Q1,cigName:()=>tM,cigTip:()=>j1,frame:()=>z1,front:()=>W1,label:()=>k1,mark:()=>Z1,motif:()=>B1,set:()=>H1,side:()=>X1,sources:()=>O1,top:()=>Y1});var U1={film:"gloss",amt:.42,base:"#0c2247",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"silver",liner:"silver",tape:"silver"},N1={brand:"FROZEN QUEEN",kana:"\u30D5\u30ED\u30FC\u30BA\u30F3\u30FB\u30AF\u30A4\u30FC\u30F3",from:"BROWN DUST II",maker:"BROWN DUST II TOBACCO",tar:8,nic:.7,count:20,jan:"2000213",brandFx:"silver"},F1=[["#0c2247","\u591C\u84DD"],["#1d4f8f","\u51B0\u84DD"],["#2b1f55","\u7D2B"],["#0d0d11","\u9ED1"],["#a9cdec","\u6D45\u84DD"],["#f2f4f7","\u767D"]],O1=["bg","arch","queen","queen-fx","sign","logo"],B1=Br,z1="#e6eef8",k1="\u51B0\u96EA\u5973\u738B",H1={tray:3107764,trayInk:"#e8eef6"},Ap=i=>({...i,fx:"none",k:Math.max(At/i.img.height,Ct/i.img.width),x:Ct/2,y:At/2}),V1=i=>({...i.arch,fx:"silver",k:.00465,x:2.75,y:5.59}),Rp=i=>({...i.queen,fx:"auto",plate:i["queen-fx"].img,k:.0033,x:2.96,y:5.945});function G1(i,t){let e=i.sign,n=e.img.width,s=e.img.height,[r,o,a,l]=e.box,c=t.warnB?[4.3,2.7,2.05]:[4.8,4,4],h=Math.min(c[0]/((a-r)*n),c[1]/((l-o)*s));return{...e,fx:"silver",k:h,x:Ct/2-((r+a)/2-.5)*n*h,y:c[2]-((o+l)/2-.5)*s*h}}var Cp=(i,t)=>{if(i.plate!=="color")return;let{g:e}=i,n=i.art.bg.img,s=Math.max(At/n.height,Ct/n.width),r=n.width*s,o=n.height*s;e.save(),e.globalAlpha=.32,e.translate(t,0),e.scale(-1,1),e.drawImage(n,Ct/2-r/2,At/2-o/2,r,o),e.restore()};function W1(i){let{g:t,plate:e,base:n,cfg:s,art:r}=i;if(i.put(Ap(r.bg)),i.put(V1(r)),i.put(Rp(r)),e==="color"){let a=ls(n),l=t.createLinearGradient(0,0,0,2.7);l.addColorStop(0,a(.94)),l.addColorStop(.5,a(.62)),l.addColorStop(1,a(0)),t.fillStyle=l,t.fillRect(0,0,Ct,2.7)}i.plated(a=>J1(a,s,Ct/2,.56,1));let o=At-3.1;if(e==="relief"&&s.warnF){let a=c=>`rgba(0,255,0,${c})`,l=t.createLinearGradient(0,o-.5,0,At);l.addColorStop(0,a(0)),l.addColorStop(.2,a(.9)),l.addColorStop(1,a(1)),t.fillStyle=l,t.fillRect(0,o-.5,Ct,4)}s.warnF&&i.notice([[Nr[s.nf],14]],o-.9,At-.27,{ink:"#ffffff",glow:n})}function q1(i){let{cfg:t,art:e,base:n}=i,s=Ap(e.bg);i.put(s),i.put(G1(e,t)),$1(i,s,t.warnB?ul:At-.6,t.warnB?1:.8);let r=t.warnB?ul-.12:At-.45;i.plated(o=>en(o,Ct/2,r-.2,1.5)),t.warnB&&i.notice([[Fr[t.nb],14],[Or,13]],ul+.1,At-.27,{ink:"#ffffff",glow:n})}function X1(i,t){Cp(i,jt),!i.cfg.warnF&&(i.g.save(),i.g.translate(t==="left"?jt:-Ct,0),i.put(Rp(i.art)),i.g.restore())}function Y1(i){let{g:t,plate:e,cfg:n}=i;Cp(i,jt*2+1),i.brand(Ct/2,jt/2-.02,.6,Ct-1),i.plated(s=>en(s,Ct/2,jt/2+.36,1.3)),e!=="relief"&&(t.fillStyle=e==="color"?"#dfe6ee":"#00ff00",t.fillRect(.45,.42,Ct-.9,.025),t.fillRect(.45,jt-.445,Ct-.9,.025))}var Z1=(i,t)=>t==="side"?i.brand(2.9,.92,.47,3.4,{align:"left"}):i.brand(2.78,1.12,.36,1.75);function $1(i,t,e,n){let{g:s,plate:r,S:o,base:a,sheet:l}=i,c=l.tmp||=Be(Ct*o,At*o),h=c.getContext("2d"),d=(u,f,p)=>{let x=u.createLinearGradient(0,e-n,0,At);for(let[g,m]of f)x.addColorStop(Math.min(1,Math.max(0,(g-(e-n))/(At-e+n))),p(m));return x};if(r!=="color"){s.fillStyle=d(s,[[e-n,0],[e,.66],[At,1]],u=>r==="relief"?`rgba(0,255,0,${u})`:`rgba(0,0,0,${u})`),s.fillRect(0,e-n,Ct,At);return}h.setTransform(o,0,0,o,0,0),h.globalCompositeOperation="source-over",h.clearRect(0,0,Ct,At),h.imageSmoothingQuality="high",l.stamp(h,r,t),h.globalCompositeOperation="destination-in",h.fillStyle=d(h,[[e-n,0],[e-n*.3,.05],[e+.6,.16],[At-.9,.3],[At,.72]],u=>`rgba(0,0,0,${u})`),h.fillRect(0,0,Ct,At),h.globalCompositeOperation="source-over",s.drawImage(c,0,0,Ct,At),s.fillStyle=d(s,[[e-n,0],[e-n*.35,.16],[e+.25,.36],[At-.8,.46],[At,.76]],ls(a)),s.fillRect(0,e-n,Ct,At)}function J1(i,t,e,n,s){let r="letterSpacing"in i,o=.69*s,a=.018*o;i.font=`${o}px ${fl}`,i.textAlign="left",i.textBaseline="alphabetic",r&&(i.letterSpacing=a+"px");let l=i.measureText(t.brand).width-(r?a:0),c=4.82*s/l;i.save(),i.translate(e-2.41*s,n+.46*s),i.scale(c,c),i.fillText(t.brand,0,0),i.restore(),r&&(i.letterSpacing="0px");let h=1.62*s,d=n+.98*s;en(i,e,d,h);for(let u of[-1,1]){let f=e+u*1.08*s,p=e+u*2.41*s;i.fillRect(Math.min(f,p),d-.0065*s,Math.abs(p-f),.013*s),K1(i,e+u*.98*s,d,.06*s)}}function K1(i,t,e,n){i.beginPath(),i.moveTo(t,e-n),i.quadraticCurveTo(t+n*.1,e-n*.1,t+n,e),i.quadraticCurveTo(t+n*.1,e+n*.1,t,e+n),i.quadraticCurveTo(t-n*.1,e+n*.1,t-n,e),i.quadraticCurveTo(t-n*.1,e-n*.1,t,e-n),i.fill()}function j1({both:i,foil:t,cw:e}){i((n,s)=>{n.fillStyle=t(n,s),n.fillRect(0,20,e,12),n.fillRect(0,40,e,3)});for(let n=0;n<4;n++)for(let s=0;s<6;s++)i((r,o)=>{r.globalAlpha=o==="c"?.5:.6,r.fillStyle=r.strokeStyle=t(r,o),Br(r,(s+n%2/2)*e/6+26,96+n*62,13),r.globalAlpha=1});for(let n of[e*.25,e*.75])i((s,r)=>{s.fillStyle=s.strokeStyle=t(s,r),Br(s,n,480,62)})}function Q1({both:i,foil:t,metal:e,light:n,cw:s,tip:r,art:o}){i((c,h)=>{c.fillStyle=t(c,h),c.fillRect(0,622,s,5),c.fillRect(0,765,s,5),e&&c.fillRect(0,r-40,s,40)}),i((c,h)=>{let d=Be(480,82),u=d.getContext("2d");u.translate(0,82),u.rotate(-Math.PI/2),u.drawImage(o.arch.img,102,460,84,480,0,0,82,480),u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-in",u.fillStyle=h==="c"?e?"#f2f6fb":n:t(c,h),u.fillRect(0,0,480,82);for(let f=0;f<2;f++)c.drawImage(d,0,640,s,112)})}function tM({g:i,both:t,foil:e,metal:n,name:s,cw:r,tip:o,theme:a,art:l,cfg:c}){i.textAlign="center",i.fillStyle=s;for(let h of[r*.25,r*.75])i.font=`700 44px ${fl}`,i.fillText(c.brand,h,o+66,286),en(i,h,o+112,140),i.textAlign="center",a&&t((d,u)=>{let f=l.sign,p=f.box,x=(p[2]-p[0])*f.img.width,g=(p[3]-p[1])*f.img.height,m=470,_=Math.min(180,m*g/x),v=Be(m,_),y=v.getContext("2d");y.drawImage(f.img,p[0]*f.img.width,p[1]*f.img.height,x,g,0,0,m,_),y.globalCompositeOperation="source-in",y.fillStyle=u==="c"?n?n[2]:s:e(d,u),y.fillRect(0,0,m,_),d.save(),d.translate(h+_/2,o+190),d.rotate(Math.PI/2),d.drawImage(v,0,0),d.restore()})}var Uu={};Kl(Uu,{COLORS:()=>iM,FIXED:()=>nM,LOOK:()=>eM,back:()=>yM,cigBand:()=>TM,cigName:()=>AM,cigTip:()=>EM,emblem:()=>mM,faceOut:()=>uM,frame:()=>aM,front:()=>vM,holes:()=>SM,hollow:()=>hM,ink:()=>Pp,inside:()=>cM,label:()=>dM,light:()=>fM,liner:()=>lM,mark:()=>bM,motif:()=>oM,paper:()=>wM,set:()=>pM,side:()=>_M,sources:()=>sM,title:()=>Du,titleFile:()=>rM,top:()=>MM});var eM={film:"gloss",amt:.42,base:"#f7a8bf",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"silver",tape:"gold"},nM={brand:"KIRBY",kana:"\u661F\u306E\u30AB\u30FC\u30D3\u30A3\u30FB\u30AF\u30EA\u30FC\u30E0\u30FB1",maker:"DREAM LAND TOBACCO",tar:1,nic:.1,count:20,jan:"2000220",brandFx:"gold"},iM=[["#f7a8bf","\u7C89"],["#fbf0df","\u5976\u6CB9"],["#e2506f","\u8349\u8393"],["#9fd3f2","\u5929\u84DD"],["#c3b1ee","\u6DE1\u7D2B"],["#1b1557","\u591C\u84DD"]],sM=["logo","logo-c","logo-fx","face","crowd"],Du='"Round","Hiragino Maru Gothic ProN",sans-serif',rM=["Round","round.woff2"],oM=(i,t,e,n)=>zi(i,t,e,n,.15),aM="#f0c458",lM="#eab8c6",cM="#e9bb55",hM=!0,uM=!0,fM=.72,dM="\u661F\u4E4B\u5361\u6BD4",pM={smoke:[1.16,1.03,.98],tray:16292532,trayInk:"#ffe2a8",beam:[.16,.085,.115],amb:[.36,.22,.34],stone:[.014,.0105,.016,.052,.04,.058,.058,.038,.056]},mM="star",Lu="#241a6e",Pp=i=>Uo(i.base)==="#ffffff"?"#ffffff":Lu,Iu=(i,t,e,n,s={})=>({...i,fx:"none",k:t/i.img.width,x:e,y:n+t*i.img.height/i.img.width/2,...s}),wl=(i,t)=>{i.plate==="color"&&(i.g.save(),t(i.g),i.g.restore())},Ip=(i,t,e)=>i.notice(t,e,At-.27,Pp(i.cfg)===Lu?{ink:Lu,glow:"#ffe9ef",edge:.03,blur:.7}:{ink:"#ffffff",glow:i.base,edge:.05}),Lp=(i,t)=>i.plated(e=>{for(let[n,s,r,o]of t)zi(e,n,s,r,o||0)}),gM=(i,t,e,n,s)=>{let r=i.createRadialGradient(t,e,0,t,e,n),o=ls("#ffe9ee");r.addColorStop(0,o(s)),r.addColorStop(.45,o(s*.55)),r.addColorStop(1,o(0)),i.fillStyle=r,i.fillRect(t-n,e-n,2*n,2*n)};function xM(i,t,e,n){let s=i,r=()=>(s=s*16807%2147483647)/2147483647,o=[];for(let a=0;a<t*30&&o.length<t;a++){let l=.05+.08*r()**2.2,c=.1+(e-.2)*r(),h=.1+(n-.2)*r();o.some(d=>Math.hypot(d[0]-c,d[1]-h)<d[2]+l+.28)||o.push([c,h,l,(r()-.5)*.9])}return o}var Dp=(i,t,e,n)=>wl(i,s=>{s.fillStyle="rgba(255,255,255,.30)";for(let[r,o,a,l]of xM(n,26,t,e))zi(s,r,o,a,l)});function vM(i){let{cfg:t,art:e,plate:n}=i;wl(i,l=>gM(l,2.2,3.4,6,.7));let s=Iu(e.face,4.15,Ct/2,2.86);i.put(s),n==="relief"&&i.put({...s,fx:"emboss"});let r=3.7,o=r*e["logo-c"].img.height/e["logo-c"].img.width,a=1.02;i.put({...Iu(e["logo-c"],r,Ct/2,a-o/2),fx:"auto",plate:e["logo-fx"].img}),n==="relief"&&i.put({...Iu(e.logo,r,Ct/2,a-o/2),fx:"emboss"}),i.text("CREAM 1",Ct/2+.02,2.72,.2,{font:Du,weight:800,align:"center",track:.14,fx:"gold"}),Lp(i,[[Ct/2-.78,2.655,.065,.2],[Ct/2+.78,2.655,.065,-.2]]),t.warnF&&Ip(i,[[Nr[t.nf],14]],5.72)}function yM(i){let{cfg:t,art:e,base:n,plate:s}=i,r=e.crowd.img;if(wl(i,o=>{let a=Ct/r.width;o.drawImage(r,0,-.35,Ct,r.height*a)}),!!t.warnB){if(wl(i,o=>{let a=ls(n),l=o.createLinearGradient(0,3.45,0,4.8);l.addColorStop(0,a(0)),l.addColorStop(.55,a(.82)),l.addColorStop(1,a(1)),o.fillStyle=l,o.fillRect(0,3.45,Ct,At)}),s==="relief"){let o=i.g,a=c=>`rgba(0,255,0,${c})`,l=o.createLinearGradient(0,4.1,0,4.8);l.addColorStop(0,a(0)),l.addColorStop(1,a(1)),o.fillStyle=l,o.fillRect(0,4.1,Ct,At)}Ip(i,[[Fr[t.nb],14],[Or,13]],4.5)}}function _M(i,t){Dp(i,jt,At,t==="left"?5:77)}function MM(i){Dp(i,Ct,jt,31),i.plated(t=>en(t,Ct/2,jt/2,2.6)),Lp(i,[[.75,jt/2,.13,.2],[Ct-.75,jt/2,.13,-.2]])}function bM(i,t){i.plated(e=>t==="side"?en(e,3.8,.68,1.75):en(e,2.78,.98,1.2))}var SM=[1.18,1.27,1.36,1.45],wM="#fff5e4";function EM({g:i,both:t,foil:e,cw:n,art:s}){let r=s.face.img,o=250,a=o*r.height/r.width;t((l,c)=>{l.fillStyle=e(l,c),l.fillRect(0,20,n,12)});for(let l of[n*.25,n*.75])i.drawImage(r,l-o/2,104,o,a);t((l,c)=>{l.globalAlpha=c==="c"?.9:1,l.fillStyle=e(l,c);for(let h=0;h<3;h++)for(let d=0;d<6;d++)zi(l,(d+h%2/2)*n/6+30,436+h*72,14,.2);l.globalAlpha=1})}function TM({g:i,f:t,both:e,foil:n,cw:s,tip:r,cfg:o}){let a=[96,172,70,132,206,84,150,110],l=a.length,c=s/l,h=r+26,d=u=>{u.beginPath(),u.moveTo(-4,r-40),u.lineTo(-4,h);for(let f=0;f<l;f++){let p=f*c,x=c*.36,g=r+a[f];u.lineTo(p+c*.14,g-x),u.arc(p+c/2,g-x,x,Math.PI,0,!0),u.lineTo(p+c*.86,h),u.arc(p+c,h,c*.14,Math.PI,0)}u.lineTo(s+4,r-40),u.closePath()};e((u,f)=>{d(u),u.strokeStyle=n(u,f),u.lineWidth=9,u.stroke()}),d(i),i.fillStyle=o.base,i.fill(),d(t),t.fillStyle="#00c800",t.fill(),i.fillRect(0,r-48,s,16),t.fillRect(0,r-48,s,16)}function AM({both:i,foil:t,cw:e,tip:n}){i((s,r)=>{s.fillStyle=t(s,r),s.textAlign="center",s.font=`800 25px ${Du}`;for(let o of[e*.25,e*.75])en(s,o,n+290,190),s.fillText("CREAM 1",o,n+380),[[0,430,20],[30,486,14],[-20,536,11],[11,582,8],[-7,620,6]].forEach(([a,l,c],h)=>zi(s,o+a,n+l,c,h*.5))})}var Ou={};Kl(Ou,{COLORS:()=>CM,FIXED:()=>RM,LOOK:()=>Fp,back:()=>qM,cigBand:()=>JM,cigName:()=>KM,cigTip:()=>$M,emblem:()=>NM,frame:()=>DM,front:()=>WM,holes:()=>FM,ink:()=>Op,inside:()=>UM,label:()=>BM,light:()=>OM,mark:()=>ZM,motif:()=>kM,paper:()=>kp,set:()=>zM,side:()=>XM,sources:()=>PM,title:()=>IM,titleFile:()=>LM,top:()=>YM});var Fp={film:"gloss",amt:.42,base:"#234a1f",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"gold",tape:"gold"},RM={brand:"SNAKE EATER",kana:"\u30B9\u30CD\u30FC\u30AF\u30A4\u30FC\u30BF\u30FC\u30FB21",maker:"FOX UNIT TOBACCO",tar:21,nic:1.9,count:20,jan:"2000237",brandFx:"silver"},CM=[["#234a1f","\u4E1B\u6797"],["#6a5a2c","\u67AF\u8349"],["#8b7a58","\u6C99\u6F20"],["#3a4a55","\u96E8\u6797\u591C"],["#5a2a26","\u7EA2\u571F"],["#26282a","\u591C\u6218"]],PM=["logo","logo-c","three","face","duo","camo","strokes"],IM='"Slab",sans-serif',LM=["Slab","slab.woff2"],DM="#c9b45e",UM="#b9c79a",NM="shell",FM=[],OM=1.25,BM="\u98DF\u86C7\u8005",zM={smoke:[1,1,.97],tray:4672324,trayInk:3092780,beam:[.085,.095,.07],amb:[.2,.235,.19],stone:[.011,.0135,.008,.044,.05,.032,.046,.058,.034]},Op=i=>Uo(i.base)==="#ffffff"?"#f3f4e8":"#12160d",kM=(i,t,e,n)=>{i.save(),i.translate(t,e),i.rotate(.5+t*.7+e*.3),i.beginPath(),i.moveTo(-n,.1*n),i.quadraticCurveTo(-.35*n,-.62*n,.55*n,-.34*n),i.quadraticCurveTo(.95*n,-.2*n,n,.12*n),i.quadraticCurveTo(.3*n,.42*n,-n,.1*n),i.fill(),i.restore()},Up="#0f2210",HM="#aebd12",El=(i,t)=>{i.plate==="color"&&(i.g.save(),t(i.g),i.g.restore())},Nu=(i,t,e,n,s)=>El(i,r=>{let o=ls(n),a=r.createLinearGradient(0,t,0,e);for(let[l,c]of s)a.addColorStop(l,o(c));r.fillStyle=a,r.fillRect(0,t,Ct,At-t)}),Bp=(i,t,e)=>i.notice(t,e,At-.27,{ink:"#ffffff",glow:"#12210d",edge:.05}),VM=(i,t)=>"#"+[1,3,5].map(e=>Math.round(parseInt(i.slice(e,e+2),16)*t).toString(16).padStart(2,"0")).join(""),Np=new Map,GM=(i,t,e,n,s,r,o)=>{let a=Np.get(o);if(!a){a=Be(t.width,t.height);let l=a.getContext("2d");l.drawImage(t,0,0),l.globalCompositeOperation="source-in",l.fillStyle=o,l.fillRect(0,0,a.width,a.height),Np.set(o,a)}i.drawImage(a,e,n,s,r)};function zp(i,t,e,n){let{g:s,plate:r,art:o}=i,a=o["logo-c"].img,l=n*a.height/a.width;s.save(),r==="color"?s.drawImage(a,t-n/2,e,n,l):(s.fillStyle=r==="foil"?"#00ff00":"#b00000",en(s,t,e+l*.46,n)),s.restore()}var Fu=(i,t,e,n,s,r,o)=>{i.save(),o!==Fp.base&&(i.fillStyle=o,i.fillRect(e,n,s,r),i.globalAlpha=.82,i.globalCompositeOperation="luminosity"),i.drawImage(t,e,n,s,r),i.restore()};function WM(i){let t=i.art.face,e=Ct/t.img.width;i.put({...t,fx:"none",k:e,x:Ct/2,y:t.img.height*e/2}),Nu(i,0,2.6,Up,[[0,.72],[.6,.5],[1,0]]),zp(i,Ct/2,.52,4.76),Nu(i,5,At,Up,[[0,0],[.25,.34],[1,.5]]),i.cfg.warnF&&Bp(i,[[Nr[i.cfg.nf],14]],5.72)}function qM(i){let{cfg:t,art:e}=i,n=e.duo.img,s=Ct/883,r=-61*s,o=n.width*s,a=n.height*s;El(i,l=>{let c=Be(n.width,n.height),h=c.getContext("2d");h.fillStyle="#fff",h.fillRect(0,0,c.width,c.height),h.globalCompositeOperation="destination-out",h.drawImage(n,0,0),l.fillStyle="#cfdcb4",l.fillRect(0,0,Ct,At),l.globalCompositeOperation="multiply",l.drawImage(n,r,.1,o,a),l.globalCompositeOperation="source-over",l.drawImage(c,r,.1,o,a)}),t.warnB&&(Nu(i,3.7,At,VM(t.base,.78),[[0,0],[.24,.62],[.5,.84],[1,.95]]),Bp(i,[[Fr[t.nb],14],[Or,13]],4.5))}function XM(i){El(i,t=>Fu(t,i.art.camo.img,0,0,3.283,At,i.base))}function YM(i){El(i,t=>{t.translate(0,jt),t.rotate(-Math.PI/2),Fu(t,i.art.camo.img,0,0,jt,Ct*1.12,i.base)}),zp(i,Ct/2,.66,3.7)}function ZM(i,t){i.plate==="color"&&(i.g.fillStyle=Op(i.cfg),t==="side"?en(i.g,3.98,.72,2.12):en(i.g,2.78,.98,1.4))}var kp="#583419";function $M({g:i,both:t,foil:e,cw:n,tip:s,art:r,cfg:o}){let a=21,l=()=>(a=a*16807%2147483647)/2147483647,c=2300;i.save(),i.beginPath(),i.rect(0,s,n,c),i.clip(),i.fillStyle=kp,i.fillRect(0,s,n,c);for(let d=0;d<1500;d++){let u=l()*n,f=s+l()*(c-s),p=20+l()*90;i.strokeStyle=l()<.5?`rgba(38,20,8,${.05+l()*.12})`:`rgba(196,140,86,${.04+l()*.1})`,i.lineWidth=.6+l()*1.6,i.beginPath(),i.moveTo(u,f),i.quadraticCurveTo(u+p*.4,f+p*.62,u+p*.8,f+p*1.5),i.stroke()}let h=(d,u,f,p)=>{i.strokeStyle=f,i.lineWidth=p,i.beginPath(),i.moveTo(0,d),i.lineTo(n,u),i.stroke()};for(let d=-3;d<9;d++){let u=s+d*330;h(u,u+330,"rgba(30,15,6,.55)",3),h(u+4,u+334,"rgba(214,160,104,.28)",2);for(let f=1;f<6;f++){let p=f*54+l()*14;i.strokeStyle="rgba(40,21,9,.26)",i.lineWidth=1.6+l(),i.beginPath(),i.moveTo(0,u+p),i.bezierCurveTo(n*.3,u+p+74,n*.7,u+p+250,n,u+p+316),i.stroke()}}i.restore();for(let[d,u]of[[0,1],[n,-1]])i.save(),i.translate(d,0),i.scale(u,1),Fu(i,r.strokes.img,0,0,n/2+1,s,o.base),i.restore();t((d,u)=>{d.fillStyle=e(d,u),d.fillRect(0,20,n,10)})}function JM({g:i,f:t,both:e,foil:n,cw:s,tip:r}){let o=r-70,a=r+96,l=(c,h)=>{c.beginPath();for(let d of[0,1])for(let u=0;u<=80;u++){let f=d?1-u/80:u/80,p=Math.max(0,Math.cos(f*Math.PI*4+Math.PI))**.8*46;c[!d&&!u?"moveTo":"lineTo"](f*s,d?a+p+h:o-p-h)}c.closePath()};e((c,h)=>{l(c,12),c.fillStyle=n(c,h),c.fill()}),l(i,0),i.fillStyle="#0d120a",i.fill(),l(t,0),t.fillStyle="#00c800",t.fill(),e((c,h)=>{l(c,-7),c.strokeStyle=n(c,h),c.lineWidth=2.5,c.stroke()})}function KM({g:i,both:t,foil:e,cw:n,tip:s,theme:r,art:o}){let a=o.logo.img,l=196,c=l*a.height/a.width;for(let h of[n*.25,n*.75])r?(t((d,u)=>{d.fillStyle=u==="c"?"#e9c877":e(d,u),en(d,h,s+13-c*.04,l)}),GM(i,o.three.img,h-l/2,s+13-c/2,l,c,HM)):(i.fillStyle="#1c2a14",en(i,h,s+150,200))}var di={queen:{id:"queen",...Pu},kirby:{id:"kirby",...Uu},snake:{id:"snake",...Ou}};var zu=(i,t,e,n,s={})=>{let o=Be(640,640),a=o.getContext("2d");a.scale(640/(2*t),640/(2*t)),n(a,t);let l=new he(new as(t,64).rotateX(-Math.PI/2),new ke({map:yn(o,{up:!1}),transparent:!0,metalness:.9,roughness:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,...s}));return l.position.y=e,i.add(l),l},ku=(i,t,e)=>{let n=41,s=()=>(n=n*16807%2147483647)/2147483647,r=zu(i,t,e,o=>{for(let a=0;a<26;a++){let l=s()*6.283,c=t*.55*Math.sqrt(s()),h=t+Math.cos(l)*c,d=t+Math.sin(l)*c,u=t*(.1+s()*.26),f=o.createRadialGradient(h,d,0,h,d,u),p=70+s()*60;f.addColorStop(0,`rgba(${p},${p*.98},${p*.95},.34)`),f.addColorStop(1,`rgba(${p},${p},${p},0)`),o.fillStyle=f,o.fillRect(0,0,2*t,2*t)}for(let a=0;a<2600;a++){let l=s()*6.283,c=t*.92*s()**.8,h=60+s()*150,d=.004+s()**4*.026;o.fillStyle=`rgba(${h},${h*.985},${h*.96},${.4+s()*.5})`,o.save(),o.translate(t+Math.cos(l)*c,t+Math.sin(l)*c),o.rotate(s()*6),o.fillRect(-d,-d*.4,2*d,.8*d),o.restore()}},{metalness:0,roughness:1,opacity:0,polygonOffsetFactor:-3});r.renderOrder=2,i.userData.dust=r.material};function Vp(i,t=144){let e=[];i.forEach(([l,c,h=0],d)=>{let u=i[d-1],f=i[d+1];if(!h||!u||!f)return e.push([l,c]);let p=Math.hypot(u[0]-l,u[1]-c),x=Math.hypot(f[0]-l,f[1]-c),g=Math.min(h,p*.49,x*.49),m=[l+(u[0]-l)/p*g,c+(u[1]-c)/p*g],_=[l+(f[0]-l)/x*g,c+(f[1]-c)/x*g];for(let v=0;v<=6;v++){let y=v/6,E=1-y;e.push([E*E*m[0]+2*E*y*l+y*y*_[0],E*E*m[1]+2*E*y*c+y*y*_[1]])}});let n=new os(e.map(([l,c])=>new lt(l,c)),t),s=n.attributes.uv,r=e.length,o=0,a=e.map((l,c)=>o+=c?Math.hypot(l[0]-e[c-1][0],l[1]-e[c-1][1]):0);for(let l=0;l<=t;l++)for(let c=0;c<r;c++)s.setXY(l*r+c,l/t*12,a[c]);return n}function jM(i,t,e){let{tray:n,trayInk:s}=t.set,r=152,o=Vp([[0,0],[2.34,0,.03],[2.44,.1,.03],[2.44,.2,.02],[2.57,.24,.02],[2.57,.3,.01],[2.53,.32,.01],[2.53,.36,.01],[2.56,.38,.01],[2.56,.84,.01],[2.53,.86,.01],[2.53,.9,.01],[2.57,.92,.01],[2.57,1.1,.02],[2.47,1.2,.02],[2.27,1.2,.02],[2.2,1.13,.02],[2.12,.62,.06],[2.06,.58,.03],[1.94,.36,.1],[1.74,.255,.1],[1.3,.255,.01],[1.28,.235,.01],[1.24,.235,.01],[1.22,.255,.01],[0,.255]],288),a=o.attributes.position;for(let h=0;h<a.count;h++){let d=a.getX(h),u=a.getY(h),f=a.getZ(h);if(u<.93||Math.hypot(d,f)<2.1)continue;let p=9;for(let g=0;g<4;g++){let m=Math.PI/4+g*Math.PI/2;d*Math.cos(m)+f*Math.sin(m)>0&&(p=Math.min(p,Math.abs(-d*Math.sin(m)+f*Math.cos(m))))}let x=.93+.05*Math.min(1,p/.4)**2;p<.44&&a.setY(h,Math.min(u,x+(u-.93)*.04))}o.computeVertexNormals();{let h=o.attributes.normal,d=a.count/289;for(let u=0;u<d;u++){let f=u,p=288*d+u,x=[0,1,2].map(m=>h.getComponent(f,m)+h.getComponent(p,m)),g=Math.hypot(...x)||1;for(let m of[f,p])h.setXYZ(m,x[0]/g,x[1]/g,x[2]/g)}}let l=new ie(s),c=`vec3(${l.r.toFixed(4)}, ${l.g.toFixed(4)}, ${l.b.toFixed(4)})`;i.add(new he(o,Fn(new vn({color:n,metalness:.92,roughness:.52,side:Oe,anisotropy:.35,anisotropyRotation:Math.PI/2,envMap:e,envMapIntensity:.95}),{key:"gunmetal",hair:.05,run:.05,from:.55,to:1.15,shade:`
 { float rr = length(vPos.xz), out0 = step(2.3, rr), a = atan(vPos.z, vPos.x); vec3 p3 = vPos * 3.1; float big = mn3(p3) * .6 + mn3(p3 * 2.7 + 3.) * .4, fine = mn3(vPos * 95.);
 diffuseColor.rgb *= .86 + .22 * big + .16 * (fine - .5); roughnessFactor += .16 * (fine - .5) + .10 * (big - .5);
 float inn = smoothstep(2.24, 2.12, rr) * step(.24, vPos.y); diffuseColor.rgb = mix(diffuseColor.rgb, ${c} * (.8 + .4 * big), inn * smoothstep(1.15, .5, vPos.y)); // \u91CC\u9762\u7528\u4E45\u4E86\uFF0C\u718F\u5F97\u66F4\u9ED1
 float band = smoothstep(.375, .395, vPos.y) * smoothstep(.845, .825, vPos.y) * step(2.45, rr), wear = 0.;
 if (band > 0.) { vec2 k = vec2(a * ${(r/6.283185).toFixed(5)}, vPos.y * ${(r/(6.283185*2.56)).toFixed(5)}), d = abs(fract(vec2(k.x + k.y, k.x - k.y) * .5) - .5) * 2.; float hh = min(1. - d.x, 1. - d.y); hh = 1. - max(d.x, d.y); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); normal = normalize(abs(det) * normal - sign(det) * (dFdx(hh) * r1 + dFdy(hh) * r2) * .075 * band); diffuseColor.rgb *= mix(1., mix(.30, 1.12, smoothstep(.0, .35, hh)), band); wear += band * smoothstep(.72, .95, hh) * (.35 + .5 * big); }
 float lip = max(smoothstep(.034, .0, abs(vPos.y - 1.115)) * step(2.5, rr), max(smoothstep(.030, .0, abs(vPos.y - 1.19)) * out0 * step(1.1, vPos.y), smoothstep(.022, .0, abs(rr - 2.565)) * (smoothstep(.02, .0, abs(vPos.y - .245)) + smoothstep(.018, .0, abs(vPos.y - .925))))); vec4 slot = vec4(0.); float cr = abs(abs(vPos.x) - abs(vPos.z)) * .70711, edge = smoothstep(.050, .0, abs(cr - .455)) * smoothstep(.93, 1.0, vPos.y) * out0; wear += max(lip, edge) * smoothstep(.22, .62, big * .75 + fine * .35); wear += .10 * smoothstep(.76, .84, mn3(vPos * vec3(7., 40., 7.))) * out0 * (1. - band);
 wear = clamp(wear, 0., 1.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .57, .56), wear * .85); roughnessFactor = mix(roughnessFactor, .30, wear);
 float groove = smoothstep(.030, .0, abs(vPos.y - .34)) + smoothstep(.030, .0, abs(vPos.y - .88)); diffuseColor.rgb *= 1. - .6 * min(groove, 1.) * step(2.4, rr); diffuseColor.rgb *= mix(.4, 1., smoothstep(-.02, .20, vPos.y)); }`}))),Object.assign(i.userData,{r:2,reach:2.6,rim:1.2,floor:.265}),ku(i,1.68,.262)}var Bu=16,QM=`
varying vec3 vCam, vNo;
vec3 sky(vec3 o, float r){ return textureCubeUV(envMap, envMapRotation * normalize(mat3(uTurn) * o), r).rgb; }
vec3 cutOf(vec3 p){ // \u5BF9\u9762\u90A3\u5757\u523B\u9762\u671D\u54EA
 float row = floor(clamp(p.y, 0., .77) / .385), a = atan(p.z, p.x) * ${(Bu/6.283185).toFixed(5)} + .5 * mod(row, 2.), f = fract(a), up = fract(clamp(p.y, 0., .77) / .385), tip = step(abs(f - .5) * 2., 1. - up); float c = (floor(a) + mix(step(.5, f), .5, tip) - .5 * mod(row, 2.)) * ${(6.283185/Bu).toFixed(5)};
 return normalize(vec3(cos(c), mix(-.95, -.42, row) + .22 * tip, sin(c))); }
vec3 through(vec3 p, vec3 d){
 float ty = d.y < 0. ? -p.y / d.y : 9., a = dot(d.xz, d.xz), b = dot(p.xz, d.xz), c = dot(p.xz, p.xz) - 6.1, tr = (-b + sqrt(max(b * b - a * c, 0.))) / max(a, 1e-4), t = min(ty, tr); vec3 q = p + d * t, n;
 float blur = clamp(length(fwidth(q)) * 1.2, .06, .5);
 if (ty < tr) { float r = length(q.xz), s = atan(q.z, q.x) * 3.8197; float k = (abs(fract(s) - .5) - .25) * 2.6; n = normalize(vec3(-q.z, 0., q.x) / max(r, .01) * k * smoothstep(.1, .5, r) * (1. - smoothstep(.05, .22, length(fwidth(q)))) + vec3(q.x, 0., q.z) / max(r, .01) * .22 + vec3(0., -1., 0.)); } else n = cutOf(q);
 vec3 o = refract(d, -n, 1.53), tone = exp(-t * vec3(.46, .15, .05)), col, back = reflect(d, n); if (back.y < 0.) back.y = -back.y; float c0 = dot(d, n), over = smoothstep(-.10, .14, 2.341 * (1. - c0 * c0) - 1.); col = sky(back, blur) * over; // \u5168\u53CD\u5C04\uFF1A\u4EAE
 if (over < 1.) { o = dot(o, o) < .001 ? normalize(d - n * c0) : o; vec3 bend = (o - d) * .045; vec3 m = sky(o, blur); vec3 out1 = .62 * vec3(sky(o - bend, blur).r, m.g, sky(o + bend, blur).b); col += mix(vec3(dot(out1, vec3(.3, .59, .11))), out1, .75) * (1. - over); } // \u6298\u51FA\u53BB\uFF1A\u8FB9\u4E0A\u5E26\u4E00\u70B9\u70B9\u5F69
 return tone * col; }`;function Hp(i,t,e){let n={value:new Ee},s=Fn(new vn({color:329741,metalness:0,roughness:.035,ior:1.54,envMap:i,envMapIntensity:1.1,side:Oe}),{key:e,from:.55,to:1.15,vpars:`
varying vec3 vCam, vNo;`,vertex:`
 vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vNo = normal;`,pars:`
uniform mat4 uTurn;`,after:`
 { vec3 I = normalize(vPos - vCam), n = ${t?"normalize(cross(dFdx(vPos), dFdy(vPos)))":"normalize(vNo)"}; n *= dot(n, I) > 0. ? -1. : 1.; float f = .045 + .955 * pow(1. - max(dot(n, -I), 0.), 5.);
 outgoingLight += through(vPos, refract(I, n, .650)) * (1. - f) * 1.1; }`}),r=s.onBeforeCompile;return s.onBeforeCompile=o=>{r(o),o.uniforms.uTurn=n,o.fragmentShader=o.fragmentShader.replace("void main() {",QM+`
void main() {`)},s.userData.turn=n,s}function tb(i,t,e){let n=Bu,s=[],r=(f,p,x)=>s.push(...f,...p,...x),o=(f,p,x)=>{let g=x/n*2*Math.PI;return[Math.cos(g)*f,p,Math.sin(g)*f]},a=[[1.8,0,0],[2.4,.385,.5],[2.615,.77,0]];for(let f=0;f<2;f++){let[p,x,g]=a[f],[m,_,v]=a[f+1],y=v>g?0:1;for(let E=0;E<n;E++){let S=o(p,x,E+g),A=o(p,x,E+1+g),R=o(m,_,E+v+y),b=o(m,_,E-1+v+y);r(S,R,A),r(S,b,R)}}for(let f=0;f<n;f++)r([0,0,0],o(1.8,0,f),o(1.8,0,f+1));let l=new Te;l.setAttribute("position",new Xt(s,3)),l.computeVertexNormals(),l.setAttribute("uv",new Xt(new Float32Array(s.length/3*2),2));let c=Vp([[2.55,.74],[2.6,.79,.02],[2.62,1.03,.06],[2.55,1.1,.05],[2.3,1.1,.07],[2.18,.98,.16],[1.88,.34,.22],[1.62,.22,.25],[.8,.22],[0,.22]],192),h=c.attributes.position;for(let f=0;f<h.count;f++){let p=h.getX(f),x=h.getY(f),g=h.getZ(f);if(Math.hypot(p,g)<1.9||x<.75)continue;let _=9;for(let y=0;y<4;y++){let E=Math.PI/4+y*Math.PI/2;p*Math.cos(E)+g*Math.sin(E)>0&&(_=Math.min(_,Math.abs(-p*Math.sin(E)+g*Math.cos(E))))}let v=1.1-.27*Math.sqrt(Math.max(0,1-(_/.42)**2))*Math.min(1,Math.max(0,(.46-_)/.08));x>v&&h.setY(f,v-(1.1-x)*.25)}c.computeVertexNormals();{let f=c.attributes.normal,p=h.count/193;for(let x=0;x<p;x++){let g=x,m=192*p+x,_=f.getX(g)+f.getX(m),v=f.getY(g)+f.getY(m),y=f.getZ(g)+f.getZ(m),E=Math.hypot(_,v,y)||1;for(let S of[g,m])f.setXYZ(S,_/E,v/E,y/E)}}let d=Hp(e,!0,"gemcut"),u=Hp(e,!1,"gemlip");for(let[f,p]of[[l,d],[c,u]]){let x=new he(f,p);x.onBeforeRender=()=>p.userData.turn.value.copy(x.matrixWorld),i.add(x)}zu(i,1.55,.228,(f,p)=>{f.strokeStyle=t.set.trayInk,f.globalAlpha=.85,Br(f,p,p,.85)},{metalness:.2,roughness:.7}),Object.assign(i.userData,{r:1.95,reach:2.64,rim:1.1,floor:.235}),ku(i,1.55,.236)}function eb(i,t,e){let{tray:n}=t.set,s=3.05,r=.2,o=No(1,r,16),a=o.length,l=[[.62,0,.55],[.74,.05,.32],[.86,.34,.14],[.95,.78,.04],[.99,.98,0],[1,1.06,0],[.985,1.13,0],[.95,1.16,0],[.915,1.13,0],[.89,1.04,0],[.83,.72,.05],[.75,.42,.18],[.66,.28,.4],[.52,.24,.7],[.02,.235,1]],c=new rs(l.map(R=>new D(...R)),!1,"centripetal"),h=(l.length-1)*4,d=Array.from({length:h+1},(R,b)=>c.getPoint(b/h)),u=[],f=[],p=[],x=new ie(n),g=new ie(16773341),m=x.clone().multiply(new ie(.86,.58,.7)),_=x.clone().lerp(new ie(16770026),.45);d.forEach(({x:R,y:b,z:M},P)=>{let z=P<=28,F=new ie;z?F.copy(x).lerp(m,Math.max(0,1-b/.42)*.85).lerp(_,Math.max(0,(b-.86)/.3)*.8):F.copy(g).multiplyScalar(1-.2*Math.exp(-(((R-.68)/.13)**2)));for(let[V,Z]of o){let H=Math.hypot(V,Z),et=s*R*(H*(1-M)+.76*M)/H;u.push(V*et,Math.max(b,0),Z*et),f.push(F.r,F.g,F.b)}});for(let R=0;R+1<d.length;R++)for(let b=0;b<a;b++){let M=R*a+b,P=R*a+(b+1)%a;p.push(M,M+a,P,P,M+a,P+a)}let v=new Te;v.setAttribute("position",new Xt(u,3)),v.setAttribute("color",new Xt(f,3)),v.setIndex(p),v.computeVertexNormals(),i.add(new he(v,Fn(new vn({vertexColors:!0,roughness:.42,clearcoat:1,clearcoatRoughness:.035,side:Oe}),{key:"china",from:.85,to:1.45,light:`
 { vec3 q = vPos * 2.1; vec3 wob = vec3(mn(q.xy) - mn(q.xy + vec2(.35, 0.)), mn(q.yz) - mn(q.yz + vec2(.35, 0.)), mn(q.zx) - mn(q.zx + vec2(.35, 0.))); clearcoatNormal = normalize(clearcoatNormal + wob * .06); vec3 cx = dFdx(clearcoatNormal), cy = dFdy(clearcoatNormal); float cr = material.clearcoatRoughness * material.clearcoatRoughness; material.clearcoatRoughness = min(1., pow(cr * cr + min(.5 * (dot(cx, cx) + dot(cy, cy)), .12), .25)); }`,after:`
 outgoingLight += diffuseColor.rgb * diffuseColor.rgb * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5) * .10;`})));let y=new rs(o.filter((R,b)=>b%3===0).map(([R,b])=>new D(R*s*.952,1.155,b*s*.952)),!0),E=new Er(y,320,.045,12,!0),S=E.attributes.position,A=E.attributes.normal;for(let R=0;R<S.count;R++){let b=.006*Math.sin(Math.floor(R/13)*.21)+.004*Math.sin(Math.floor(R/13)*.57);S.setXYZ(R,S.getX(R)+A.getX(R)*b,S.getY(R)+A.getY(R)*b,S.getZ(R)+A.getZ(R)*b)}i.add(new he(E,Fn(new ke({color:15908181,metalness:1,roughness:.2,envMap:e,envMapIntensity:.8}),{key:"gilt",from:.7,to:1.4,shade:`
 { float w = mn(vPos.xz * 9.) * .6 + mn(vPos.xz * 31.) * .4; roughnessFactor *= .75 + .7 * w; diffuseColor.rgb *= .84 + .3 * w; }`}))),zu(i,1.45,.25,(R,b)=>{R.fillStyle="#e0a83e",en(R,b,b,1.75);for(let[M,P,z,F]of[[.62,.72,.13,.2],[2.3,.62,.1,-.3],[2.24,2.18,.14,.3],[.7,2.24,.09,0],[1.45,2.42,.08,.4]])zi(R,M,P,z,F)}),Object.assign(i.userData,{r:2.1,reach:3.35,rim:1.2,floor:.255}),ku(i,1.5,.256)}function Gp(i,t){let e=new Pe;return(i.emblem==="shell"?jM:i.emblem==="star"?eb:tb)(e,i,t),e}var nb={hinge:137,open:359,close:203,spring:92,scrape:335,tooth:82,clasp:107,flap:275,crease:320,tick:100,flick:100,rip:435,strip:1101,wrap:740,fold:840,crush:530,rub:970,drag:290,glass:165,china:159,base:150,knock:80,inlet:610,outlet:830,coal:62,pop:64,dust:80,stone:353,ceramic:450,stock:372,insert:680,wheel:231,wheel2:305,breath:740,brass:230,patina:258,chime0:243,chime1:243,chime2:243};function Wp(i){let t=new DataView(i);if(t.getUint16(20,!0)!==1||t.getUint16(22,!0)!==1||t.getUint32(24,!0)!==16e3||t.getUint16(34,!0)!==16||t.getUint32(36)!==1684108385)throw Error("foley.wav \u683C\u5F0F\u4E0D\u7B26");let e=new Int16Array(i,44),n={},s=0;for(let[r,o]of Object.entries(nb)){let a=s+o*16e3/1e3;n[r]=e.subarray(s,a),s=a}if(s!==e.length)throw Error("foley.wav \u957F\u5EA6\u4E0D\u7B26");return n}var Hi=i=>Math.round(i*16e3/1e3),_i=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Cn=i=>Math.sin(Math.PI*i),ib=(i,t)=>{let e=Math.floor(t);return(i[e]+(i[e+1]-i[e])*(t-e))/32768};function qp(i,t,e){let n=new Float32Array(Hi(t));function s(a,l,c,h=1,d=0,u=t,f=null){let p=i[a],x=Hi(l),g=Hi(d),m=Math.min(Hi(u),Math.floor((p.length-g-1)/h)),_=Math.min(n.length-x,m);for(let v=0;v<_;v++){let y=_i(v/32)*_i((_-1-v)/120);n[x+v]+=ib(p,g+v*h)*c*y*(f?f(v/m):1)}}function r(a,l,c,h){let d=Hi(a),u=Math.min(n.length-d,Hi(h*6)),f=2*Math.PI*l/16e3;for(let p=0;p<u;p++)n[d+p]+=c*_i(p/36)*Math.sin(p*f)*Math.exp(-p/Hi(h))}function o(a,l,c){let h=0,d=0,u=1-Math.exp(-2*Math.PI*a/16e3);for(let f=0;f<n.length;f++){let p=e()*2-1;d+=(p-d)*u,h+=(d-h)*.065,n[f]+=(d-h)*l*c(f/n.length)}}return{out:n,layer:s,ring:r,air:o,random:e}}function Xp(i,t,e){let n=0,s=0,r=0,o=Hi(50);for(let l=0;l<i.length;l++)n+=i[l]*i[l],l>=o&&(n-=i[l-o]*i[l-o]),s=Math.max(s,n),r=Math.max(r,Math.abs(i[l]));if(!r)throw Error("\u7A7A\u767D\u97F3\u6548");let a=Math.min(t/Math.sqrt(s/o),e/r);for(let l=0;l<i.length;l++)i[l]*=a;return i}function Oo(i,t,e){return({layer:n,ring:s,random:r})=>{n("rub",0,.22,e,60*r(),t,a=>_i(a*10)*(1-a)**1.6);let o={glass:"stone",china:"ceramic",brass:"patina",hinge:"drag",flick:"insert"}[i];n(o,0,.63,e*(.84+r()*.08),0,t,a=>_i(a*7)*(1-a)**.8),n(i,t-45,.22,.95+r()*.06),s(t-36,320,.035,9)}}function Hu(i,t){return[2,295,.02,.095,({layer:e,random:n})=>{e(i,0,.078,.88,0,106,s=>_i(9*s)*(1-s)),e(t,8,.073,.95,62+n()*24,206,s=>Cn(s)*(1-s)),e("rub",6,.21,.53,190+n()*145,270,s=>_i(6*s)*(1-s)**1.7)}]}var Tl={tape:[2,1190,.08,.39,({layer:i,random:t})=>{i("strip",0,.92,.92,0,1150,e=>.18+.82*Cn(e)**2),i("stock",300+t()*35,.49,.73,0,515,Cn),i("tick",1086,.27,.94)}],film:[3,895,.058,.32,({layer:i,random:t},e)=>{i(["wrap","fold","crush"][e],0,.7,.94+t()*.06,0,880,n=>_i(n*12)*(1-n)**.55),i("strip",170,.28,.89,t()*390,685,Cn)}],foil:[2,690,.077,.38,({layer:i,random:t})=>{i("rip",0,.37,.88+t()*.09),i("fold",80,.72,1,170+t()*90,555,Cn)}],lidLift:[3,285,.053,.27,({layer:i,random:t})=>{i("flap",0,.8,1+t()*.07),i("tick",8,.19,.8),i("rub",26,.23,.83,t()*480,220,Cn)}],lidStop:[2,145,.03,.17,({layer:i,ring:t,random:e})=>{i("flick",0,.42,.75+e()*.09),t(14,510,.15,6)}],lidShut:[3,220,.061,.32,({layer:i,ring:t,random:e})=>{i("clasp",0,.7,.92),i("flap",5,.23,1,150+e()*35),t(9,355+e()*40,.22,8),t(12,730,.1,5)}],slide:[3,360,.023,.109,({layer:i,random:t})=>{i("stock",45,.36,.65,24+t()*64,305,e=>Cn(e)**1.6),i("rub",56,.13,.72,160+t()*240,278,Cn)}],slideIn:[2,398,.056,.28,({layer:i,random:t})=>{i("insert",0,.66,1.04,90+t()*120,300,Cn),i("flick",262,.22,.73)}],put:[3,235,.05,.28,({layer:i,ring:t,random:e})=>{i("base",0,.5,.85),i("tick",12+e()*12,.3,.78),t(16,265,.19,13)}],pick:[2,272,.046,.26,({layer:i,random:t})=>{i("flick",0,.14,.89),i("crease",0,.42,1.06,t()*30),i("rub",22,.32,.8,t()*620,230,Cn)}],zipLift:[3,135,.062,.36,({layer:i,ring:t,random:e})=>{i("hinge",0,.77,1.04,28),i("spring",4+e()*3,.29,1.02,39),i("tooth",9,.12,.97,15),t(5,1720,.083,6),t(6,3940,.069,4)}],zipStop:[3,418,.092,.46,({layer:i,ring:t,random:e},n)=>{i("open",0,.54,1,10),i("knock",0,.11,1,7),i("chime"+n,3,.61);let s=1+(e()-.5)*.008;t(4,2420*s,.135,65),t(5,2433*s,.062,51),t(3,3025*s,.094,43),t(4,4230*s,.105,26),t(3,5560*s,.066,10)}],zipShut:[3,220,.071,.45,({layer:i,ring:t,random:e})=>{i("close",0,.52,1,11),i("spring",7+e()*3,.32,1,40),i("hinge",9,.29,1.02,28,27),i("knock",0,.31,.92,6),t(5,760,.192,12),t(6,1370,.139,12),t(4,2270,.17,16),t(3,3780,.133,9),t(10,3150,.078,8)}],zipGlide:[2,730,.057,.3,Oo("hinge",620,.86)],packGlide:[2,730,.051,.28,Oo("flick",620,.71)],dish_glass:[2,1040,.049,.25,Oo("glass",900,.79)],dish_brass:[2,1110,.048,.25,Oo("brass",900,.74)],dish_china:[2,1040,.049,.25,Oo("china",900,.68)],flint:[4,230,.061,.3,({layer:i,ring:t,random:e},n)=>{i(n%2?"wheel":"wheel2",0,.69,n%2?1.06:1.19,n%2?12:40),i("scrape",0,.24,1.05,75,147,Cn);for(let s=0;s<7;s++)i("tooth",15*s-s*s*.6+e()*2,.09+s*.012,.96+e()*.12,13);t(n%2?135:139,3290,.068,6)}],whoomp:[3,350,.063,.3,({air:i,layer:t})=>{i(790,.48,e=>_i(e*13)*Math.exp(-e*3.4)*(1-e)),t("breath",2,.28,.93,80,335,e=>Cn(e)*(1-e)**2),t("coal",6,.054,.73)}],snuff:[2,165,.035,.17,({air:i})=>i(890,.43,t=>Cn(t)*(1-t)**2)],catchFire:[3,1040,.028,.15,({air:i})=>i(1530,.072,t=>Cn(t)**1.5)],tap:[3,65,.021,.145,({layer:i,random:t})=>{i("flick",0,.34,.67+t()*.06,15,60,e=>(1-e)**1.4),i("knock",2,.22,1.08,0,45,e=>(1-e)**1.5),i("rub",2,.13,.56,170+t()*140,56,e=>_i(6*e)*(1-e)**2)}],ash:[3,280,.022,.11,({layer:i,random:t})=>{for(let e=0;e<7;e++)i("dust",e*24+t()*14,.32*(1-e/7),.8+t()*.28)}],stub_glass:Hu("glass","stone"),stub_brass:Hu("brass","patina"),stub_china:Hu("china","ceramic")},Yp=["flame","inhale","exhale"];function sb(i,t,e){let{out:s,air:r,layer:o}=qp(i,4900,e);if(t==="flame")r(460,.58,c=>.68+.13*Math.sin(89*c)+.11*Math.sin(227*c+.8)+.08*Math.sin(354*c)),r(1160,.06,c=>.64+.3*Math.sin(143*c));else{let c=t==="inhale",h=c?440:625;for(let d=-h/2;d<4900;d+=h/2){let u=.88+e()*.13,f=Math.max(0,-d);o(c?"inlet":"outlet",d+f,.54+e()*.11,u,e()*140+f*u,h-f,p=>Math.sin(Math.PI*(f+p*(h-f))/h))}if(!c)for(let d=0;d<4900;d+=330)o("breath",d,.33,.86+e()*.12,e()*70,660,Cn);r(c?1600:1020,.069,d=>.75+.18*Math.sin(31*d))}let a=Hi(300),l=s.slice(a);for(let c=0;c<a;c++){let h=l.length-a+c,d=c/(a-1)*Math.PI/2;l[h]=l[h]*Math.cos(d)+s[c]*Math.sin(d)}return Xp(l,.14,.64)}var L2=[...Object.entries(Tl).flatMap(([i,[t]])=>Array.from({length:t},(e,n)=>i+n)),...Yp];function Zp(i,t){let e=42;for(let c of i)e=Math.imul(e,31)+c.charCodeAt(0);let n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;if(Yp.includes(i))return sb(t,i,n);let[,s,r,o,a]=Tl[i.replace(/\d+$/,"")],l=qp(t,s,n);return a(l,Number(i.match(/\d+$/)[0])),Xp(l.out,r,o)}var $p=`(()=>{var E={hinge:137,open:359,close:203,spring:92,scrape:335,tooth:82,clasp:107,flap:275,crease:320,tick:100,flick:100,rip:435,strip:1101,wrap:740,fold:840,crush:530,rub:970,drag:290,glass:165,china:159,base:150,knock:80,inlet:610,outlet:830,coal:62,pop:64,dust:80,stone:353,ceramic:450,stock:372,insert:680,wheel:231,wheel2:305,breath:740,brass:230,patina:258,chime0:243,chime1:243,chime2:243};function A(t){let s=new DataView(t);if(s.getUint16(20,!0)!==1||s.getUint16(22,!0)!==1||s.getUint32(24,!0)!==16e3||s.getUint16(34,!0)!==16||s.getUint32(36)!==1684108385)throw Error("foley.wav \\u683C\\u5F0F\\u4E0D\\u7B26");let n=new Int16Array(t,44),o={},e=0;for(let[r,f]of Object.entries(E)){let h=e+f*16e3/1e3;o[r]=n.subarray(e,h),e=h}if(e!==n.length)throw Error("foley.wav \\u957F\\u5EA6\\u4E0D\\u7B26");return o}var g=t=>Math.round(t*16e3/1e3),b=t=>t<=0?0:t>=1?1:t*t*(3-2*t),u=t=>Math.sin(Math.PI*t),v=(t,s)=>{let n=Math.floor(s);return(t[n]+(t[n+1]-t[n])*(s-n))/32768};function P(t,s,n){let o=new Float32Array(g(s));function e(h,i,c,l=1,a=0,k=s,p=null){let M=t[h],S=g(i),L=g(a),I=Math.min(g(k),Math.floor((M.length-L-1)/l)),_=Math.min(o.length-S,I);for(let m=0;m<_;m++){let z=b(m/32)*b((_-1-m)/120);o[S+m]+=v(M,L+m*l)*c*z*(p?p(m/I):1)}}function r(h,i,c,l){let a=g(h),k=Math.min(o.length-a,g(l*6)),p=2*Math.PI*i/16e3;for(let M=0;M<k;M++)o[a+M]+=c*b(M/36)*Math.sin(M*p)*Math.exp(-M/g(l))}function f(h,i,c){let l=0,a=0,k=1-Math.exp(-2*Math.PI*h/16e3);for(let p=0;p<o.length;p++){let M=n()*2-1;a+=(M-a)*k,l+=(a-l)*.065,o[p]+=(a-l)*i*c(p/o.length)}}return{out:o,layer:e,ring:r,air:f,random:n}}function R(t,s,n){let o=0,e=0,r=0,f=g(50);for(let i=0;i<t.length;i++)o+=t[i]*t[i],i>=f&&(o-=t[i-f]*t[i-f]),e=Math.max(e,o),r=Math.max(r,Math.abs(t[i]));if(!r)throw Error("\\u7A7A\\u767D\\u97F3\\u6548");let h=Math.min(s/Math.sqrt(e/f),n/r);for(let i=0;i<t.length;i++)t[i]*=h;return t}function w(t,s,n){return({layer:o,ring:e,random:r})=>{o("rub",0,.22,n,60*r(),s,h=>b(h*10)*(1-h)**1.6);let f={glass:"stone",china:"ceramic",brass:"patina",hinge:"drag",flick:"insert"}[t];o(f,0,.63,n*(.84+r()*.08),0,s,h=>b(h*7)*(1-h)**.8),o(t,s-45,.22,.95+r()*.06),e(s-36,320,.035,9)}}function d(t,s){return[2,295,.02,.095,({layer:n,random:o})=>{n(t,0,.078,.88,0,106,e=>b(9*e)*(1-e)),n(s,8,.073,.95,62+o()*24,206,e=>u(e)*(1-e)),n("rub",6,.21,.53,190+o()*145,270,e=>b(6*e)*(1-e)**1.7)}]}var O={tape:[2,1190,.08,.39,({layer:t,random:s})=>{t("strip",0,.92,.92,0,1150,n=>.18+.82*u(n)**2),t("stock",300+s()*35,.49,.73,0,515,u),t("tick",1086,.27,.94)}],film:[3,895,.058,.32,({layer:t,random:s},n)=>{t(["wrap","fold","crush"][n],0,.7,.94+s()*.06,0,880,o=>b(o*12)*(1-o)**.55),t("strip",170,.28,.89,s()*390,685,u)}],foil:[2,690,.077,.38,({layer:t,random:s})=>{t("rip",0,.37,.88+s()*.09),t("fold",80,.72,1,170+s()*90,555,u)}],lidLift:[3,285,.053,.27,({layer:t,random:s})=>{t("flap",0,.8,1+s()*.07),t("tick",8,.19,.8),t("rub",26,.23,.83,s()*480,220,u)}],lidStop:[2,145,.03,.17,({layer:t,ring:s,random:n})=>{t("flick",0,.42,.75+n()*.09),s(14,510,.15,6)}],lidShut:[3,220,.061,.32,({layer:t,ring:s,random:n})=>{t("clasp",0,.7,.92),t("flap",5,.23,1,150+n()*35),s(9,355+n()*40,.22,8),s(12,730,.1,5)}],slide:[3,360,.023,.109,({layer:t,random:s})=>{t("stock",45,.36,.65,24+s()*64,305,n=>u(n)**1.6),t("rub",56,.13,.72,160+s()*240,278,u)}],slideIn:[2,398,.056,.28,({layer:t,random:s})=>{t("insert",0,.66,1.04,90+s()*120,300,u),t("flick",262,.22,.73)}],put:[3,235,.05,.28,({layer:t,ring:s,random:n})=>{t("base",0,.5,.85),t("tick",12+n()*12,.3,.78),s(16,265,.19,13)}],pick:[2,272,.046,.26,({layer:t,random:s})=>{t("flick",0,.14,.89),t("crease",0,.42,1.06,s()*30),t("rub",22,.32,.8,s()*620,230,u)}],zipLift:[3,135,.062,.36,({layer:t,ring:s,random:n})=>{t("hinge",0,.77,1.04,28),t("spring",4+n()*3,.29,1.02,39),t("tooth",9,.12,.97,15),s(5,1720,.083,6),s(6,3940,.069,4)}],zipStop:[3,418,.092,.46,({layer:t,ring:s,random:n},o)=>{t("open",0,.54,1,10),t("knock",0,.11,1,7),t("chime"+o,3,.61);let e=1+(n()-.5)*.008;s(4,2420*e,.135,65),s(5,2433*e,.062,51),s(3,3025*e,.094,43),s(4,4230*e,.105,26),s(3,5560*e,.066,10)}],zipShut:[3,220,.071,.45,({layer:t,ring:s,random:n})=>{t("close",0,.52,1,11),t("spring",7+n()*3,.32,1,40),t("hinge",9,.29,1.02,28,27),t("knock",0,.31,.92,6),s(5,760,.192,12),s(6,1370,.139,12),s(4,2270,.17,16),s(3,3780,.133,9),s(10,3150,.078,8)}],zipGlide:[2,730,.057,.3,w("hinge",620,.86)],packGlide:[2,730,.051,.28,w("flick",620,.71)],dish_glass:[2,1040,.049,.25,w("glass",900,.79)],dish_brass:[2,1110,.048,.25,w("brass",900,.74)],dish_china:[2,1040,.049,.25,w("china",900,.68)],flint:[4,230,.061,.3,({layer:t,ring:s,random:n},o)=>{t(o%2?"wheel":"wheel2",0,.69,o%2?1.06:1.19,o%2?12:40),t("scrape",0,.24,1.05,75,147,u);for(let e=0;e<7;e++)t("tooth",15*e-e*e*.6+n()*2,.09+e*.012,.96+n()*.12,13);s(o%2?135:139,3290,.068,6)}],whoomp:[3,350,.063,.3,({air:t,layer:s})=>{t(790,.48,n=>b(n*13)*Math.exp(-n*3.4)*(1-n)),s("breath",2,.28,.93,80,335,n=>u(n)*(1-n)**2),s("coal",6,.054,.73)}],snuff:[2,165,.035,.17,({air:t})=>t(890,.43,s=>u(s)*(1-s)**2)],catchFire:[3,1040,.028,.15,({air:t})=>t(1530,.072,s=>u(s)**1.5)],tap:[3,65,.021,.145,({layer:t,random:s})=>{t("flick",0,.34,.67+s()*.06,15,60,n=>(1-n)**1.4),t("knock",2,.22,1.08,0,45,n=>(1-n)**1.5),t("rub",2,.13,.56,170+s()*140,56,n=>b(6*n)*(1-n)**2)}],ash:[3,280,.022,.11,({layer:t,random:s})=>{for(let n=0;n<7;n++)t("dust",n*24+s()*14,.32*(1-n/7),.8+s()*.28)}],stub_glass:d("glass","stone"),stub_brass:d("brass","patina"),stub_china:d("china","ceramic")},U=["flame","inhale","exhale"];function F(t,s,n){let{out:e,air:r,layer:f}=P(t,4900,n);if(s==="flame")r(460,.58,c=>.68+.13*Math.sin(89*c)+.11*Math.sin(227*c+.8)+.08*Math.sin(354*c)),r(1160,.06,c=>.64+.3*Math.sin(143*c));else{let c=s==="inhale",l=c?440:625;for(let a=-l/2;a<4900;a+=l/2){let k=.88+n()*.13,p=Math.max(0,-a);f(c?"inlet":"outlet",a+p,.54+n()*.11,k,n()*140+p*k,l-p,M=>Math.sin(Math.PI*(p+M*(l-p))/l))}if(!c)for(let a=0;a<4900;a+=330)f("breath",a,.33,.86+n()*.12,n()*70,660,u);r(c?1600:1020,.069,a=>.75+.18*Math.sin(31*a))}let h=g(300),i=e.slice(h);for(let c=0;c<h;c++){let l=i.length-h+c,a=c/(h-1)*Math.PI/2;i[l]=i[l]*Math.cos(a)+e[c]*Math.sin(a)}return R(i,.14,.64)}var j=[...Object.entries(O).flatMap(([t,[s]])=>Array.from({length:s},(n,o)=>t+o)),...U];function x(t,s){let n=42;for(let c of t)n=Math.imul(n,31)+c.charCodeAt(0);let o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;if(U.includes(t))return F(s,t,o);let[,e,r,f,h]=O[t.replace(/\\d+$/,"")],i=P(s,e,o);return h(i,Number(t.match(/\\d+$/)[0])),R(i.out,r,f)}onmessage=({data:t})=>{let s=A(t);for(let n of j){let o=x(n,s);postMessage([n,o],[o.buffer])}close()};})();
`;var Bo=new Map,Jp=new Map,Cl=()=>null,Pl,Vu,Al,Gu,Kp=i=>Cl=i;async function jp(){let i=await(await ki(cs("assets/foley.wav"))).arrayBuffer();Pl=Wp(i);let t=URL.createObjectURL(new Blob([$p],{type:"text/javascript"}));try{let e=new Worker(t);e.onmessage=({data:[n,s]})=>{Bo.has(n)||Bo.set(n,s)},e.onerror=()=>e.terminate(),e.postMessage(i)}catch{}finally{URL.revokeObjectURL(t)}}function Qp(i,t){if(i!==Vu&&(Vu=i,Al=new Map,Gu=new Map),!Al.has(t)){Bo.has(t)||Bo.set(t,Zp(t,Pl));let e=Bo.get(t),n=i.createBuffer(1,e.length,16e3);n.copyToChannel(e,0),Al.set(t,n)}return Al.get(t)}var ab=new Set(["zipLift","zipStop","zipShut","flint"]),Wu=i=>1+(Math.random()*2-1)*i;function Ge(i,t=1,e=0){let n=Cl();if(!n||!Pl||t<=0)return;let{ctx:s}=n,r=s.currentTime,o=ab.has(i)?n.metal:n.out;if(s===Vu&&r-(Gu.get(i)??-1)<.035)return;let[a]=Tl[i],l=Math.floor(Math.random()*a);l===Jp.get(i)&&(l=(l+1)%a),Jp.set(i,l);let c=s.createBufferSource(),h=s.createGain();c.buffer=Qp(s,i+l),Gu.set(i,r),c.playbackRate.value=Wu(i==="zipStop"?.006:.018),h.gain.value=t*Wu(.05),c.connect(h);let d=s.createStereoPanner?.();d?(d.pan.value=e,h.connect(d).connect(o)):h.connect(o),c.onended=()=>{h.disconnect(),d?.disconnect()},c.start(r)}var lb={flame:{key:"flame",vol:.23,lo:520,hi:1150},in:{key:"inhale",vol:.34,lo:1150,hi:2750},out:{key:"exhale",vol:.36,lo:720,hi:2150}},cb={set(){},stop(){},dead:!0};function qu(i){let t=Cl();if(!t||!Pl)return cb;let{ctx:e,out:n}=t,s=lb[i],r=!1,o=0,a=0,l=e.createBufferSource();l.buffer=Qp(e,s.key),l.loop=!0,l.playbackRate.value=Wu(.028);let c=e.createBiquadFilter();c.type="lowpass",c.Q.value=-3,c.frequency.value=s.lo;let h=e.createGain();return h.gain.value=0,l.connect(c).connect(h).connect(n),l.onended=()=>{c.disconnect(),h.disconnect()},l.start(0,Math.random()*l.buffer.duration),{get dead(){return r||Cl()?.ctx!==e},set(d,u=d){r||(d=Math.min(1,Math.max(0,d)),u=Math.min(1,Math.max(0,u)),!(Math.abs(d-o)+Math.abs(u-a)<.01&&d!==0)&&(o=d,a=u,h.gain.setTargetAtTime(d*s.vol,e.currentTime,.08),c.frequency.setTargetAtTime(s.lo+(s.hi-s.lo)*u,e.currentTime,.12)))},stop(){r||(r=!0,e.state!=="closed"&&(h.gain.setTargetAtTime(0,e.currentTime,.045),l.stop(e.currentTime+.36)))}}}var Rl=(i,t)=>Math.min(1,Math.max(0,i/t))**.8,Ie={tape:()=>Ge("tape"),film:()=>Ge("film",1,Math.random()*.32-.16),foil:()=>Ge("foil"),lidLift:()=>Ge("lidLift"),lidStop:i=>Ge("lidStop",Rl(i,2.4)),lidShut:i=>Ge("lidShut",Rl(i,6)),slide:()=>Ge("slide"),slideIn:()=>Ge("slideIn"),put:()=>Ge("put"),pick:()=>Ge("pick"),zipLift:()=>Ge("zipLift"),zipStop:i=>Ge("zipStop",Rl(i,6)),zipShut:i=>Ge("zipShut",Rl(i,5.5)),zipGlide:()=>Ge("zipGlide",1,.18),packGlide:()=>Ge("packGlide",1,-.18),flint:()=>Ge("flint"),whoomp:()=>Ge("whoomp"),snuff:()=>Ge("snuff"),catchFire:()=>Ge("catchFire"),tap:()=>Ge("tap"),ash:()=>Ge("ash",1,-.25),stub:i=>Ge("stub_"+i,1,-.24),dish:i=>Ge("dish_"+i,1,-.24)};var em=(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},ve=null,Dl=null,Ul=null,Wr=null,nm=0,zo=em("sager.sound",!0),tm=em("sager.volume",60),qr,Il=Number.isFinite(tm)?Math.min(100,Math.max(0,tm)):60,im=()=>.18*(Il/60)**1.5,Xu=()=>Il;function sm(i){if(Number.isFinite(i)){Il=Math.min(100,Math.max(0,i)),ve&&qr&&qr.gain.setTargetAtTime(im(),ve.currentTime,.018);try{localStorage.setItem("sager.volume",JSON.stringify(Il))}catch{}}}try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}var Ll=()=>Wr=ve?{t:ve.currentTime,w:performance.now()}:null,rm=()=>!!(ve&&Wr&&performance.now()-Wr.w>400&&ve.currentTime-Wr.t<.02);function om(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;try{ve=new i({latencyHint:"interactive"})}catch{ve=new i}let t=ve.createDynamicsCompressor();t.threshold.value=-9,t.knee.value=8,t.ratio.value=4,t.attack.value=.004,t.release.value=.14,qr=ve.createGain(),qr.gain.value=im();let e=(n,s)=>{let r=ve.createBiquadFilter();return r.type="lowpass",r.frequency.value=n,r.Q.value=s,r.connect(t),r};return Dl=e(3400,-2),Ul=e(5600,-3),t.connect(qr).connect(ve.destination),Ll(),ve}function am(){let i=ve;return ve=Dl=Ul=null,i?.close?.().catch(()=>{}),om()}function lm(){if(zo){if(ve?.state==="running"){if(!rm())return void Ll();am()}if((!ve||ve.state==="closed")&&om(),!!ve){nm=performance.now(),ve.resume().catch(()=>{});try{let i=ve.createBufferSource();i.buffer=ve.createBuffer(1,1,22050),i.connect(ve.destination),i.start(0)}catch{}Ll()}}}for(let i of["touchend","pointerup","click","keydown"])addEventListener(i,lm,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{ve&&(document.hidden?(ve.suspend().catch(()=>{}),Wr=null):zo&&(ve.resume().catch(()=>{}),Ll(),setTimeout(()=>{!document.hidden&&ve&&(ve.state!=="running"||rm())&&am()},700)))});var cm=()=>zo&&ve&&(ve.state==="running"||performance.now()-nm<600)?{ctx:ve,out:Dl,metal:Ul}:null,Yu=()=>zo;function hm(i){zo=i;try{localStorage.setItem("sager.sound",JSON.stringify(i))}catch{}i?lm():ve&&(ve.close().catch(()=>{}),ve=Dl=Ul=qr=Wr=null)}var Pn=-1.03,un=.73,_n=.47,Vi=1.37,hn=.2,hs=.064,hb=[1.09,.62],Nl=.385,Fl=.58,Os=[-1.4,.3],us=(i,t,e=0,n=2)=>new ja(i,{depth:t,curveSegments:28,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:n}),fs=i=>{let t=new Eo;return i(t),t},Ho=(i,t=32)=>new os(i.map(([e,n])=>new lt(e,n)),t),Gi=(i,t=0,e=0,n=0,s=0,r=0,o=0)=>i.applyMatrix4(new Ee().makeRotationFromEuler(new Nn(s,r,o))).translate(t,e,n),ub=(i,t)=>{let e=(un-Pn)/2-i,n=_n-i,s=Math.max(.02,hn-i),r=(Pn+un)/2,o=[];for(let[a,l,c]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let h=0;h<=14;h++){let d=(c+h/14)*Math.PI/2;o.push(new D(r+a*(e-s)+Math.cos(d)*s,t,l*(n-s)+Math.sin(d)*s))}return o};function ko(i,t){let e=[],n=[],s=[],r=[];for(let a of i){let l=a.index?a.toNonIndexed():a,c=l.attributes.position,h=l.attributes.normal,d=l.attributes.uv;for(let u=0;u<c.count;u++)if(e.push(c.getX(u),c.getY(u),c.getZ(u)),n.push(h.getX(u),h.getY(u),h.getZ(u)),d?s.push(d.getX(u),d.getY(u)):s.push(0,0),t){let f=t(c.getX(u),c.getY(u),c.getZ(u),h.getX(u),h.getY(u),h.getZ(u));r.push(f,f*(.94+.06*f),f*(.88+.12*f))}l.dispose(),l!==a&&a.dispose()}let o=new Te;return o.setAttribute("position",new Xt(e,3)),o.setAttribute("normal",new Xt(n,3)),o.setAttribute("uv",new Xt(s,2)),t&&o.setAttribute("color",new Xt(r,3)),o}var um=(i,t,e,n,s)=>[1,-1].map(r=>Gi(Ho([[n*1.16,0],[n*1.16,s*.16],[n*1.1,s*.26],[n*.99,s*.26],[n*.99,s*.42],[n*.95,s*.66],[n*.84,s*.86],[n*.66,s*1],[n*.4,s*1.09],[0,s*1.12]],44),i,t,r*e,r*Math.PI/2));function fb(){let n=[],s=[],r=c=>Math.abs((c%1+1)%1*2-1),o=(c,h)=>{let d=c/(2*Math.PI)*48,u=Math.min(1,(Fl/2-Math.abs(h))/.05),f=p=>Math.max(0,r(p)-.22)/.78;return Nl-.036*Math.max(f(d+h*7),f(d-h*7)*.8)-.03*(1-u)**1.5};for(let c=0;c<=30;c++)for(let h=0;h<432;h++){let d=h/432*2*Math.PI,u=-Fl/2+Fl*c/30,f=o(d,u);n.push(Math.cos(d)*f,Math.sin(d)*f,u)}for(let c=0;c<30;c++)for(let h=0;h<432;h++){let d=c*432+h,u=c*432+(h+1)%432;s.push(d,u,u+432,d,u+432,d+432)}let a=new Te;a.setAttribute("position",new Xt(n,3)),a.setIndex(s);let l=a.toNonIndexed();return l.computeVertexNormals(),[l,...[1,-1].map(c=>Gi(Ho([[Nl-.03,-.012],[Nl-.05,.004],[Nl-.07,.012],[.2,.012],[.19,.022],[0,.022]],72),0,0,c*Fl/2,c*Math.PI/2))]}function db(){let i=Be(64,512),t=i.getContext("2d"),e=9,n=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<512;s++){let r=118+n()*60;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(0,s,64,1)}return i}function pb(){let e=Be(512,1024),n=e.getContext("2d"),s=5,r=()=>(s=s*16807%2147483647)/2147483647;n.fillStyle="#7d7362",n.fillRect(0,0,512,1024);for(let a=-16,l=0;a<1040;a+=14,l++)for(let c=0;c<24;c++){let h=(c+l)%2*2-1,d=(c*5+l*3)%16===0,u=(c+.5)*(512/24),f=.88+r()*.16,p=(g,m,_)=>`rgb(${g*f},${m*f},${_*f})`;n.save(),n.translate(u,a),n.rotate(h*.62);let x=n.createLinearGradient(0,-6,0,6);if(d?(x.addColorStop(0,"#5a3f26"),x.addColorStop(.4,"#d9a56c"),x.addColorStop(1,"#4b331e")):(x.addColorStop(0,p(178,167,147)),x.addColorStop(.35,p(228,220,203)),x.addColorStop(1,p(140,129,110))),n.fillStyle=x,n.beginPath(),n.ellipse(0,0,15,5.6,0,0,7),n.fill(),!d){n.strokeStyle="rgba(96,84,64,.35)",n.lineWidth=.8;for(let g of[-2.4,0,2.4])n.beginPath(),n.moveTo(-12,g-1),n.lineTo(12,g+1),n.stroke()}n.restore()}let o=n.createLinearGradient(0,0,0,1024);return o.addColorStop(0,"rgba(10,8,7,1)"),o.addColorStop(.2,"rgba(14,11,9,.96)"),o.addColorStop(.42,"rgba(60,38,20,.6)"),o.addColorStop(.62,"rgba(60,38,20,0)"),n.fillStyle=o,n.fillRect(0,0,512,1024),e}function mb(){let i=Be(368,116),t=i.getContext("2d"),e=100,n=(s,r,o,a,l)=>{t.shadowColor=`rgba(0,0,0,${a})`,t.shadowBlur=l,t.shadowOffsetX=1e3,t.fillStyle="#000",t.beginPath(),t.roundRect((s+1.84)*e-1e3,(.58-o)*e,(r-s)*e,2*o*e,14),t.fill()};return n(Pn,un,_n,.95,9),n(Pn,un,_n,.8,22),n(Pn+.08,un-.08,_n-.08,.9,6),n(.9,1.28,.2,.9,12),n(Os[0]-.24,Os[0]+.24,.26,.9,10),i}function fm(i,t,{steel:e,env:n}){let s=new Pe;s.position.y=t,i.add(s);let r=N=>new ke({metalness:1,envMap:n,envMapIntensity:.7,...N}),o=(N,J,j=s)=>{let vt=new he(N,J);return j.add(vt),vt},a=(N,J,j)=>Fn(new vn({color:14541804,metalness:1,normalMap:e.normalMap,normalScale:new lt(.02,.02),roughnessMap:e.roughnessMap,roughness:.6,anisotropy:.5,anisotropyRotation:Math.PI/2,envMap:n,envMapIntensity:.5,vertexColors:J}),{key:N,cm:[2.1,1.5],hair:.07,from:.4,to:.88,shade:j}),l=a("wall",!0,`
 { float foot = smoothstep(-.02, .30, vPos.y), hot = smoothstep(.70, 1.42, vPos.y + .10 * (mn(vPos.xz * 5.) - .5)); diffuseColor.rgb *= mix(.55, 1., foot); diffuseColor.rgb *= mix(vec3(1.), vec3(.88, .78, .64), hot * .55); }`),c=a("bare",!1,`
 diffuseColor.rgb *= .92;`),h=(N,J,j)=>Fn(r(J),{key:N,from:.6,to:1.15,...j}),d=h("tooth",{color:7172730,roughness:.42},{shade:`
 { float dip = smoothstep(.345, .384, length(vPos.xy)); diffuseColor.rgb *= mix(.16, 1.15, dip); roughnessFactor = mix(.8, roughnessFactor, dip); }`}),u=h("oxide",{color:2829618,metalness:.9,roughness:.4,envMapIntensity:.9},{shade:`
 { float gr = mn(vPos.xy * 170.) + mn(vPos.xz * 230.) - 1.; roughnessFactor *= 1. + gr * .35; diffuseColor.rgb *= 1. + gr * .22; }`}),f=h("brass",{color:11703132,roughness:.32,envMapIntensity:.55},{shade:`
 diffuseColor.rgb *= mix(.45, 1., smoothstep(.03, .12, vPos.y)) * (1. + .10 * (mn(vec2(vPos.y * 260., 1.)) - .5));`}),p=h("rivet",{color:14673647,roughness:.24},{to:1.3}),x=un-Pn-2*hn,g=fs(N=>{N.moveTo(0,0),N.lineTo(x,0),N.lineTo(x,Vi),N.lineTo(0,Vi),N.closePath()}),m=[];for(let[N,J]of[[1.09,[.22,.67,1.12]],[.72,[.445,.895]],[.35,[.22,.67,1.12]]])for(let j of J){let vt=new wr;vt.absarc(j,N,.128,0,2*Math.PI,!0),g.holes.push(vt),m.push([Pn+hn+j,N])}let _=[];for(let N of[1,-1])_.push(Gi(us(g,hs),Pn+hn,0,N>0?_n-hs:-_n));let v=_n-hn,y=fs(N=>{N.moveTo(-v,0),N.lineTo(-.17,0),N.lineTo(-.17,.36),N.absarc(0,.36,.17,Math.PI,0,!0),N.lineTo(.17,0),N.lineTo(v,0),N.lineTo(v,Vi),N.lineTo(-v,Vi),N.closePath()});_.push(Gi(us(y,hs),un-hs,0,0,0,Math.PI/2));for(let N of[1,-1])_.push(Gi(us(fs(J=>{let j=vt=>N*vt;J.moveTo(j(v),0),J.lineTo(j(.235),0),J.bezierCurveTo(j(.2),.2,j(.045),.34,j(.034),.62),J.lineTo(j(.034),Vi),J.lineTo(j(v),Vi),J.closePath()}),hs),Pn,0,0,0,Math.PI/2));for(let[N,J,j]of[[un-hn,_n-hn,0],[Pn+hn,_n-hn,1],[Pn+hn,-_n+hn,2],[un-hn,-_n+hn,3]])for(let[vt,le]of[[hn,!1],[hn-hs,!0]]){let Q=new yi(vt,vt,Vi,18,1,!0,Math.PI/2-(j+1)*Math.PI/2,Math.PI/2);if(le){let dt=Q.attributes.normal,Mt=Q.index;for(let ot=0;ot<dt.count;ot++)dt.setXYZ(ot,-dt.getX(ot),dt.getY(ot),-dt.getZ(ot));for(let ot=0;ot<Mt.count;ot+=3){let Gt=Mt.getX(ot);Mt.setX(ot,Mt.getX(ot+1)),Mt.setX(ot+1,Gt)}}_.push(Q.translate(N,Vi/2,J))}let E=new rs(ub(hs/2,Vi),!0,"catmullrom",.1);_.push(new Er(E,240,hs/2+.008,14,!0));for(let[N,J]of m)for(let j of[1,-1])_.push(new tl(.133,.017,12,44).translate(N,J,j*(_n-.004)));let[S,A]=hb,R=.27,b=fs(N=>{N.moveTo(un-.12,.2),N.lineTo(un-.12,1.27),N.quadraticCurveTo(un+.02,1.27,un+.1,1.17);let J=.68;N.lineTo(S+Math.cos(J)*R,A+Math.sin(J)*R),N.absarc(S,A,R,J,-Math.PI/2,!0),N.lineTo(un+.02,A-R),N.closePath()});for(let N of[1,-1])_.push(Gi(us(b,.05,.016,4),0,0,N>0?_n-.098:-_n+.048));o(ko(_.map(N=>{let J=N.attributes.uv,j=N.attributes.position;for(let vt=0;vt<J.count;vt++)J.setXY(vt,(j.getX(vt)+j.getZ(vt))/2.1,j.getY(vt)/1.5);return N}),(N,J,j,vt,le,Q)=>{let dt=N>Pn+.02&&N<un-.02,Mt=Math.abs(j)>_n-.02||!dt;return(dt&&Q*j<-.05||N<Pn+hn&&vt>.3||N>un-hn&&N<un+.01&&vt<-.3)&&!(Mt&&le>.5)?.3:1}),l);let M=fs(N=>{N.moveTo(-1.72+.17,-.475),N.lineTo(1.72-.17,-.475),N.quadraticCurveTo(1.72,-.475,1.72,-.475+.17),N.lineTo(1.72,.475-.17),N.quadraticCurveTo(1.72,.475,1.72-.17,.475),N.lineTo(-1.72+.17,.475),N.quadraticCurveTo(-1.72,.475,-1.72,.475-.17),N.lineTo(-1.72,-.475+.17),N.quadraticCurveTo(-1.72,-.475,-1.72+.17,-.475)}),P=Gi(us(M,.03,.024,5),0,0,0,-Math.PI/2);P.translate(0,-.012,0);{let N=P.attributes.uv,J=P.attributes.position;for(let j=0;j<N.count;j++)N.setXY(j,J.getX(j)/2.1,J.getZ(j)/1.5)}o(P,c);let z=o(new cn(3.68,1.16).rotateX(-Math.PI/2).translate(0,.0445,0),new _r({map:yn(mb(),{up:!1}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));z.renderOrder=1;let F=new Pe;F.position.set(S,A,0),s.add(F);let[V,...Z]=fb();o(V,d,F),o(ko(Z),h("face",{color:9212571,roughness:.36,bumpMap:yn(db(),{srgb:!1}),bumpScale:.6}),F),o(ko([...um(S,A,_n-.052,.135,.062),...um(Os[0],Os[1],.262,.088,.05)]),p),o(ko([Ho([[.2,.04],[.2,.075],[.18,.1],[.14,.1],[.135,.115],[.135,.205],[.125,.22],[.105,.222],[.095,.21],[.095,.06]],48).translate(S,0,0),Ho([[.2,.04],[.2,.07],[.175,.095],[.135,.095],[.135,.04]],48).translate(-.15,0,0)]),f),o(new yi(.075,.075,.2,16).translate(S,.16,0),u);let H=fs(N=>{let[J,j]=Os,vt=.135;N.moveTo(J-.24,.02),N.lineTo(J-vt*.95,j+vt*.3),N.absarc(J,j,vt,Math.PI-.32,.32,!0),N.lineTo(J+.24,.02),N.closePath()});o(ko([1,-1].map(N=>Gi(us(H,.035,.012,3),0,0,N>0?.215:-.25))),c);let et=new Pe;et.position.set(Os[0],Os[1],0),s.add(et),o(us(fs(N=>{N.moveTo(.12,-.12),N.quadraticCurveTo(.2,.02,.1,.13),N.quadraticCurveTo(0,.2,-.12,.15),N.bezierCurveTo(-.3,.06,-.4,.09,-.56,.17),N.quadraticCurveTo(-.68,.22,-.74,.12),N.lineTo(-.77,0),N.quadraticCurveTo(-.77,-.09,-.66,-.1),N.bezierCurveTo(-.44,-.12,-.36,-.12,-.22,-.16),N.quadraticCurveTo(-.02,-.21,.12,-.12)}),.31,.034,6).translate(0,0,-.155),u,et),o(Gi(us(fs(N=>{N.moveTo(-1.36,.075),N.quadraticCurveTo(-1.2,.06,Pn+.03,.05),N.lineTo(Pn+.03,.068),N.quadraticCurveTo(-1.2,.08,-1.36,.095),N.closePath()}),.26),0,0,-.13),c);let G=Ho([[.118,.04],[.122,.45],[.13,.72],[.125,.86],[.1,.94],[.05,.97],[0,.975]],36);{let N=G.attributes.position;for(let J=0;J<N.count;J++){let j=N.getY(J);N.setX(J,N.getX(J)-.15+.05*Math.max(0,j-.5)**2*3)}G.computeVertexNormals()}return o(G,new ke({map:yn(pb(),{up:!1}),roughness:1,metalness:0})),{wheel:F,cam:N=>et.rotation.z=(1-N)*-1.35}}var zs=3.8,On=5.7,Xr=1.3,Zn=3.52,Zu=2*(zs+Xr),$u=On+.5,gb=.24;function Bs(i,{inside:t=!1,capTop:e=!1,capBottom:n=!1,inset:s=0}={}){let r=new Us,o=t?-1:1,a=gu(zs,Xr,s,gb,!1,12),l=null,c,h=(u,f)=>[(u+zs)/(Zu*1.2),.25/$u];for(let[u,f,p]of i){let x=Math.sqrt(1-p*p),g=a.map(m=>r.v(m.x-m.nx*f,u,m.z-m.nz*f,m.nx*x*o,p*o,m.nz*x*o,m.u/Zu,1-(On-u)/$u,m.nz,0,-m.nx));if(l)for(let m=0;m+1<g.length;m++)t?r.quad(l[m],g[m],g[m+1],l[m+1]):r.quad(l[m],l[m+1],g[m+1],g[m]);l=g,c=[u,f]}let d=(u,f)=>{let[p,x]=u,g=(f?1:-1)*o,m=a.map(E=>{let S=E.x-E.nx*x,A=E.z-E.nz*x,[R,b]=h(S,A);return r.v(S,p,A,0,g,0,R,b,1,0,0)}),[_,v]=h(0,0),y=r.v(0,p+(f?.03:0),0,0,g,0,_,v,1,0,0);for(let E=0;E+1<m.length;E++)g>0?r.tri(y,m[E],m[E+1]):r.tri(y,m[E+1],m[E])};return e&&d(c,!0),n&&d(i[0],!1),r.build()}async function dm(i,t){let e=t.emblem||"crown",n=e==="crown",[s,[r,o],a,[l,c],[h,d]]=await Promise.all([fi("zip-c"),i.relief("zip-d"),n?fi("crown-c"):null,n?i.relief("crown-d"):[],i.relief("steel-d")]);return{badge:e,map:s,normal:r,orm:o,crown:a,crownN:l,crownO:c,steelN:h,steelO:d}}function xb(i,t,e=.16){let n=No(i,e,9),s=n.length,r=14,o=[],a=[];for(let c=0;c<=r;c++){let h=Math.cos(c/r*Math.PI*.5)**.72,d=t*Math.sin(c/r*Math.PI*.5)**.92;for(let[u,f]of n)o.push(u*h,-f*h,d)}for(let c=0;c<r;c++)for(let h=0;h<s;h++){let d=c*s+h,u=c*s+(h+1)%s;a.push(d,d+s,u,u,d+s,u+s)}let l=new Te;return l.setAttribute("position",new Xt(o,3)),l.setIndex(a),l.computeVertexNormals(),l}function vb(i){Fn(i,{key:"skin",from:.8,to:1.5,vpars:`
attribute vec3 aT; centroid varying vec3 vTg;`,vertex:`
 vTg = normalMatrix * aT;`,pars:`
centroid varying vec3 vTg;`,shade:`
 roughnessFactor = mix(roughnessFactor, max(roughnessFactor, texture2D(roughnessMap, vRoughnessMapUv, 4.).g - .02), (1. - en) * smoothstep(.22, .42, dot(diffuseColor.rgb, vec3(.3, .59, .11))));
 { vec2 cv = tap(e.x, 0.) + tap(0., e.y), wv = tap(e.x * 4., 0.) + tap(0., e.y * 4.); float bend = cv.x * 2.2, wide = wv.x * 1.3, cav = smoothstep(.16, .95, max(-bend, -wide)) * (1. - en) * (1. - .95 * smoothstep(.22, .42, dot(diffuseColor.rgb, vec3(.3, .59, .11)))), top = smoothstep(.10, .9, bend) * (1. - en);
   diffuseColor.rgb *= 1. - .72 * cav; float g = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.2 + .10, top * .7); roughnessFactor = clamp(roughnessFactor + .28 * cav - .06 * top, .1, 1.);
   linen = (1. - en) * smoothstep(.16, .34, roughnessFactor) * (1. - cav); float b = hair(vec2(vNormalMapUv.y * 6.2, vNormalMapUv.x * 10.2)) * linen; normal = normalize(normal + tT * b * .05); roughnessFactor *= 1. + b * .4; }`,light:`
 material.anisotropy *= linen; material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));`});let t=i.onBeforeCompile;return i.onBeforeCompile=e=>{t(e),e.fragmentShader=e.fragmentShader.replace("void main() {",`float glaze(vec2 u){ return texture2D(clearcoatMap, u).r; }
vec2 tap(float x, float y){ vec2 o = vec2(x, y); vec2 d = texture2D(normalMap, vNormalMapUv + o).xy - texture2D(normalMap, vNormalMapUv - o).xy; return vec2(x > 0. ? d.x : d.y, 0.); }
void main() {`).replace("#include <map_fragment>",`
 vec3 tV = normalize(vViewPosition), tN = normalize(vNormal), tT = normalize(vTg), tB = cross(tN, tT); float nv = max(dot(tV, tN), .3), linen = 0.; vec2 e = max(1.2 / vec2(textureSize(normalMap, 0)), .7 * (abs(dFdx(vNormalMapUv)) + abs(dFdy(vNormalMapUv))));
 float en = glaze(vNormalMapUv); vec2 deep = -vec2(dot(tV, tT) / 10.2, dot(tV, tB) / 6.2) / nv * .034 * en; deep *= smoothstep(.35, .9, glaze(vNormalMapUv + deep));
 vec2 w = e * 5., gx = vec2(glaze(vNormalMapUv + vec2(w.x, 0.)), glaze(vNormalMapUv - vec2(w.x, 0.))), gy = vec2(glaze(vNormalMapUv + vec2(0., w.y)), glaze(vNormalMapUv - vec2(0., w.y))); float wall = en * (1. - .25 * (gx.x + gx.y + gy.x + gy.y)); vec2 fall = vec2(gx.x - gx.y, gy.x - gy.y) * en;
 `+Yt.map_fragment.replace("vMapUv","vMapUv + deep * vec2(1., -1.)")+`
 diffuseColor.rgb = mix(diffuseColor.rgb, pow(max(diffuseColor.rgb, 0.), vec3(1. + .55 * (1. / nv - 1.))) * (1. - .55 * smoothstep(0., .5, wall)), en);`).replace("#include <normal_fragment_maps>",Yt.normal_fragment_maps.replaceAll("vNormalMapUv","vNormalMapUv + deep").replaceAll("mapN.xy *= normalScale;","mapN.xy *= normalScale * (1. - .9 * (1. - en) * smoothstep(.22, .42, dot(diffuseColor.rgb, vec3(.3, .59, .11))) * (1. - smoothstep(.35, 1.1, length(mapN.xy)))); /* \u5149\u9762\u4E0A\u7684\u7EC6\u5212\u75D5\u6536\u8F7B\uFF0C\u6DF1\u523B\u7684\u4E0D\u52A8 */")).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
 clearcoatNormal = normalize(clearcoatNormal - (tT * fall.x + tB * fall.y) * .38);`)},i}function pm(i,t){let e=new Pe,n=new Pe;n.position.y=-On/2,e.add(n);let s=vb(new vn({anisotropy:.32,map:i.map,normalMap:i.normal,normalScale:new lt(1,1),roughness:1,metalness:1,roughnessMap:i.orm,clearcoat:1,clearcoatMap:i.orm,clearcoatRoughness:.03,envMap:t,envMapIntensity:.62})),r={normalMap:i.steelN,normalScale:new lt(.07,.07),roughnessMap:i.steelO,metalness:1,envMap:t,envMapIntensity:.62},o=Fn(new vn({...r,color:15133424,roughness:.95,anisotropy:.55,anisotropyRotation:Math.PI/2}),{key:"steel",cm:[4.8,4.8],hair:.05}),a=Fn(new vn({...r,color:12173514,roughness:1.3,anisotropy:.4,anisotropyRotation:Math.PI/2}),{key:"dull",cm:[4.8,4.8],hair:.06,to:1}),l=new ke({color:2827554,roughness:1}),c=4.8,h=M=>{let P=M.attributes.uv,z=M.type,F=z==="ExtrudeGeometry"?[1,1]:z==="BoxGeometry"?[1.2,1.2]:z==="CylinderGeometry"?[.6,.5]:[Zu,$u];if(!M.userData.cm){M.userData.cm=!0;for(let V=0;V<P.count;V++)P.setXY(V,P.getX(V)*F[0]/c,P.getY(V)*F[1]/c)}return M},d=(M,P,z=n,F=0,V=0,Z=0)=>{(P===o||P===a)&&h(M);let H=new he(M,P);return H.position.set(F,V,Z),z.add(H),H},u=d(Bs([...[0,1,2,3,4,5,6].map(M=>{let P=Math.PI/2*(1-M/6),z=.1;return[z-Math.sin(P)*z,z*(1-Math.cos(P)),-Math.sin(P)]}),...[0,1,2,3].map(M=>{let P=Math.PI/2*(M/3),z=.022;return[Zn-z+Math.sin(P)*z,z*(1-Math.cos(P)),Math.sin(P)*.98]})],{capBottom:!0}),s);d(Bs([[1.5,0,0],[Zn,0,0]],{inset:.085,inside:!0}),a),d(Bs([[Zn,.02,1],[Zn,.085,1]]),o);let f=new Pe,p=new Pe;f.position.set(-zs/2-.02,Zn+.01,0),p.position.copy(f.position).negate(),f.add(p),n.add(f);let x=[0,1,2,3,4,5,6,7,8].map(M=>{let P=Math.PI/2*(M/8),z=.17;return[On-z+Math.sin(P)*z,z*(1-Math.cos(P)),Math.sin(P)]}),g=d(Bs([...[3,2,1,0].map(M=>{let P=Math.PI/2*(M/3),z=.022;return[Zn+.02+z-Math.sin(P)*z,z*(1-Math.cos(P)),-Math.sin(P)*.98]}),...x],{capTop:!0}),s,p);d(Bs([[Zn+.02,0,0],[On-.2,0,0],[On-.08,.1,.8]],{inset:.09,inside:!0,capTop:!0}),a,p),d(Bs([[Zn+.02,.09,-1],[Zn+.02,.02,-1]]),o,p);for(let M=0;M<5;M++){let P=d(new os([[0,-.094],[.068,-.094],[.084,-.078],[.084,.078],[.068,.094],[0,.094]].map(([z,F])=>new lt(z,F)),28),o,M%2?f:n,M%2?0:-zs/2-.02,M%2?0:Zn+.01,(M-2)*.2);P.rotation.x=Math.PI/2}d(Bs([[1.4,0,0],[Zn+.1,0,0],[Zn+.13,.04,.8]],{inset:.1,capTop:!0}),o);let m=Zn+.13,{wheel:_,cam:v}=fm(n,m,{steel:o,env:t});if(i.badge==="star")d(xb(.8,.27),Fn(new vn({color:16762442,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.03,envMap:t,envMapIntensity:.8}),{key:"star",from:.8,to:1.5}),p,0,On-1.18,Xr/2-.03);else if(i.badge==="crown"){let M=new cn(2.72,2.72*i.crown.aspect),P=F=>Fn(new vn({map:i.crown,alphaTest:.5,metalness:1,roughness:.3,side:Oe,...F}),{key:"crown"+(F.normalMap?1:0),from:.7,to:1.4}),z=P({color:5923954});for(let F=0;F<5;F++)d(M,F<4?z:P({normalMap:i.crownN,normalScale:new lt(.6,.6),roughness:1,roughnessMap:i.crownO,clearcoat:1,clearcoatMap:i.crownO,envMap:t,envMapIntensity:.66}),p,0,On-1.18,Xr/2+.012+F*.016)}let y=new Map;e.traverse(M=>{M.material?.envMap&&y.set(M.material,M.material.envMapIntensity)});let E=0,S=0,A=0,R=()=>{f.rotation.z=E*2.2,v(Math.min(1,Math.max(0,E*1.6-.25)))};R();let b={hit:null,group:e,body:u,lidOut:g,wheel:_,parts:[u,g,_],get open(){return S>.5},drop(){e.removeFromParent(),e.traverse(M=>{M.geometry?.dispose();for(let P of["map","bumpMap"])M.material?.[P]?.isCanvasTexture&&M.material[P].dispose();M.material?.dispose()});for(let M of Object.values(i))M?.isTexture&&Gr(M)},lit(M){for(let[P,z]of y)P.envMapIntensity=z*M},set(M){S=M,A=M?6:-5},snap(M){S=E=M,A=0,R()},wick(M){return n.localToWorld(M.set(-.15,m+.95,0))},spark(M){return n.localToWorld(M.set(.8,m+.62,0))},step(M){let P=M/1e3;return Math.abs(S-E)+Math.abs(A)<.002?(E=S,!1):(A+=((S-E)*260-A*15)*P,E+=A*P,E<0&&(E=0,A<-.35&&b.hit?.(!1,-A),A*=-.22),E>1&&(E=1,A>.35&&b.hit?.(!0,A),A*=-.35),R(),!0)}};return b}function mm(){let i=new Xe({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Is,blendSrc:Ls,blendDst:Fi,uniforms:{uT:{value:0},uOn:{value:0},uLean:{value:0},uPull:{value:0}},vertexShader:"varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; uniform float uT, uOn, uLean, uPull;
float h(float n){ return fract(sin(n * 127.1) * 43758.5453); } float n1(float x){ float i = floor(x), f = x - i; f = f * f * (3. - 2. * f); return mix(h(i), h(i + 1.), f) - .5; }
void main(){ // \u5355\u4F4D\u5398\u7C73\uFF0Cy = 0 \u5728\u68C9\u82AF\u91CC\uFF0C\u9632\u98CE\u5899\u7684\u53E3\u6CBF\u5927\u7EA6\u5728 .84
 float x = v.x, y = v.y, t = uT, on = clamp(uOn, 0., 1.3);
 float gust = n1(t * .9) + .5 * n1(t * 2.3 + 7.), H = .35 + (2.75 + .34 * n1(t * 3.1 + 3.) + .16 * n1(t * 8.3) + .22 * gust) * on; float q = (y - .30) / max(H - .30, .05), up = max(y - .7, 0.);
 x -= up * up * (.070 * gust + .022 * sin(t * 3.7)) + up * (.042 * sin(y * 2.6 - t * 9.) + .030 * sin(y * 4.9 - t * 15.7 + 1.)) * smoothstep(0., 1.6, up) + uLean * up * up * .30; // \u8D8A\u5F80\u4E0A\u6643\u5F97\u8D8A\u591A\uFF0C\u6643\u52A8\u662F\u4E00\u8282\u4E00\u8282\u5F80\u4E0A\u8D70\u7684
 float puff = 1. + .085 * sin(y * 4.2 - t * 19. + n1(t * 2.) * 3.) * smoothstep(.15, .7, q); // \u706B\u82D7\u4E00\u9F13\u4E00\u9F13
 float w = (.50 * pow(clamp(1. - q, 0., 1.), .78) + .13 * exp(-max(q, 0.) * 8.)) * puff * smoothstep(-.06, .10, q) * mix(.55, 1., min(on, 1.)), e = abs(x) - w, soft = max(fwidth(x), .006);
 float body = smoothstep(soft + .016, -soft - .016, e) * step(q, 1.) * smoothstep(-.02, .06, q), d = clamp(abs(x) / max(w, .02), 0., 1.);
 float arch = 1.02 + .30 * (1. - d * d) + .05 * n1(t * 4. + 11.), soot = (y - arch) / .62; // 0\uFF1A\u521A\u5F00\u59CB\u53D1\u4EAE\uFF0C1\uFF1A\u5168\u767D
 vec3 hot = mix(vec3(.16, .045, .012), vec3(1.05, .33, .055), smoothstep(-.42, .10, soot)); hot = mix(hot, vec3(1.95, 1.12, .16), smoothstep(.05, .50, soot)); hot = mix(hot, vec3(2.7, 2.08, .72), smoothstep(.40, 1.05, soot));
 float rim = smoothstep(-.085, -.004, e), tip = smoothstep(.80, 1., q); hot = mix(hot, vec3(1.35, .50, .05) * mix(.5, 1., smoothstep(-.1, .6, soot)), clamp(rim * .85 + tip * .7, 0., 1.)); // \u5916\u5708\u548C\u5C16\u4E0A\u51C9\u4E00\u70B9\uFF0C\u504F\u6A59
 float solid = mix(.10, .94, smoothstep(-.35, .55, soot)); vec3 c = hot * body * mix(.30, 1., smoothstep(-.5, .25, soot));
 float low = smoothstep(1.55, .55, y) * smoothstep(.18, .45, y); c += vec3(.035, .16, .62) * (exp(-pow(e / .038, 2.)) * .95 + body * .10) * low * min(on, 1.); // \u6839\u4E0A\u7684\u84DD
 vec2 g = vec2(x * .95, (y - .35 - H * .42) * .62); c += vec3(.85, .24, .045) * (.085 * exp(-dot(g, g) * 2.1) + .10 * exp(-max(e, 0.) * 9.) * smoothstep(-.1, .6, soot) * smoothstep(1.08, .82, q)) * min(on, 1.); // \u7A7A\u6C14\u91CC\u7684\u6696\u5149
 vec2 edge = smoothstep(vec2(1.7, 4.6), vec2(1.2, 3.8), vec2(abs(v.x), v.y)) * vec2(1., smoothstep(0., .2, v.y)); gl_FragColor = vec4(c * edge.x * edge.y, clamp(body * solid * edge.x, 0., 1.) * min(on, 1.)); }`}),t=new he(new cn(3.4,4.6).translate(0,2.3,0),i);return t.renderOrder=8,t.visible=!1,t}var gm="float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }",Mn=8.4,nn=.374,Ju=5,Vo=77,Se=()=>{Vo=Vo+1831565813|0;let i=Math.imul(Vo^Vo>>>15,1|Vo);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},Go=class{constructor(){this.p=[],this.n=[],this.o=[],this.s=[],this.i=[]}add(t,e,n,s){let o=this.p.length/3,a=Se(),l=new D,c=new D,h=new D,d=new D,u=(Se()-.5)*2.4,f=(Se()-.5)*1.1;for(let p=0;p<=7;p++){let x=p/7-.5;l.set(...t(x-.04)[0]),c.set(...t(x+.04)[0]);let[g,m]=t(x);c.sub(l).normalize(),d.set(...m).normalize().applyAxisAngle(c,f+u*x),h.crossVectors(c,d).normalize(),d.crossVectors(h,c);let _=n*(.5-.28*(2*Math.abs(x))**3);for(let v of[-1,1])this.p.push(g[0]+h.x*_*v,g[1]+h.y*_*v,g[2]+h.z*_*v),this.n.push(d.x+h.x*v*.35,d.y+h.y*v*.35,d.z+h.z*v*.35),this.o.push(...s),this.s.push(a)}for(let p=0;p<7;p++){let x=o+p*2;this.i.push(x,x+1,x+2,x+1,x+3,x+2)}}build(){let t=new Te;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["aO",this.o,3],["aS",this.s,1]])t.setAttribute(e,new Xt(n,s));return t.setIndex(this.i),t}},yb=()=>{let i=new Go,t=1500,e=-Mn/2-.05;for(let n=0;n<t;n++){let s=e+(n+Se())/t*(Ju+.4),r=n*2.39996+Se(),o=nn*(.8+.15*Se()),a=.09+Se()**2*.24,l=(Se()-.5)*2.9,c=.004+Se()**3*.05,h=(Se()-.5)*.08;i.add(d=>{let u=r+d*a*Math.sin(l)/o+h*Math.sin(d*9),f=o+c*(4*d*d-.3);return[[Math.cos(u)*f,s+d*a*Math.cos(l),Math.sin(u)*f],[Math.cos(u),0,Math.sin(u)]]},a,.02+Se()*.03,[Math.cos(r)*o*.9,s,Math.sin(r)*o*.9])}return i.build()},_b=()=>{let i=new Go;for(let t=0;t<190;t++){let e=Se()*6.283,n=nn*.84*Math.sqrt(Se()),s=.06+Se()**2*.17,r=new D(Se()-.5,(Se()-.62)*.9,Se()-.5).normalize(),o=[Math.cos(e)*n,.03-.1*Se()*(1-(n/nn)**2)-Se()*.03,Math.sin(e)*n],a=new D(Se()-.5,Se()-.5,Se()-.5).multiplyScalar(.35*s);i.add(l=>{let c=1-4*l*l;return[[o[0]+r.x*s*l+a.x*c,o[1]+r.y*s*l+a.y*c,o[2]+r.z*s*l+a.z*c],[o[0]*2+.01,-.5,o[2]*2]]},s,.02+Se()*.028,o)}return i.build()};function vm(){let i=new Qa(.72,3),t=i.attributes.position,e=new D,n=[],s=[],r=[],o=(h,d,u)=>Math.sin(h*5.1+d*3.3)*Math.sin(d*4.7+u*6.1)*Math.sin(u*5.3-h*2.9),a=h=>{let d=h.index?h.toNonIndexed():h,u=d.attributes;for(let f=0;f<u.position.count;f++){n.push(u.position.getX(f),u.position.getY(f),u.position.getZ(f)),s.push(u.normal.getX(f),u.normal.getY(f),u.normal.getZ(f));let p=u.aS?u.aS.getX(f):.25+.3*o(n.at(-3)*2,n.at(-2)*2,n.at(-1)*2),x=(u.aS?p<.12?.12:.3+.26*p:.2+.16*Math.max(0,p))*(.62+.5*Math.min(1,Math.max(0,n.at(-2)+.6)));r.push(x,x*.985,x*.965)}};for(let h=0;h<t.count;h++){e.fromBufferAttribute(t,h);let d=1+.42*o(e.x*1.6,e.y*1.6,e.z*1.6)+.22*o(e.z*4,e.x*4,e.y*4);t.setXYZ(h,e.x*d*1.15,e.y*d*.72,e.z*d)}i.computeVertexNormals(),a(i);let l=new Go;for(let h=0;h<120;h++){let d=new D(Se()-.5,Se()-.42,Se()-.5).normalize(),u=.92+.26*Se(),f=[d.x*.92*u,d.y*.58*u,d.z*.8*u],p=.28+Se()**2*.7,x=new D(Se()-.5,Se()-.5,Se()-.5).cross(d).normalize(),g=-.22+Se()*.34;l.add(m=>{let _=g*4*m*m;return[[f[0]+x.x*p*m+d.x*_,f[1]+x.y*p*m+d.y*_,f[2]+x.z*p*m+d.z*_],[d.x,d.y,d.z]]},p,.07+Se()*.11,f)}a(l.build());let c=new Te;for(let[h,d]of[["position",n],["normal",s],["color",r]])c.setAttribute(h,new Xt(d,3));return c}var Mb=`uniform float uB, uE, uG, uL, uT, uK;
vec3 coal(float d, float gap){ float pull = smoothstep(.35, 1.05, uG), live = smoothstep(.03, .19, uG); float h = exp(-max(d, 0.) * mix(7.5, 3.4, pull)) * live; float t = clamp(h * (.42 + .85 * pull) * mix(.55, 1.15, gap), 0., 1.3);
 return mix(vec3(.85, .045, .004), mix(vec3(1., .20, .018), vec3(1., .50, .13), smoothstep(.55, 1.15, t)), smoothstep(.08, .55, t)) * t * (.62 + 3.3 * pull * t); }`,bb=Yt.lights_fragment_begin.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",`getPointLightInfo( pointLight, geometryPosition, directLight );
		if ( UNROLLED_LOOP_INDEX == 2 ) directLight.color = vec3( 0. ); // \u70DF\u5934\u90A3\u76CF\u706F\u53EA\u7167\u522B\u7684\u4E1C\u897F\uFF1A\u79BB\u70DF\u8EAB\u592A\u8FD1\uFF0C\u4F1A\u7167\u51FA\u4E00\u4E2A\u5706\u6591`),xm="transformed.x += pow(max(uB - AT, 0.), 2.) * .05 * uL;",Sb="smoothstep(.3, .7, metalnessFactor) * (1. - smoothstep(.30, .55, (max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))) / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), .001)))",ym=dl(`vMapUv * vec2(${(2*Math.PI*nn).toFixed(3)}, ${Mn.toFixed(1)})`,Sb);function _m(i){return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+zr).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef USE_MAP
${ym}
#endif`)},i.customProgramCacheKey=()=>"foiled",i}function Mm(i,t){let e={uB:{value:-Mn/2},uE:{value:-Mn/2-1},uG:{value:0},uL:{value:0},uT:{value:0},uK:{value:0}},n=new Pe,s=(p,x,g,m)=>(p.onBeforeCompile=_=>{Object.assign(_.uniforms,e),g(_),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
${Mb}
${gm}`).replace("#include <lights_fragment_begin>",bb),m(_)},p.customProgramCacheKey=()=>x,p),r=s(new ke({roughness:1,metalness:1}),"rod",p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL, uK; varying float vY, vA; varying float vC; ${gm}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); vec2 dir = vec2(cos(vA), sin(vA)); float past = smoothstep(uB + .02, uB - .07, position.y) * uL; transformed.xz *= 1. - past * (.17 + .05 * sn(dir * 2.4 + position.y * 4.));
 vC = uK * smoothstep(uB + .95, uB + .02, position.y); float fold = sn(dir * 1.6 + vec2(4., position.y * 5.)) - .5, ridge = abs(sn(vec2(vA * 1.9, position.y * 7.)) - .5); transformed.xz *= 1. + vC * (.20 + .55 * fold - .5 * ridge); transformed.x += vC * .10 * sin((position.y - uB) * 5.); ${xm.replace("AT","position.y")}`)},p=>{p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
#include <common_>
varying float vY, vA, vC;`).replace("#include <map_fragment>",`#include <map_fragment>
 vec2 ap = vec2(cos(vA), sin(vA)) * 1.7; float line = uB + .075 * (sf(ap * 1.6 + 4.) - .5) + .018 * (sn(ap * 9.) - .5); if (uL > .5 && vY < uE + .05) discard; float d = line - vY, ash = uL * step(0., d), rim = -d;
 float brown = uL * smoothstep(.30, .02, rim + .10 * (sn(ap * 2.6 + vY * 2.) - .5)), black = uL * smoothstep(.085, .012, rim + .035 * (sn(ap * 6.) - .5)); // \u5F80\u5916\uFF1A\u4E00\u5708\u9ED1\u8FB9\uFF0C\u518D\u662F\u4E00\u70B9\u7126\u9EC4
 diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.40, .23, .12) + vec3(.012, .005, .001), brown * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .010, .009), black);
 float crumb = sf(vec2(vA * 5., vY * 16.)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.030, .028, .028), vec3(.27, .265, .255), smoothstep(.05, .5, d) * (.30 + .70 * crumb)), ash); diffuseColor.rgb *= 1. - .55 * vC * smoothstep(.75, 0., rim);
 vec3 fireK = ash * coal(d, .55 + .75 * crumb) + (1. - ash) * uL * vec3(1., .19, .02) * exp(-max(rim, 0.) * 13.) * smoothstep(.45, 1.1, uG) * .30; // \u5438\u7684\u65F6\u5019\uFF0C\u70ED\u4ECE\u7EB8\u91CC\u900F\u51FA\u6765\u4E00\u70B9`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 if (vC > .01) { vec3 crease = normalize(cross(dFdx(-vViewPosition), dFdy(-vViewPosition))); normal = normalize(mix(normal, crease, min(vC * 1.3, .9))); }
#ifdef USE_MAP
`+ym+`
#endif`).replace("#include <common_>",zr).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, 1., max(ash, brown));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor *= 1. - max(ash, max(brown, black));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += fireK;`)}),o=p=>s(new ke({roughness:1,side:Oe}),p?"crown":"shreds",x=>{x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL, uG; attribute vec3 aO; attribute float aS; varying float vY, vS;`).replace("#include <begin_vertex>",p?`#include <begin_vertex>
 vS = aS; vY = uE + position.y; float on = uL * step(uE + .03, uB); transformed = mix(aO, transformed, on * mix(.8, 1.15, aS)); transformed.x += pow(max(uB - uE, 0.), 2.) * .05;`:`#include <begin_vertex>
 vS = aS; vY = position.y; float old = smoothstep(0., 1.4, uB - aO.y), on = uL * step(uE - .02 + .09 * aS, aO.y) * smoothstep(uB + .01, uB - .05, aO.y); transformed = aO + (transformed - aO) * on; transformed.xz *= (1. - .07 * old + .05 * old * (aS - .5)) * mix(.55, 1., on); ${xm.replace("AT","position.y")}`)},x=>{x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vY, vS;`).replace("#include <color_fragment>",`#include <color_fragment>
 float d = uB - vY + .05 * (vS - .5), burntOut = smoothstep(.03, .34, d); float tone = fract(vS * 7.31), pale = mix(.24, .52, tone * tone) * (tone < .16 ? .34 : 1.); diffuseColor.rgb = mix(vec3(.045, .040, .038), vec3(pale, pale * .985, pale * .955), burntOut) * (.82 + .36 * sn(vec2(vS * 40., vY * 30.)));
 vec3 fireK = coal(d, fract(vS * 3.7)) * mix(.34, 1., smoothstep(.4, 1.1, uG));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += fireK;`)}),a=new he(new yi(nn,nn,Mn,44,190,!0),r),l=new he(yb(),o(!1)),c=new he(_b(),o(!0)),h=new he(new as(nn,28).rotateX(-Math.PI/2),t),d=new he(new as(nn,28).rotateX(Math.PI/2),null),u=new he(new as(nn*.84,24).rotateX(Math.PI/2),s(new ke({roughness:1,color:2894377}),"plug",p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += pow(max(uB - uE, 0.), 2.) * .05;`)},p=>{p.fragmentShader=p.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += coal(uB - uE, .8) * .8;`)}));h.position.y=Mn/2,d.position.y=-Mn/2,l.frustumCulled=c.frustumCulled=!1,n.add(a,l,c,u,h,d),n.visible=!1;let f={burnt:0,ash:0,lit:!1,heat:0,crush:0};return{group:n,rod:a,S:f,dress(p){r.map=i.map,r.metalnessMap=r.roughnessMap=r.bumpMap=i.metalnessMap,r.bumpScale=i.bumpScale,r.needsUpdate=!0,d.material=p},update(p){e.uT.value=p,e.uL.value=f.lit||f.burnt>0?1:0,e.uB.value=-Mn/2+f.burnt,e.uE.value=e.uB.value-f.ash,e.uG.value=f.heat,e.uK.value=f.crush;let x=f.burnt>0;l.visible=c.visible=u.visible=x,c.position.y=e.uE.value+.02,u.position.y=e.uE.value+.055,d.visible=!x},end(p){return n.localToWorld(p.set(0,e.uE.value-.05,0))},coal(p){return n.localToWorld(p.set(0,e.uB.value-.1,0))}}}var Ol=class{constructor(t){this.p=[];let e=this.N=60,n=new Te;this.a=new $e(new Float32Array(e*6),3),this.c=new $e(new Float32Array(e*6),3),n.setAttribute("position",this.a),n.setAttribute("color",this.c),this.o=new Wa(n,new So({vertexColors:!0,transparent:!0,blending:Pa,depthWrite:!1,toneMapped:!1})),this.o.frustumCulled=!1,this.o.renderOrder=9,t.add(this.o)}burst(t,e,n=1,s=-1){for(let r=0;r<e;r++)this.p.push({x:t.x,y:t.y,z:t.z,vx:(s*(2+Math.random()*7)+(Math.random()-.5)*5)*n,vy:(1.5+Math.random()*7)*n,vz:(Math.random()-.3)*7*n,age:0,life:.12+Math.random()*.34});for(;this.p.length>this.N;)this.p.shift()}step(t){let e=t/1e3;this.p=this.p.filter(n=>(n.age+=e)<n.life);for(let n=0;n<this.N;n++){let s=this.p[n],r=n*2;if(!s){this.a.setXYZ(r,0,0,-99),this.a.setXYZ(r+1,0,0,-99);continue}s.vy-=22*e;let o=s.x,a=s.y,l=s.z;s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let c=1-s.age/s.life;this.a.setXYZ(r,o-s.vx*.012,a-s.vy*.012,l),this.a.setXYZ(r+1,s.x,s.y,s.z),this.c.setXYZ(r,3*c,c,.05),this.c.setXYZ(r+1,9*c,5.5*c,2*c)}return this.a.needsUpdate=this.c.needsUpdate=!0,this.o.visible=this.p.length>0,this.o.visible}};var ds=i=>i[Math.random()*i.length|0],Ku="ABCDEFGHJKLMNPQRSTUVWXYZ",Bl="0123456789",bm=()=>{let i=new Date;return i.setMonth(i.getMonth()+10,1),{code:Array.from({length:12},()=>ds("23456789"+Ku)).join(""),lot:ds(Ku)+ds("123456789")+ds(Bl)+ds(Ku)+ds(Bl)+ds(Bl)+ds(Bl),best:i.getFullYear()+"."+String(i.getMonth()+1).padStart(2,"0")}},Tm=i=>{let t;return()=>t||=i()},Am=async(i,t)=>{try{let e=new FontFace(i,await(await ki(t)).arrayBuffer(),{weight:"100 900"});await e.load(),document.fonts.add(e)}catch{}},wb=Tm(()=>Promise.all([["Gothic","gothic"],["Title","title"],["Num","num"],["Code","code"]].map(([i,t])=>Am(i,cs("fonts/"+t+".woff2"))))),Sm=new Map,Eb=({id:i,titleFile:[t,e]})=>Sm.get(i)||Sm.set(i,Am(t,Eu(e,i))).get(i),Tb=()=>new Promise(requestAnimationFrame),In=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,Wo=i=>1-(1-i)**3,ti=(i,t,e)=>Math.max(t,Math.min(e,i)),Ae=(i=0,t=0,e=0)=>new D(i,t,e),Ab=Ae(0,-1,0),Rm=Ae(0,1,0),qo=(i,t,e=0)=>{t.normalize();let n=new xn().setFromUnitVectors(Ab,t).multiply(new xn().setFromAxisAngle(Rm,e));return{p:i.clone().addScaledVector(t,-Mn/2),q:n}},zn=-At/2,Bn=Ae(-2.15,zn,-1.1),wm=qo(Ae(-1.2,3.75,-.2),Ae(-.86,.34,-.36),1.5),Yr=qo(Ae(-1.75,2.62,-1),Ae(-.57,.75,-.28),1.2),Em=qo(Ae(1.55,1,-2.4),Ae(-.13,.3,-.95),1.2),Rb=.24;async function ju(i){let{calm:t,host:e,bar:n,title:s,count:r,lighterB:o,setB:a,packB:l}=i,c=()=>performance.now()/1e3;Kp(cm);let h=jp(),d=i.load()||{},u=d.packs||(d.cfg?{queen:{cfg:d.cfg,stage:d.stage,gone:d.gone}}:{}),f=di[d.theme]||di.queen;wu(f.id);let p=()=>u[f.id]||{},x={},g=()=>{for(let C in x)delete x[C];Object.assign(x,f.LOOK,bm(),p().cfg,f.FIXED)};g();let m=()=>["base","warnF","warnB","nf","nb"].every(C=>x[C]===f.LOOK[C]),_=()=>x.tip===f.LOOK.tip&&x.ring===f.LOOK.ring&&x.base===f.LOOK.base,v=new Ha({antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),y=v.domElement,E=bp(v),S=Mp(v,E),A=Sp(v,E),R=new Sr,b=new mn(26,1,4,140),M=async C=>URL.createObjectURL(await ki(Vr(C))),P=()=>Promise.all([wb(),f.titleFile&&Eb(f)]),z=null,F=()=>z||=Promise.all([Tp(f,M),P()]).then(([C])=>C),[V,Z,H,et]=await Promise.all([_l(v,E,S),wp(v,R,E,A.stone),S.slopes("film-d"),m()?Promise.all([fi("sheet-c",{aniso:8}),S.planes("sheet-f")]):F().then(()=>null),h]);e.append(y);let G=Z.world,N=new Pe,J=new Pe,j=new Pe,vt=new Pe,le=Ml.y-zn;R.environment=V.texture,Z.dress(f.set),R.add(vt),G.add(N),N.add(J),J.add(j),J.position.y=-At/2,Z.U.uKey.value.y=le;let Q=new Ar(16774116,0,0,2),dt=new Ar(16751170,0,0,1.6),Mt=new Ar(16734752,0,2.6,1.8);Q.position.copy(Ml),G.add(Q,dt,Mt);let ot=(C,U,$=J)=>{let rt=new he(C,U);return $.add(rt),rt},Gt=(C,U={})=>new ke({color:C,roughness:.82,vertexColors:!0,...U}),Vt=mp(),Wt=Vt.userData.u,ee=Gt(16777215),ct=new ke({color:2763306,roughness:.9}),pt=Gt(16777215),L=.035,Ht=-6e-4,mt=C=>(U,$)=>ti(1-(At-$-C)*.16,.28,1),Dt=C=>Io(C.z)-Ht,yt=C=>Io(C.z)+Ht,$t=ot(xu({y0:()=>0,y1:Dt}),Vt);ot(Bi({inset:L,y0:()=>L,y1:Dt,inside:!0,shade:mt(.8)}),ee,j),ot(cl({a:0,b:L,y:Dt}),ct);let bt=new Pe,I=new Pe;bt.position.set(0,Io(-jt/2),-jt/2),I.position.copy(bt.position).negate(),bt.add(I),J.add(bt);let w=new Pe;I.add(w);let q=ot(xu({y0:yt,y1:()=>At,top:!0}),Vt,I);ot(Bi({inset:L,y0:yt,y1:()=>At-L,inside:!0,capTop:!0,shade:(C,U)=>1-.12*(U-Io(C.z))}),ee,w),ot(cl({a:0,b:L,y:yt,up:!1}),ct,I);let nt={fine:!0,skip:op};ot(Bi({inset:.045,y0:()=>3,y1:hl,...nt}),pt,j),ot(Bi({inset:.075,y0:()=>3,y1:hl,inside:!0,shade:mt(.4),...nt}),ee,j),ot(cl({a:.045,b:.075,y:hl,...nt}),ct,j);let ft=C=>{C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_maps>",Yt.normal_fragment_maps.replace("mapN.xy *= normalScale;",`mapN.xy *= normalScale; { vec2 q = vNormalMapUv * vec2(${Lr.toFixed(2)}, ${Dr.toFixed(2)}) / .085; vec2 a = vec2(q.x + q.y, q.x - q.y) * 3.14159, g = cos(a) * pow(abs(sin(a)), vec2(5.)) * sign(sin(a)); float far = clamp(1.3 - length(fwidth(a)) * .45, 0., 1.); mapN.xy += vec2(g.x + g.y, g.x - g.y) * .34 * far; }`))},tt=new ke({color:16185595,metalness:1,roughness:1,normalScale:new lt(1.25,1.25),envMapIntensity:2,side:Oe,vertexColors:!0}),It=tt.clone();It.transparent=It.forceSinglePass=!0,tt.onBeforeCompile=It.onBeforeCompile=ft,ot(Bi({inset:.085,y0:()=>.05,y1:vu,fine:!0,shade:mt(.5)}),tt,j);let _t=ot(Bi({inset:.085,y0:vu,y1:()=>At-.3,fine:!0,capTop:!0}),It,j),Nt=gp(H),se=At-2.03,gt=(C,U)=>ot(Bi({inset:-.014,fine:!0,rows:U,...C}),Nt()),Pt=gt({y0:()=>se-.05,y1:()=>At+.014,capTop:!0},12),qt=gt({y0:()=>-.014,y1:()=>se-.05,capBottom:!0},26),Qt=new ke({color:15330802,metalness:.7,roughness:.18,transparent:!0,opacity:.88,side:Oe,forceSinglePass:!0}),Lt=ot(ap(se,.13,-.02),Qt),re=ot(new cn(2.4,.13,24,1),Qt);re.visible=!1,Pt.renderOrder=qt.renderOrder=3,Lt.renderOrder=re.renderOrder=4;let zt=_m(new ke({roughness:1,metalness:1,bumpScale:1.4})),ge=new ke({roughness:1,color:14605526,normalScale:new lt(.32,.32)}),k=new ke({roughness:1}),Et=new yi(nn,nn,Mn,40,1),K=[],at=new yi(nn,nn,5,40,1).translate(0,(Mn-5)/2,0);{let C=at.attributes.uv;for(let U=0;U<82;U++)C.setY(U,1-(1-C.getY(U))*(5/Mn))}[7,6,7].forEach((C,U)=>{for(let $=0;$<C;$++){let rt=ot(at,[zt,ge,k],j);rt.home=Ae(($-(C-1)/2)*nn*2.006,.06+Mn/2,(1-U)*.652),rt.position.copy(rt.home),rt.row=U,rt.col=$,K.push(rt)}});let Rt=()=>{for(let C of K)C.rotation.set(0,f.faceOut?-Math.PI/2+Math.sin(C.row*5.1+C.col*2.3)*.14:C.row*1.7+C.col*2.1,0),C.homeQ=C.quaternion.clone()};Rt(),$t.renderOrder=q.renderOrder=-1;let ht=null,Jt=mm(),Kt=Mm(zt,ge),Je=new Ol(G),oe=new Sl(G,A.cloud);G.add(Jt,Kt.group);let ce=new Pe;ce.visible=!1,ce.position.copy(Bn),G.add(ce);let ei=new ke({vertexColors:!0,roughness:1,side:Oe}),Yo=vm(),Mi=Array.from({length:13},(C,U)=>{let $=new he(Yo,ei);return $.v=Ae(),$.big=U<6,$.visible=!1,G.add($),$}),Ye=(C,U)=>{Gr(C[U]),C[U]=null};async function pi(){if(m()){if(!Wt.uPlate.value||Vt.custom){let[U,$]=et||await Promise.all([fi("sheet-c",{aniso:8}),S.planes("sheet-f")]);et=null,Ye(Vt,"map"),Gr(Wt.uPlate.value),Vt.map=U,Wt.uPlate.value=$,Vt.custom=!1,v.initTexture(U)}let C=f.id;Promise.all([P(),z||Cu(M)]).then(()=>{if(Vt.custom||f.id!==C)return;let U=new Do(160,"bottom");U.draw(x,f);let $=yn(U.color);v.copyTextureToTexture($,Vt.map,null,new lt(ui.bottom.x*160,ui.bottom.y*160)),$.dispose(),U.close(),de()})}else{let C=await F(),U=new Do(160);U.draw(x,f,C);let $=yn(U.color),rt=S.merge(U.foil,U.relief);v.initTexture($),U.close(),et=null,Ye(Vt,"map"),Gr(Wt.uPlate.value),Vt.map=$,Wt.uPlate.value=rt,Vt.custom=!0}Vt.needsUpdate=!0,Wt.uFilm.value=pl.findIndex(C=>C[0]===x.film),Wt.uAmt.value=x.amt*1.5,de()}async function ks(){if(_()){if(!zt.map||zt.custom){let[$,rt]=await Promise.all([fi("cig-c"),S.mask("cig-f")]);Ye(zt,"map"),Ye(zt,"metalnessMap"),zt.map=$,zt.metalnessMap=rt,zt.custom=!1}}else{let $=await F(),rt=dp(x,f,$);Ye(zt,"map"),Ye(zt,"metalnessMap"),zt.map=yn(rt.color),zt.metalnessMap=S.cigmask(rt.foil),zt.custom=!0}zt.roughnessMap=zt.bumpMap=zt.metalnessMap,zt.needsUpdate=!0,Kt.dress(k);let C=x.liner==="gold",U=($,rt,xt,st,St=!0)=>{let Tt=yn(fp(f.motif,rt,xt,st),{srgb:St,up:!1});return Tt.repeat.set($*1.4,$),Tt};Ye(tt,"map"),Ye(pt,"map"),Ye(pt,"metalnessMap"),tt.map=It.map=U(9,C?"#f0c878":"#f3f6fa",C?"#c99a45":f.liner||"#b4bfcd",.5),pt.map=U(11,x.base,f.frame,.9),pt.metalnessMap=pt.roughnessMap=U(11,"#00c800","#0038ff",1,!1),tt.needsUpdate=It.needsUpdate=pt.needsUpdate=!0,Qt.color.set({gold:15781240,silver:15330802,red:13115436}[x.tape]),de()}let Zr=null,mi=Tm(async()=>{let[[C,U],[$],[rt]]=await Promise.all([S.relief("foil-d"),S.relief("board-d"),S.relief("board-d"),$r()]);$.repeat.set(Lr/3.41,Dr/3.41),rt.repeat.set(.26,.26);for(let st of[tt,It])Object.assign(st,{normalMap:C,roughnessMap:U,envMapIntensity:.75});Object.assign(ee,{roughness:1,metalness:1,normalMap:$,normalScale:new lt(.5,.5)}),Object.assign(pt,{roughness:1,metalness:1,normalMap:$,normalScale:new lt(.3,.3)}),ge.normalMap=rt,k.map=yn(Su("leaf"),{up:!1});for(let st of[ee,pt,tt,It,ge,k])st.needsUpdate=!0;v.setRenderTarget(Z.full);let xt=v.compileAsync(R,b);v.setRenderTarget(null),await xt,sn=!0,Ce(),de()});async function $r(){let[C,U,$,rt]=await Promise.all([_l(v,E,S,"env-m"),dm(S,f),fi("inside-c"),S.mask("inside-f"),ks(),Cu(M)]);ht?.drop(),Zr?.dispose(),Zr=C,tt.envMap=It.envMap=C.texture,Ye(ee,"map"),Ye(ee,"metalnessMap"),ee.map=$,ee.metalnessMap=ee.roughnessMap=rt,Ye(ge,"map"),ge.map=yn(Su("filter",f.hollow),{up:!1});for(let st of[ee,tt,It,ge])st.needsUpdate=!0;ht=pm(U,C.texture),ht.hit=(st,St)=>{if(st)return Ie.zipStop(St);Y.flameGo&&($l(),Ie.snuff()),Ie.zipShut(St)},ht.group.visible=!1,G.add(ht.group),ce.traverse(st=>{st.geometry?.dispose(),st.material?.map?.dispose(),st.material?.dispose()});let xt=Gp(f,C.texture);ce.clear(),ce.add(xt),Object.assign(ce.userData,xt.userData),oe.u.uTint.value.fromArray(f.set.smoke||[1,1,1]);for(let st of[U.map,U.crown,$,zt.map])st&&(await Tb(),v.initTexture(st))}async function Hs(C){if(C===f.id||!di[C])return;await mi(),it=!0,Ce(),Sn(),ut&&(j.attach(ut),ut=null),f=di[C],wu(C),z=null,g(),Vt.custom=zt.custom=!0;let[U,$]=await Promise.all([_l(v,E,S),fi("cave",{mips:!1}),pi(),$r()]);V.dispose(),V=U,R.environment=U.texture,Z.dress(f.set,$),Rt();for(let St of K)j.attach(St),St.position.copy(St.home),St.quaternion.copy(St.homeQ),St.scale.set(1,1,1),St.geometry=at;let rt=p(),xt=rt.stage||0;K.forEach((St,Tt)=>{St.gone=xt===3&&Tt<(rt.gone||0),St.visible=!St.gone}),Jo(xt),Si(0),Ut=0,Object.assign(He,{yaw:0,pitch:0}),Object.assign(ne,{yaw:-.42,pitch:xt>=2?.42:.13,zoom:1}),Object.assign(We,ne),bt.rotation.x=-W*2.15,ct.color.setScalar(.03+.93*W),j.visible=w.visible=W>0,Object.assign(Ke,$n()),v.setRenderTarget(Z.full);let st=v.compileAsync(R,b);v.setRenderTarget(null),await st,it=!1,Sn(),Ce(),de()}let We={yaw:-.42,pitch:.13,zoom:1},ne={...We},He={yaw:0,pitch:0},Ke={h:0,w:0,x:0,y:0},bi={t:0,b:0},T="pack",O=p().stage||0,W=0,X=0,B=0,ut=null,it=!1,Ft=!1,Ot=0,te=0,Zt=!1,Ut=0,ue=0,xe=0,ye=0,Fe={w:1,h:1},fe=Math.min(2,devicePixelRatio||1),Bt=fe,bn=0,_e=0,Ln=0,kn=0,sn=!1,gi=new Set,Y={lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,puff:0,inS:null,outS:null,flameS:null,flame:0,flameGo:0,shown:!1,mouth:0,spit:0,off:Ae(),offGo:Ae(),tilt:0,spin:{x:0,y:0}},de=()=>{!Ot&&!Zt&&(clearTimeout(_e),te=0,Ot=requestAnimationFrame(of))},me=(C,U,$,rt=0)=>new Promise(xt=>{gi.add({t:-rt,ms:t?Math.min(C,120):C,fn:U,done:()=>{$?.(),xt()}}),de()}),je=C=>me(C,()=>{}),$n=()=>{let C=Math.cos(We.pitch);return T==="smoke"?Y.lit||Y.shown?{h:17.2,w:9.4,x:0,y:2.5}:{h:13.4,w:8.6,x:.3,y:2}:T==="lighter"?ht.open?{h:11.2,w:9,x:-.7,y:(zn+On/2)*C+1.1}:{h:8.6,w:6.4,x:0,y:(zn+On/2)*C}:ut?{h:11.4,w:6.7,x:0,y:.35}:{h:At*(1.24+W*.2),w:7.2,x:0,y:W*.55+ye*.5}},Jn=new xn,Zo=Ae(1,0,0),Jr=Ae(),nf=()=>-Mn/2+Kt.S.burnt-Kt.S.ash,Vs=C=>{let{reach:U=0,rim:$=0}=ce.visible?ce.userData:{},rt=nf()-.2,xt=Mn/2,st=0;for(let St=0;St<=28;St++){Jr.set(0,rt+(xt-rt)*St/28,0).applyQuaternion(C.quaternion).add(C.position);let Tt=Math.hypot(Jr.x-ce.position.x,Jr.z-ce.position.z),kt=ti((U+nn+1.5-Tt)/1.5,0,1);st=Math.max(st,zn+.06+nn+($?($+.06)*kt*kt*(3-2*kt):0)-Jr.y)}C.position.y+=st},sf=C=>{let U=9,$=nf();for(let rt=0;rt<12;rt++){let xt=rt*Math.PI/6;for(let[st,St]of[[nn,0],[nn*.6,-.16],[0,-.2]])U=Math.min(U,Jr.set(Math.cos(xt)*st,$+St,Math.sin(xt)*st).applyQuaternion(C.quaternion).y)}C.position.y=ce.position.y+ce.userData.floor-U},rf=(C,U)=>{ut.quaternion.premultiply(Jn.setFromAxisAngle(Rm,C)).premultiply(Jn.setFromAxisAngle(Zo,U))};function of(C){if(Ot=0,Zt)return;let U=Math.min(40,te?C-te:16),$=U/1e3;te=C;let rt=!1;for(let Tt of[...gi])Tt.t+=U,Tt.t>=0&&Tt.fn(Math.min(1,Tt.t/Tt.ms)),Tt.t>=Tt.ms&&(gi.delete(Tt),Tt.done()),rt=!0;if(ut&&!it){let Tt=Y.spin;if(!Ft&&Math.abs(Tt.x)+Math.abs(Tt.y)>2e-5){rf(Tt.x*U,Tt.y*U);let kt=.9955**U;Tt.x*=kt,Tt.y*=kt,rt=!0}}else if(!Ft&&T!=="smoke"){ne.yaw+=He.yaw*U,ne.pitch+=He.pitch*U;let Tt=.994**U;He.yaw*=Tt,He.pitch*=Tt}ne.pitch=ti(ne.pitch,-1.25,1.42);let xt=1-Math.exp(-U/(Ft?28:95));for(let Tt in We){let kt=ne[Tt]-We[Tt];Math.abs(kt)>4e-4?(We[Tt]+=kt*xt,rt=!0):We[Tt]=ne[Tt]}if(Math.abs(X-W)+Math.abs(B)>.006){rt=!0;for(let Tt=Math.ceil(U/9),kt=$/Tt;Tt--;){let Me=W;B+=(X?(1-W)*190-B*17:-W*130-B*9)*kt,W+=B*kt,X&&Me<1&&W>=1&&B>.8&&Ie.lidStop(B),W<0&&(W=0,B<-.8&&Ie.lidShut(-B),B*=-.16)}}else W=X,B=0;bt.rotation.x=-W*2.15,ct.color.setScalar(.03+.93*Math.min(1,W*6)),j.visible=w.visible=W>.002||X>.5;{let Tt=ut?1:0;Math.abs(Tt-kn)>.002?(kn+=(Tt-kn)*(1-Math.exp(-U/240)),rt=!0):kn=Tt}let st=$n(),St=Ke.h?1-Math.exp(-U/260):1;for(let Tt in Ke){let kt=st[Tt]-Ke[Tt];Math.abs(kt)>.002?(Ke[Tt]+=kt*St,rt=!0):Ke[Tt]=st[Tt]}Math.abs(ue-Ut)>.002?(Ut+=(ue-Ut)*(1-Math.exp(-U/320)),rt=!0):Ut=ue,ht?.group.visible&&ht.step(U)&&(rt=!0),Um(U,$)&&(rt=!0),Ln++,Gs(T!=="smoke"||it||Ln%3===0),(rt||Ft)&&(Ot=requestAnimationFrame(of)),i.beat?.(C),bn=U>34?bn+1:Math.max(0,bn-2),bn>70&&Bt===fe&&fe>1.5&&(Bt=fe*.8,bn=0,$o()),!Ot&&Bt<fe?_e=setTimeout(()=>{Ot||Zt||(Z.size(Fe.w,Fe.h,fe),Gs(),Z.size_=!0)},160):Ot&&Z.size_&&(Z.size_=!1,Z.size(Fe.w,Fe.h,Bt))}let ln=Ae(),Kr=Ae(),Dm=new xn,qi=C=>G.worldToLocal(C);function Gs(C=!0){R.environmentIntensity=.92-Ut*.52,ht&&ht.lit(1-Ut*.3),Q.intensity=232*(1-Ut*.72),Z.U.uDim.value=1-Ut*.62,Z.back.material.uniforms.uDim.value=1-Ut*.5,N.visible=xe<.995,N.position.set(-15*xe-1.2*kn,ye,-2*xe-9*kn),N.rotation.y=We.yaw,T==="lighter"&&ht.group.rotation.set(0,We.yaw,0);let U=Z.U.uFoot.value,$=Z.U.uTurn.value,rt=(Me,fn,Ei,Kn,Ne,pe,Le,wn,En)=>{U[Me].set(Ei,Kn,fn?Ne:0,pe),$[Me].set(Math.cos(Le),Math.sin(Le),wn,En)},xt=ht?.group;rt(0,N.visible,N.position.x,N.position.z,Ct/2,jt/2,We.yaw,.09,ye),xt&&rt(1,xt.visible,xt.position.x,xt.position.z,zs/2,Xr/2,xt.rotation.y,.24,Math.max(0,xt.position.y-On/2-zn)),rt(2,ce.visible,ce.position.x,ce.position.z,ce.userData.r,ce.userData.r,0,ce.userData.r,Math.max(0,ce.position.y-zn)),Z.U.uTall.value.set(At,ht?.open?3.6:On,1.1);let st=Math.max(80,Fe.h-bi.t-bi.b),St=Math.max(Ke.h*Fe.h/st,Ke.w*Fe.h/Fe.w)/(T==="smoke"?1:We.zoom),Tt=St/(2*Math.tan(b.fov*Math.PI/360)),kt=(bi.t-bi.b)/2*St/Fe.h;Y.cm=St/Fe.h,b.position.set(Ke.x,Ke.y+kt,Tt+1),b.lookAt(Ke.x,Ke.y+kt,0),b.updateMatrixWorld(),Jt.visible&&Jt.quaternion.copy(Dm.setFromRotationMatrix(G.matrixWorld).invert()).multiply(b.quaternion),Z.last.uniforms.uT.value=c(),oe.u.uGlow.value=Y.lit?Kt.S.heat:Y.flame*.5,Z.U.uFire.value.set(dt.position.x,dt.position.y-zn,dt.position.z,Y.flame*5),Z.U.uEmber.value.set(Mt.position.x,Mt.position.y-zn,Mt.position.z,Y.lit?Kt.S.heat*.5:0),Z.render(b,We.pitch,zn,{mirror:C,hide:[vt,oe.line,oe.cloud]})}let $o=()=>{let C=e.clientWidth,U=e.clientHeight;if(!C||!U||Zt)return;Fe={w:C,h:U};let $=e.getBoundingClientRect();bi.t=Math.max(0,i.top.getBoundingClientRect().bottom-$.top),bi.b=Math.max(0,$.bottom-n.getBoundingClientRect().top)+6,Z.size(C,U,Bt),b.aspect=C/U,b.updateProjectionMatrix(),de()},af=new ResizeObserver($o);af.observe(e),af.observe(n);let ni=()=>Math.random()-.5,Vl=(C,U,$=.5,rt=.22)=>{for(let xt=0;xt<U;xt++)oe.puff(C.x+ni()*.2,C.y+ni()*.1,C.z+ni()*.2,ni()*.8,1.1+Math.random()*.9,0,$*(.7+Math.random()*.6),$*3.2,1.6+Math.random()*1.1,rt)},Gl=(C,U,$,rt)=>{(!Y[C]||Y[C].dead)&&(Y[C]?.stop(),Y[C]=qu(U)),Y[C].set($,rt)},jr=(...C)=>{for(let U of C)Y[U]?.stop(),Y[U]=null};function Um(C,U){let $=!1,rt=c();if(Y.flameGo&&Gl("flameS","flame",Y.flame),Y.flame+=(Y.flameGo-Y.flame)*(1-Math.exp(-C/(Y.flameGo?90:45))),Y.flameGo||Y.flame>.01){$=!0,Jt.visible=!0,qi(ht.wick(ln)),Jt.position.copy(ln),Jt.position.y-=.42;let st=Jt.material.uniforms;st.uT.value=rt,st.uOn.value=Y.flame,dt.position.set(ln.x,ln.y+1.5,ln.z+.12),dt.intensity=Y.flame*(15+2.6*Math.sin(rt*13)+1.9*Math.sin(rt*29))}else Jt.visible=!1,dt.intensity=0;Je.step(C)&&($=!0);let xt=Kt.S;if(Kt.group.visible){let st=Y.lit&&Y.hold&&Y.breath<1&&!Y.out&&!Y.wait;if(Y.lit){$=!0,xt.heat+=((st?1.15:.2+.05*Math.sin(rt*1.7))-xt.heat)*(1-Math.exp(-C/(st?330:700)));let St=(.0075+.115*Math.max(0,xt.heat-.25))*U;xt.burnt+=St,xt.ash+=St*.96,xt.ash>2.5&&Wl(!1),st?(Y.breath+=U/3.6,Gl("inS","in",.45+.55*Y.breath,.25+.75*Y.breath)):Y.inS&&jr("inS"),!st&&Y.breath>.04&&!Y.out&&!Y.wait&&(Y.wait=.45),xt.burnt>=Ju&&!it&&df(!0)}if(Y.d+=((st?1:0)-Y.d)*(1-Math.exp(-C/(st?380:520))),Y.lit&&!it){let St=Kt.group;St.position.lerpVectors(Yr.p,Em.p,Y.d),St.position.y+=Math.sin(rt*.9)*.05,St.position.x+=Math.sin(rt*.53)*.04,St.quaternion.slerpQuaternions(Yr.q,Em.q,Y.d);let Tt=1-Math.exp(-C/(Ft?70:380)),kt=Y.off.x;Y.off.lerp(Y.offGo,Tt),St.position.add(Y.off),Y.tilt+=(ti((Y.off.x-kt)/Math.max(U,.004)*-.028,-.5,.5)-Y.tilt)*(1-Math.exp(-C/140)),St.quaternion.premultiply(Jn.setFromAxisAngle(qm,Y.tilt)),Vs(St)}if(Kt.update(rt),Kt.group.updateMatrixWorld(!0),qi(Kt.coal(Kr)),Mt.position.set(Kr.x,Kr.y+.2,Kr.z+.6),Mt.intensity=Y.lit?xt.heat*3.4:0,ce.userData.dust){let St=ce.userData.dust,Tt=Y.dust||0;St.opacity+=(Tt-St.opacity)*Math.min(1,U*4)}Y.shown&&(qi(Kt.end(ln)),ln.lerp(Kr,.55),oe.trail(rt,ln,Y.lit?(1-Y.d*.7)*(.86+.14*Math.sin(rt*2.3)):0))}else Mt.intensity=0;if(Y.wait&&($=!0,Y.wait-=U,Y.wait<=0&&(Y.wait=0,Y.out=Y.len=.7+Y.breath*2.1,Y.load=Y.breath,Y.mouth=Math.random()-.5)),Y.out){$=!0,Y.out=Math.max(0,Y.out-U);let st=Y.out/Y.len,St=.25+.75*Math.sin(Math.min(1,st*1.15)*Math.PI)**.6;for(Gl("outS","out",St*(.45+.55*Y.load),St),Y.spit+=U*(6+5*Y.load);Y.spit>1;)Y.spit--,oe.puff(.55+Y.mouth*.5+ni()*.25,-3.1+ni()*.2,5.4+ni()*.5,(-.5+Y.mouth*1.6+ni()*3.2)*St,(5.2+Math.random()*3.4)*St,(-5-Math.random()*3)*St,1.5,5.6+Math.random()*3.6,4+Math.random()*2.2,(.24+.24*Y.load)*St*(f.light||1));Y.out||(Y.breath=0,jr("outS"))}oe.step(C,rt)&&($=!0);for(let st of Mi)st.visible&&!st.down&&($=!0,st.v.y-=26*U,st.position.addScaledVector(st.v,U),st.rotation.x+=U*5,st.rotation.z+=U*3,st.position.y<zn+ce.userData.floor+st.scale.x*.5&&st.v.y<0&&(st.down=!0,Y.fell&&(Y.fell=!1,Ie.ash()),st.v.set(0,0,0),st.position.y=zn+ce.userData.floor+st.scale.x*.5,st.rotation.x-=U*5,st.rotation.z-=U*3));return $}function Wl(C){let U=Kt.S,$=U.ash;if(!($<.06)){Y.fell=!C,Y.dust=Math.min(1,(Y.dust||0)+.28+$*.2),qi(Kt.end(ln));for(let[rt,xt]of Mi.entries()){xt.visible=!0,xt.down=!1,xt.rotation.set(ni()*6,ni()*6,ni()*6),xt.scale.setScalar((xt.big?ti(.08+$*.08,.08,.24):.034+Math.min($,1)*.02)*(.65+Math.random()*.6)),qi(Kt.coal(xt.position)).lerp(ln,rt/Mi.length);let st=Math.sqrt(2*Math.max(1,xt.position.y-zn)/26);xt.v.set((Bn.x+(Math.random()-.5)*1.6-xt.position.x)/st,C?1.2:0,(Bn.z+(Math.random()-.5)*1.4-xt.position.z)/st)}U.ash=.04}}let Sn=()=>{u[f.id]={cfg:Object.fromEntries([...Object.keys(f.LOOK),"code","lot","best"].map(C=>[C,x[C]])),stage:O,gone:K.filter(C=>C.gone).length},i.save({theme:f.id,packs:u})};function Jo(C){O=C,Pt.visible=qt.visible=Lt.visible=C<1,_t.visible=C<3,X=W=C>=2&&sn?1:0,B=0,Lt.geometry.setDrawRange(0,1/0),ye=0;for(let U of[Pt,qt,_t])U.position.set(0,0,0),U.rotation.set(0,0,0),U.scale.set(1,1,1),U.material.uniforms?(U.material.uniforms.uCr.value=0,U.material.uniforms.uFade.value=1):U.material.opacity=1;Ce(),de()}async function Nm(){it=!0,Ce(),Ie.tape();let C=Co(-.02,.09,!0),U=Lt.geometry.index.count,$=re.geometry.attributes.position,rt=C[C.length-1].u,xt=C[0].u,st=ne.yaw;re.visible=!0,await me(1150,kt=>{let Me=In(kt),fn=xt+(rt-xt)*Me,Ei=C.findIndex(pe=>pe.u>=fn);Ei<1&&(Ei=1);let Kn=C[Ei];ne.yaw=st+Math.sin(kt*Math.PI)*.7,Lt.geometry.setDrawRange(Math.floor(U/6*Me)*6,1/0);let Ne=.4+2*Math.min(1,kt*2);for(let pe=0;pe<=24;pe++){let Le=pe/24*Ne,wn=Le*.55,En=Kn.x+Kn.nx*Le*.9+Kn.nz*Math.sin(wn)*.45,Qr=Kn.z+Kn.nz*Le*.9-Kn.nx*Math.sin(wn)*.45,Xs=se+Math.sin(Le*1.6+kt*9)*.09*Le;for(let xf of[0,1])$.setXYZ(pe+xf*25,En,Xs+(xf?-.065:.065),Qr)}$.needsUpdate=!0,re.geometry.computeVertexNormals()}),re.visible=Lt.visible=!1,Ie.film();let St=Pt.material.uniforms,Tt=qt.material.uniforms;await Promise.all([me(520,kt=>{ye=In(kt)*2.4}),me(1e3,kt=>{let Me=Wo(kt);Pt.position.set(Me*1.4,Me*3.6-kt*kt*1.2,Me*1.5),Pt.rotation.z=-Me*.5,St.uCr.value=Math.min(1,kt*1.5),St.uFade.value=1-ti((kt-.55)/.45,0,1)}),me(1150,kt=>{let Me=kt*kt*(3-2*kt);qt.position.set(Me*.5,-Math.min(Me*5,2.4),Me*3.4),qt.rotation.x=Me*.5,qt.scale.y=1-Me*.45,Tt.uCr.value=Math.min(1,kt*1.25),Tt.uFade.value=1-ti((kt-.6)/.4,0,1)},null,320),me(1,()=>{},()=>Ie.film(),320)]),Pt.visible=qt.visible=!1,O=1,me(420,kt=>{ye=2.4*(1-In(kt))},()=>{ye=0,Ie.put()}),it=!1,Ce(),Sn()}let lf=C=>{X=C?1:0,B=C?2.2:-2.2,C&&Ie.lidLift()};async function ql(C){C&&!sn&&(it=!0,Ce(),await mi(),it=!1),lf(C),C&&(O=Math.max(2,O),ne.pitch=ti(ne.pitch,.42,.7),ne.yaw=Math.round(ne.yaw/(2*Math.PI))*2*Math.PI-.42,He.yaw=He.pitch=0),Ce(),Sn(),de()}async function Fm(){it=!0,Ce(),Ie.foil(),await me(640,C=>{let U=Wo(C);_t.rotation.set(U*1.25,0,-U*.25),_t.position.set(U*.8,U*.9+Math.sin(U*2.2)*1.5,U*3.2),_t.material.opacity=1-Math.max(0,C-.45)/.55}),_t.visible=!1,O=3,it=!1,Ce(),Sn()}let Xl={p:Ae(.1,.25,6),q:new xn().setFromEuler(new Nn(.12,Math.PI/2,-.56,"ZXY"))},Om=()=>J.getWorldQuaternion(new xn),Bm=(C,U)=>{let $=C.home.clone();return $.y+=U,J.localToWorld($)};async function cf(C){it=!0,Ce(),C.geometry=Et,Ie.slide(),await me(420,xt=>{C.position.y=C.home.y+In(xt)*8.5}),vt.attach(C);let U=C.position.clone(),$=C.quaternion.clone(),rt=U.clone().lerp(Xl.p,.5);rt.y+=1.4,rt.z+=1.5,await me(480,xt=>{let st=In(xt),St=1-st;C.position.set(0,0,0).addScaledVector(U,St*St).addScaledVector(rt,2*St*st).addScaledVector(Xl.p,st*st),C.quaternion.slerpQuaternions($,Xl.q,st)}),ut=C,Y.spin.x=.0016,Y.spin.y=0,ne.zoom=1,C.gone=!0,Si(.4),it=!1,Ce(),Sn()}async function hf(){let C=ut;ut=null,it=!0,ne.zoom=1,Si(0),Ce(),await me(200,()=>{});let U=C.position.clone(),$=C.quaternion.clone();await me(460,rt=>{let xt=In(rt);C.position.lerpVectors(U,Bm(C,8.5),xt),C.quaternion.slerpQuaternions($,Om().multiply(C.homeQ),xt)}),j.attach(C),C.quaternion.copy(C.homeQ),Ie.slideIn(),await me(300,rt=>{C.position.copy(C.home),C.position.y+=(1-In(rt))*8.5}),C.position.copy(C.home),C.geometry=at,C.gone=!1,it=!1,Ce(),Sn()}function Yl(){ut=null;for(let C of K)j.attach(C),C.position.copy(C.home),C.quaternion.copy(C.homeQ),C.geometry=at,C.visible=!0,C.gone=!1;Object.assign(x,bm()),ne.pitch=.13,ne.yaw=-.42,ne.zoom=1,Si(0),pi(),Jo(0),Sn()}let Si=C=>{ue=C};function zm(C=1){Ie.flint();let U=ht.wheel.rotation.z;me(130,$=>{ht.wheel.rotation.z=U+$*1.9}),ht.group.updateMatrixWorld(!0),Je.burst(qi(ht.spark(ln)),24,C),Vl(ln,1,.3,.16)}let Zl=async()=>{zm(),await je(150),!(Zt||!ht.open)&&(Ie.whoomp(),Y.flameGo=1,de())},$l=()=>{Y.flameGo=0,jr("flameS")},Ws=C=>{ht.set(C?1:0),C&&Ie.zipLift(),Ce(),de()},uf=(C,U,$,rt=0,xt=0)=>me($,st=>{let St=Wo(st);ht.group.position.lerpVectors(C,U,St),ht.group.rotation.set(.05,-.12,rt+(xt-rt)*St)});async function km(C){if(it)return;it=!0,Ce(),await mi(),C?(ut&&(it=!1,await hf(),it=!0),T="lighter",ht.group.visible=!0,ht.snap(0),Ie.zipGlide(),ne.yaw=We.yaw=-.42,ne.pitch=We.pitch=.12,ne.zoom=1,He.yaw=He.pitch=0,Si(.55)):(ht.open&&(Ws(!1),await je(260)),Ie.packGlide(),ne.yaw=-.42,ne.pitch=.13,Si(0)),Ce();let U=xe;await me(620,$=>{let rt=In($);xe=C?U+(1-U)*rt:1-rt,ht.group.position.set(C?13*(1-rt):13*rt,zn+On/2,0)}),C||(ht.group.visible=!1,T="pack",X&&(ne.pitch=.42)),it=!1,Ce()}let ff=()=>f.emblem==="star"?"china":f.emblem==="shell"?"brass":"glass";async function Hm(){it=!0,T="smoke",Ce("light"),Si(.7);let C=ut;ut=null,C.visible=!1;let U=Kt.group;U.visible=!0,C.updateWorldMatrix(!0,!1),G.matrixWorld.clone().invert().multiply(C.matrixWorld).decompose(U.position,U.quaternion,ln),ne.pitch=Rb,He.yaw=He.pitch=0;for(let st of Mi)st.visible=!1;Object.assign(Kt.S,{burnt:0,ash:0,lit:!1,heat:0,crush:0}),Y.dust=0,Object.assign(Y,{lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,shown:!1,tilt:0}),Y.off.set(0,0,0),Y.offGo.set(0,0,0),ne.zoom=1,oe.clear();let $=U.position.clone(),rt=U.quaternion.clone(),xt=Ae(-1.02,-.2,-1.5);me(620,st=>{xe=In(st)}),me(760,st=>{let St=In(st);U.position.lerpVectors($,wm.p,St),U.quaternion.slerpQuaternions(rt,wm.q,St)}),ht.group.visible=!0,ht.snap(0),ht.group.position.set(9,-1.5,0),await uf(Ae(9,-1.5,0),xt,820,-.35,0),!Zt&&(Ws(!0),await je(330),it=!1,Ce("strike"))}async function Vm(){if(it=!0,Ce("light"),await Zl(),await je(420),Zt)return;let C=Kt.S,U=Jt.material.uniforms;Ie.catchFire(),C.lit=!0;let $=qu("in");await me(1700,Tt=>{$.set(.25+.65*Math.sin(Tt*Math.PI)**.7,.2+.5*Math.sin(Tt*Math.PI)),C.heat=.35+.95*Math.sin(Math.min(1,Tt*1.3)*Math.PI*.5)*(.85+.15*Math.sin(Tt*19)),C.burnt=.26*Wo(Tt),C.ash=C.burnt*.7,U.uLean.value=-.1+.32*Math.sin(Tt*Math.PI),Math.random()<.16&&(qi(Kt.end(ln)),Vl(ln,1,.34,.2))}),$.stop(),U.uLean.value=0,Y.shown=!0,Si(1);let rt=Kt.group;if(Ws(!1),await je(200),Zt)return;ce.visible=!0,Ie.dish(ff());let xt=ht.group.position.clone();uf(xt,Ae(10,-2,1),700,0,-.4).then(()=>ht.group.visible=!1),me(900,Tt=>{ce.position.lerpVectors(Ae(Bn.x-11,Bn.y,Bn.z),Bn,Wo(Tt))});let st=rt.position.clone(),St=rt.quaternion.clone();await me(900,Tt=>{let kt=In(Tt);rt.position.lerpVectors(st,Yr.p,kt),rt.quaternion.slerpQuaternions(St,Yr.q,kt),Vs(rt)}),Y.lit=!0,Y.breath=.55,it=!1,Ce()}async function Gm(){if(it)return;it=!0,Y.hold=!1,Y.offGo.set(0,0,0),Y.off.set(0,0,0);let C=Kt.group,U=C.position.clone(),$=C.quaternion.clone(),rt=Ae(0,0,1),xt=new xn,st=qo(Ae(Bn.x+.15,Bn.y+2.15,Bn.z+.1),Ae(-.62,-.42,-.42),1.2),St=Ae(0,1,0).applyQuaternion(st.q).multiplyScalar(-(Kt.S.burnt-Kt.S.ash));st.p.add(St),await me(260,Me=>{let fn=In(Me);C.position.lerpVectors(U,st.p,fn),C.quaternion.slerpQuaternions($,st.q,fn),Vs(C)});let Tt=!1;Ie.tap(),await me(330,Me=>{let fn=Math.sin(Me*Math.PI*4)*(1-Me)*.075;C.quaternion.copy(st.q).premultiply(xt.setFromAxisAngle(rt,fn)),Vs(C),Me>.2&&!Tt&&(Tt=!0,Wl(!0))});let kt=C.position.clone();await me(300,Me=>{let fn=In(Me);C.position.lerpVectors(kt,Yr.p,fn),C.quaternion.slerpQuaternions(st.q,Yr.q,fn),Vs(C)}),it=!1,Ce()}async function df(C){it=!0,Y.hold=!1,Y.breath=0,Ce("stub");let U=Kt.group,$=Kt.S,rt=U.position.clone(),xt=U.quaternion.clone(),st=qo(Ae(Bn.x+.2,Bn.y+.42,Bn.z+.1),Ae(-.45,-.82,-.34),1.2),St=$.ash,Tt=Math.min(St,.04),kt=st.p.clone().addScaledVector(Ae(0,1,0).applyQuaternion(st.q),-($.burnt-Tt));U.position.copy(kt),U.quaternion.copy(st.q),$.ash=Tt,sf(U),kt.copy(U.position),$.ash=St,U.position.copy(rt),U.quaternion.copy(xt);let Me=kt.clone().add(Ae(.5,1.6,0));await me(560,pe=>{let Le=In(pe);U.position.lerpVectors(rt,Me,Le),U.quaternion.slerpQuaternions(xt,st.q,Le),Vs(U)}),$.ash>.1&&Wl(!0),Me.copy(U.position),await me(200,pe=>U.position.lerpVectors(Me,kt,pe*pe)),Ie.stub(ff()),qi(Kt.end(ln));let fn=ln.clone();Vl(fn,5,.42,.3),Y.lit=!1,jr("inS");let Ei=$.heat,Kn=$.burnt;if(await me(620,pe=>{$.heat=Ei*(1-pe)**2,$.burnt=Kn+.14*pe,$.crush=Math.min(1,pe*1.6),U.position.copy(kt),U.position.x+=Math.sin(pe*17)*.09,sf(U)}),$.heat=0,await je(C?1300:900),Zt)return;Si(0),Ie.packGlide();let Ne=U.position.clone();await me(620,pe=>{let Le=In(pe);xe=1-Le,ce.position.x=Bn.x-11*Le,U.position.x=Ne.x-11*Le;for(let wn of Mi)wn.position.x-=.4*Le}),U.visible=ce.visible=!1;for(let pe of Mi)pe.visible=!1;Y.shown=!1,oe.clear(),T="pack",ne.pitch=.42,it=!1,Ce(),Sn()}let Hn=(C,U,$="")=>ii(C,null,$,U);function Wm(){let C=Hn("\u6309\u4F4F\u5438",null,"primary main");C.addEventListener("pointerdown",U=>{U.preventDefault();try{C.setPointerCapture(U.pointerId)}catch{}ps(!0)});for(let U of["pointerup","pointercancel","lostpointercapture"])C.addEventListener(U,()=>ps(!1));return C.addEventListener("keydown",U=>{(U.key===" "||U.key==="Enter")&&!U.repeat&&ps(!0)}),C.addEventListener("keyup",()=>ps(!1)),C.addEventListener("contextmenu",U=>U.preventDefault()),C}let ps=C=>{C&&(it||!Y.lit)||(Y.hold=C,de())};function Jl(){if(it)return;if(O===0)return Nm();if(O===1||X<.5)return ql(!0);if(O===2)return Fm();let C=K.find(U=>!U.gone);C?cf(C):Yl()}function Ce(C){let U=K.filter(st=>!st.gone).length,$="primary main",rt;T==="lighter"?rt=ht.open?[Hn("\u5408\u4E0A",()=>Ws(!1)),Hn(Y.flameGo?"\u7184\u706B":"\u6253\u706B",()=>{Y.flameGo?($l(),Ie.snuff(),Ce(),de()):Zl().then(()=>Ce())},$)]:[Hn("\u5F00\u76D6",()=>Ws(!0),$)]:T==="smoke"?rt=C==="strike"?[Hn("\u6253\u706B",()=>{it||Vm()},$)]:C==="light"||!Y.lit?[Hn(C==="stub"?"\u6390\u706D":"\u70B9\u70DF",null,$)]:[Hn("\u5F39\u7070",Gm),Wm(),Hn("\u6390\u706D",()=>{it||df()})]:ut?rt=[Hn("\u653E\u56DE",()=>{it||hf()}),Hn("\u70B9\u70DF",()=>{it||Hm()},$)]:rt=[X>.5&&Hn("\u5408\u4E0A",()=>{it||ql(!1)}),Hn(O===0?"\u62C6\u5851\u5C01":X<.5?"\u5F00\u76D6":O===2?"\u6495\u9521\u7EB8":U?"\u6765\u4E00\u6839":"\u6362\u4E00\u5305",Jl,$),O>0&&U>0&&Hn("\u6362\u4E00\u5305",()=>{it||Yl()})],n.replaceChildren(...rt.filter(Boolean));let xt=it&&!(T==="smoke"&&Y.lit);for(let st of n.children)st.disabled=xt;s.textContent=T==="lighter"?"\u6253\u706B\u673A":T==="smoke"||ut?"\u9999\u70DF":"\u70DF\u76D2",r.textContent=O===3&&T==="pack"&&!ut?U:"",o.hidden=a.hidden=T==="smoke",o.disabled=a.disabled=l.disabled=it,a.hidden||=!!ut;{let st=T==="lighter";o.z!==st&&(o.z=st,o.replaceChildren(jl(st?"close":"lighter")),o.setAttribute("aria-label",st?"\u5173\u4E0A":"\u6253\u706B\u673A"))}a.hidden||=T==="lighter",l.hidden=a.hidden}o.onclick=()=>km(T!=="lighter");let qm=Ae(0,0,1),pf=new il,wi=new Map,qe=null,qs=null,mf=(C,U)=>{let $=y.getBoundingClientRect();return pf.setFromCamera(new lt((C.clientX-$.left)/$.width*2-1,1-(C.clientY-$.top)/$.height*2),b),pf.intersectObjects(U,!1)[0]};y.addEventListener("pointerdown",C=>{try{y.setPointerCapture(C.pointerId)}catch{}if(wi.set(C.pointerId,C),wi.size===2&&T!=="smoke"){let[U,$]=[...wi.values()];qe=null,qs={d:Math.hypot(U.clientX-$.clientX,U.clientY-$.clientY),zoom:ne.zoom};return}if(qe={lx:C.clientX,ly:C.clientY,x:C.clientX,y:C.clientY,t:performance.now(),moved:0},Ft=!0,He.yaw=He.pitch=Y.spin.x=Y.spin.y=0,T==="smoke"){let U=qe;U.o=Y.off.clone(),U.timer=setTimeout(()=>{qe===U&&U.moved<10&&ps(!0)},170)}de()}),y.addEventListener("pointermove",C=>{if(!wi.has(C.pointerId))return;if(wi.set(C.pointerId,C),qs&&wi.size===2){let[st,St]=[...wi.values()];return ne.zoom=ti(qs.zoom*Math.hypot(st.clientX-St.clientX,st.clientY-St.clientY)/qs.d,.7,ut?5:4),de()}if(!qe)return;let U=C.clientX-qe.lx,$=C.clientY-qe.ly,rt=performance.now(),xt=Math.max(8,rt-(qe.pt||qe.t));if(qe.moved+=Math.abs(U)+Math.abs($),qe.lx=C.clientX,qe.ly=C.clientY,qe.pt=rt,T==="smoke"){if(Y.hold||qe.moved<10||it)return;Y.offGo.set(ti(qe.o.x+(C.clientX-qe.x)*Y.cm,-3.2,4.2),ti(qe.o.y-(C.clientY-qe.y)*Y.cm,-2.2,6.5),0);return}if(ut){if(it)return;let st=.0115/Math.sqrt(We.zoom);rf(U*st,$*st),Y.spin.x=Y.spin.x*.6+U*st/xt*.4,Y.spin.y=Y.spin.y*.6+$*st/xt*.4;return}ne.yaw+=U*.0095,ne.pitch+=$*.0075,He.yaw=He.yaw*.6+U*.0095/xt*.4,He.pitch=He.pitch*.6+$*.0075/xt*.4});let gf=C=>{if(wi.delete(C.pointerId),qs){wi.size<2&&(qs=qe=null,Ft=!1);return}if(!qe)return;let U=qe;if(qe=null,Ft=!1,T==="smoke")return clearTimeout(U.timer),Y.offGo.set(0,0,0),ps(!1);performance.now()-(U.pt||0)>80&&(He.yaw=He.pitch=Y.spin.x=Y.spin.y=0),U.moved<8&&performance.now()-U.t<500&&C.type==="pointerup"&&Xm(C),de()};y.addEventListener("pointerup",gf),y.addEventListener("pointercancel",gf),y.addEventListener("wheel",C=>{C.preventDefault(),ne.zoom=ti(ne.zoom*Math.exp(-C.deltaY*.0012),.7,ut?5:4),de()},{passive:!1});function Xm(C){if(it||ut)return;if(T==="lighter"){let $=mf(C,ht.parts);return $?$.object===ht.wheel&&ht.open&&!Y.flameGo?Zl().then(()=>Ce()):Ws(!ht.open):void 0}let U=mf(C,[$t,q,...j.visible?K.filter($=>!$.gone):[]]);if(U){if(O<3||X<.5)return Jl();K.includes(U.object)?cf(U.object):ql(!1)}}function Ym(){let C=Ne=>pe=>{x[Ne]=pe,ks(),Sn()},U=(Ne,pe)=>vf(pe,()=>x[Ne],C(Ne)),$=Ne=>{ne.yaw=Ne-.2,ne.pitch=0,He.yaw=He.pitch=0,de()},rt=Re("div","chips");for(let[Ne,pe]of pl){let Le=ii(pe,null,"chip"+(x.film===Ne?" on":""),()=>{x.film=Ne;for(let En of rt.children)En.classList.toggle("on",En===Le);st(),Wt.uFilm.value=pl.findIndex(En=>En[0]===Ne);let wn=ne.yaw;t||me(900,En=>{ne.yaw=wn+Math.sin(En*Math.PI*2)*.3*(1-En)},()=>{ne.yaw=wn}),de(),Sn()});rt.append(Le)}let xt=Object.assign(Re("input","range no-drag"),{type:"range",min:0,max:1,step:.01,value:x.amt});xt.setAttribute("aria-label","\u8986\u819C\u5F3A\u5EA6");let st=()=>xt.hidden=x.film==="matte"||x.film==="gloss";st(),xt.oninput=()=>{x.amt=+xt.value,Wt.uAmt.value=x.amt*1.5,de(),Sn()};let St=Re("div","cols");for(let[Ne,pe]of f.COLORS){let Le=Re("button",x.base===Ne?"on":"");Le.type="button",Le.style.background=Ne,Le.setAttribute("aria-label",pe),Le.onclick=()=>{x.base=Ne;for(let wn of St.children)wn.classList.toggle("on",wn===Le);pi(),ks(),Sn()},St.append(Le)}let Tt=(Ne,pe,Le,wn)=>{let En=ii("\u6362\u4E00\u53E5",null,"sm",Xs=>{Xs.preventDefault(),x[Le]=(x[Le]+1)%5,pi(),$(wn),Sn()}),Qr=Ql(Ne,()=>x[pe],Xs=>{x[pe]=Xs,En.hidden=!Xs,pi(),$(wn),Sn()});return En.hidden=!x[pe],Qr.insertBefore(En,Qr.lastChild),Qr},kt=Object.assign(Re("input","range no-drag"),{type:"range",min:0,max:100,step:1,value:Xu(),disabled:!Yu()});kt.setAttribute("aria-label","\u97F3\u6548\u97F3\u91CF");let Me=Re("span",null,kt.value+"%"),fn=Re("label","set-row volume");fn.append(Re("span",null,"\u97F3\u91CF"),kt,Me),kt.oninput=()=>{sm(kt.valueAsNumber),Me.textContent=kt.value+"%"},kt.onchange=()=>{Xu()&&Ie.zipStop(6)};let Ei=Ql("\u97F3\u6548",Yu,Ne=>{hm(Ne),kt.disabled=!Ne}),Kn=[Xi("\u8986\u819C",[Ys(rt,xt)]),Xi("\u76D2\u8272",[Ys(St)]),Xi("\u8B66\u793A\u6587",[Tt("\u6B63\u9762","warnF","nf",0),Tt("\u80CC\u9762","warnB","nb",Math.PI)]),Xi("\u70DF\u5634",[Ys(U("tip",[["theme","\u4E3B\u9898"],["cork","\u8F6F\u6728"],["white","\u767D"],["black","\u9ED1"]]))]),Xi("\u9521\u7EB8",[Ys(U("liner",[["silver","\u94F6"],["gold","\u91D1"]]))]),Xi("\u62C6\u5C01\u5E26",[Ys(U("tape",[["silver","\u94F6"],["gold","\u91D1"],["red","\u7EA2"]]))]),Xi(null,[Ei,fn])];yf((Ne,pe)=>{Ne.append(...Kn),requestAnimationFrame(()=>{bi.b=pe.offsetHeight+8,de()})},()=>$o())}a.onclick=()=>{it||Ym()},await pi();let Zm=Math.min(20,p().gone||0);if(O===3)for(let C of K.slice(0,Zm))C.gone=!0,C.visible=!1;Jo(O),W=X=0,j.visible=w.visible=!1,$o(),Ke.h=0;{let C=$n();Object.assign(Ke,C)}Gs(),y.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>mi().then(()=>{O>=2&&!X&&!it&&(lf(!0),ne.pitch=.42,Ce(),de())}))),y.addEventListener("webglcontextlost",C=>{C.preventDefault(),Zt=!0,i.lost()});let $m=()=>{ps(!1),document.hidden?(jr("inS","outS"),Y.flameGo&&T==="lighter"&&($l(),Ce())):de()};document.addEventListener("visibilitychange",$m),addEventListener("pageshow",de);function Jm(){if(m()&&x.film===f.LOOK.film)return null;let C=[{...We},{...Ke},bt.rotation.x,j.visible,w.visible,N.position.y];Object.assign(We,{yaw:0,pitch:.02,zoom:1}),bt.rotation.x=0,j.visible=w.visible=!1,Object.assign(Ke,{h:At*1.24,w:7.2,x:0,y:0}),Gs(!1);let U=[[-Ct/2,At/2],[Ct/2,-At/2]].map(([rt,xt])=>{let st=Ae(rt,xt,jt/2).applyMatrix4(N.matrixWorld).project(b);return[(st.x+1)/2*y.width,(1-st.y)/2*y.height]}),$=document.createElement("canvas");return $.width=Math.round(U[1][0]-U[0][0]),$.height=Math.round(U[1][1]-U[0][1]),$.getContext("2d").drawImage(y,U[0][0],U[0][1],$.width,$.height,0,0,$.width,$.height),Object.assign(We,C[0]),Object.assign(Ke,C[1]),bt.rotation.x=C[2],j.visible=C[3],w.visible=C[4],Gs(),$.toDataURL("image/webp",.92)}return{change:Hs,look:Jm,get theme(){return f.id},cfg:x,view:We,goal:ne,cg:Y,live:Kt,renderer:v,scene:R,set:Z,cam:b,haze:oe,runs:gi,rest:mi,draw:Gs,wake:de,setStage:Jo,next:Jl,fresh:Yl,get zip(){return ht},get mode(){return T},get stage(){return O},get acting(){return it},get ready(){return sn},get held(){return ut}}}var Qu=new Map,kl=i=>(Qu.has(i)||Qu.set(i,ki(Vr(i)).then(t=>URL.createObjectURL(t))),Qu.get(i)),Cm=i=>new Promise(t=>setTimeout(t,i)),Cb=12.6/17,zl={w:.3207,h:.6911,y:.2172},Pb=[5.8/5.5,9.1/8.8],tf=()=>Promise.all(["shelf","shade",...Object.keys(di).map(i=>"pack-"+i)].map(kl)),Xo=null;addEventListener("popstate",()=>Xo?.());async function Pm(i){if(Xo)return;let t=!0;Xo=()=>{},await tf();let e=Object.keys(di),n=Re("div","shelf"),s=Re("div","wall"),r=Re("div","wood"),o=ii(null,"close","icon glass"),a=Math.min(innerWidth,560),l=Math.round(a*Cb),c=Math.ceil(e.length/2),h=Math.max(Math.round(l*.32),Math.round((innerHeight-c*l)*.46)),d={};o.setAttribute("aria-label","\u5173\u4E0A"),n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","\u9009\u70DF\u76D2"),s.style.width=a+"px",Object.assign(r.style,{height:Math.max(innerHeight,h*2+c*l)+"px",backgroundImage:`url(${await kl("shelf")})`,backgroundSize:`${a}px ${l}px`,backgroundPositionY:h+"px"}),s.append(r);for(let[x,g]of e.entries()){let m=Re("button","slot"),_=new Image,v=Re("div","pack"),y=new Image,E=new Image,S=Re("b"),A=g===i.theme&&i.look();m.type="button",m.setAttribute("aria-label",di[g].label),_.className="shade",_.src=await kl("shade"),y.src=E.src=A||await kl("pack-"+g);for(let F of[_,y,E])F.alt="",F.draggable=!1;let R=a*zl.w,b=l*zl.h,M=A?[1,1]:Pb,P=(x%2?.2478:.2522)*a,z=(zl.y+zl.h/2)*l;Object.assign(m.style,{left:x%2*50+"%",top:h+(x>>1)*l+"px",height:l+"px"}),Object.assign(v.style,{width:R*M[0]+"px",height:b*M[1]+"px",left:P-R*M[0]/2+"px",top:z-b*M[1]/2+"px"}),S.style.fontSize=R*.3+"px",v.append(y,E,S),m.append(_,v),m.onclick=()=>p(g),s.append(m),d[g]={s:m,p:v,n:S}}let u=x=>n.animate([{opacity:1-x},{opacity:x}],{duration:320,easing:"ease-in-out",fill:"forwards"}).finished,f=x=>x.key==="Escape"&&!t&&history.back();addEventListener("keydown",f),o.onclick=()=>!t&&history.back(),Xo=async()=>{if(t)return void history.pushState({shelf:1},"");t=!0,removeEventListener("keydown",f),n.style.pointerEvents="none",await u(0),n.remove(),Xo=null},n.append(s,o),document.body.append(n),history.pushState({shelf:1},""),await Promise.all([...n.querySelectorAll("img")].map(x=>x.decode().catch(()=>{}))),await u(1),t=!1;async function p(x){if(t)return;t=!0;let g=d[x],m=await xl(x).catch(()=>[]);Ie.pick();try{if(m.length){let _=0,v=0,y=!0,E=()=>{v=_-v<.004?_:v+(_-v)*.16,g.p.style.setProperty("--p",v*100+"%"),g.n.textContent=Math.round(v*100)+"%",y&&requestAnimationFrame(E)};E(),g.s.classList.add("wait"),n.classList.add("pull");try{for(await vl(m,S=>_=S);v<1;)await Cm(16);await Cm(160)}finally{y=!1}g.s.classList.remove("wait")}await i.change(x),t=!1,Ie.put(),history.back()}catch(_){console.error(_),g.s.classList.remove("wait"),g.p.animate([0,-7,6,-4,3,0].map(v=>({translate:v+"px 0"})),360),t=!1}finally{n.classList.remove("pull")}}}var Wi=i=>document.querySelector(i),Ib=Wi("#top"),Lb=Wi("#tools"),Im="sager.pack",Db=matchMedia("(prefers-reduced-motion: reduce)").matches,ef=(i,t)=>{let e=ii(null,i,"icon");return e.setAttribute("aria-label",t),e.disabled=!0,Lb.append(e),e},Lm=ef("shelf","\u9009\u70DF\u76D2"),Ub=ef("lighter","\u6253\u706B\u673A"),Nb=ef("palette","\u5916\u89C2");Lm.onclick=()=>window.sager&&Pm(window.sager);var Hl={calm:Db,host:Wi("#stage"),bar:Wi("#bar"),top:Ib,title:Wi("#left h1"),count:Wi("#count"),lighterB:Ub,setB:Nb,packB:Lm,load:()=>{try{return JSON.parse(localStorage.getItem(Im))}catch{return null}},save:i=>{document.documentElement.dataset.theme=i.theme;try{localStorage.setItem(Im,JSON.stringify(i))}catch{}},lost:()=>{document.hidden?document.addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload()}};if(/[?&]fps/.test(location.search)){let i=document.createElement("div");i.id="fps",document.body.append(i);let t=[];Hl.beat=e=>{for(t.push(e);e-t[0]>1e3;)t.shift();t.length>2&&(i.textContent=Math.round((t.length-1)*1e3/(e-t[0]))+" fps")}}navigator.serviceWorker?.register("sw.js").catch(()=>{});async function Fb(){let i=Hl.load()?.theme,t=await xl(di[i]?i:"queen");if(!t.length)return window.sager=await ju(Hl),setTimeout(()=>tf().catch(()=>{}),1500),Tu().catch(()=>{});let e=document.createElement("div"),n=o=>{s=Math.max(s,o);let a=Math.floor(s*100)+"%";e.style.setProperty("--p",s*100+"%"),e.setAttribute("aria-valuenow",parseInt(a));for(let l of e.children)l.textContent=a},s=0;e.id="load",e.setAttribute("role","progressbar"),e.setAttribute("aria-label","\u4E0B\u8F7D"),e.append(document.createElement("b"),document.createElement("i")),n(0),Wi("#ui").append(e),document.body.classList.add("loading"),await vl(t,o=>n(o*.94));let r=await ju(Hl);n(.97),await Promise.all([r.rest().then(()=>{n(.99),window.sager=r}),Promise.race([Promise.all([Tu(),navigator.serviceWorker?.ready]).catch(()=>{}),new Promise(o=>setTimeout(o,4e3))])]),n(1),await new Promise(o=>setTimeout(o,260)),document.body.classList.remove("loading"),e.classList.add("off"),setTimeout(()=>e.remove(),500)}Fb().catch(i=>{console.error(i),Wi("#load")?.remove(),document.body.classList.remove("loading"),Wi("#bar").replaceChildren(ii("\u91CD\u8BD5",null,"primary main",()=>location.reload()))});
