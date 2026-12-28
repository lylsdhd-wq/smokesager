/* three.js (MIT) https://threejs.org */
var Zm=Object.defineProperty;var ec=(n,t)=>{for(var e in t)Zm(n,e,{get:t[e],enumerable:!0})};var De={"assets/sheet-c.webp":["0ee08bde",518696],"assets/sheet-f.webp":["8171773d",90102],"assets/env.webp":["3b97f376",42238],"assets/cave.webp":["bbd079eb",17252],"assets/film-d.webp":["9006158a",85354],"assets/arch.webp":["1d7723a4",248422],"assets/bg.webp":["4c482a6e",180396],"assets/board-d.webp":["7e1ef830",182112],"assets/cig-c.webp":["14a1323a",98332],"assets/cig-f.webp":["1068d319",48682],"assets/crown-c.webp":["4e9b023a",24076],"assets/crown-d.webp":["be44c629",76006],"assets/env-m.webp":["96fe1196",41778],"assets/foil-d.webp":["27ca79a6",67374],"assets/inside-c.webp":["55adb3fb",73518],"assets/inside-f.webp":["6b1cc9ad",5628],"assets/kirby/cave.webp":["95d4ae35",8358],"assets/kirby/cig-c.webp":["75f4d13f",52476],"assets/kirby/cig-f.webp":["2a475b93",22144],"assets/kirby/crowd.webp":["d369be2c",130264],"assets/kirby/env-m.webp":["1ecfff7a",41488],"assets/kirby/env.webp":["c8a19389",42418],"assets/kirby/face.webp":["abddd755",34030],"assets/kirby/inside-c.webp":["e92d80c6",74590],"assets/kirby/inside-f.webp":["46b8cd90",5846],"assets/kirby/logo-c.webp":["05e44ef9",68188],"assets/kirby/logo-fx.webp":["f9055eeb",9476],"assets/kirby/logo.webp":["2b80e7ee",19556],"assets/kirby/round.woff2":["f3289481",12920],"assets/kirby/sheet-c.webp":["7a5d51df",348846],"assets/kirby/sheet-f.webp":["d4bc045d",29216],"assets/kirby/zip-c.webp":["ed6713f2",58046],"assets/kirby/zip-d.webp":["5662697e",222752],"assets/logo.webp":["f6f183f7",24312],"assets/pack-kirby.webp":["6fdf5c38",57822],"assets/pack-queen.webp":["e46bb191",102410],"assets/pack-snake.webp":["47da5bbd",85706],"assets/queen-fx.webp":["8e21f2a9",111380],"assets/queen.webp":["09a4387d",582276],"assets/shade.webp":["b9f1ba2b",32512],"assets/shelf.webp":["99c5fce7",23886],"assets/sign.webp":["a3ef3b89",33298],"assets/snake/camo.webp":["e8055603",28992],"assets/snake/cave.webp":["ee0deb02",5804],"assets/snake/cig-c.webp":["22786d41",144060],"assets/snake/cig-f.webp":["4cc076b8",16856],"assets/snake/duo.webp":["229340d5",229568],"assets/snake/env-m.webp":["d41d71ff",38986],"assets/snake/env.webp":["a39333f1",39350],"assets/snake/face.webp":["483f6cf9",239060],"assets/snake/inside-c.webp":["9f83aa00",71888],"assets/snake/inside-f.webp":["5e6ba10e",6194],"assets/snake/logo-c.webp":["0c35a5e7",102300],"assets/snake/logo.webp":["a54d6c4a",25216],"assets/snake/sheet-c.webp":["227e391b",518902],"assets/snake/sheet-f.webp":["f4b8ea2f",38418],"assets/snake/slab.woff2":["483ed317",11356],"assets/snake/strokes.webp":["b1d55f3b",23852],"assets/snake/three.webp":["bcd77e7f",2192],"assets/snake/zip-c.webp":["01afb6e6",64092],"assets/snake/zip-d.webp":["7cc15572",237766],"assets/steel-d.webp":["43518a16",124154],"assets/zip-c.webp":["0153e853",240106],"assets/zip-d.webp":["754ecf6c",814556],"fonts/code.woff2":["f7ef3d51",7828],"fonts/gothic.woff2":["ccaed14b",98672],"fonts/num.woff2":["d855ed6d",5760],"fonts/title.woff2":["3ca4c58a",23588],"app.css":["5875bd7e",17678]};var Ue=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},Jm={shelf:'<path d="M2 10.6h20M2 21.6h20"/><g fill="currentColor" stroke="none"><rect x="3.2" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="9.7" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="16.2" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="3.2" y="13.2" width="4.6" height="6.4" rx=".9"/><rect x="9.7" y="13.2" width="4.6" height="6.4" rx=".9"/><rect x="16.2" y="13.2" width="4.6" height="6.4" rx=".9"/></g>',close:'<path d="M18 6 6 18M6 6l12 12"/>',lighter:'<path d="M5 11.5h11V20a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 20z"/><path d="M7.5 11.5v-3h6v3"/><path d="M10.5 2c2 1.9 1.6 4-.2 4S8.7 4 10.5 2z"/><path d="m16 11.5 4-4.5"/>',palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>'};function nc(n){let t=document.createElement("template");return t.innerHTML=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Jm[n]}</svg>`,t.content.firstChild}function hi(n,t,e,i){let s=Ue("button","btn"+(e?" "+e:""));return s.type="button",t&&s.append(nc(t)),n&&s.append(Ue("span",null,n)),i&&s.addEventListener("click",i),s}document.addEventListener("pointerdown",n=>{let t=n.target.closest?.("button");if(!t||t.disabled)return;t.classList.add("is-pressed"),navigator.vibrate?.(6);let e=performance.now(),i=()=>{setTimeout(()=>t.classList.remove("is-pressed"),Math.max(0,120-(performance.now()-e))),removeEventListener("pointerup",i),removeEventListener("pointercancel",i)};addEventListener("pointerup",i),addEventListener("pointercancel",i)});var ji=(n,t)=>{let e=Ue("div","set-sec"),i=Ue("div","set-group");return n&&e.append(Ue("h3","set-h",n)),i.append(...t.filter(Boolean)),e.append(i),e},js=(...n)=>{let t=Ue("div","set-pad");return t.append(...n.filter(Boolean)),t},Km="switch"in HTMLInputElement.prototype,ic=(n,t,e)=>{let i=Ue("label","set-row"),s=Object.assign(Ue("input","set-sw"+(Km?"":" fb")),{type:"checkbox",checked:!!t()});return s.setAttribute("switch",""),s.onchange=()=>e(s.checked),i.append(Ue("span","set-k",n),s),i},_f=(n,t,e)=>{let i=Ue("div","seg");i.style.setProperty("--n",n.length);let s=()=>[...i.children].forEach((r,a)=>{let o=r.dataset.v===String(t());r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),o&&i.style.setProperty("--i",a)});for(let[r,a]of n){let o=hi(a,null,"",()=>(e(r),s()));o.dataset.v=String(r),i.append(o)}return s(),i},io=null;function yf(n,t){if(io)return;let e=Ue("div","sheet-wrap"),i=Ue("div","sheet"),s=Ue("div","sheet-head"),r=Ue("button","grab"),a=Ue("div","sheet-body");i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),r.type="button",r.setAttribute("aria-label","\u6536\u8D77");let o=()=>history.back();r.onclick=o,s.append(r,hi("\u5B8C\u6210",null,"sm done",o)),i.append(s,a),e.append(i),n(a,i),document.body.append(e),history.pushState({sheet:1},""),io=()=>{io=null,e.classList.remove("on"),e.style.pointerEvents="none",t?.(),setTimeout(()=>e.remove(),440)},e.addEventListener("click",d=>d.target===e&&o()),i.addEventListener("keydown",d=>d.key==="Escape"&&o()),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("on")));let l=0,c=0,u=0,f=!1,h=!1;i.addEventListener("touchstart",d=>{h=d.touches.length>1||!!d.target.closest(".no-drag")||!s.contains(d.target)&&a.scrollTop>0,l=d.touches[0].clientY,c=performance.now(),u=0,f=!1},{passive:!0}),i.addEventListener("touchmove",d=>{h||(u=d.touches[0].clientY-l,!f&&u>6&&(f=!0,i.style.transition="none"),f&&(d.cancelable&&d.preventDefault(),i.style.transform=`translate3d(0, ${Math.max(0,u)}px, 0)`))},{passive:!1}),i.addEventListener("touchend",()=>{f&&(i.style.transition=i.style.transform="",(u>90||u/(performance.now()-c)>.6)&&o())})}addEventListener("popstate",()=>io?.());var jm=0,Mf=1,Qm=2;var Dd=1,t0=2,Fi=3,ls=0,Vn=1,Ze=2,as=0,mr=1,Oo=2,bf=3,Sf=4,Ns=5,ws=100,e0=101,n0=102,i0=103,s0=104,r0=200,Fs=201,a0=202,o0=203,zc=204,Hi=205,l0=206,c0=207,h0=208,u0=209,f0=210,d0=211,p0=212,m0=213,g0=214,Hc=0,Vc=1,Gc=2,_r=3,Wc=4,qc=5,Xc=6,Yc=7,Ud=0,x0=1,v0=2,os=0,_0=1,y0=2,M0=3,b0=4,S0=5,w0=6,E0=7;var Nd=300,yr=301,Mr=302,ma=303,Zc=304,dl=306,bi=1e3,As=1001,ga=1002,jn=1003,T0=1004;var so=1005;var fn=1006,sc=1007;var pi=1008;var Qn=1009,Fd=1010,Od=1011,xa=1012,ou=1013,Rs=1014,Bi=1015,Gi=1016,lu=1017,cu=1018,br=1020,Bd=35902,kd=1021,zd=1022,Nn=1023,Hd=1024,Vd=1025,gr=1026,Sr=1027,Gd=1028,hu=1029,Wd=1030,uu=1031;var fu=1033,Lo=33776,Do=33777,Uo=33778,No=33779,$c=35840,Jc=35841,Kc=35842,jc=35843,Qc=36196,th=37492,eh=37496,nh=37808,ih=37809,sh=37810,rh=37811,ah=37812,oh=37813,lh=37814,ch=37815,hh=37816,uh=37817,fh=37818,dh=37819,ph=37820,mh=37821,Fo=36492,gh=36494,xh=36495,qd=36283,vh=36284,_h=36285,yh=36286;var Bo=2300,Mh=2301,rc=2302,wf=2400,Ef=2401,Tf=2402;var A0=3200,R0=3201;var Xd=0,C0=1,rs="",Un="srgb",Dr="srgb-linear",pl="linear",Ie="srgb";var Qs=7680;var Af=519,I0=512,P0=513,L0=514,Yd=515,D0=516,U0=517,N0=518,F0=519,Rf=35044,Ur=35048;var Cf="300 es",ki=2e3,ko=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ac=Math.PI/180,bh=180/Math.PI;function Nr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function un(n,t,e){return Math.max(t,Math.min(e,n))}function O0(n,t){return(n%t+t)%t}function oc(n,t,e){return(1-e)*n+e*t}function na(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var at=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],y=s[0],g=s[3],p=s[6],x=s[1],v=s[4],_=s[7],E=s[2],b=s[5],A=s[8];return r[0]=a*y+o*x+l*E,r[3]=a*g+o*v+l*b,r[6]=a*p+o*_+l*A,r[1]=c*y+u*x+f*E,r[4]=c*g+u*v+f*b,r[7]=c*p+u*_+f*A,r[2]=h*y+d*x+m*E,r[5]=h*g+d*v+m*b,r[8]=h*p+d*_+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*f+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=f*y,t[1]=(s*c-u*i)*y,t[2]=(o*i-s*a)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lc.makeScale(t,e)),this}rotate(t){return this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lc=new ae;function Zd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function B0(){let n=zo("canvas");return n.style.display="block",n}var If={};function ca(n){n in If||(If[n]=!0,console.warn(n))}function k0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function z0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function H0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(n.r=zi(n.r),n.g=zi(n.g),n.b=zi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(n.r=xr(n.r),n.g=xr(n.g),n.b=xr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===rs?pl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pf=[.64,.33,.3,.6,.15,.06],Lf=[.2126,.7152,.0722],Df=[.3127,.329],Uf=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[Dr]:{primaries:Pf,whitePoint:Df,transfer:pl,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:Lf,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:Pf,whitePoint:Df,transfer:Ie,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:Lf,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}});var tr,Sh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{tr===void 0&&(tr=zo("canvas")),tr.width=t.width,tr.height=t.height;let i=tr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V0=0,Ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var G0=0,xn=class n extends cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=As,s=As,r=fn,a=pi,o=Nn,l=Qn,c=n.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Nr(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case As:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case As:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Nd;xn.DEFAULT_ANISOTROPY=1;var xe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,E=(p+1)/2,b=(u+h)/4,A=(f+y)/4,P=(m+g)/4;return v>_&&v>E?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=A/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=P/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=A/r,s=P/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-y)/x,this.z=(h-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wh=class extends cs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends wh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vo=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eh=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=h,t[e+1]=d,t[e+2]=m,t[e+3]=y;return}if(f!==y||l!==h||c!==d||u!==m){let g=1-o,p=l*h+c*d+u*m+f*y,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),b=Math.atan2(E,p*x);g=Math.sin(g*b)/E,o=Math.sin(o*b)/E}let _=o*x;if(l=l*g+h*_,c=c*g+d*_,u=u*g+m*_,f=f*g+y*_,g===1-o){let E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-c*h,t[e+1]=l*m+u*h+c*f-o*d,t[e+2]=c*m+u*d+o*h-l*f,t[e+3]=u*m-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ff.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new D,Ff=new An,Cs=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ia),ao.subVectors(this.max,ia),er.subVectors(t.a,ia),nr.subVectors(t.b,ia),ir.subVectors(t.c,ia),Qi.subVectors(nr,er),ts.subVectors(ir,nr),xs.subVectors(er,ir);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-xs.z,xs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,xs.z,0,-xs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-xs.y,xs.x,0];return!uc(e,er,nr,ir,ao)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,er,nr,ir,ao))?!1:(oo.crossVectors(Qi,ts),e=[oo.x,oo.y,oo.z],uc(e,er,nr,ir,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Pi=[new D,new D,new D,new D,new D,new D,new D,new D],ui=new D,ro=new Cs,er=new D,nr=new D,ir=new D,Qi=new D,ts=new D,xs=new D,ia=new D,ao=new D,oo=new D,vs=new D;function uc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vs.fromArray(n,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),u=i.dot(vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var W0=new Cs,sa=new D,fc=new D,wr=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):W0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(sa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(fc)),this.expandByPoint(sa.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Li=new D,dc=new D,lo=new D,es=new D,pc=new D,co=new D,mc=new D,va=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dc.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),es.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=es.dot(this.direction),l=-es.dot(lo),c=es.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let y=1/u;f*=y,h*=y,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(dc).addScaledVector(lo,h),d}intersectSphere(t,e){Li.subVectors(t.center,this.origin);let i=Li.dot(this.direction),s=Li.dot(Li)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,i,s,r){pc.subVectors(e,t),co.subVectors(i,t),mc.crossVectors(pc,co);let a=this.direction.dot(mc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;es.subVectors(this.origin,t);let l=o*this.direction.dot(co.crossVectors(es,co));if(l<0)return null;let c=o*this.direction.dot(pc.cross(es));if(c<0||l+c>a)return null;let u=-o*es.dot(mc);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class n{constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,y,g)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),a=1/sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,m=o*u,y=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=h-y*c,e[9]=-o*l,e[2]=y-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,m=c*u,y=c*f;e[0]=h+y*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=y+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,m=c*u,y=c*f;e[0]=h-y*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,m=o*u,y=o*f;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+y,e[1]=l*f,e[5]=y*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=y-h*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+m,e[10]=h-y*f}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+y,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=y*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q0,t,X0)}lookAt(t,e,i){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ns.crossVectors(i,Jn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ns.crossVectors(i,Jn)),ns.normalize(),ho.crossVectors(Jn,ns),s[0]=ns.x,s[4]=ho.x,s[8]=Jn.x,s[1]=ns.y,s[5]=ho.y,s[9]=Jn.y,s[2]=ns.z,s[6]=ho.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],x=i[3],v=i[7],_=i[11],E=i[15],b=s[0],A=s[4],P=s[8],S=s[12],M=s[1],I=s[5],G=s[9],k=s[13],H=s[2],Q=s[6],V=s[10],F=s[14],O=s[3],J=s[7],$=s[11],xt=s[15];return r[0]=a*b+o*M+l*H+c*O,r[4]=a*A+o*I+l*Q+c*J,r[8]=a*P+o*G+l*V+c*$,r[12]=a*S+o*k+l*F+c*xt,r[1]=u*b+f*M+h*H+d*O,r[5]=u*A+f*I+h*Q+d*J,r[9]=u*P+f*G+h*V+d*$,r[13]=u*S+f*k+h*F+d*xt,r[2]=m*b+y*M+g*H+p*O,r[6]=m*A+y*I+g*Q+p*J,r[10]=m*P+y*G+g*V+p*$,r[14]=m*S+y*k+g*F+p*xt,r[3]=x*b+v*M+_*H+E*O,r[7]=x*A+v*I+_*Q+E*J,r[11]=x*P+v*G+_*V+E*$,r[15]=x*S+v*k+_*F+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],y=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*h+i*c*h+s*o*d-i*l*d)+y*(+e*l*d-e*c*h+r*a*h-s*a*d+s*c*u-r*l*u)+g*(+e*c*f-e*o*d-r*a*f+i*a*d+r*o*u-i*c*u)+p*(-s*o*u-e*l*f+e*o*h+s*a*f-i*a*h+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],y=t[13],g=t[14],p=t[15],x=f*g*c-y*h*c+y*l*d-o*g*d-f*l*p+o*h*p,v=m*h*c-u*g*c-m*l*d+a*g*d+u*l*p-a*h*p,_=u*y*c-m*f*c+m*o*d-a*y*d-u*o*p+a*f*p,E=m*f*l-u*y*l-m*o*h+a*y*h+u*o*g-a*f*g,b=e*x+i*v+s*_+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return t[0]=x*A,t[1]=(y*h*r-f*g*r-y*s*d+i*g*d+f*s*p-i*h*p)*A,t[2]=(o*g*r-y*l*r+y*s*c-i*g*c-o*s*p+i*l*p)*A,t[3]=(f*l*r-o*h*r-f*s*c+i*h*c+o*s*d-i*l*d)*A,t[4]=v*A,t[5]=(u*g*r-m*h*r+m*s*d-e*g*d-u*s*p+e*h*p)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*A,t[7]=(a*h*r-u*l*r+u*s*c-e*h*c-a*s*d+e*l*d)*A,t[8]=_*A,t[9]=(m*f*r-u*y*r-m*i*d+e*y*d+u*i*p-e*f*p)*A,t[10]=(a*y*r-m*o*r+m*i*c-e*y*c-a*i*p+e*o*p)*A,t[11]=(u*o*r-a*f*r-u*i*c+e*f*c+a*i*d-e*o*d)*A,t[12]=E*A,t[13]=(u*y*s-m*f*s+m*i*h-e*y*h-u*i*g+e*f*g)*A,t[14]=(m*o*s-a*y*s-m*i*l+e*y*l+a*i*g-e*o*g)*A,t[15]=(a*f*s-u*o*s+u*i*l-e*f*l-a*i*h+e*o*h)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,y=a*u,g=a*f,p=o*f,x=l*c,v=l*u,_=l*f,E=i.x,b=i.y,A=i.z;return s[0]=(1-(y+p))*E,s[1]=(d+_)*E,s[2]=(m-v)*E,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(h+p))*b,s[6]=(g+x)*b,s[7]=0,s[8]=(m+v)*A,s[9]=(g-x)*A,s[10]=(1-(h+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),a=sr.set(s[4],s[5],s[6]).length(),o=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fi.copy(this);let c=1/r,u=1/a,f=1/o;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,e.setFromRotationMatrix(fi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ki){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s),d,m;if(o===ki)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ko)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ki){let l=this.elements,c=1/(e-t),u=1/(i-s),f=1/(a-r),h=(e+t)*c,d=(i+s)*u,m,y;if(o===ki)m=(a+r)*f,y=-2*f;else if(o===ko)m=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},sr=new D,fi=new Se,q0=new D(0,0,0),X0=new D(1,1,1),ns=new D,ho=new D,Jn=new D,Of=new Se,Bf=new An,Gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-un(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Of,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y0=0,kf=new D,rr=new An,Di=new Se,uo=new D,ra=new D,Z0=new D,$0=new An,zf=new D(1,0,0),Hf=new D(0,1,0),Vf=new D(0,0,1),Gf={type:"added"},J0={type:"removed"},ar={type:"childadded",child:null},gc={type:"childremoved",child:null},ei=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Gn,i=new An,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ae}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?uo.copy(t):uo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(ra,uo,this.up):Di.lookAt(uo,ra,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Di),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gf),ar.child=t,this.dispatchEvent(ar),ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J0),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gf),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,$0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ei.DEFAULT_UP=new D(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new D,Ui=new D,xc=new D,Ni=new D,or=new D,lr=new D,Wf=new D,vc=new D,_c=new D,yc=new D,Mc=new xe,bc=new xe,Sc=new xe,Es=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),Ui.subVectors(i,e),xc.subVectors(t,e);let a=di.dot(di),o=di.dot(Ui),l=di.dot(xc),c=Ui.dot(Ui),u=Ui.dot(xc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Mc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),Mc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,i),Sc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Ui.subVectors(t,e),di.cross(Ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),di.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,i),lr.subVectors(r,i),vc.subVectors(t,i);let l=or.dot(vc),c=lr.dot(vc);if(l<=0&&c<=0)return e.copy(i);_c.subVectors(t,s);let u=or.dot(_c),f=lr.dot(_c);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(or,a);yc.subVectors(t,r);let d=or.dot(yc),m=lr.dot(yc);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(lr,o);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return Wf.subVectors(r,s),o=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(Wf,o);let p=1/(g+y+h);return a=y*p,o=h*p,e.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},fo={h:0,s:0,l:0};function wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=O0(t,1),e=un(e,0,1),i=un(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let i=$d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return me.fromWorkingColorSpace(En.copy(this),t),Math.round(un(En.r*255,0,255))*65536+Math.round(un(En.g*255,0,255))*256+Math.round(un(En.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(En.copy(this),e);let i=En.r,s=En.g,r=En.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Un){me.fromWorkingColorSpace(En.copy(this),t);let e=En.r,i=En.g,s=En.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(fo);let i=oc(is.h,fo.h,e),s=oc(is.s,fo.s,e),r=oc(is.l,fo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new le;le.NAMES=$d;var K0=0,hs=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Nr(),this.name="",this.blending=mr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Hi,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(i.blending=this.blending),this.side!==ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zc&&(i.blendSrc=this.blendSrc),this.blendDst!==Hi&&(i.blendDst=this.blendDst),this.blendEquation!==ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Af&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Er=class extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new D,po=new at,rn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=na(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Hn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=na(e,this.array)),e}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=na(e,this.array)),e}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=na(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=na(e,this.array)),e}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),i=Hn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),i=Hn(i,this.array),s=Hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),i=Hn(i,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rf&&(t.usage=this.usage),t}};var Go=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wo=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},j0=0,ri=new Se,Ec=new ei,cr=new D,Kn=new Cs,aa=new Cs,hn=new D,we=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zd(t)?Wo:Go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,i){return ri.makeTranslation(t,e,i),this.applyMatrix4(ri),this}scale(t,e,i){return ri.makeScale(t,e,i),this.applyMatrix4(ri),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Kn.min,aa.min),Kn.expandByPoint(hn),hn.addVectors(Kn.max,aa.max),Kn.expandByPoint(hn)):(Kn.expandByPoint(aa.min),Kn.expandByPoint(aa.max))}Kn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)hn.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(t,c),hn.add(cr)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new D,l[P]=new D;let c=new D,u=new D,f=new D,h=new at,d=new at,m=new at,y=new D,g=new D;function p(P,S,M){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,M),h.fromBufferAttribute(r,P),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),u.sub(c),f.sub(c),d.sub(h),m.sub(h);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(I),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(I),o[P].add(y),o[S].add(y),o[M].add(y),l[P].add(g),l[S].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,S=x.length;P<S;++P){let M=x[P],I=M.start,G=M.count;for(let k=I,H=I+G;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new D,_=new D,E=new D,b=new D;function A(P){E.fromBufferAttribute(s,P),b.copy(E);let S=o[P];v.copy(S),v.sub(E.multiplyScalar(E.dot(S))).normalize(),_.crossVectors(b,S);let I=_.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,I)}for(let P=0,S=x.length;P<S;++P){let M=x[P],I=M.start,G=M.count;for(let k=I,H=I+G;k<H;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,f=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new rn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qf=new Se,_s=new va,mo=new wr,Xf=new D,go=new D,xo=new D,vo=new D,Tc=new D,_o=new D,Yf=new D,yo=new D,de=class extends ei{constructor(t=new we,e=new Er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Tc.fromBufferAttribute(f,t),a?_o.addScaledVector(Tc,u):_o.addScaledVector(Tc.sub(e),u))}e.add(_o)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(mo.containsPoint(_s.origin)===!1&&(_s.intersectSphere(mo,Xf)===null||_s.origin.distanceToSquared(Xf)>(t.far-t.near)**2))&&(qf.copy(r).invert(),_s.copy(t.ray).applyMatrix4(qf),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,E=v;_<E;_+=3){let b=o.getX(_),A=o.getX(_+1),P=o.getX(_+2);s=Mo(this,p,t,i,c,u,f,b,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let x=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=Mo(this,a,t,i,c,u,f,x,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,E=v;_<E;_+=3){let b=_,A=_+1,P=_+2;s=Mo(this,p,t,i,c,u,f,b,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let x=g,v=g+1,_=g+2;s=Mo(this,a,t,i,c,u,f,x,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Q0(n,t,e,i,s,r,a,o){let l;if(t.side===Vn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ls,o),l===null)return null;yo.copy(o),yo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yo);return c<e.near||c>e.far?null:{distance:c,point:yo.clone(),object:n}}function Mo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,go),n.getVertexPosition(l,xo),n.getVertexPosition(c,vo);let u=Q0(n,t,e,i,go,xo,vo,Yf);if(u){let f=new D;Es.getBarycoord(Yf,go,xo,vo,f),s&&(u.uv=Es.getInterpolatedAttribute(s,o,l,c,f,new at)),r&&(u.uv1=Es.getInterpolatedAttribute(r,o,l,c,f,new at)),a&&(u.normal=Es.getInterpolatedAttribute(a,o,l,c,f,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};Es.getNormal(go,xo,vo,h.normal),u.face=h,u.barycoord=f}return u}var ya=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function m(y,g,p,x,v,_,E,b,A,P,S){let M=_/A,I=E/P,G=_/2,k=E/2,H=b/2,Q=A+1,V=P+1,F=0,O=0,J=new D;for(let $=0;$<V;$++){let xt=$*I-k;for(let kt=0;kt<Q;kt++){let ne=kt*M-G;J[y]=ne*x,J[g]=xt*v,J[p]=H,c.push(J.x,J.y,J.z),J[y]=0,J[g]=0,J[p]=b>0?1:-1,u.push(J.x,J.y,J.z),f.push(kt/A),f.push(1-$/P),F+=1}}for(let $=0;$<P;$++)for(let xt=0;xt<A;xt++){let kt=h+xt+Q*$,ne=h+xt+Q*($+1),K=h+(xt+1)+Q*($+1),lt=h+(xt+1)+Q*$;l.push(kt,ne,lt),l.push(ne,K,lt),O+=6}o.addGroup(d,O,S),d+=O,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Dn(n){let t={};for(let e=0;e<n.length;e++){let i=Tr(n[e]);for(let s in i)t[s]=i[s]}return t}function tg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var eg={clone:Tr,merge:Dn},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qo=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new D,Zf=new at,$f=new at,Tn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bh*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Zf,$f),e.subVectors($f,Zf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ac*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hr=-90,ur=1,Th=class extends ei{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(hr,ur,t,e);s.layers=this.layers,this.add(s);let r=new Tn(hr,ur,t,e);r.layers=this.layers,this.add(r);let a=new Tn(hr,ur,t,e);a.layers=this.layers,this.add(a);let o=new Tn(hr,ur,t,e);o.layers=this.layers,this.add(o);let l=new Tn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new Tn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Xo=class extends xn{constructor(t,e,i,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:yr,super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ah=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ya(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:as});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=fn),new Th(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ac=new D,sg=new D,rg=new ae,Oi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ac.subVectors(i,e).cross(sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ac),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||rg.getNormalMatrix(t),s=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new wr,bo=new D,Ma=class{constructor(t=new Oi,e=new Oi,i=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],m=s[9],y=s[10],g=s[11],p=s[12],x=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,h-c,g-d,_-p).normalize(),i[1].setComponents(l+r,h+c,g+d,_+p).normalize(),i[2].setComponents(l+a,h+u,g+m,_+x).normalize(),i[3].setComponents(l-a,h-u,g-m,_-x).normalize(),i[4].setComponents(l-o,h-f,g-y,_-v).normalize(),e===ki)i[5].setComponents(l+o,h+f,g+y,_+v).normalize();else if(e===ko)i[5].setComponents(o,f,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ag(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],y=f[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++h,f[h]=y)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let y=f[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var vn=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let x=p*h-a;for(let v=0;v<c;v++){let _=v*f-r;m.push(_,-x,0),y.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let v=x+c*p,_=x+c*(p+1),E=x+1+c*(p+1),b=x+1+c*p;d.push(v,_,b),d.push(_,E,b)}this.setIndex(d),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Pg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,rx=`struct PhysicalMaterial {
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
}`,ax=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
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
#endif`,Ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,dv=`#if DEPTH_PACKING == 3200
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
}`,pv=`#define DISTANCE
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
}`,mv=`#define DISTANCE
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,_v=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,Mv=`uniform vec3 diffuse;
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
}`,bv=`#define LAMBERT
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
}`,Sv=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
}`,Lv=`#define TOON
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
}`,Dv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Ov=`uniform vec3 color;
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
}`,Bv=`uniform float rotation;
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
}`,kv=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:og,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:fg,aomap_fragment:dg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:xg,beginnormal_vertex:vg,bsdfs:_g,iridescence_fragment:yg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Eg,color_fragment:Tg,color_pars_fragment:Ag,color_pars_vertex:Rg,color_vertex:Cg,common:Ig,cube_uv_reflection_fragment:Pg,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Dg,displacementmap_vertex:Ug,emissivemap_fragment:Ng,emissivemap_pars_fragment:Fg,colorspace_fragment:Og,colorspace_pars_fragment:Bg,envmap_fragment:kg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Hg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:Qg,envmap_vertex:Gg,fog_vertex:Wg,fog_pars_vertex:qg,fog_fragment:Xg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:$g,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:Kg,lights_pars_begin:jg,lights_toon_fragment:tx,lights_toon_pars_fragment:ex,lights_phong_fragment:nx,lights_phong_pars_fragment:ix,lights_physical_fragment:sx,lights_physical_pars_fragment:rx,lights_fragment_begin:ax,lights_fragment_maps:ox,lights_fragment_end:lx,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:ux,logdepthbuf_vertex:fx,map_fragment:dx,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:vx,morphinstance_vertex:_x,morphcolor_vertex:yx,morphnormal_vertex:Mx,morphtarget_pars_vertex:bx,morphtarget_vertex:Sx,normal_fragment_begin:wx,normal_fragment_maps:Ex,normal_pars_fragment:Tx,normal_pars_vertex:Ax,normal_vertex:Rx,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Ix,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:Ux,packing:Nx,premultiplied_alpha_fragment:Fx,project_vertex:Ox,dithering_fragment:Bx,dithering_pars_fragment:kx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Wx,shadowmask_pars_fragment:qx,skinbase_vertex:Xx,skinning_pars_vertex:Yx,skinning_vertex:Zx,skinnormal_vertex:$x,specularmap_fragment:Jx,specularmap_pars_fragment:Kx,tonemapping_fragment:jx,tonemapping_pars_fragment:Qx,transmission_fragment:tv,transmission_pars_fragment:ev,uv_pars_fragment:nv,uv_pars_vertex:iv,uv_vertex:sv,worldpos_vertex:rv,background_vert:av,background_frag:ov,backgroundCube_vert:lv,backgroundCube_frag:cv,cube_vert:hv,cube_frag:uv,depth_vert:fv,depth_frag:dv,distanceRGBA_vert:pv,distanceRGBA_frag:mv,equirect_vert:gv,equirect_frag:xv,linedashed_vert:vv,linedashed_frag:_v,meshbasic_vert:yv,meshbasic_frag:Mv,meshlambert_vert:bv,meshlambert_frag:Sv,meshmatcap_vert:wv,meshmatcap_frag:Ev,meshnormal_vert:Tv,meshnormal_frag:Av,meshphong_vert:Rv,meshphong_frag:Cv,meshphysical_vert:Iv,meshphysical_frag:Pv,meshtoon_vert:Lv,meshtoon_frag:Dv,points_vert:Uv,points_frag:Nv,shadow_vert:Fv,shadow_frag:Ov,sprite_vert:Bv,sprite_frag:kv},wt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Mi={basic:{uniforms:Dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new le(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Dn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Dn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Dn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new le(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Dn([wt.points,wt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Dn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Dn([wt.common,wt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Dn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Dn([wt.sprite,wt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:Dn([wt.common,wt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:Dn([wt.lights,wt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Mi.physical={uniforms:Dn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var So={r:0,b:0,g:0},Ms=new Gn,zv=new Se;function Hv(n,t,e,i,s,r,a){let o=new le(0),l=r===!0?0:1,c,u,f=null,h=0,d=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function y(x){let v=!1,_=m(x);_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===dl)?(u===void 0&&(u=new de(new ya(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Tr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ms.copy(v.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(Ms)),u.material.toneMapped=me.getTransfer(_.colorSpace)!==Ie,(f!==_||h!==_.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=_,h=_.version,d=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new de(new vn(2,2),new Ke({name:"BackgroundMaterial",uniforms:Tr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=me.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||h!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,h=_.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(So,Jd(n)),i.buffers.color.setClear(So.r,So.g,So.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:y,addToRenderList:g}}function Vv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(M,I,G,k,H){let Q=!1,V=f(k,G,I);r!==V&&(r=V,c(r.object)),Q=d(M,k,G,H),Q&&m(M,k,G,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,_(M,I,G,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,I,G){let k=G.wireframe===!0,H=i[M.id];H===void 0&&(H={},i[M.id]=H);let Q=H[I.id];Q===void 0&&(Q={},H[I.id]=Q);let V=Q[k];return V===void 0&&(V=h(l()),Q[k]=V),V}function h(M){let I=[],G=[],k=[];for(let H=0;H<e;H++)I[H]=0,G[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,I,G,k){let H=r.attributes,Q=I.attributes,V=0,F=G.getAttributes();for(let O in F)if(F[O].location>=0){let $=H[O],xt=Q[O];if(xt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),$===void 0||$.attribute!==xt||xt&&$.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function m(M,I,G,k){let H={},Q=I.attributes,V=0,F=G.getAttributes();for(let O in F)if(F[O].location>=0){let $=Q[O];$===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let xt={};xt.attribute=$,$&&$.data&&(xt.data=$.data),H[O]=xt,V++}r.attributes=H,r.attributesNum=V,r.index=k}function y(){let M=r.newAttributes;for(let I=0,G=M.length;I<G;I++)M[I]=0}function g(M){p(M,0)}function p(M,I){let G=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;G[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),H[M]!==I&&(n.vertexAttribDivisor(M,I),H[M]=I)}function x(){let M=r.newAttributes,I=r.enabledAttributes;for(let G=0,k=I.length;G<k;G++)I[G]!==M[G]&&(n.disableVertexAttribArray(G),I[G]=0)}function v(M,I,G,k,H,Q,V){V===!0?n.vertexAttribIPointer(M,I,G,H,Q):n.vertexAttribPointer(M,I,G,k,H,Q)}function _(M,I,G,k){y();let H=k.attributes,Q=G.getAttributes(),V=I.defaultAttributeValues;for(let F in Q){let O=Q[F];if(O.location>=0){let J=H[F];if(J===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let $=J.normalized,xt=J.itemSize,kt=t.get(J);if(kt===void 0)continue;let ne=kt.buffer,K=kt.type,lt=kt.bytesPerElement,yt=K===n.INT||K===n.UNSIGNED_INT||J.gpuType===ou;if(J.isInterleavedBufferAttribute){let mt=J.data,Nt=mt.stride,Zt=J.offset;if(mt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<O.locationSize;Ht++)p(O.location+Ht,mt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ht=0;Ht<O.locationSize;Ht++)g(O.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Ht=0;Ht<O.locationSize;Ht++)v(O.location+Ht,xt/O.locationSize,K,$,Nt*lt,(Zt+xt/O.locationSize*Ht)*lt,yt)}else{if(J.isInstancedBufferAttribute){for(let mt=0;mt<O.locationSize;mt++)p(O.location+mt,J.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let mt=0;mt<O.locationSize;mt++)g(O.location+mt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let mt=0;mt<O.locationSize;mt++)v(O.location+mt,xt/O.locationSize,K,$,xt*lt,xt/O.locationSize*mt*lt,yt)}}else if(V!==void 0){let $=V[F];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(O.location,$);break;case 3:n.vertexAttrib3fv(O.location,$);break;case 4:n.vertexAttrib4fv(O.location,$);break;default:n.vertexAttrib1fv(O.location,$)}}}}x()}function E(){P();for(let M in i){let I=i[M];for(let G in I){let k=I[G];for(let H in k)u(k[H].object),delete k[H];delete I[G]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let G in I){let k=I[G];for(let H in k)u(k[H].object),delete k[H];delete I[G]}delete i[M.id]}function A(M){for(let I in i){let G=i[I];if(G[M.id]===void 0)continue;let k=G[M.id];for(let H in k)u(k[H].object),delete k[H];delete G[M.id]}}function P(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function Gv(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];e.update(d,i,1)}function l(c,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let m=0;for(let y=0;y<f;y++)m+=u[y]*h[y];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Nn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===Gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Qn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bi&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:b}}function qv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Oi,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let x=r?0:i,v=x*4,_=p.clippingState||null;l.value=_,_=u(m,h,v,d);for(let E=0;E!==v;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==y;++v,_+=4)a.copy(f[v]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Xv(n){let t=new WeakMap;function e(a,o){return o===ma?a.mapping=yr:o===Zc&&(a.mapping=Mr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ma||o===Zc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ah(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ba=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dr=4,Jf=[.125,.215,.35,.446,.526,.582],Ts=20,Rc=new ba,Kf=new le,Cc=null,Ic=0,Pc=0,Lc=!1,Ss=(1+Math.sqrt(5))/2,fr=1/Ss,jf=[new D(-Ss,fr,0),new D(Ss,fr,0),new D(-fr,0,Ss),new D(fr,0,Ss),new D(0,Ss,-fr),new D(0,Ss,fr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Cc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cc,Ic,Pc),this._renderer.xr.enabled=Lc,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yr||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Gi,format:Nn,colorSpace:Dr,depthBuffer:!1},s=Qf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yv(r)),this._blurMaterial=Zv(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,Rc)}_sceneToCubeUV(t,e,i,s){let o=new Tn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Kf),u.toneMapping=os,u.autoClear=!1;let d=new Er({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),m=new de(new ya,d),y=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,y=!0):(d.color.copy(Kf),y=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;wo(s,x*v,p>2?v:0,v,v),u.setRenderTarget(s),y&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===yr||t.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=td());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;wo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Rc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jf[(s-r-1)%jf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new de(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ts-1),y=r/m,g=isFinite(r)?1+Math.floor(u*y):Ts;g>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);let p=[],x=0;for(let A=0;A<Ts;++A){let P=A/y,S=Math.exp(-P*P/2);p.push(S),A===0?x+=S:A<g&&(x+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=m,h.mipInt.value=v-i;let _=this._sizeLods[s],E=3*_*(s>v-dr?s-v+dr:0),b=4*(this._cubeSize-_);wo(e,E,b,3*_,2*_),l.setRenderTarget(e),l.render(f,Rc)}};function Yv(n){let t=[],e=[],i=[],s=n,r=n-dr+1+Jf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-dr?l=Jf[a-n+dr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,y=3,g=2,p=1,x=new Float32Array(y*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let b=0;b<d;b++){let A=b%3*2/3-1,P=b>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(S,y*m*b),v.set(h,g*m*b);let M=[b,b,b,b,b,b];_.set(M,p*m*b)}let E=new we;E.setAttribute("position",new rn(x,y)),E.setAttribute("uv",new rn(v,g)),E.setAttribute("faceIndex",new rn(_,p)),t.push(E),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Qf(n,t,e){let i=new ti(n,t,e);return i.texture.mapping=dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Zv(n,t,e){let i=new Float32Array(Ts),s=new D(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:du(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function td(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function ed(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function $v(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ma||l===Zc,u=l===yr||l===Mr;if(c||u){let f=t.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Ar(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Ar(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Jv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ca("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Kv(n,t,e,i){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);for(let m in h.morphAttributes){let y=h.morphAttributes[m];for(let g=0,p=y.length;g<p;g++)t.remove(y[g])}h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let m in h)t.update(h[m],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let y=d[m];for(let g=0,p=y.length;g<p;g++)t.update(y[g],n.ARRAY_BUFFER)}}function c(f){let h=[],d=f.index,m=f.attributes.position,y=0;if(d!==null){let x=d.array;y=d.version;for(let v=0,_=x.length;v<_;v+=3){let E=x[v+0],b=x[v+1],A=x[v+2];h.push(E,b,b,A,A,E)}}else if(m!==void 0){let x=m.array;y=m.version;for(let v=0,_=x.length/3-1;v<_;v+=3){let E=v+0,b=v+1,A=v+2;h.push(E,b,b,A,A,E)}}else return;let g=new(Zd(h)?Wo:Go)(h,1);g.version=y;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function jv(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,h*a,m),e.update(d,i,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(h,d,m,y){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,y,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*y[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Qv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function t_(n,t,e){let i=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let _=o.attributes.position.count*v,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*E*4*f),A=new Vo(b,_,E,f);A.type=Bi,A.needsUpdate=!0;let P=v*4;for(let M=0;M<f;M++){let I=g[M],G=p[M],k=x[M],H=_*E*4*M;for(let Q=0;Q<I.count;Q++){let V=Q*P;d===!0&&(s.fromBufferAttribute(I,Q),b[H+V+0]=s.x,b[H+V+1]=s.y,b[H+V+2]=s.z,b[H+V+3]=0),m===!0&&(s.fromBufferAttribute(G,Q),b[H+V+4]=s.x,b[H+V+5]=s.y,b[H+V+6]=s.z,b[H+V+7]=0),y===!0&&(s.fromBufferAttribute(k,Q),b[H+V+8]=s.x,b[H+V+9]=s.y,b[H+V+10]=s.z,b[H+V+11]=k.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new at(_,E)},i.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function e_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Yo=class extends xn{constructor(t,e,i,s,r,a,o,l,c,u=gr){if(u!==gr&&u!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===gr&&(i=Rs),i===void 0&&u===Sr&&(i=br),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:jn,this.minFilter=l!==void 0?l:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jd=new xn,nd=new Yo(1,1),Qd=new Vo,tp=new Eh,ep=new Xo,id=[],sd=[],rd=new Float32Array(16),ad=new Float32Array(9),od=new Float32Array(4);function Fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=id[s];if(r===void 0&&(r=new Float32Array(s),id[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ml(n,t){let e=sd[t];e===void 0&&(e=new Int32Array(t),sd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function n_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function a_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;od.set(i),n.uniformMatrix2fv(this.addr,!1,od),ln(e,i)}}function o_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;ad.set(i),n.uniformMatrix3fv(this.addr,!1,ad),ln(e,i)}}function l_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,i))return;rd.set(i),n.uniformMatrix4fv(this.addr,!1,rd),ln(e,i)}}function c_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function d_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function x_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(nd.compareFunction=Yd,r=nd):r=jd,e.setTexture2D(t||r,s)}function v_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tp,s)}function __(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ep,s)}function y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qd,s)}function M_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return y_}}function b_(n,t){n.uniform1fv(this.addr,t)}function S_(n,t){let e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function w_(n,t){let e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function E_(n,t){let e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function T_(n,t){let e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function A_(n,t){let e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function R_(n,t){let e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function C_(n,t){n.uniform1iv(this.addr,t)}function I_(n,t){n.uniform2iv(this.addr,t)}function P_(n,t){n.uniform3iv(this.addr,t)}function L_(n,t){n.uniform4iv(this.addr,t)}function D_(n,t){n.uniform1uiv(this.addr,t)}function U_(n,t){n.uniform2uiv(this.addr,t)}function N_(n,t){n.uniform3uiv(this.addr,t)}function F_(n,t){n.uniform4uiv(this.addr,t)}function O_(n,t,e){let i=this.cache,s=t.length,r=ml(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||jd,r[a])}function B_(n,t,e){let i=this.cache,s=t.length,r=ml(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tp,r[a])}function k_(n,t,e){let i=this.cache,s=t.length,r=ml(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ep,r[a])}function z_(n,t,e){let i=this.cache,s=t.length,r=ml(e,s);on(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qd,r[a])}function H_(n){switch(n){case 5126:return b_;case 35664:return S_;case 35665:return w_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return I_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return U_;case 36295:return N_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return z_}}var Rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=M_(e.type)}},Ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function ld(n,t){n.seq.push(t),n.map[t.id]=t}function V_(n,t,e){let i=n.name,s=i.length;for(Dc.lastIndex=0;;){let r=Dc.exec(i),a=Dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ld(e,c===void 0?new Rh(o,n,t):new Ch(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Ih(o),ld(e,f)),e=f}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);V_(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function cd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var G_=37297,W_=0;function q_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var hd=new ae;function X_(n){me._getMatrix(hd,me.workingColorSpace,n);let t=`mat3( ${hd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case pl:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ud(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+q_(n.getShaderSource(t),a)}else return s}function Y_(n,t){let e=X_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z_(n,t){let e;switch(t){case _0:e="Linear";break;case y0:e="Reinhard";break;case M0:e="Cineon";break;case b0:e="ACESFilmic";break;case w0:e="AgX";break;case E0:e="Neutral";break;case S0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eo=new D;function $_(){me.getLuminanceCoefficients(Eo);let n=Eo.x.toFixed(4),t=Eo.y.toFixed(4),e=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function K_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function j_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ha(n){return n!==""}function fd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(Q_,ey)}var ty=new Map;function ey(n,t){let e=re[t];if(e===void 0){let i=ty.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ph(e)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(n){return n.replace(ny,iy)}function iy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function md(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Dd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===t0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function ry(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case Mr:t="ENVMAP_TYPE_CUBE";break;case dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ay(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Mr&&(t="ENVMAP_MODE_REFRACTION"),t}function oy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ud:t="ENVMAP_BLENDING_MULTIPLY";break;case x0:t="ENVMAP_BLENDING_MIX";break;case v0:t="ENVMAP_BLENDING_ADD";break}return t}function ly(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sy(e),c=ry(e),u=ay(e),f=oy(e),h=ly(e),d=J_(e),m=K_(r),y=s.createProgram(),g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ha).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(g=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?re.tonemapping_pars_fragment:"",e.toneMapping!==os?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Y_("linearToOutputTexel",e.outputColorSpace),$_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),a=Ph(a),a=fd(a,e),a=dd(a,e),o=Ph(o),o=fd(o,e),o=dd(o,e),a=pd(a),o=pd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+g+a,_=x+p+o,E=cd(s,s.VERTEX_SHADER,v),b=cd(s,s.FRAGMENT_SHADER,_);s.attachShader(y,E),s.attachShader(y,b),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(I){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(y).trim(),k=s.getShaderInfoLog(E).trim(),H=s.getShaderInfoLog(b).trim(),Q=!0,V=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,E,b);else{let F=ud(s,E,"vertex"),O=ud(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+F+`
`+O)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||H==="")&&(V=!1);V&&(I.diagnostics={runnable:Q,programLog:G,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(E),s.deleteShader(b),P=new vr(s,y),S=j_(s,y)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,G_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=b,this}var hy=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Dh(t),e.set(t,i)),i}},Dh=class{constructor(t){this.id=hy++,this.code=t,this.usedTimes=0}};function uy(n,t,e,i,s,r,a){let o=new _a,l=new Lh,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,I,G,k){let H=G.fog,Q=k.geometry,V=S.isMeshStandardMaterial?G.environment:null,F=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),O=F&&F.mapping===dl?F.image.height:null,J=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let $=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xt=$!==void 0?$.length:0,kt=0;Q.morphAttributes.position!==void 0&&(kt=1),Q.morphAttributes.normal!==void 0&&(kt=2),Q.morphAttributes.color!==void 0&&(kt=3);let ne,K,lt,yt;if(J){let Wt=Mi[J];ne=Wt.vertexShader,K=Wt.fragmentShader}else ne=S.vertexShader,K=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),yt=l.getFragmentShaderID(S);let mt=n.getRenderTarget(),Nt=n.state.buffers.depth.getReversed(),Zt=k.isInstancedMesh===!0,Ht=k.isBatchedMesh===!0,ce=!!S.map,st=!!S.matcap,dt=!!F,L=!!S.aoMap,zt=!!S.lightMap,ut=!!S.bumpMap,Dt=!!S.normalMap,vt=!!S.displacementMap,Gt=!!S.emissiveMap,Tt=!!S.metalnessMap,R=!!S.roughnessMap,w=S.anisotropy>0,q=S.clearcoat>0,it=S.dispersion>0,rt=S.iridescence>0,tt=S.sheen>0,Ft=S.transmission>0,St=w&&!!S.anisotropyMap,It=q&&!!S.clearcoatMap,he=q&&!!S.clearcoatNormalMap,ht=q&&!!S.clearcoatRoughnessMap,At=rt&&!!S.iridescenceMap,Jt=rt&&!!S.iridescenceThicknessMap,Kt=tt&&!!S.sheenColorMap,Pt=tt&&!!S.sheenRoughnessMap,qt=!!S.specularMap,ee=!!S.specularColorMap,_e=!!S.specularIntensityMap,z=Ft&&!!S.transmissionMap,gt=Ft&&!!S.thicknessMap,j=!!S.gradientMap,ot=!!S.alphaMap,ct=S.alphaTest>0,_t=!!S.alphaHash,Lt=!!S.extensions,Fe=os;S.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let Ce={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:K,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:yt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ht,batchingColor:Ht&&k._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&k.instanceColor!==null,instancingMorph:Zt&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Dr,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:st,envMap:dt,envMapMode:dt&&F.mapping,envMapCubeUVHeight:O,aoMap:L,lightMap:zt,bumpMap:ut,normalMap:Dt,displacementMap:h&&vt,emissiveMap:Gt,normalMapObjectSpace:Dt&&S.normalMapType===C0,normalMapTangentSpace:Dt&&S.normalMapType===Xd,metalnessMap:Tt,roughnessMap:R,anisotropy:w,anisotropyMap:St,clearcoat:q,clearcoatMap:It,clearcoatNormalMap:he,clearcoatRoughnessMap:ht,dispersion:it,iridescence:rt,iridescenceMap:At,iridescenceThicknessMap:Jt,sheen:tt,sheenColorMap:Kt,sheenRoughnessMap:Pt,specularMap:qt,specularColorMap:ee,specularIntensityMap:_e,transmission:Ft,transmissionMap:z,thicknessMap:gt,gradientMap:j,opaque:S.transparent===!1&&S.blending===mr&&S.alphaToCoverage===!1,alphaMap:ot,alphaTest:ct,alphaHash:_t,combine:S.combine,mapUv:ce&&y(S.map.channel),aoMapUv:L&&y(S.aoMap.channel),lightMapUv:zt&&y(S.lightMap.channel),bumpMapUv:ut&&y(S.bumpMap.channel),normalMapUv:Dt&&y(S.normalMap.channel),displacementMapUv:vt&&y(S.displacementMap.channel),emissiveMapUv:Gt&&y(S.emissiveMap.channel),metalnessMapUv:Tt&&y(S.metalnessMap.channel),roughnessMapUv:R&&y(S.roughnessMap.channel),anisotropyMapUv:St&&y(S.anisotropyMap.channel),clearcoatMapUv:It&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&y(S.sheenRoughnessMap.channel),specularMapUv:qt&&y(S.specularMap.channel),specularColorMapUv:ee&&y(S.specularColorMap.channel),specularIntensityMapUv:_e&&y(S.specularIntensityMap.channel),transmissionMapUv:z&&y(S.transmissionMap.channel),thicknessMapUv:gt&&y(S.thicknessMap.channel),alphaMapUv:ot&&y(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Dt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Q.attributes.uv&&(ce||ot),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Nt,skinning:k.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:kt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===Ie,decodeVideoTextureEmissive:Gt&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===Ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ze,flipSided:S.side===Vn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Lt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&S.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(x(M,S),v(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let M=m[S.type],I;if(M){let G=Mi[M];I=eg.clone(G.uniforms)}else I=S.uniforms;return I}function E(S,M){let I;for(let G=0,k=u.length;G<k;G++){let H=u[G];if(H.cacheKey===M){I=H,++I.usedTimes;break}}return I===void 0&&(I=new cy(n,M,S,r),u.push(I)),I}function b(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:P}}function fy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function gd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,h,d,m,y,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:m,renderOrder:f.renderOrder,z:y,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=y,p.group=g),t++,p}function o(f,h,d,m,y,g){let p=a(f,h,d,m,y,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,h,d,m,y,g){let p=a(f,h,d,m,y,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,h){e.length>1&&e.sort(f||dy),i.length>1&&i.sort(h||gd),s.length>1&&s.sort(h||gd)}function u(){for(let f=t,h=n.length;f<h;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function py(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new xd,n.set(i,[a])):s>=r.length?(a=new xd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function my(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new le};break;case"SpotLight":e={position:new D,direction:new D,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function gy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var xy=0;function vy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _y(n){let t=new my,e=gy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new Se,a=new Se;function o(c){let u=0,f=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,x=0,v=0,_=0,E=0,b=0,A=0;c.sort(vy);for(let S=0,M=c.length;S<M;S++){let I=c[S],G=I.color,k=I.intensity,H=I.distance,Q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=G.r*k,f+=G.g*k,h+=G.b*k;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],k);A++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,O=e.get(I);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=I.shadow.matrix,x++}i.directional[d]=V,d++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(G).multiplyScalar(k),V.distance=H,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[y]=V;let F=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,F.updateMatrices(I),I.castShadow&&b++),i.spotLightMatrix[y]=F.matrix,I.castShadow){let O=e.get(I);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=Q,_++}y++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(G).multiplyScalar(k),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=V,g++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let F=I.shadow,O=e.get(I);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,i.pointShadow[m]=O,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=I.shadow.matrix,v++}i.point[m]=V,m++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(k),V.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let P=i.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,P.directionalLength=d,P.pointLength=m,P.spotLength=y,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=A,i.version=xy++)}function l(c,u){let f=0,h=0,d=0,m=0,y=0,g=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let v=c[p];if(v.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let _=i.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:i}}function vd(n){let t=new _y(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function yy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vd(n),t.set(s,[o])):r>=a.length?(o=new vd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Uh=class extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nh=class extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`;function Sy(n,t,e){let i=new Ma,s=new at,r=new at,a=new xe,o=new Uh({depthPacking:R0}),l=new Nh,c={},u=e.maxTextureSize,f={[ls]:Vn,[Vn]:ls,[Ze]:Ze},h=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:My,fragmentShader:by}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new we;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new de(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dd;let p=this.type;this.render=function(b,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),G=n.state;G.setBlending(as),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=p!==Fi&&this.type===Fi,H=p===Fi&&this.type!==Fi;for(let Q=0,V=b.length;Q<V;Q++){let F=b[Q],O=F.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();if(s.multiply(J),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||k===!0||H===!0){let xt=this.type!==Fi?{minFilter:jn,magFilter:jn}:{};O.map!==null&&O.map.dispose(),O.map=new ti(s.x,s.y,xt),O.map.texture.name=F.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let $=O.getViewportCount();for(let xt=0;xt<$;xt++){let kt=O.getViewport(xt);a.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),G.viewport(a),O.updateMatrices(F,xt),i=O.getFrustum(),_(A,P,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===Fi&&x(O,P),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,I)};function x(b,A){let P=t.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ti(s.x,s.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,P,h,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,P,d,y,null)}function v(b,A,P,S){let M=null,I=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let G=M.uuid,k=A.uuid,H=c[G];H===void 0&&(H={},c[G]=H);let Q=H[k];Q===void 0&&(Q=M.clone(),H[k]=Q,A.addEventListener("dispose",E)),M=Q}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Fi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=n.properties.get(M);G.light=P}return M}function _(b,A,P,S,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Fi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let k=t.update(b),H=b.material;if(Array.isArray(H)){let Q=k.groups;for(let V=0,F=Q.length;V<F;V++){let O=Q[V],J=H[O.materialIndex];if(J&&J.visible){let $=v(b,J,S,M);b.onBeforeShadow(n,b,A,P,k,$,O),n.renderBufferDirect(P,null,k,$,b,O),b.onAfterShadow(n,b,A,P,k,$,O)}}}else if(H.visible){let Q=v(b,H,S,M);b.onBeforeShadow(n,b,A,P,k,Q,null),n.renderBufferDirect(P,null,k,Q,b,null),b.onAfterShadow(n,b,A,P,k,Q,null)}}let G=b.children;for(let k=0,H=G.length;k<H;k++)_(G[k],A,P,S,M)}function E(b){b.target.removeEventListener("dispose",E);for(let P in c){let S=c[P],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var wy={[Hc]:Vc,[Gc]:Xc,[Wc]:Yc,[_r]:qc,[Vc]:Hc,[Xc]:Gc,[Yc]:Wc,[qc]:_r};function Ey(n,t){function e(){let z=!1,gt=new xe,j=null,ot=new xe(0,0,0,0);return{setMask:function(ct){j!==ct&&!z&&(n.colorMask(ct,ct,ct,ct),j=ct)},setLocked:function(ct){z=ct},setClear:function(ct,_t,Lt,Fe,Ce){Ce===!0&&(ct*=Fe,_t*=Fe,Lt*=Fe),gt.set(ct,_t,Lt,Fe),ot.equals(gt)===!1&&(n.clearColor(ct,_t,Lt,Fe),ot.copy(gt))},reset:function(){z=!1,j=null,ot.set(-1,0,0,0)}}}function i(){let z=!1,gt=!1,j=null,ot=null,ct=null;return{setReversed:function(_t){if(gt!==_t){let Lt=t.get("EXT_clip_control");gt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);let Fe=ct;ct=null,this.setClear(Fe)}gt=_t},getReversed:function(){return gt},setTest:function(_t){_t?mt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(_t){j!==_t&&!z&&(n.depthMask(_t),j=_t)},setFunc:function(_t){if(gt&&(_t=wy[_t]),ot!==_t){switch(_t){case Hc:n.depthFunc(n.NEVER);break;case Vc:n.depthFunc(n.ALWAYS);break;case Gc:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case Wc:n.depthFunc(n.EQUAL);break;case qc:n.depthFunc(n.GEQUAL);break;case Xc:n.depthFunc(n.GREATER);break;case Yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=_t}},setLocked:function(_t){z=_t},setClear:function(_t){ct!==_t&&(gt&&(_t=1-_t),n.clearDepth(_t),ct=_t)},reset:function(){z=!1,j=null,ot=null,ct=null,gt=!1}}}function s(){let z=!1,gt=null,j=null,ot=null,ct=null,_t=null,Lt=null,Fe=null,Ce=null;return{setTest:function(Wt){z||(Wt?mt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Wt){gt!==Wt&&!z&&(n.stencilMask(Wt),gt=Wt)},setFunc:function(Wt,Zn,Mn){(j!==Wt||ot!==Zn||ct!==Mn)&&(n.stencilFunc(Wt,Zn,Mn),j=Wt,ot=Zn,ct=Mn)},setOp:function(Wt,Zn,Mn){(_t!==Wt||Lt!==Zn||Fe!==Mn)&&(n.stencilOp(Wt,Zn,Mn),_t=Wt,Lt=Zn,Fe=Mn)},setLocked:function(Wt){z=Wt},setClear:function(Wt){Ce!==Wt&&(n.clearStencil(Wt),Ce=Wt)},reset:function(){z=!1,gt=null,j=null,ot=null,ct=null,_t=null,Lt=null,Fe=null,Ce=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],m=null,y=!1,g=null,p=null,x=null,v=null,_=null,E=null,b=null,A=new le(0,0,0),P=0,S=!1,M=null,I=null,G=null,k=null,H=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,F=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=F>=2);let J=null,$={},xt=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),ne=new xe().fromArray(xt),K=new xe().fromArray(kt);function lt(z,gt,j,ot){let ct=new Uint8Array(4),_t=n.createTexture();n.bindTexture(z,_t),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<j;Lt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(gt+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return _t}let yt={};yt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(_r),ut(!1),Dt(Mf),mt(n.CULL_FACE),L(as);function mt(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Nt(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function Zt(z,gt){return f[z]!==gt?(n.bindFramebuffer(z,gt),f[z]=gt,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=gt),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ht(z,gt){let j=d,ot=!1;if(z){j=h.get(gt),j===void 0&&(j=[],h.set(gt,j));let ct=z.textures;if(j.length!==ct.length||j[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Lt=ct.length;_t<Lt;_t++)j[_t]=n.COLOR_ATTACHMENT0+_t;j.length=ct.length,ot=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,ot=!0);ot&&n.drawBuffers(j)}function ce(z){return m!==z?(n.useProgram(z),m=z,!0):!1}let st={[ws]:n.FUNC_ADD,[e0]:n.FUNC_SUBTRACT,[n0]:n.FUNC_REVERSE_SUBTRACT};st[i0]=n.MIN,st[s0]=n.MAX;let dt={[r0]:n.ZERO,[Fs]:n.ONE,[a0]:n.SRC_COLOR,[zc]:n.SRC_ALPHA,[f0]:n.SRC_ALPHA_SATURATE,[h0]:n.DST_COLOR,[l0]:n.DST_ALPHA,[o0]:n.ONE_MINUS_SRC_COLOR,[Hi]:n.ONE_MINUS_SRC_ALPHA,[u0]:n.ONE_MINUS_DST_COLOR,[c0]:n.ONE_MINUS_DST_ALPHA,[d0]:n.CONSTANT_COLOR,[p0]:n.ONE_MINUS_CONSTANT_COLOR,[m0]:n.CONSTANT_ALPHA,[g0]:n.ONE_MINUS_CONSTANT_ALPHA};function L(z,gt,j,ot,ct,_t,Lt,Fe,Ce,Wt){if(z===as){y===!0&&(Nt(n.BLEND),y=!1);return}if(y===!1&&(mt(n.BLEND),y=!0),z!==Ns){if(z!==g||Wt!==S){if((p!==ws||_!==ws)&&(n.blendEquation(n.FUNC_ADD),p=ws,_=ws),Wt)switch(z){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oo:n.blendFunc(n.ONE,n.ONE);break;case bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,v=null,E=null,b=null,A.set(0,0,0),P=0,g=z,S=Wt}return}ct=ct||gt,_t=_t||j,Lt=Lt||ot,(gt!==p||ct!==_)&&(n.blendEquationSeparate(st[gt],st[ct]),p=gt,_=ct),(j!==x||ot!==v||_t!==E||Lt!==b)&&(n.blendFuncSeparate(dt[j],dt[ot],dt[_t],dt[Lt]),x=j,v=ot,E=_t,b=Lt),(Fe.equals(A)===!1||Ce!==P)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Ce),A.copy(Fe),P=Ce),g=z,S=!1}function zt(z,gt){z.side===Ze?Nt(n.CULL_FACE):mt(n.CULL_FACE);let j=z.side===Vn;gt&&(j=!j),ut(j),z.blending===mr&&z.transparent===!1?L(as):L(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ot=z.stencilWrite;o.setTest(ot),ot&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Gt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function Dt(z){z!==jm?(mt(n.CULL_FACE),z!==I&&(z===Mf?n.cullFace(n.BACK):z===Qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),I=z}function vt(z){z!==G&&(V&&n.lineWidth(z),G=z)}function Gt(z,gt,j){z?(mt(n.POLYGON_OFFSET_FILL),(k!==gt||H!==j)&&(n.polygonOffset(gt,j),k=gt,H=j)):Nt(n.POLYGON_OFFSET_FILL)}function Tt(z){z?mt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function R(z){z===void 0&&(z=n.TEXTURE0+Q-1),J!==z&&(n.activeTexture(z),J=z)}function w(z,gt,j){j===void 0&&(J===null?j=n.TEXTURE0+Q-1:j=J);let ot=$[j];ot===void 0&&(ot={type:void 0,texture:void 0},$[j]=ot),(ot.type!==z||ot.texture!==gt)&&(J!==j&&(n.activeTexture(j),J=j),n.bindTexture(z,gt||yt[z]),ot.type=z,ot.texture=gt)}function q(){let z=$[J];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Jt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(z){ne.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ne.copy(z))}function Pt(z){K.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function qt(z,gt){let j=c.get(gt);j===void 0&&(j=new WeakMap,c.set(gt,j));let ot=j.get(z);ot===void 0&&(ot=n.getUniformBlockIndex(gt,z.name),j.set(z,ot))}function ee(z,gt){let ot=c.get(gt).get(z);l.get(gt)!==ot&&(n.uniformBlockBinding(gt,ot,z.__bindingPointIndex),l.set(gt,ot))}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},J=null,$={},f={},h=new WeakMap,d=[],m=null,y=!1,g=null,p=null,x=null,v=null,_=null,E=null,b=null,A=new le(0,0,0),P=0,S=!1,M=null,I=null,G=null,k=null,H=null,ne.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Nt,bindFramebuffer:Zt,drawBuffers:Ht,useProgram:ce,setBlending:L,setMaterial:zt,setFlipSided:ut,setCullFace:Dt,setLineWidth:vt,setPolygonOffset:Gt,setScissorTest:Tt,activeTexture:R,bindTexture:w,unbindTexture:q,compressedTexImage2D:it,compressedTexImage3D:rt,texImage2D:At,texImage3D:Jt,updateUBOMapping:qt,uniformBlockBinding:ee,texStorage2D:he,texStorage3D:ht,texSubImage2D:tt,texSubImage3D:Ft,compressedTexSubImage2D:St,compressedTexSubImage3D:It,scissor:Kt,viewport:Pt,reset:_e}}function _d(n,t,e,i){let s=Ty(i);switch(e){case kd:return n*t;case Hd:return n*t;case Vd:return n*t*2;case Gd:return n*t/s.components*s.byteLength;case hu:return n*t/s.components*s.byteLength;case Wd:return n*t*2/s.components*s.byteLength;case uu:return n*t*2/s.components*s.byteLength;case zd:return n*t*3/s.components*s.byteLength;case Nn:return n*t*4/s.components*s.byteLength;case fu:return n*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uo:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jc:case jc:return Math.max(n,16)*Math.max(t,8)/4;case $c:case Kc:return Math.max(n,8)*Math.max(t,8)/2;case Qc:case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fo:case gh:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qd:case vh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _h:case yh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ty(n){switch(n){case Qn:case Fd:return{byteLength:1,components:1};case xa:case Od:case Gi:return{byteLength:2,components:1};case lu:case cu:return{byteLength:2,components:4};case Rs:case ou:case Bi:return{byteLength:4,components:1};case Bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ay(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return d?new OffscreenCanvas(R,w):zo("canvas")}function y(R,w,q){let it=1,rt=Tt(R);if((rt.width>q||rt.height>q)&&(it=q/Math.max(rt.width,rt.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let tt=Math.floor(it*rt.width),Ft=Math.floor(it*rt.height);f===void 0&&(f=m(tt,Ft));let St=w?m(tt,Ft):f;return St.width=tt,St.height=Ft,St.getContext("2d").drawImage(R,0,0,tt,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Ft+")."),St}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,w,q,it,rt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=w;if(w===n.RED&&(q===n.FLOAT&&(tt=n.R32F),q===n.HALF_FLOAT&&(tt=n.R16F),q===n.UNSIGNED_BYTE&&(tt=n.R8)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.R8UI),q===n.UNSIGNED_SHORT&&(tt=n.R16UI),q===n.UNSIGNED_INT&&(tt=n.R32UI),q===n.BYTE&&(tt=n.R8I),q===n.SHORT&&(tt=n.R16I),q===n.INT&&(tt=n.R32I)),w===n.RG&&(q===n.FLOAT&&(tt=n.RG32F),q===n.HALF_FLOAT&&(tt=n.RG16F),q===n.UNSIGNED_BYTE&&(tt=n.RG8)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RG8UI),q===n.UNSIGNED_SHORT&&(tt=n.RG16UI),q===n.UNSIGNED_INT&&(tt=n.RG32UI),q===n.BYTE&&(tt=n.RG8I),q===n.SHORT&&(tt=n.RG16I),q===n.INT&&(tt=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),q===n.UNSIGNED_INT&&(tt=n.RGB32UI),q===n.BYTE&&(tt=n.RGB8I),q===n.SHORT&&(tt=n.RGB16I),q===n.INT&&(tt=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),q===n.UNSIGNED_INT&&(tt=n.RGBA32UI),q===n.BYTE&&(tt=n.RGBA8I),q===n.SHORT&&(tt=n.RGBA16I),q===n.INT&&(tt=n.RGBA32I)),w===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),w===n.RGBA){let Ft=rt?pl:me.getTransfer(it);q===n.FLOAT&&(tt=n.RGBA32F),q===n.HALF_FLOAT&&(tt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(tt=Ft===Ie?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(R,w){let q;return R?w===null||w===Rs||w===br?q=n.DEPTH24_STENCIL8:w===Bi?q=n.DEPTH32F_STENCIL8:w===xa&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Rs||w===br?q=n.DEPTH_COMPONENT24:w===Bi?q=n.DEPTH_COMPONENT32F:w===xa&&(q=n.DEPTH_COMPONENT16),q}function E(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==jn&&R.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function b(R){let w=R.target;w.removeEventListener("dispose",b),P(w),w.isVideoTexture&&u.delete(w)}function A(R){let w=R.target;w.removeEventListener("dispose",A),M(w)}function P(R){let w=i.get(R);if(w.__webglInit===void 0)return;let q=R.source,it=h.get(q);if(it){let rt=it[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(R),Object.keys(it).length===0&&h.delete(q)}i.remove(R)}function S(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let q=R.source,it=h.get(q);delete it[w.__cacheKey],a.memory.textures--}function M(R){let w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let rt=0;rt<w.__webglFramebuffer[it].length;rt++)n.deleteFramebuffer(w.__webglFramebuffer[it][rt]);else n.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)n.deleteFramebuffer(w.__webglFramebuffer[it]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let q=R.textures;for(let it=0,rt=q.length;it<rt;it++){let tt=i.get(q[it]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),a.memory.textures--),i.remove(q[it])}i.remove(R)}let I=0;function G(){I=0}function k(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function H(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Q(R,w){let q=i.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let it=R.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(q,R,w);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function V(R,w){let q=i.get(R);if(R.version>0&&q.__version!==R.version){K(q,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function F(R,w){let q=i.get(R);if(R.version>0&&q.__version!==R.version){K(q,R,w);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function O(R,w){let q=i.get(R);if(R.version>0&&q.__version!==R.version){lt(q,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}let J={[bi]:n.REPEAT,[As]:n.CLAMP_TO_EDGE,[ga]:n.MIRRORED_REPEAT},$={[jn]:n.NEAREST,[T0]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},xt={[I0]:n.NEVER,[F0]:n.ALWAYS,[P0]:n.LESS,[Yd]:n.LEQUAL,[L0]:n.EQUAL,[N0]:n.GEQUAL,[D0]:n.GREATER,[U0]:n.NOTEQUAL};function kt(R,w){if(w.type===Bi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===sc||w.magFilter===so||w.magFilter===pi||w.minFilter===fn||w.minFilter===sc||w.minFilter===so||w.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,J[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,J[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,J[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,$[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,xt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jn||w.minFilter!==so&&w.minFilter!==pi||w.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ne(R,w){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",b));let it=w.source,rt=h.get(it);rt===void 0&&(rt={},h.set(it,rt));let tt=H(w);if(tt!==R.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),rt[tt].usedTimes++;let Ft=rt[R.__cacheKey];Ft!==void 0&&(rt[R.__cacheKey].usedTimes--,Ft.usedTimes===0&&S(w)),R.__cacheKey=tt,R.__webglTexture=rt[tt].texture}return q}function K(R,w,q){let it=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=n.TEXTURE_3D);let rt=ne(R,w),tt=w.source;e.bindTexture(it,R.__webglTexture,n.TEXTURE0+q);let Ft=i.get(tt);if(tt.version!==Ft.__version||rt===!0){e.activeTexture(n.TEXTURE0+q);let St=me.getPrimaries(me.workingColorSpace),It=w.colorSpace===rs?null:me.getPrimaries(w.colorSpace),he=w.colorSpace===rs||St===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let ht=y(w.image,!1,s.maxTextureSize);ht=Gt(w,ht);let At=r.convert(w.format,w.colorSpace),Jt=r.convert(w.type),Kt=v(w.internalFormat,At,Jt,w.colorSpace,w.isVideoTexture);kt(it,w);let Pt,qt=w.mipmaps,ee=w.isVideoTexture!==!0,_e=Ft.__version===void 0||rt===!0,z=tt.dataReady,gt=E(w,ht);if(w.isDepthTexture)Kt=_(w.format===Sr,w.type),_e&&(ee?e.texStorage2D(n.TEXTURE_2D,1,Kt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Kt,ht.width,ht.height,0,At,Jt,null));else if(w.isDataTexture)if(qt.length>0){ee&&_e&&e.texStorage2D(n.TEXTURE_2D,gt,Kt,qt[0].width,qt[0].height);for(let j=0,ot=qt.length;j<ot;j++)Pt=qt[j],ee?z&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Pt.width,Pt.height,At,Jt,Pt.data):e.texImage2D(n.TEXTURE_2D,j,Kt,Pt.width,Pt.height,0,At,Jt,Pt.data);w.generateMipmaps=!1}else ee?(_e&&e.texStorage2D(n.TEXTURE_2D,gt,Kt,ht.width,ht.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,At,Jt,ht.data)):e.texImage2D(n.TEXTURE_2D,0,Kt,ht.width,ht.height,0,At,Jt,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ee&&_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Kt,qt[0].width,qt[0].height,ht.depth);for(let j=0,ot=qt.length;j<ot;j++)if(Pt=qt[j],w.format!==Nn)if(At!==null)if(ee){if(z)if(w.layerUpdates.size>0){let ct=_d(Pt.width,Pt.height,w.format,w.type);for(let _t of w.layerUpdates){let Lt=Pt.data.subarray(_t*ct/Pt.data.BYTES_PER_ELEMENT,(_t+1)*ct/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,_t,Pt.width,Pt.height,1,At,Lt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Pt.width,Pt.height,ht.depth,At,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Kt,Pt.width,Pt.height,ht.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Pt.width,Pt.height,ht.depth,At,Jt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,Kt,Pt.width,Pt.height,ht.depth,0,At,Jt,Pt.data)}else{ee&&_e&&e.texStorage2D(n.TEXTURE_2D,gt,Kt,qt[0].width,qt[0].height);for(let j=0,ot=qt.length;j<ot;j++)Pt=qt[j],w.format!==Nn?At!==null?ee?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Pt.width,Pt.height,At,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,Kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?z&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Pt.width,Pt.height,At,Jt,Pt.data):e.texImage2D(n.TEXTURE_2D,j,Kt,Pt.width,Pt.height,0,At,Jt,Pt.data)}else if(w.isDataArrayTexture)if(ee){if(_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Kt,ht.width,ht.height,ht.depth),z)if(w.layerUpdates.size>0){let j=_d(ht.width,ht.height,w.format,w.type);for(let ot of w.layerUpdates){let ct=ht.data.subarray(ot*j/ht.data.BYTES_PER_ELEMENT,(ot+1)*j/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ht.width,ht.height,1,At,Jt,ct)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,At,Jt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Kt,ht.width,ht.height,ht.depth,0,At,Jt,ht.data);else if(w.isData3DTexture)ee?(_e&&e.texStorage3D(n.TEXTURE_3D,gt,Kt,ht.width,ht.height,ht.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,At,Jt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Kt,ht.width,ht.height,ht.depth,0,At,Jt,ht.data);else if(w.isFramebufferTexture){if(_e)if(ee)e.texStorage2D(n.TEXTURE_2D,gt,Kt,ht.width,ht.height);else{let j=ht.width,ot=ht.height;for(let ct=0;ct<gt;ct++)e.texImage2D(n.TEXTURE_2D,ct,Kt,j,ot,0,At,Jt,null),j>>=1,ot>>=1}}else if(qt.length>0){if(ee&&_e){let j=Tt(qt[0]);e.texStorage2D(n.TEXTURE_2D,gt,Kt,j.width,j.height)}for(let j=0,ot=qt.length;j<ot;j++)Pt=qt[j],ee?z&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,At,Jt,Pt):e.texImage2D(n.TEXTURE_2D,j,Kt,At,Jt,Pt);w.generateMipmaps=!1}else if(ee){if(_e){let j=Tt(ht);e.texStorage2D(n.TEXTURE_2D,gt,Kt,j.width,j.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Jt,ht)}else e.texImage2D(n.TEXTURE_2D,0,Kt,At,Jt,ht);g(w)&&p(it),Ft.__version=tt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function lt(R,w,q){if(w.image.length!==6)return;let it=ne(R,w),rt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let tt=i.get(rt);if(rt.version!==tt.__version||it===!0){e.activeTexture(n.TEXTURE0+q);let Ft=me.getPrimaries(me.workingColorSpace),St=w.colorSpace===rs?null:me.getPrimaries(w.colorSpace),It=w.colorSpace===rs||Ft===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let he=w.isCompressedTexture||w.image[0].isCompressedTexture,ht=w.image[0]&&w.image[0].isDataTexture,At=[];for(let ot=0;ot<6;ot++)!he&&!ht?At[ot]=y(w.image[ot],!0,s.maxCubemapSize):At[ot]=ht?w.image[ot].image:w.image[ot],At[ot]=Gt(w,At[ot]);let Jt=At[0],Kt=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),qt=v(w.internalFormat,Kt,Pt,w.colorSpace),ee=w.isVideoTexture!==!0,_e=tt.__version===void 0||it===!0,z=rt.dataReady,gt=E(w,Jt);kt(n.TEXTURE_CUBE_MAP,w);let j;if(he){ee&&_e&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,qt,Jt.width,Jt.height);for(let ot=0;ot<6;ot++){j=At[ot].mipmaps;for(let ct=0;ct<j.length;ct++){let _t=j[ct];w.format!==Nn?Kt!==null?ee?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct,0,0,_t.width,_t.height,Kt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct,qt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct,0,0,_t.width,_t.height,Kt,Pt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct,qt,_t.width,_t.height,0,Kt,Pt,_t.data)}}}else{if(j=w.mipmaps,ee&&_e){j.length>0&&gt++;let ot=Tt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,qt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ht){ee?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,At[ot].width,At[ot].height,Kt,Pt,At[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,At[ot].width,At[ot].height,0,Kt,Pt,At[ot].data);for(let ct=0;ct<j.length;ct++){let Lt=j[ct].image[ot].image;ee?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct+1,0,0,Lt.width,Lt.height,Kt,Pt,Lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct+1,qt,Lt.width,Lt.height,0,Kt,Pt,Lt.data)}}else{ee?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Kt,Pt,At[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,Kt,Pt,At[ot]);for(let ct=0;ct<j.length;ct++){let _t=j[ct];ee?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct+1,0,0,Kt,Pt,_t.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct+1,qt,Kt,Pt,_t.image[ot])}}}g(w)&&p(n.TEXTURE_CUBE_MAP),tt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function yt(R,w,q,it,rt,tt){let Ft=r.convert(q.format,q.colorSpace),St=r.convert(q.type),It=v(q.internalFormat,Ft,St,q.colorSpace),he=i.get(w),ht=i.get(q);if(ht.__renderTarget=w,!he.__hasExternalTextures){let At=Math.max(1,w.width>>tt),Jt=Math.max(1,w.height>>tt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,It,At,Jt,w.depth,0,Ft,St,null):e.texImage2D(rt,tt,It,At,Jt,0,Ft,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Dt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,rt,ht.__webglTexture,0,ut(w)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,rt,ht.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(R,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let it=w.depthTexture,rt=it&&it.isDepthTexture?it.type:null,tt=_(w.stencilBuffer,rt),Ft=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=ut(w);Dt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,tt,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,tt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,tt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ft,n.RENDERBUFFER,R)}else{let it=w.textures;for(let rt=0;rt<it.length;rt++){let tt=it[rt],Ft=r.convert(tt.format,tt.colorSpace),St=r.convert(tt.type),It=v(tt.internalFormat,Ft,St,tt.colorSpace),he=ut(w);q&&Dt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,It,w.width,w.height):Dt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,It,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,It,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=i.get(w.depthTexture);it.__renderTarget=w,(!it.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Q(w.depthTexture,0);let rt=it.__webglTexture,tt=ut(w);if(w.depthTexture.format===gr)Dt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(w.depthTexture.format===Sr)Dt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Zt(R){let w=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",rt)};it.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=it}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Nt(w.__webglFramebuffer,R)}else if(q){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=n.createRenderbuffer(),mt(w.__webglDepthbuffer[it],R,!1);else{let rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),mt(w.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(R,w,q){let it=i.get(R);w!==void 0&&yt(it.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Zt(R)}function ce(R){let w=R.texture,q=i.get(R),it=i.get(w);R.addEventListener("dispose",A);let rt=R.textures,tt=R.isWebGLCubeRenderTarget===!0,Ft=rt.length>1;if(Ft||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=w.version,a.memory.textures++),tt){q.__webglFramebuffer=[];for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[St]=[];for(let It=0;It<w.mipmaps.length;It++)q.__webglFramebuffer[St][It]=n.createFramebuffer()}else q.__webglFramebuffer[St]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let St=0;St<w.mipmaps.length;St++)q.__webglFramebuffer[St]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ft)for(let St=0,It=rt.length;St<It;St++){let he=i.get(rt[St]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Dt(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let St=0;St<rt.length;St++){let It=rt[St];q.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[St]);let he=r.convert(It.format,It.colorSpace),ht=r.convert(It.type),At=v(It.internalFormat,he,ht,It.colorSpace,R.isXRRenderTarget===!0),Jt=ut(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,q.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),kt(n.TEXTURE_CUBE_MAP,w);for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)yt(q.__webglFramebuffer[St][It],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,It);else yt(q.__webglFramebuffer[St],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let St=0,It=rt.length;St<It;St++){let he=rt[St],ht=i.get(he);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),kt(n.TEXTURE_2D,he),yt(q.__webglFramebuffer,R,he,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),g(he)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(St=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,it.__webglTexture),kt(St,w),w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)yt(q.__webglFramebuffer[It],R,w,n.COLOR_ATTACHMENT0,St,It);else yt(q.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,St,0);g(w)&&p(St),e.unbindTexture()}R.depthBuffer&&Zt(R)}function st(R){let w=R.textures;for(let q=0,it=w.length;q<it;q++){let rt=w[q];if(g(rt)){let tt=x(R),Ft=i.get(rt).__webglTexture;e.bindTexture(tt,Ft),p(tt),e.unbindTexture()}}}let dt=[],L=[];function zt(R){if(R.samples>0){if(Dt(R)===!1){let w=R.textures,q=R.width,it=R.height,rt=n.COLOR_BUFFER_BIT,tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ft=i.get(R),St=w.length>1;if(St)for(let It=0;It<w.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let It=0;It<w.length;It++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[It]);let he=i.get(w[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,q,it,0,0,q,it,rt,n.NEAREST),l===!0&&(dt.length=0,L.length=0,dt.push(n.COLOR_ATTACHMENT0+It),R.depthBuffer&&R.resolveDepthBuffer===!1&&(dt.push(tt),L.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let It=0;It<w.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Ft.__webglColorRenderbuffer[It]);let he=i.get(w[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,he,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ut(R){return Math.min(s.maxSamples,R.samples)}function Dt(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function vt(R){let w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Gt(R,w){let q=R.colorSpace,it=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Dr&&q!==rs&&(me.getTransfer(q)===Ie?(it!==Nn||rt!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=Q,this.setTexture2DArray=V,this.setTexture3D=F,this.setTextureCube=O,this.rebindTextures=Ht,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Dt}function Ry(n,t){function e(i,s=rs){let r,a=me.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===lu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fd)return n.BYTE;if(i===Od)return n.SHORT;if(i===xa)return n.UNSIGNED_SHORT;if(i===ou)return n.INT;if(i===Rs)return n.UNSIGNED_INT;if(i===Bi)return n.FLOAT;if(i===Gi)return n.HALF_FLOAT;if(i===kd)return n.ALPHA;if(i===zd)return n.RGB;if(i===Nn)return n.RGBA;if(i===Hd)return n.LUMINANCE;if(i===Vd)return n.LUMINANCE_ALPHA;if(i===gr)return n.DEPTH_COMPONENT;if(i===Sr)return n.DEPTH_STENCIL;if(i===Gd)return n.RED;if(i===hu)return n.RED_INTEGER;if(i===Wd)return n.RG;if(i===uu)return n.RG_INTEGER;if(i===fu)return n.RGBA_INTEGER;if(i===Lo||i===Do||i===Uo||i===No)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$c||i===Jc||i===Kc||i===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qc||i===th||i===eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qc||i===th)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===gh||i===xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fo)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qd||i===vh||i===_h||i===yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Fh=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},be=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cy={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ke({vertexShader:Iy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends cs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,y=new Oh,g=e.getContextAttributes(),p=null,x=null,v=[],_=[],E=new at,b=null,A=new Tn;A.viewport=new xe;let P=new Tn;P.viewport=new xe;let S=[A,P],M=new Fh,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=v[K];return lt===void 0&&(lt=new ua,v[K]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=v[K];return lt===void 0&&(lt=new ua,v[K]=lt),lt.getGripSpace()},this.getHand=function(K){let lt=v[K];return lt===void 0&&(lt=new ua,v[K]=lt),lt.getHandSpace()};function k(K){let lt=_.indexOf(K.inputSource);if(lt===-1)return;let yt=v[lt];yt!==void 0&&(yt.update(K.inputSource,K.frame,c||a),yt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<v.length;K++){let lt=_[K];lt!==null&&(_[K]=null,v[K].disconnect(lt))}I=null,G=null,y.reset(),t.setRenderTarget(p),d=null,h=null,f=null,s=null,x=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let lt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ti(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let lt=null,yt=null,mt=null;g.depth&&(mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=g.stencil?Sr:gr,yt=g.stencil?br:Rs);let Nt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(Nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new ti(h.textureWidth,h.textureHeight,{format:Nn,type:Qn,depthTexture:new Yo(h.textureWidth,h.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Q(K){for(let lt=0;lt<K.removed.length;lt++){let yt=K.removed[lt],mt=_.indexOf(yt);mt>=0&&(_[mt]=null,v[mt].disconnect(yt))}for(let lt=0;lt<K.added.length;lt++){let yt=K.added[lt],mt=_.indexOf(yt);if(mt===-1){for(let Zt=0;Zt<v.length;Zt++)if(Zt>=_.length){_.push(yt),mt=Zt;break}else if(_[Zt]===null){_[Zt]=yt,mt=Zt;break}if(mt===-1)break}let Nt=v[mt];Nt&&Nt.connect(yt)}}let V=new D,F=new D;function O(K,lt,yt){V.setFromMatrixPosition(lt.matrixWorld),F.setFromMatrixPosition(yt.matrixWorld);let mt=V.distanceTo(F),Nt=lt.projectionMatrix.elements,Zt=yt.projectionMatrix.elements,Ht=Nt[14]/(Nt[10]-1),ce=Nt[14]/(Nt[10]+1),st=(Nt[9]+1)/Nt[5],dt=(Nt[9]-1)/Nt[5],L=(Nt[8]-1)/Nt[0],zt=(Zt[8]+1)/Zt[0],ut=Ht*L,Dt=Ht*zt,vt=mt/(-L+zt),Gt=vt*-L;if(lt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Gt),K.translateZ(vt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Nt[10]===-1)K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Tt=Ht+vt,R=ce+vt,w=ut-Gt,q=Dt+(mt-Gt),it=st*ce/R*Tt,rt=dt*ce/R*Tt;K.projectionMatrix.makePerspective(w,q,it,rt,Tt,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,lt){lt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let lt=K.near,yt=K.far;y.texture!==null&&(y.depthNear>0&&(lt=y.depthNear),y.depthFar>0&&(yt=y.depthFar)),M.near=P.near=A.near=lt,M.far=P.far=A.far=yt,(I!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,G=M.far),A.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let mt=K.parent,Nt=M.cameras;J(M,mt);for(let Zt=0;Zt<Nt.length;Zt++)J(Nt[Zt],mt);Nt.length===2?O(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),$(K,M,mt)};function $(K,lt,yt){yt===null?K.matrix.copy(lt.matrixWorld):(K.matrix.copy(yt.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=bh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let xt=null;function kt(K,lt){if(u=lt.getViewerPose(c||a),m=lt,u!==null){let yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let mt=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,mt=!0);for(let Zt=0;Zt<yt.length;Zt++){let Ht=yt[Zt],ce=null;if(d!==null)ce=d.getViewport(Ht);else{let dt=f.getViewSubImage(h,Ht);ce=dt.viewport,Zt===0&&(t.setRenderTargetTextures(x,dt.colorTexture,h.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(x))}let st=S[Zt];st===void 0&&(st=new Tn,st.layers.enable(Zt),st.viewport=new xe,S[Zt]=st),st.matrix.fromArray(Ht.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Ht.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ce.x,ce.y,ce.width,ce.height),Zt===0&&(M.matrix.copy(st.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),mt===!0&&M.cameras.push(st)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Zt=f.getDepthInformation(yt[0]);Zt&&Zt.isValid&&Zt.texture&&y.init(t,Zt,s.renderState)}}for(let yt=0;yt<v.length;yt++){let mt=_[yt],Nt=v[yt];mt!==null&&Nt!==void 0&&Nt.update(mt,lt,c||a)}xt&&xt(K,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),m=null}let ne=new Kd;ne.setAnimationLoop(kt),this.setAnimationLoop=function(K){xt=K},this.dispose=function(){}}},bs=new Gn,Ly=new Se;function Dy(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Jd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),v=x.envMap,_=x.envMapRotation;v&&(g.envMap.value=v,bs.copy(_),bs.x*=-1,bs.y*=-1,bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(bs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let _=v.program;i.uniformBlockBinding(x,_)}function c(x,v){let _=s[x.id];_===void 0&&(m(x),_=u(x),s[x.id]=_,x.addEventListener("dispose",g));let E=v.program;i.updateUBOMapping(x,E);let b=t.render.frame;r[x.id]!==b&&(h(x),r[x.id]=b)}function u(x){let v=f();x.__bindingPointIndex=v;let _=n.createBuffer(),E=x.__size,b=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){let v=s[x.id],_=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,A=_.length;b<A;b++){let P=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,M=P.length;S<M;S++){let I=P[S];if(d(I,b,S,E)===!0){let G=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],H=0;for(let Q=0;Q<k.length;Q++){let V=k[Q],F=y(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,G+H,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,H),H+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,v,_,E){let b=x.value,A=v+"_"+_;if(E[A]===void 0)return typeof b=="number"||typeof b=="boolean"?E[A]=b:E[A]=b.clone(),!0;{let P=E[A];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return E[A]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function m(x){let v=x.uniforms,_=0,E=16;for(let A=0,P=v.length;A<P;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,I=S.length;M<I;M++){let G=S[M],k=Array.isArray(G.value)?G.value:[G.value];for(let H=0,Q=k.length;H<Q;H++){let V=k[H],F=y(V),O=_%E,J=O%F.boundary,$=O+J;_+=J,$!==0&&E-$<F.storage&&(_+=E-$),G.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=F.storage}}}let b=_%E;return b>0&&(_+=E-b),x.__size=_,x.__cache={},this}function y(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function g(x){let v=x.target;v.removeEventListener("dispose",g);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Zo=class{constructor(t={}){let{canvas:e=B0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,x=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Un,this.toneMapping=os,this.toneMappingExposure=1;let _=this,E=!1,b=0,A=0,P=null,S=-1,M=null,I=new xe,G=new xe,k=null,H=new le(0),Q=0,V=e.width,F=e.height,O=1,J=null,$=null,xt=new xe(0,0,V,F),kt=new xe(0,0,V,F),ne=!1,K=new Ma,lt=!1,yt=!1,mt=new Se,Nt=new Se,Zt=new D,Ht=new xe,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function dt(){return P===null?O:1}let L=i;function zt(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){let B="webgl2";if(L=zt(B,T),L===null)throw zt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ut,Dt,vt,Gt,Tt,R,w,q,it,rt,tt,Ft,St,It,he,ht,At,Jt,Kt,Pt,qt,ee,_e,z;function gt(){ut=new Jv(L),ut.init(),ee=new Ry(L,ut),Dt=new Wv(L,ut,t,ee),vt=new Ey(L,ut),Dt.reverseDepthBuffer&&h&&vt.buffers.depth.setReversed(!0),Gt=new Qv(L),Tt=new fy,R=new Ay(L,ut,vt,Tt,Dt,ee,Gt),w=new Xv(_),q=new $v(_),it=new ag(L),_e=new Vv(L,it),rt=new Kv(L,it,Gt,_e),tt=new e_(L,rt,it,Gt),Kt=new t_(L,Dt,R),ht=new qv(Tt),Ft=new uy(_,w,q,ut,Dt,_e,ht),St=new Dy(_,Tt),It=new py,he=new yy(ut),Jt=new Hv(_,w,q,vt,tt,d,l),At=new Sy(_,tt,Dt),z=new Uy(L,Gt,Dt,vt),Pt=new Gv(L,ut,Gt),qt=new jv(L,ut,Gt),Gt.programs=Ft.programs,_.capabilities=Dt,_.extensions=ut,_.properties=Tt,_.renderLists=It,_.shadowMap=At,_.state=vt,_.info=Gt}gt();let j=new Bh(_,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(V,F,!1))},this.getSize=function(T){return T.set(V,F)},this.setSize=function(T,B,X=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,F=B,e.width=Math.floor(T*O),e.height=Math.floor(B*O),X===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(V*O,F*O).floor()},this.setDrawingBufferSize=function(T,B,X){V=T,F=B,O=X,e.width=Math.floor(T*X),e.height=Math.floor(B*X),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(xt)},this.setViewport=function(T,B,X,W){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,B,X,W),vt.viewport(I.copy(xt).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(kt)},this.setScissor=function(T,B,X,W){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,B,X,W),vt.scissor(G.copy(kt).multiplyScalar(O).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(T){vt.setScissorTest(ne=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(T=!0,B=!0,X=!0){let W=0;if(T){let N=!1;if(P!==null){let ft=P.texture.format;N=ft===fu||ft===uu||ft===hu}if(N){let ft=P.texture.type,Mt=ft===Qn||ft===Rs||ft===xa||ft===br||ft===lu||ft===cu,Bt=Jt.getClearColor(),Ut=Jt.getClearAlpha(),Xt=Bt.r,se=Bt.g,Ot=Bt.b;Mt?(m[0]=Xt,m[1]=se,m[2]=Ot,m[3]=Ut,L.clearBufferuiv(L.COLOR,0,m)):(y[0]=Xt,y[1]=se,y[2]=Ot,y[3]=Ut,L.clearBufferiv(L.COLOR,0,y))}else W|=L.COLOR_BUFFER_BIT}B&&(W|=L.DEPTH_BUFFER_BIT),X&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),It.dispose(),he.dispose(),Tt.dispose(),w.dispose(),q.dispose(),tt.dispose(),_e.dispose(),z.dispose(),Ft.dispose(),j.dispose(),j.removeEventListener("sessionstart",Pn),j.removeEventListener("sessionend",Ti),li.stop()};function ot(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Gt.autoReset,B=At.enabled,X=At.autoUpdate,W=At.needsUpdate,N=At.type;gt(),Gt.autoReset=T,At.enabled=B,At.autoUpdate=X,At.needsUpdate=W,At.type=N}function _t(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Lt(T){let B=T.target;B.removeEventListener("dispose",Lt),Fe(B)}function Fe(T){Ce(T),Tt.remove(T)}function Ce(T){let B=Tt.get(T).programs;B!==void 0&&(B.forEach(function(X){Ft.releaseProgram(X)}),T.isShaderMaterial&&Ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,X,W,N,ft){B===null&&(B=ce);let Mt=N.isMesh&&N.matrixWorld.determinant()<0,Bt=Ai(T,B,X,W,N);vt.setMaterial(W,Mt);let Ut=X.index,Xt=1;if(W.wireframe===!0){if(Ut=rt.getWireframeAttribute(X),Ut===void 0)return;Xt=2}let se=X.drawRange,Ot=X.attributes.position,oe=se.start*Xt,ue=(se.start+se.count)*Xt;ft!==null&&(oe=Math.max(oe,ft.start*Xt),ue=Math.min(ue,(ft.start+ft.count)*Xt)),Ut!==null?(oe=Math.max(oe,0),ue=Math.min(ue,Ut.count)):Ot!=null&&(oe=Math.max(oe,0),ue=Math.min(ue,Ot.count));let ge=ue-oe;if(ge<0||ge===1/0)return;_e.setup(N,W,Bt,X,Ut);let en,pe=Pt;if(Ut!==null&&(en=it.get(Ut),pe=qt,pe.setIndex(en)),N.isMesh)W.wireframe===!0?(vt.setLineWidth(W.wireframeLinewidth*dt()),pe.setMode(L.LINES)):pe.setMode(L.TRIANGLES);else if(N.isLine){let Vt=W.linewidth;Vt===void 0&&(Vt=1),vt.setLineWidth(Vt*dt()),N.isLineSegments?pe.setMode(L.LINES):N.isLineLoop?pe.setMode(L.LINE_LOOP):pe.setMode(L.LINE_STRIP)}else N.isPoints?pe.setMode(L.POINTS):N.isSprite&&pe.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)pe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))pe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Vt=N._multiDrawStarts,si=N._multiDrawCounts,fe=N._multiDrawCount,bn=Ut?it.get(Ut).bytesPerElement:1,ci=Tt.get(W).currentProgram.getUniforms();for(let Z=0;Z<fe;Z++)ci.setValue(L,"_gl_DrawID",Z),pe.render(Vt[Z]/bn,si[Z])}else if(N.isInstancedMesh)pe.renderInstances(oe,ge,N.count);else if(X.isInstancedBufferGeometry){let Vt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,si=Math.min(X.instanceCount,Vt);pe.renderInstances(oe,ge,si)}else pe.render(oe,ge)};function Wt(T,B,X){T.transparent===!0&&T.side===Ze&&T.forceSinglePass===!1?(T.side=Vn,T.needsUpdate=!0,ie(T,B,X),T.side=ls,T.needsUpdate=!0,ie(T,B,X),T.side=Ze):ie(T,B,X)}this.compile=function(T,B,X=null){X===null&&(X=T),p=he.get(X),p.init(B),v.push(p),X.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),T!==X&&T.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let W=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ft=N.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let Bt=ft[Mt];Wt(Bt,X,N),W.add(Bt)}else Wt(ft,X,N),W.add(ft)}),v.pop(),p=null,W},this.compileAsync=function(T,B,X=null){let W=this.compile(T,B,X);return new Promise(N=>{function ft(){if(W.forEach(function(Mt){Tt.get(Mt).currentProgram.isReady()&&W.delete(Mt)}),W.size===0){N(T);return}setTimeout(ft,10)}ut.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Zn=null;function Mn(T){Zn&&Zn(T)}function Pn(){li.stop()}function Ti(){li.start()}let li=new Kd;li.setAnimationLoop(Mn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(T){Zn=T,j.setAnimationLoop(T),T===null?li.stop():li.start()},j.addEventListener("sessionstart",Pn),j.addEventListener("sessionend",Ti),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(B),B=j.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,B,P),p=he.get(T,v.length),p.init(B),v.push(p),Nt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(Nt),yt=this.localClippingEnabled,lt=ht.init(this.clippingPlanes,yt),g=It.get(T,x.length),g.init(),x.push(g),j.enabled===!0&&j.isPresenting===!0){let ft=_.xr.getDepthSensingMesh();ft!==null&&qs(ft,B,-1/0,_.sortObjects)}qs(T,B,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(J,$),st=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,st&&Jt.addToRenderList(g,T),this.info.render.frame++,lt===!0&&ht.beginShadows();let X=p.state.shadowsArray;At.render(X,T,B),lt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,N=g.transmissive;if(p.setupLights(),B.isArrayCamera){let ft=B.cameras;if(N.length>0)for(let Mt=0,Bt=ft.length;Mt<Bt;Mt++){let Ut=ft[Mt];jr(W,N,T,Ut)}st&&Jt.render(T);for(let Mt=0,Bt=ft.length;Mt<Bt;Mt++){let Ut=ft[Mt];$i(g,T,Ut,Ut.viewport)}}else N.length>0&&jr(W,N,T,B),st&&Jt.render(T),$i(g,T,B);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(_,T,B),_e.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],lt===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function qs(T,B,X,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){W&&Ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Nt);let Mt=tt.update(T),Bt=T.material;Bt.visible&&g.push(T,Mt,Bt,X,Ht.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let Mt=tt.update(T),Bt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ht.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ht.copy(Mt.boundingSphere.center)),Ht.applyMatrix4(T.matrixWorld).applyMatrix4(Nt)),Array.isArray(Bt)){let Ut=Mt.groups;for(let Xt=0,se=Ut.length;Xt<se;Xt++){let Ot=Ut[Xt],oe=Bt[Ot.materialIndex];oe&&oe.visible&&g.push(T,Mt,oe,X,Ht.z,Ot)}}else Bt.visible&&g.push(T,Mt,Bt,X,Ht.z,null)}}let ft=T.children;for(let Mt=0,Bt=ft.length;Mt<Bt;Mt++)qs(ft[Mt],B,X,W)}function $i(T,B,X,W){let N=T.opaque,ft=T.transmissive,Mt=T.transparent;p.setupLightsView(X),lt===!0&&ht.setGlobalState(_.clippingPlanes,X),W&&vt.viewport(I.copy(W)),N.length>0&&Xs(N,B,X),ft.length>0&&Xs(ft,B,X),Mt.length>0&&Xs(Mt,B,X),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function jr(T,B,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ti(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Gi:Qn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let ft=p.state.transmissionRenderTarget[W.id],Mt=W.viewport||I;ft.setSize(Mt.z,Mt.w);let Bt=_.getRenderTarget();_.setRenderTarget(ft),_.getClearColor(H),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),st&&Jt.render(X);let Ut=_.toneMapping;_.toneMapping=os;let Xt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),lt===!0&&ht.setGlobalState(_.clippingPlanes,W),Xs(T,X,W),R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft),ut.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Ot=0,oe=B.length;Ot<oe;Ot++){let ue=B[Ot],ge=ue.object,en=ue.geometry,pe=ue.material,Vt=ue.group;if(pe.side===Ze&&ge.layers.test(W.layers)){let si=pe.side;pe.side=Vn,pe.needsUpdate=!0,Xe(ge,X,W,en,pe,Vt),pe.side=si,pe.needsUpdate=!0,se=!0}}se===!0&&(R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft))}_.setRenderTarget(Bt),_.setClearColor(H,Q),Xt!==void 0&&(W.viewport=Xt),_.toneMapping=Ut}function Xs(T,B,X){let W=B.isScene===!0?B.overrideMaterial:null;for(let N=0,ft=T.length;N<ft;N++){let Mt=T[N],Bt=Mt.object,Ut=Mt.geometry,Xt=W===null?Mt.material:W,se=Mt.group;Bt.layers.test(X.layers)&&Xe(Bt,B,X,Ut,Xt,se)}}function Xe(T,B,X,W,N,ft){T.onBeforeRender(_,B,X,W,N,ft),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(_,B,X,W,T,ft),N.transparent===!0&&N.side===Ze&&N.forceSinglePass===!1?(N.side=Vn,N.needsUpdate=!0,_.renderBufferDirect(X,B,W,N,T,ft),N.side=ls,N.needsUpdate=!0,_.renderBufferDirect(X,B,W,N,T,ft),N.side=Ze):_.renderBufferDirect(X,B,W,N,T,ft),T.onAfterRender(_,B,X,W,N,ft)}function ie(T,B,X){B.isScene!==!0&&(B=ce);let W=Tt.get(T),N=p.state.lights,ft=p.state.shadowsArray,Mt=N.state.version,Bt=Ft.getParameters(T,N.state,ft,B,X),Ut=Ft.getProgramCacheKey(Bt),Xt=W.programs;W.environment=T.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(T.isMeshStandardMaterial?q:w).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",Lt),Xt=new Map,W.programs=Xt);let se=Xt.get(Ut);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===Mt)return Qe(T,Bt),se}else Bt.uniforms=Ft.getUniforms(T),T.onBeforeCompile(Bt,_),se=Ft.acquireProgram(Bt,Ut),Xt.set(Ut,se),W.uniforms=Bt.uniforms;let Ot=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=ht.uniform),Qe(T,Bt),W.needsLights=tn(T),W.lightsStateVersion=Mt,W.needsLights&&(Ot.ambientLightColor.value=N.state.ambient,Ot.lightProbe.value=N.state.probe,Ot.directionalLights.value=N.state.directional,Ot.directionalLightShadows.value=N.state.directionalShadow,Ot.spotLights.value=N.state.spot,Ot.spotLightShadows.value=N.state.spotShadow,Ot.rectAreaLights.value=N.state.rectArea,Ot.ltc_1.value=N.state.rectAreaLTC1,Ot.ltc_2.value=N.state.rectAreaLTC2,Ot.pointLights.value=N.state.point,Ot.pointLightShadows.value=N.state.pointShadow,Ot.hemisphereLights.value=N.state.hemi,Ot.directionalShadowMap.value=N.state.directionalShadowMap,Ot.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ot.spotShadowMap.value=N.state.spotShadowMap,Ot.spotLightMatrix.value=N.state.spotLightMatrix,Ot.spotLightMap.value=N.state.spotLightMap,Ot.pointShadowMap.value=N.state.pointShadowMap,Ot.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=se,W.uniformsList=null,se}function Ve(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=vr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Qe(T,B){let X=Tt.get(T);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Ai(T,B,X,W,N){B.isScene!==!0&&(B=ce),R.resetTextureUnits();let ft=B.fog,Mt=W.isMeshStandardMaterial?B.environment:null,Bt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Dr,Ut=(W.isMeshStandardMaterial?q:w).get(W.envMap||Mt),Xt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,se=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,ue=!!X.morphAttributes.color,ge=os;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ge=_.toneMapping);let en=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pe=en!==void 0?en.length:0,Vt=Tt.get(W),si=p.state.lights;if(lt===!0&&(yt===!0||T!==M)){let Sn=T===M&&W.id===S;ht.setState(W,T,Sn)}let fe=!1;W.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==si.state.version||Vt.outputColorSpace!==Bt||N.isBatchedMesh&&Vt.batching===!1||!N.isBatchedMesh&&Vt.batching===!0||N.isBatchedMesh&&Vt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Vt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Vt.instancing===!1||!N.isInstancedMesh&&Vt.instancing===!0||N.isSkinnedMesh&&Vt.skinning===!1||!N.isSkinnedMesh&&Vt.skinning===!0||N.isInstancedMesh&&Vt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Vt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Vt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Vt.instancingMorph===!1&&N.morphTexture!==null||Vt.envMap!==Ut||W.fog===!0&&Vt.fog!==ft||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ht.numPlanes||Vt.numIntersection!==ht.numIntersection)||Vt.vertexAlphas!==Xt||Vt.vertexTangents!==se||Vt.morphTargets!==Ot||Vt.morphNormals!==oe||Vt.morphColors!==ue||Vt.toneMapping!==ge||Vt.morphTargetsCount!==pe)&&(fe=!0):(fe=!0,Vt.__version=W.version);let bn=Vt.currentProgram;fe===!0&&(bn=ie(W,B,N));let ci=!1,Z=!1,ye=!1,Yt=bn.getUniforms(),pn=Vt.uniforms;if(vt.useProgram(bn.program)&&(ci=!0,Z=!0,ye=!0),W.id!==S&&(S=W.id,Z=!0),ci||M!==T){vt.buffers.depth.getReversed()?(mt.copy(T.projectionMatrix),z0(mt),H0(mt),Yt.setValue(L,"projectionMatrix",mt)):Yt.setValue(L,"projectionMatrix",T.projectionMatrix),Yt.setValue(L,"viewMatrix",T.matrixWorldInverse);let yi=Yt.map.cameraPosition;yi!==void 0&&yi.setValue(L,Zt.setFromMatrixPosition(T.matrixWorld)),Dt.logarithmicDepthBuffer&&Yt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Yt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Z=!0,ye=!0)}if(N.isSkinnedMesh){Yt.setOptional(L,N,"bindMatrix"),Yt.setOptional(L,N,"bindMatrixInverse");let Sn=N.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Yt.setValue(L,"boneTexture",Sn.boneTexture,R))}N.isBatchedMesh&&(Yt.setOptional(L,N,"batchingTexture"),Yt.setValue(L,"batchingTexture",N._matricesTexture,R),Yt.setOptional(L,N,"batchingIdTexture"),Yt.setValue(L,"batchingIdTexture",N._indirectTexture,R),Yt.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&Yt.setValue(L,"batchingColorTexture",N._colorsTexture,R));let Ri=X.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&Kt.update(N,X,bn),(Z||Vt.receiveShadow!==N.receiveShadow)&&(Vt.receiveShadow=N.receiveShadow,Yt.setValue(L,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(pn.envMap.value=Ut,pn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(pn.envMapIntensity.value=B.environmentIntensity),Z&&(Yt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Te(pn,ye),ft&&W.fog===!0&&St.refreshFogUniforms(pn,ft),St.refreshMaterialUniforms(pn,W,O,F,p.state.transmissionRenderTarget[T.id]),vr.upload(L,Ve(Vt),pn,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(vr.upload(L,Ve(Vt),pn,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Yt.setValue(L,"center",N.center),Yt.setValue(L,"modelViewMatrix",N.modelViewMatrix),Yt.setValue(L,"normalMatrix",N.normalMatrix),Yt.setValue(L,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Sn=W.uniformsGroups;for(let yi=0,zn=Sn.length;yi<zn;yi++){let Qr=Sn[yi];z.update(Qr,bn),z.bind(Qr,bn)}}return bn}function Te(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function tn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,B,X){Tt.get(T.texture).__webglTexture=B,Tt.get(T.depthTexture).__webglTexture=X;let W=Tt.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=X===void 0,W.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let X=Tt.get(T);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,X=0){P=T,b=B,A=X;let W=!0,N=null,ft=!1,Mt=!1;if(T){let Ut=Tt.get(T);if(Ut.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Ut.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ut.__hasExternalTextures)R.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ot=T.depthTexture;if(Ut.__boundDepthTexture!==Ot){if(Ot!==null&&Tt.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Mt=!0);let se=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(se[B])?N=se[B][X]:N=se[B],ft=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?N=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(se)?N=se[X]:N=se,I.copy(T.viewport),G.copy(T.scissor),k=T.scissorTest}else I.copy(xt).multiplyScalar(O).floor(),G.copy(kt).multiplyScalar(O).floor(),k=ne;if(vt.bindFramebuffer(L.FRAMEBUFFER,N)&&W&&vt.drawBuffers(T,N),vt.viewport(I),vt.scissor(G),vt.setScissorTest(k),ft){let Ut=Tt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ut.__webglTexture,X)}else if(Mt){let Ut=Tt.get(T.texture),Xt=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.__webglTexture,X||0,Xt)}S=-1},this.readRenderTargetPixels=function(T,B,X,W,N,ft,Mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Bt=Bt[Mt]),Bt){vt.bindFramebuffer(L.FRAMEBUFFER,Bt);try{let Ut=T.texture,Xt=Ut.format,se=Ut.type;if(!Dt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-W&&X>=0&&X<=T.height-N&&L.readPixels(B,X,W,N,ee.convert(Xt),ee.convert(se),ft)}finally{let Ut=P!==null?Tt.get(P).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,B,X,W,N,ft,Mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Bt=Bt[Mt]),Bt){let Ut=T.texture,Xt=Ut.format,se=Ut.type;if(!Dt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-W&&X>=0&&X<=T.height-N){vt.bindFramebuffer(L.FRAMEBUFFER,Bt);let Ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(B,X,W,N,ee.convert(Xt),ee.convert(se),0);let oe=P!==null?Tt.get(P).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,oe);let ue=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await k0(L,ue,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(Ot),L.deleteSync(ue),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,X=0){T.isTexture!==!0&&(ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let W=Math.pow(2,-X),N=Math.floor(T.image.width*W),ft=Math.floor(T.image.height*W),Mt=B!==null?B.x:0,Bt=B!==null?B.y:0;R.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Mt,Bt,N,ft),vt.unbindTexture()},this.copyTextureToTexture=function(T,B,X=null,W=null,N=0){T.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],B=arguments[2],N=arguments[3]||0,X=null);let ft,Mt,Bt,Ut,Xt,se,Ot,oe,ue,ge=T.isCompressedTexture?T.mipmaps[N]:T.image;X!==null?(ft=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Bt=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,Xt=X.min.y,se=X.isBox3?X.min.z:0):(ft=ge.width,Mt=ge.height,Bt=ge.depth||1,Ut=0,Xt=0,se=0),W!==null?(Ot=W.x,oe=W.y,ue=W.z):(Ot=0,oe=0,ue=0);let en=ee.convert(B.format),pe=ee.convert(B.type),Vt;B.isData3DTexture?(R.setTexture3D(B,0),Vt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Vt=L.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Vt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let si=L.getParameter(L.UNPACK_ROW_LENGTH),fe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),bn=L.getParameter(L.UNPACK_SKIP_PIXELS),ci=L.getParameter(L.UNPACK_SKIP_ROWS),Z=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ut),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,se);let ye=T.isDataArrayTexture||T.isData3DTexture,Yt=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let pn=Tt.get(T),Ri=Tt.get(B),Sn=Tt.get(pn.__renderTarget),yi=Tt.get(Ri.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Sn.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let zn=0;zn<Bt;zn++)ye&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,N,se+zn),T.isDepthTexture?(Yt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(B).__webglTexture,N,ue+zn),L.blitFramebuffer(Ut,Xt,ft,Mt,Ot,oe,ft,Mt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Yt?L.copyTexSubImage3D(Vt,N,Ot,oe,ue+zn,Ut,Xt,ft,Mt):L.copyTexSubImage2D(Vt,N,Ot,oe,ue+zn,Ut,Xt,ft,Mt);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Yt?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Vt,N,Ot,oe,ue,ft,Mt,Bt,en,pe,ge.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Vt,N,Ot,oe,ue,ft,Mt,Bt,en,ge.data):L.texSubImage3D(Vt,N,Ot,oe,ue,ft,Mt,Bt,en,pe,ge):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,N,Ot,oe,ft,Mt,en,pe,ge.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,N,Ot,oe,ge.width,ge.height,en,ge.data):L.texSubImage2D(L.TEXTURE_2D,N,Ot,oe,ft,Mt,en,pe,ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,si),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,bn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ci),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Z),N===0&&B.generateMipmaps&&L.generateMipmap(Vt),vt.unbindTexture()},this.copyTextureToTexture3D=function(T,B,X=null,W=null,N=0){return T.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,W=arguments[1]||null,T=arguments[2],B=arguments[3],N=arguments[4]||0),ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,X,W,N)},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){b=0,A=0,P=null,vt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Rr=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $o=class extends xn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=jn,u=jn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sa=class extends rn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var wa=class extends hs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jo=new D,Ko=new D,yd=new Se,oa=new va,To=new wr,Uc=new D,Md=new D,kh=class extends ei{constructor(t=new we,e=new wa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Jo.fromBufferAttribute(e,s-1),Ko.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Jo.distanceTo(Ko);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;yd.copy(s).invert(),oa.copy(t.ray).applyMatrix4(yd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=d,g=m-1;y<g;y+=c){let p=u.getX(y),x=u.getX(y+1),v=Ao(this,t,oa,l,p,x);v&&e.push(v)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(d),p=Ao(this,t,oa,l,y,g);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=d,g=m-1;y<g;y+=c){let p=Ao(this,t,oa,l,y,y+1);p&&e.push(p)}if(this.isLineLoop){let y=Ao(this,t,oa,l,m-1,d);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ao(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Jo.fromBufferAttribute(a,s),Ko.fromBufferAttribute(a,r),e.distanceSqToSegment(Jo,Ko,Uc,Md)>i)return;Uc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Uc);if(!(l<t.near||l>t.far))return{distance:l,point:Md.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var bd=new D,Sd=new D,jo=class extends kh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)bd.fromBufferAttribute(e,s),Sd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bd.distanceTo(Sd);t.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qo=class extends xn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],a=[],o=new D,l=new Se;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(un(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ea=class extends ai{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zh=class extends Ea{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ro=new D,Nc=new pu,Fc=new pu,Oc=new pu,Is=class extends ai{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ro.subVectors(s[0],s[1]).add(s[0]),c=Ro);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Nc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,y,g),Fc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,y,g),Oc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Fc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Oc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Nc.calc(l),Fc.calc(l),Oc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Ny(n,t){let e=1-n;return e*e*t}function Fy(n,t){return 2*(1-n)*n*t}function Oy(n,t){return n*n*t}function fa(n,t,e,i){return Ny(n,t)+Fy(n,e)+Oy(n,i)}function By(n,t){let e=1-n;return e*e*e*t}function ky(n,t){let e=1-n;return 3*e*e*n*t}function zy(n,t){return 3*(1-n)*n*n*t}function Hy(n,t){return n*n*n*t}function da(n,t,e,i,s){return By(n,t)+ky(n,e)+zy(n,i)+Hy(n,s)}var tl=class extends ai{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hh=class extends ai{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(da(t,s.x,r.x,a.x,o.x),da(t,s.y,r.y,a.y,o.y),da(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends ai{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vh=class extends ai{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends ai{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fa(t,s.x,r.x,a.x),fa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends ai{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fa(t,s.x,r.x,a.x),fa(t,s.y,r.y,a.y),fa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(wd(o,l.x,c.x,u.x,f.x),wd(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:zh,CatmullRomCurve3:Is,CubicBezierCurve:tl,CubicBezierCurve3:Hh,EllipseCurve:Ea,LineCurve:el,LineCurve3:Vh,QuadraticBezierCurve:nl,QuadraticBezierCurve3:il,SplineCurve:sl}),Gh=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new rl[s.type]().fromJSON(s))}return this}},Cr=class extends Gh{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new el(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new nl(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new tl(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new sl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ea(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vi=class n extends we{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=un(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new D,h=new at,d=new D,m=new D,y=new D,g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let x=0;x<=e;x++){let v=i+x*u*s,_=Math.sin(v),E=Math.cos(v);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*_,f.y=t[b].y,f.z=t[b].x*E,a.push(f.x,f.y,f.z),h.x=x/e,h.y=b/(t.length-1),o.push(h.x,h.y);let A=l[3*b+0]*_,P=l[3*b+1],S=l[3*b+0]*E;c.push(A,P,S)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let _=v+x*t.length,E=_,b=_+t.length,A=_+t.length+1,P=_+1;r.push(E,b,P),r.push(A,P,b)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ps=class n extends we{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,u=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Si=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,y=[],g=i/2,p=0;x(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function x(){let _=new D,E=new D,b=0,A=(e-t)/i;for(let P=0;P<=r;P++){let S=[],M=P/r,I=M*(e-t)+t;for(let G=0;G<=s;G++){let k=G/s,H=k*l+o,Q=Math.sin(H),V=Math.cos(H);E.x=I*Q,E.y=-M*i+g,E.z=I*V,f.push(E.x,E.y,E.z),_.set(Q,A,V).normalize(),h.push(_.x,_.y,_.z),d.push(k,1-M),S.push(m++)}y.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let M=y[S][P],I=y[S+1][P],G=y[S+1][P+1],k=y[S][P+1];(t>0||S!==0)&&(u.push(M,I,k),b+=3),(e>0||S!==r-1)&&(u.push(I,G,k),b+=3)}c.addGroup(p,b,0),p+=b}function v(_){let E=m,b=new at,A=new D,P=0,S=_===!0?t:e,M=_===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,g*M,0),h.push(0,M,0),d.push(.5,.5),m++;let I=m;for(let G=0;G<=s;G++){let H=G/s*l+o,Q=Math.cos(H),V=Math.sin(H);A.x=S*V,A.y=g*M,A.z=S*Q,f.push(A.x,A.y,A.z),h.push(0,M,0),b.x=Q*.5+.5,b.y=V*.5*M+.5,d.push(b.x,b.y),m++}for(let G=0;G<s;G++){let k=E+G,H=I+G;_===!0?u.push(H,H+1,k):u.push(H+1,H,k),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wh=class n extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new D,_=new D,E=new D;for(let b=0;b<e.length;b+=3)d(e[b+0],v),d(e[b+1],_),d(e[b+2],E),l(v,_,E,x)}function l(x,v,_,E){let b=E+1,A=[];for(let P=0;P<=b;P++){A[P]=[];let S=x.clone().lerp(_,P/b),M=v.clone().lerp(_,P/b),I=b-P;for(let G=0;G<=I;G++)G===0&&P===b?A[P][G]=S:A[P][G]=S.clone().lerp(M,G/I)}for(let P=0;P<b;P++)for(let S=0;S<2*(b-P)-1;S++){let M=Math.floor(S/2);S%2===0?(h(A[P][M+1]),h(A[P+1][M]),h(A[P][M])):(h(A[P][M+1]),h(A[P+1][M+1]),h(A[P+1][M]))}}function c(x){let v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(x),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let x=new D;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let _=g(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;a.push(_,1-E)}m(),f()}function f(){for(let x=0;x<a.length;x+=6){let v=a[x+0],_=a[x+2],E=a[x+4],b=Math.max(v,_,E),A=Math.min(v,_,E);b>.9&&A<.1&&(v<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,v){let _=x*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let x=new D,v=new D,_=new D,E=new D,b=new at,A=new at,P=new at;for(let S=0,M=0;S<r.length;S+=9,M+=6){x.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),b.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),E.copy(x).add(v).add(_).divideScalar(3);let I=g(E);y(b,M+0,x,I),y(A,M+2,v,I),y(P,M+4,_,I)}}function y(x,v,_,E){E<0&&x.x===1&&(a[v]=x.x-1),_.x===0&&_.z===0&&(a[v]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ta=class extends Cr{constructor(t){super(t),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Cr().fromJSON(s))}return this}},Vy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=np(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,f,h,d;if(i&&(r=Yy(n,t,r,e)),n.length>80*e){o=c=n[0],l=u=n[1];for(let m=e;m<s;m+=e)f=n[m],h=n[m+1],f<o&&(o=f),h<l&&(l=h),f>c&&(c=f),h>u&&(u=h);d=Math.max(c-o,u-l),d=d!==0?32767/d:0}return Aa(r,a,e,o,l,d,0),a}};function np(n,t,e,i,s){let r,a;if(s===s1(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Ed(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Ed(r,n[r],n[r+1],a);return a&&gl(a,a.next)&&(Ca(a),a=a.next),a}function Ls(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(gl(e,e.next)||qe(e.prev,e,e.next)===0)){if(Ca(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Aa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&jy(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Wy(n,i,s,r):Gy(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Ca(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=qy(Ls(n),t,e),Aa(n,t,e,i,s,r,2)):a===2&&Xy(n,t,e,i,s,r):Aa(Ls(n),t,e,i,s,r,1);break}}}function Gy(n){let t=n.prev,e=n,i=n.next;if(qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,h=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&pr(s,o,r,l,a,c,m.x,m.y)&&qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Wy(n,t,e,i){let s=n.prev,r=n,a=n.next;if(qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=o<l?o<c?o:c:l<c?l:c,m=u<f?u<h?u:h:f<h?f:h,y=o>l?o>c?o:c:l>c?l:c,g=u>f?u>h?u:h:f>h?f:h,p=qh(d,m,t,e,i),x=qh(y,g,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=x;){if(v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&pr(o,u,l,f,c,h,v.x,v.y)&&qe(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&pr(o,u,l,f,c,h,_.x,_.y)&&qe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&pr(o,u,l,f,c,h,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&pr(o,u,l,f,c,h,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function qy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!gl(s,r)&&ip(s,i,i.next,r)&&Ra(s,r)&&Ra(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Ca(i),Ca(i.next),i=n=r),i=i.next}while(i!==n);return Ls(i)}function Xy(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&e1(a,o)){let l=sp(a,o);a=Ls(a,a.next),l=Ls(l,l.next),Aa(a,t,e,i,s,r,0),Aa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Yy(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=np(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(t1(c));for(s.sort(Zy),r=0;r<s.length;r++)e=$y(s[r],e);return e}function Zy(n,t){return n.x-t.x}function $y(n,t){let e=Jy(n,t);if(!e)return t;let i=sp(e,n);return Ls(i,i.next),Ls(e,e.next)}function Jy(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&pr(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Ra(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&Ky(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function Ky(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function jy(n,t,e,i){let s=n;do s.z===0&&(s.z=qh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qy(s)}function Qy(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function qh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function t1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function pr(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function e1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!n1(n,t)&&(Ra(n,t)&&Ra(t,n)&&i1(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||gl(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function gl(n,t){return n.x===t.x&&n.y===t.y}function ip(n,t,e,i){let s=Io(qe(n,t,e)),r=Io(qe(n,t,i)),a=Io(qe(e,i,n)),o=Io(qe(e,i,t));return!!(s!==r&&a!==o||s===0&&Co(n,e,t)||r===0&&Co(n,i,t)||a===0&&Co(e,n,i)||o===0&&Co(e,t,i))}function Co(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Io(n){return n>0?1:n<0?-1:0}function n1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ip(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ra(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function i1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function sp(n,t){let e=new Xh(n.i,n.x,n.y),i=new Xh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ed(n,t,e,i){let s=new Xh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ca(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var pa=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Td(t),Ad(i,t);let a=t.length;e.forEach(Td);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ad(i,e[l]);let o=Vy.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Td(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ad(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var al=class n extends we{constructor(t=new Ta([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:r1,v,_=!1,E,b,A,P;p&&(v=p.getSpacedPoints(u),_=!0,h=!1,E=p.computeFrenetFrames(u,!1),b=new D,A=new D,P=new D),h||(g=0,d=0,m=0,y=0);let S=o.extractPoints(c),M=S.shape,I=S.holes;if(!pa.isClockWise(M)){M=M.reverse();for(let st=0,dt=I.length;st<dt;st++){let L=I[st];pa.isClockWise(L)&&(I[st]=L.reverse())}}let k=pa.triangulateShape(M,I),H=M;for(let st=0,dt=I.length;st<dt;st++){let L=I[st];M=M.concat(L)}function Q(st,dt,L){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(dt,L)}let V=M.length,F=k.length;function O(st,dt,L){let zt,ut,Dt,vt=st.x-dt.x,Gt=st.y-dt.y,Tt=L.x-st.x,R=L.y-st.y,w=vt*vt+Gt*Gt,q=vt*R-Gt*Tt;if(Math.abs(q)>Number.EPSILON){let it=Math.sqrt(w),rt=Math.sqrt(Tt*Tt+R*R),tt=dt.x-Gt/it,Ft=dt.y+vt/it,St=L.x-R/rt,It=L.y+Tt/rt,he=((St-tt)*R-(It-Ft)*Tt)/(vt*R-Gt*Tt);zt=tt+vt*he-st.x,ut=Ft+Gt*he-st.y;let ht=zt*zt+ut*ut;if(ht<=2)return new at(zt,ut);Dt=Math.sqrt(ht/2)}else{let it=!1;vt>Number.EPSILON?Tt>Number.EPSILON&&(it=!0):vt<-Number.EPSILON?Tt<-Number.EPSILON&&(it=!0):Math.sign(Gt)===Math.sign(R)&&(it=!0),it?(zt=-Gt,ut=vt,Dt=Math.sqrt(w)):(zt=vt,ut=Gt,Dt=Math.sqrt(w/2))}return new at(zt/Dt,ut/Dt)}let J=[];for(let st=0,dt=H.length,L=dt-1,zt=st+1;st<dt;st++,L++,zt++)L===dt&&(L=0),zt===dt&&(zt=0),J[st]=O(H[st],H[L],H[zt]);let $=[],xt,kt=J.concat();for(let st=0,dt=I.length;st<dt;st++){let L=I[st];xt=[];for(let zt=0,ut=L.length,Dt=ut-1,vt=zt+1;zt<ut;zt++,Dt++,vt++)Dt===ut&&(Dt=0),vt===ut&&(vt=0),xt[zt]=O(L[zt],L[Dt],L[vt]);$.push(xt),kt=kt.concat(xt)}for(let st=0;st<g;st++){let dt=st/g,L=d*Math.cos(dt*Math.PI/2),zt=m*Math.sin(dt*Math.PI/2)+y;for(let ut=0,Dt=H.length;ut<Dt;ut++){let vt=Q(H[ut],J[ut],zt);mt(vt.x,vt.y,-L)}for(let ut=0,Dt=I.length;ut<Dt;ut++){let vt=I[ut];xt=$[ut];for(let Gt=0,Tt=vt.length;Gt<Tt;Gt++){let R=Q(vt[Gt],xt[Gt],zt);mt(R.x,R.y,-L)}}}let ne=m+y;for(let st=0;st<V;st++){let dt=h?Q(M[st],kt[st],ne):M[st];_?(A.copy(E.normals[0]).multiplyScalar(dt.x),b.copy(E.binormals[0]).multiplyScalar(dt.y),P.copy(v[0]).add(A).add(b),mt(P.x,P.y,P.z)):mt(dt.x,dt.y,0)}for(let st=1;st<=u;st++)for(let dt=0;dt<V;dt++){let L=h?Q(M[dt],kt[dt],ne):M[dt];_?(A.copy(E.normals[st]).multiplyScalar(L.x),b.copy(E.binormals[st]).multiplyScalar(L.y),P.copy(v[st]).add(A).add(b),mt(P.x,P.y,P.z)):mt(L.x,L.y,f/u*st)}for(let st=g-1;st>=0;st--){let dt=st/g,L=d*Math.cos(dt*Math.PI/2),zt=m*Math.sin(dt*Math.PI/2)+y;for(let ut=0,Dt=H.length;ut<Dt;ut++){let vt=Q(H[ut],J[ut],zt);mt(vt.x,vt.y,f+L)}for(let ut=0,Dt=I.length;ut<Dt;ut++){let vt=I[ut];xt=$[ut];for(let Gt=0,Tt=vt.length;Gt<Tt;Gt++){let R=Q(vt[Gt],xt[Gt],zt);_?mt(R.x,R.y+v[u-1].y,v[u-1].x+L):mt(R.x,R.y,f+L)}}}K(),lt();function K(){let st=s.length/3;if(h){let dt=0,L=V*dt;for(let zt=0;zt<F;zt++){let ut=k[zt];Nt(ut[2]+L,ut[1]+L,ut[0]+L)}dt=u+g*2,L=V*dt;for(let zt=0;zt<F;zt++){let ut=k[zt];Nt(ut[0]+L,ut[1]+L,ut[2]+L)}}else{for(let dt=0;dt<F;dt++){let L=k[dt];Nt(L[2],L[1],L[0])}for(let dt=0;dt<F;dt++){let L=k[dt];Nt(L[0]+V*u,L[1]+V*u,L[2]+V*u)}}i.addGroup(st,s.length/3-st,0)}function lt(){let st=s.length/3,dt=0;yt(H,dt),dt+=H.length;for(let L=0,zt=I.length;L<zt;L++){let ut=I[L];yt(ut,dt),dt+=ut.length}i.addGroup(st,s.length/3-st,1)}function yt(st,dt){let L=st.length;for(;--L>=0;){let zt=L,ut=L-1;ut<0&&(ut=st.length-1);for(let Dt=0,vt=u+g*2;Dt<vt;Dt++){let Gt=V*Dt,Tt=V*(Dt+1),R=dt+zt+Gt,w=dt+ut+Gt,q=dt+ut+Tt,it=dt+zt+Tt;Zt(R,w,q,it)}}}function mt(st,dt,L){l.push(st),l.push(dt),l.push(L)}function Nt(st,dt,L){Ht(st),Ht(dt),Ht(L);let zt=s.length/3,ut=x.generateTopUV(i,s,zt-3,zt-2,zt-1);ce(ut[0]),ce(ut[1]),ce(ut[2])}function Zt(st,dt,L,zt){Ht(st),Ht(dt),Ht(zt),Ht(dt),Ht(L),Ht(zt);let ut=s.length/3,Dt=x.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);ce(Dt[0]),ce(Dt[1]),ce(Dt[3]),ce(Dt[1]),ce(Dt[2]),ce(Dt[3])}function Ht(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function ce(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return a1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rl[s.type]().fromJSON(s)),new n(i,t.options)}},r1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-f),new at(h,1-m),new at(y,1-p)]:[new at(o,1-l),new at(u,1-f),new at(d,1-m),new at(g,1-p)]}};function a1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ol=class n extends Wh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ll=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new D,h=new D,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let x=[],v=p/i,_=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let b=E/e;f.x=-t*Math.cos(s+b*r)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(s+b*r)*Math.sin(a+v*o),m.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),g.push(b+_,1-v),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let v=u[p][x+1],_=u[p][x],E=u[p+1][x],b=u[p+1][x+1];(p!==0||a>0)&&d.push(v,_,b),(p!==i-1||l<Math.PI)&&d.push(_,E,b)}this.setIndex(d),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cl=class n extends we{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new D,f=new D,h=new D;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let y=m/s*r,g=d/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let y=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,x=(s+1)*d+m;a.push(y,g,x),a.push(g,p,x)}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ir=class n extends we{constructor(t=new il(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new at,u=new D,f=[],h=[],d=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function y(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),x(),p()}function g(v){u=t.getPointAt(v/e,u);let _=a.normals[v],E=a.binormals[v];for(let b=0;b<=s;b++){let A=b/s*Math.PI*2,P=Math.sin(A),S=-Math.cos(A);l.x=S*_.x+P*E.x,l.y=S*_.y+P*E.y,l.z=S*_.z+P*E.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let E=(s+1)*(v-1)+(_-1),b=(s+1)*v+(_-1),A=(s+1)*v+_,P=(s+1)*(v-1)+_;m.push(E,b,P),m.push(b,A,P)}}function x(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Be=class extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xd,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oi=class extends Be{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Po(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function o1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Pr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yh=class extends Pr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wf,endingEnd:wf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ef:r=t,o=2*e-i;break;case Tf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ef:a=t,l=2*i-e;break;case Tf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,p=-h*g+2*h*y-h*m,x=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*m+1,v=(-1-d)*g+(1.5+d)*y+.5*m,_=d*g-d*y;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+x*a[c+E]+v*a[l+E]+_*a[f+E];return r}},Zh=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},$h=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case Mh:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return Mh;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&o1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let m=0;m!==i;++m){let y=e[f+m];if(y!==e[h+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Mh;var Ds=class extends mi{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Bo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Jh=class extends mi{};Jh.prototype.ValueTypeName="color";var Kh=class extends mi{};Kh.prototype.ValueTypeName="number";var jh=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},hl=class extends mi{InterpolantFactoryMethodLinear(t){return new jh(this.times,this.values,this.getValueSize(),t)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends mi{constructor(t,e,i){super(t,e,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Bo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Qh=class extends mi{};Qh.prototype.ValueTypeName="vector";var tu=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},l1=new tu,eu=class{constructor(t){this.manager=t!==void 0?t:l1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};eu.DEFAULT_MATERIAL_NAME="__DEFAULT";var nu=class extends ei{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Bc=new Se,Rd=new D,Cd=new D,iu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ma,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),Bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Id=new Se,la=new D,kc=new D,su=class extends iu{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),la.setFromMatrixPosition(t.matrixWorld),i.position.copy(la),kc.copy(i.position),kc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(kc),i.updateMatrixWorld(),s.makeTranslation(-la.x,-la.y,-la.z),Id.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Id)}},Lr=class extends nu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var ul=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var mu="\\[\\]\\.:\\/",c1=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",h1="[^"+mu.replace("\\.","")+"]",u1=/((?:WC+[\/:])*)/.source.replace("WC",gu),f1=/(WCOD+)?/.source.replace("WCOD",h1),d1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),p1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),m1=new RegExp("^"+u1+f1+d1+p1+"$"),g1=["material","materials","bones","map"],ru=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c1,"")}static parseTrackName(t){let e=m1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);g1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=ru;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tb=new Float32Array(1);var Pd=new Se,fl=class{constructor(t,e,i=0,s=1/0){this.ray=new va(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new _a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(t,e=!0,i=[]){return au(t,this,i,e),i.sort(Ld),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)au(t[s],this,i,e);return i.sort(Ld),i}};function Ld(n,t){return n.distance-t.distance}function au(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)au(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ct=5.5,Et=8.8,Qt=2.3,rp=Et-2.35,x1=Et-1.05,ap=2*(Ct+Qt),Or=ap,Br=Et+Qt,gi={left:{x:0,y:0,w:Qt,h:Et},front:{x:Qt,y:0,w:Ct,h:Et},right:{x:Qt+Ct,y:0,w:Qt,h:Et},back:{x:2*Qt+Ct,y:0,w:Ct,h:Et},top:{x:Qt,y:Et,w:Ct,h:Qt},bottom:{x:2*Qt+Ct,y:Et,w:Ct,h:Qt}},La=n=>rp+(x1-rp)*Math.min(1,Math.max(0,(Qt/2-n)/Qt)),xu=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Ia=(n=0,t=.09,e=!1)=>yu(Ct,Qt,n,t,e);function yu(n,t,e,i,s){let r=2*(n+t),a=n/2-e,o=t/2-e,l=Math.max(.02,i-e),c=[],u=5,f=(g,p,x,v,_,E,b,A,P)=>{for(let S=0;S<=P;S++){let M=S/P;c.push({x:g+(x-g)*M,z:p+(v-p)*M,nx:_,nz:E,u:b+(A-b)*M})}},h=(g,p,x,v)=>{for(let _=1;_<u;_++){let E=x+Math.PI/2*(_/u),b=Math.cos(E),A=Math.sin(E);c.push({x:g+b*l,z:p+A*l,nx:b,nz:A,u:v-i+2*i*(_/u)})}},d=s?60:1,m=s?24:1;f(-a,-o+l,-a,o-l,-1,0,i,t-i,m);let y=(g,p,x,v,_)=>{let E=Math.atan2(x[1],x[0]),b=Math.atan2(v[1],v[0]);for(;b-E>Math.PI;)b-=2*Math.PI;for(;b-E<-Math.PI;)b+=2*Math.PI;for(let A=1;A<u;A++){let P=A/u,S=E+(b-E)*P,M=Math.cos(S),I=Math.sin(S);c.push({x:g+M*l,z:p+I*l,nx:M,nz:I,u:_-i+2*i*P})}};return y(-a+l,o-l,[-1,0],[0,1],t),f(-a+l,o,a-l,o,0,1,t+i,t+n-i,d),y(a-l,o-l,[0,1],[1,0],t+n),f(a,o-l,a,-o+l,1,0,t+n+i,2*t+n-i,m),y(a-l,-o+l,[1,0],[0,-1],2*t+n),f(a-l,-o,-a+l,-o,0,-1,2*t+n+i,r-i,d),y(-a+l,-o+l,[0,-1],[-1,0],r),c.push({x:-a,z:-o+l,nx:-1,nz:0,u:r+i}),c}var Bs=class{constructor(){this.p=[],this.n=[],this.uv=[],this.t=[],this.c=[],this.e=[],this.i=[]}v(t,e,i,s,r,a,o,l,c,u,f,h=1,d=0){return this.p.push(t,e,i),this.n.push(s,r,a),this.uv.push(o,l),this.t.push(c,u,f),this.c.push(h,h,h),this.e.push(d),this.p.length/3-1}quad(t,e,i,s){this.i.push(t,e,i,t,i,s)}tri(t,e,i){this.i.push(t,e,i)}build(){let t=new we;return t.setAttribute("position",new jt(this.p,3)),t.setAttribute("normal",new jt(this.n,3)),t.setAttribute("uv",new jt(this.uv,2)),t.setAttribute("aT",new jt(this.t,3)),t.setAttribute("color",new jt(this.c,3)),this.e.some(Boolean)&&t.setAttribute("aE",new jt(this.e,1)),t.setIndex(this.i),t}},Os=(n,t)=>[n/Or,1-t/Br];function Wi({inset:n=0,y0:t,y1:e,capTop:i=!1,capBottom:s=!1,inside:r=!1,fine:a=!1,shade:o=null,skip:l=null,bevel:c=.07,rows:u=0}){let f=new Bs,h=Ia(n,.09,a),d=r?-1:1,m=[],y=E=>s?t(E)+c:t(E),g=E=>i?e(E)-c:e(E),p=E=>h.map(b=>{let A=E(b),[P,S]=Os(b.u,Et-A),M=o?o(b,A):1;return f.v(b.x,A,b.z,b.nx*d,0,b.nz*d,P,S,b.nz,0,-b.nx,M)}),x=u||(o?6:1);for(let E=0;E<=x;E++)m.push(p(b=>y(b)+(g(b)-y(b))*(E/x)));let v=(E,b)=>{for(let A=0;A+1<h.length;A++)l&&l(h[A],h[A+1])||(r?f.quad(E[A],b[A],b[A+1],E[A+1]):f.quad(E[A],E[A+1],b[A+1],b[A]))};for(let E=0;E<m.length-1;E++)v(m[E],m[E+1]);let _=E=>{let b=E?1:-1,A=E?Et-0:0,P=E?e(h[0]):t(h[0]),S=null,M=4;for(let V=0;V<=M;V++){let F=Math.PI/2*(V/M),O=c*(1-Math.cos(F)),J=P-b*c*(1-Math.sin(F)),$=h.map(xt=>{let[kt,ne]=Os(xt.u,Et-J),K=[xt.nx*Math.cos(F),b*Math.sin(F),xt.nz*Math.cos(F)];return f.v(xt.x-xt.nx*O,J,xt.z-xt.nz*O,K[0]*d,K[1]*d,K[2]*d,kt,ne,xt.nz,0,-xt.nx)});S&&(E?v(S,$):v($,S)),S=$}let I=E?gi.top:gi.bottom,G=h.map(V=>{let F=V.x-V.nx*c,O=V.z-V.nz*c,[J,$]=Os(I.x+F+Ct/2,I.y+(E?O+Qt/2:Qt/2-O));return f.v(F,P,O,0,b*d,0,J,$,1,0,0)}),[k,H]=Os(I.x+Ct/2,I.y+Qt/2),Q=f.v(0,P,0,0,b*d,0,k,H,1,0,0);for(let V=0;V+1<G.length;V++)E!==r?f.tri(Q,G[V],G[V+1]):f.tri(Q,G[V+1],G[V])};return i&&_(!0),s&&_(!1),f.build()}var xl=[0,.02,.045,.08,.125,.18,.25],Pa=.05,v1=.085,vu=n=>Pa*Math.max(0,1-n/.25)**2,_u=n=>.3*Math.max(0,1-n/.06);function _1(){let n=Ct/2,t=Qt/2,e=v1,i=[],s=9,r=[[[-1,0],[0,1],Qt,0],[[0,1],[1,0],Ct,Qt],[[1,0],[0,-1],Qt,Qt+Ct],[[0,-1],[-1,0],Ct,2*Qt+Ct]],a=(l,c,u,f,h,d,m,y)=>i.push({x:l,z:c,bx:u[0]*Math.cos(d)+f[0]*Math.sin(d),bz:u[1]*Math.cos(d)+f[1]*Math.sin(d),nx:u[0]*Math.cos(h)+f[0]*Math.sin(h),nz:u[1]*Math.cos(h)+f[1]*Math.sin(h),u:m,e:y});for(let[l,c,u,f]of r){let h=l[0]*(l[0]?n:0)-c[0]*(u/2),d=l[1]*(l[1]?t:0)-c[1]*(u/2),m=u-2*e;for(let p of[...xl,m/2,...[...xl].reverse().map(x=>m-x)]){let x=Math.min(p,m-p),v=p<m/2?-1:1;a(h+c[0]*(e+p),d+c[1]*(e+p),l,c,v*vu(x),0,f+e+p,_u(x))}let y=h+c[0]*(u-e)-l[0]*e,g=d+c[1]*(u-e)-l[1]*e;for(let p=1;p<s;p++){let x=p/s,v=Math.PI/2*x;a(y+e*(l[0]*Math.cos(v)+c[0]*Math.sin(v)),g+e*(l[1]*Math.cos(v)+c[1]*Math.sin(v)),l,c,Pa+(Math.PI/2-2*Pa)*x,v,f+u-e+2*e*x,.3+.7*Math.sin(Math.PI*x))}}let o=i[0];return i.push({...o,u:ap+e}),i}function Mu({y0:n,y1:t,top:e=!1}){let i=new Bs,s=_1(),r=.07,a=e?1:-1,o=e?t:n,l=e?n:t,c=o(s[0]),u=[],f=(x,v,_,E,b,A,P,S,M)=>i.v(v,_,E,x.nx*Math.cos(b),a*Math.sin(b),x.nz*Math.cos(b),A,P,x.nz,0,-x.nx,S,M),h=(x,v,_,E,b=0)=>s.map(A=>f(A,A.x-A.bx*b,x(A),A.z-A.bz*b,v,...Os(A.u,Et-x(A)),_,Math.max(A.e,E)));for(let[x,v]of[[0,.1],[.008,.3],[.02,.74],[.045,.94],[.09,1]])u.push(h(_=>l(_)+a*x,0,v,0));for(let x of[...xl].reverse())u.push(h(()=>c-a*(r+x),vu(x),1,_u(x)));for(let x=1;x<=8;x++){let v=x/8,_=Math.PI/2*v;u.push(h(()=>c-a*r*(1-Math.sin(_)),Pa+(Math.PI/2-2*Pa)*v,1,.3+.7*Math.sin(Math.PI*v),r*(1-Math.cos(_))))}let d=(x,v)=>{for(let _=0;_+1<s.length;_++)e?i.quad(x[_],x[_+1],v[_+1],v[_]):i.quad(x[_],v[_],v[_+1],x[_+1])};for(let x=0;x+1<u.length;x++)d(u[x],u[x+1]);let m=e?gi.top:gi.bottom,y=x=>s.map(v=>{let _=r+x,E=Math.max(-Ct/2+_,Math.min(Ct/2-_,v.x)),b=Math.max(-Qt/2+_,Math.min(Qt/2-_,v.z)),A=x?{...v,nx:v.nx,nz:v.nz}:v;return f(A,E,c,b,Math.PI/2-vu(x),...Os(m.x+E+Ct/2,m.y+(e?b+Qt/2:Qt/2-b)),1,_u(x))}),g=null;for(let x of xl){let v=y(x);g&&d(g,v),g=v}let p=i.v(0,c,0,0,a,0,...Os(m.x+Ct/2,m.y+Qt/2),1,0,0);for(let x=0;x+1<g.length;x++)e?i.tri(p,g[x],g[x+1]):i.tri(p,g[x+1],g[x]);return i.build()}function vl({a:n,b:t,y:e,up:i=!0,fine:s=!1,skip:r=null}){let a=new Bs,o=Ia(n,.09,s),l=Ia(t,.09,s),c=i?1:-1,u=o.map(h=>a.v(h.x,e(h),h.z,0,c,0,0,0,1,0,0)),f=l.map((h,d)=>a.v(h.x,e(o[d]),h.z,0,c,0,0,0,1,0,0));for(let h=0;h+1<o.length;h++)r&&r(o[h],o[h+1])||(i?a.quad(u[h],u[h+1],f[h+1],f[h]):a.quad(u[h],f[h],f[h+1],u[h+1]));return a.build()}var op=(n,t)=>n.nz<-.5&&t.nz<-.5,_l=n=>n.nz>.5?Et-.78-1.02*(1-xu(1.72,2.3,Math.abs(n.x))):Math.abs(n.nx)>.5?Et-.78-.5*xu(.2,-1.1,n.z):Et-.78,y1=n=>.035*Math.sin(n*23.1)+.025*Math.sin(n*61.7+1.3)+.018*Math.sin(n*139.3),bu=n=>{let t=n.nz>.5?Et-2:n.nz<-.5?Et-.42:Et-2+1.5*xu(.95,-.1,n.z);return Math.min(Et-.32,t+(n.nz<-.5?0:y1(n.u)))};function lp(n,t,e){return Wi({inset:e,y0:()=>n-t/2,y1:()=>n+t/2,fine:!0})}function cp(n){let t=String(n).padStart(7,"0").slice(0,7).split("").map(Number),e=t.reduce((r,a,o)=>r+a*(o%2?1:3),0);t.push((10-e%10)%10);let i=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],s=i.map(r=>r.replace(/./g,a=>a==="0"?"1":"0"));return{digits:t.join(""),bits:"101"+t.slice(0,4).map(r=>i[r]).join("")+"01010"+t.slice(4).map(r=>s[r]).join("")+"101"}}var M1=[{n:16,data:12,ecc:12},{n:18,data:18,ecc:14},{n:20,data:22,ecc:18}];function hp(n){let t=[];for(let x=0;x<n.length;x++)/\d/.test(n[x])&&/\d/.test(n[x+1]||"")?(t.push(130+ +n.substr(x,2)),x++):t.push(n.charCodeAt(x)+1);let e=M1.find(x=>x.data>=t.length);if(!e)return null;for(t.length<e.data&&t.push(129);t.length<e.data;){let x=t.length+1,v=149*x%253+1,_=129+v;t.push(_<=254?_:_-254)}let i=[],s=[];for(let x=0,v=1;x<255;x++)i[x]=v,s[v]=x,v<<=1,v&256&&(v^=301);let r=(x,v)=>x&&v?i[(s[x]+s[v])%255]:0,a=[1];for(let x=1;x<=e.ecc;x++){let v=Array(a.length+1).fill(0);a.forEach((_,E)=>{v[E]^=_,v[E+1]^=r(_,i[x])}),a=v}let o=Array(e.ecc).fill(0);for(let x of t){let v=x^o.shift();o.push(0);for(let _=0;_<e.ecc;_++)o[_]^=r(a[_+1],v)}let l=t.concat(o),c=e.n-2,u=Array.from({length:c},()=>Array(c).fill(null)),f=(x,v,_,E)=>{x<0&&(x+=c,v+=4-(c+4)%8),v<0&&(v+=c,x+=4-(c+4)%8),u[x][v]=l[_]>>7-E&1},h=(x,v,_)=>[[-2,-2],[-2,-1],[-1,-2],[-1,-1],[-1,0],[0,-2],[0,-1],[0,0]].forEach(([E,b],A)=>f(x+E,v+b,_,A)),d=(x,v)=>x.forEach(([_,E],b)=>f(_,E,v,b)),m=4,y=0,g=0;do{m===c&&y===0&&d([[c-1,0],[c-1,1],[c-1,2],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),m===c-2&&y===0&&c%4&&d([[c-3,0],[c-2,0],[c-1,0],[0,c-4],[0,c-3],[0,c-2],[0,c-1],[1,c-1]],g++),m===c-2&&y===0&&c%8===4&&d([[c-3,0],[c-2,0],[c-1,0],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),m===c+4&&y===2&&!(c%8)&&d([[c-1,0],[c-1,c-1],[0,c-3],[0,c-2],[0,c-1],[1,c-3],[1,c-2],[1,c-1]],g++);do m<c&&y>=0&&u[m][y]===null&&h(m,y,g++),m-=2,y+=2;while(m>=0&&y<c);m+=1,y+=3;do m>=0&&y<c&&u[m][y]===null&&h(m,y,g++),m+=2,y-=2;while(m<c&&y>=0);m+=3,y+=1}while(m<c||y<c);u[c-1][c-1]===null&&(u[c-1][c-1]=u[c-2][c-2]=1,u[c-1][c-2]=u[c-2][c-1]=0);let p=e.n;return Array.from({length:p},(x,v)=>Array.from({length:p},(_,E)=>E===0||v===p-1?1:v===0?E%2?0:1:E===p-1?v%2?1:0:u[v-1][E-1]))}var yl=4.4,Ub=Math.sqrt(Ct*Et*100/4831.75),kr=.03528,Da='"Gothic","Hiragino Kaku Gothic ProN",sans-serif',Ml='"Title","Times New Roman",serif',Su='"Code",monospace',up='"Num","Futura",sans-serif',zr=["\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5468\u308A\u306E|\u4EBA\u306E|\u5065\u5EB7\u306B|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u5065\u5EB7\u5897\u9032\u6CD5\u3067|\u7981\u3058\u3089\u308C\u3066\u3044\u308B|\u5834\u6240\u3067\u306F|\u55AB\u7159\u3067\u304D\u307E\u305B\u3093\u3002","\u671B\u307E\u306A\u3044|\u53D7\u52D5\u55AB\u7159\u304C|\u751F\u3058\u306A\u3044\u3088\u3046\u3001|\u5C4B\u5916\u3084|\u5BB6\u5EAD\u3067\u3082|\u5468\u56F2\u306E|\u72B6\u6CC1\u306B|\u914D\u616E\u3059\u308B\u3053\u3068\u304C\u3001|\u5065\u5EB7\u5897\u9032\u6CD5\u4E0A\u3001|\u7FA9\u52D9\u4ED8\u3051\u3089\u308C\u3066|\u3044\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u3042\u306A\u305F\u3060\u3051\u3067\u306A\u304F\u3001|\u5468\u308A\u306E\u4EBA\u304C|\u80BA\u304C\u3093\u3001|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3001|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3082|\u9AD8\u3081\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5B50\u4F9B\u306E|\u5065\u5EB7\u306B\u3082|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u305F\u3070\u3053\u306E|\u8AA4\u98F2\u3092|\u9632\u3050\u305F\u3081\u3001|\u4E73\u5E7C\u5150\u306E|\u624B\u304C|\u5C4A\u304B\u306A\u3044|\u6240\u306B|\u4FDD\u7BA1\u30FB\u5EC3\u68C4\u3092\u3002","\u598A\u5A20\u4E2D\u306E|\u55AB\u7159\u306F\u3001|\u80CE\u5150\u306E|\u767A\u80B2\u4E0D\u5168\u306E|\u307B\u304B\u3001|\u65E9\u7523\u3084|\u51FA\u751F\u4F53\u91CD\u306E|\u6E1B\u5C11\u3001|\u4E73\u5E7C\u5150|\u7A81\u7136\u6B7B|\u75C7\u5019\u7FA4\u306E|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],Hr=["\u55AB\u7159\u306F\u3001|\u69D8\u3005\u306A|\u75BE\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u3001|\u3042\u306A\u305F\u306E|\u5065\u5EB7\u5BFF\u547D\u3092|\u77ED\u304F\u3059\u308B|\u304A\u305D\u308C\u304C|\u3042\u308A\u307E\u3059\u3002|\u30CB\u30B3\u30C1\u30F3\u306B\u306F|\u4F9D\u5B58\u6027\u304C|\u3042\u308A\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u80BA\u304C\u3093\u3092|\u306F\u3058\u3081\u3001|\u3042\u306A\u305F\u304C|\u69D8\u3005\u306A|\u304C\u3093\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u52D5\u8108\u786C\u5316\u3084|\u8840\u6813\u5F62\u6210\u50BE\u5411\u3092|\u5F37\u3081\u3001|\u3042\u306A\u305F\u304C|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3084|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u80BA\u6C17\u816B\u306A\u3069|\u6162\u6027\u9589\u585E\u6027|\u80BA\u75BE\u60A3|\uFF08\uFF23\uFF2F\uFF30\uFF24\uFF09\u306B|\u306A\u308A\u3001|\u547C\u5438\u56F0\u96E3\u3068\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u6B6F\u5468\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],Vr="20\u6B73\u672A\u6E80\u306E|\u8005\u306E|\u55AB\u7159\u306F\u3001|\u6CD5\u5F8B\u3067|\u7981\u3058\u3089\u308C\u3066|\u3044\u307E\u3059\u3002",b1=["\u30CB\u30B3\u30C1\u30F3\u30FB\u30BF\u30FC\u30EB\u306E","\u6442\u53D6\u91CF\u306F\u3001\u5438\u3044\u65B9\u306B\u3088\u308A","\u88FD\u54C1\u306B\u8868\u793A\u3055\u308C\u305F","\u5024\u3068\u306F\u7570\u306A\u308A\u307E\u3059\u3002"],ke=(n,t)=>{let e=document.createElement("canvas");return e.width=Math.round(n),e.height=Math.round(t),e},S1=n=>{let t=parseInt(n.slice(1),16),e=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);return .2126*e(t>>16)+.7152*e(t>>8&255)+.0722*e(t&255)},Na=n=>S1(n)>.2?"#0b0b0d":"#ffffff",wu={gold:"#ff0000",silver:"#00ff00",holo:"#0000ff",none:"#000000",emboss:"#000000"},Ua=class{constructor(t,e=null){this.S=t,this.only=e;let i=(e?gi[e].w:Or)*t,s=(e?gi[e].h:Br)*t;this.color=ke(i,s),this.foil=ke(i,s),this.relief=ke(i/2,s/2)}close(){for(let t of[this.color,this.foil,this.relief])t.width=t.height=0}panel(t,e){if(this.only&&this.only!==t)return;let i=gi[t],s=this.S,r=this.only?i.x:0,a=this.only?i.y:0;for(let[o,l,c]of[["color",this.color,s],["foil",this.foil,s],["relief",this.relief,s/2]]){let u=l.getContext("2d");u.save(),u.setTransform(c,0,0,c,(i.x-r)*c,(i.y-a)*c),u.beginPath(),u.rect(0,0,i.w,i.h),u.clip(),u.imageSmoothingQuality="high",e(u,o,i),u.restore()}}stamp(t,e,i){let s=i.img.width*i.k*(i.kx||1),r=i.img.height*i.k,a=i.x-s/2,o=i.y-r/2;if(e==="color"){i.fx!=="emboss"&&t.drawImage(i.img,a,o,s,r);return}if(e==="relief"){if(i.fx!=="emboss")return;t.drawImage(this.tint(i,"#ff0000"),a,o,s,r);return}i.fx!=="emboss"&&t.drawImage(i.plate&&i.fx==="auto"?i.plate:i.edgePlate&&i.fx!=="none"?i.edgePlate:this.tint(i,wu[i.fx]||"#000"),a,o,s,r)}tint(t,e){let i=e;if(t.cache||={},t.cache[i])return t.cache[i];let s=Math.min(1,1e3/t.img.width),r=ke(t.img.width*s,t.img.height*s),a=r.getContext("2d");return a.drawImage(t.img,0,0,r.width,r.height),a.globalCompositeOperation="source-in",a.fillStyle=e,a.fillRect(0,0,r.width,r.height),t.cache={[i]:r},r}draw(t,e,i){let s=t.base,r=e.ink?.(t)||Na(s),a=e.title||Ml,o=(h,d,m)=>{h.fillStyle=d==="color"?s:"#000",h.fillRect(0,0,m.w,m.h)},l=(h,d,m,y,g,p,x={})=>{let v=x.fx||"none";h.font=`${x.weight||500} ${p}px ${x.font||Da}`,h.textAlign=x.align||"left",h.textBaseline=x.baseline||"alphabetic","letterSpacing"in h&&(h.letterSpacing=(x.track||0)*p+"px");let _=x.max,E=1,b=h.measureText(m).width;return _&&b>_&&(E=_/b),h.save(),h.translate(y,g),h.scale(E,x.keep?1:E),h.fillStyle=d==="color"?v==="none"?x.color||r:v==="gold"?"#e9c877":"#dfe6ee":d==="foil"?wu[v]:v==="none"?"#000":"#b00000",(d!=="relief"||v!=="none")&&h.fillText(m,0,0),h.restore(),"letterSpacing"in h&&(h.letterSpacing="0px"),Math.min(b,_||b)},c=(h,d,m,y,g,p,x={})=>l(h,d,t.brand,m,y,g,{font:a,weight:700,fx:t.brandFx,align:"center",track:.04,max:p,...x}),u=(h,d,m)=>{h.fillStyle=h.strokeStyle=d==="color"?t.brandFx==="gold"?"#e9c877":"#e6edf5":d==="foil"?wu[t.brandFx]:"#b00000",m(h)},f=(h,d,m)=>({g:h,plate:d,p:m,sheet:this,S:this.S,cfg:t,base:s,ink:r,art:i,put:y=>this.stamp(h,d,y),text:(...y)=>l(h,d,...y),brand:(...y)=>c(h,d,...y),logo:(...y)=>cn(h,...y),plated:y=>u(h,d,y),notice:(y,g,p,x)=>this.block(h,d,y,g,p,x)});this.panel("front",(h,d,m)=>{o(h,d,m),e.front(f(h,d,m))}),this.panel("back",(h,d,m)=>{o(h,d,m),e.back(f(h,d,m))}),this.panel("left",(h,d,m)=>{o(h,d,m),e.side(f(h,d,m),"left"),h.translate(Qt,0),h.rotate(Math.PI/2),b1.forEach((y,g)=>l(h,d,y,2.5,.665+g*.35,7.7*kr,{track:.02})),l(h,d,"\u30BF\u30FC\u30EB",6.3,.98,7.7*kr),l(h,d,t.tar+"mg",8.52,.98,7.7*kr,{align:"right"}),l(h,d,"\u30CB\u30B3\u30C1\u30F3",6.3,1.36,7.7*kr),l(h,d,t.nic.toFixed(1)+"mg",8.52,1.36,7.7*kr,{align:"right"})}),this.panel("right",(h,d,m)=>{if(o(h,d,m),e.side(f(h,d,m),"right"),d==="color"&&(fp(h,.52,.56,r,"\u7D19","\u7BB1"),fp(h,1.42,.56,r,"\u30D7\u30E9","\u30D5\u30A3\u30EB\u30E0")),h.translate(0,Et),h.rotate(-Math.PI/2),d==="color"){let y=cp(t.jan),g=.0264,p=y.bits.length*g,x=.52,v=.42;h.fillStyle="#fff",h.fillRect(x-.17,v-.07,p+.34,1.12),h.fillStyle="#0b0b0d",[...y.bits].forEach((_,E)=>{_==="1"&&h.fillRect(x+E*g,v,g*1.02,E<3||E>63||E>30&&E<36?.86:.76)});for(let[_,E]of[[0,y.digits.slice(0,4)],[1,y.digits.slice(4)]])[...E].forEach((b,A)=>l(h,d,b,x+(_?36:3)*g+(A+.5)*7*g,v+.97,.235,{font:up,align:"center",color:"#0b0b0d"}))}l(h,d,"\u304A\u554F\u3044\u5408\u308F\u305B\u5148  0120-000-000",.36,1.86,.19,{max:2.15}),e.mark(f(h,d,m),"side"),l(h,d,(t.kana?t.kana+"\u30FB":"")+"\u30DC\u30C3\u30AF\u30B9  "+t.count+"\u672C\u5165",2.92,1.3,.22,{max:3.4}),l(h,d,t.maker,2.92,1.66,.2,{font:a,weight:700,track:.08,max:3.4})}),this.panel("top",(h,d,m)=>{o(h,d,m),e.top(f(h,d,m))}),this.panel("bottom",(h,d,m)=>{if(o(h,d,m),d==="color"){let y=t.code?hp(t.code):[],g=.92/y.length;h.fillStyle=r,y.forEach((p,x)=>p.forEach((v,_)=>{v&&(h.beginPath(),h.arc(.42+(_+.5)*g,.42+(x+.5)*g,g*.46,0,7),h.fill())}))}l(h,d,t.code.replace(/(...)(?=.)/g,"$1 "),.4,1.68,.24,{font:Su,max:1.6,keep:!0}),e.mark(f(h,d,m),"bottom"),l(h,d,"BOX",2.78,1.5,.2,{font:up,align:"center",track:.2}),l(h,d,"\u8CDE\u5473\u671F\u9650",4.45,.72,.25,{align:"center",fx:t.brandFx}),l(h,d,t.best,4.45,1.13,.33,{font:Su,align:"center"}),l(h,d,t.lot,4.45,1.5,.33,{font:Su,align:"center"})})}block(t,e,i,s,r,{ink:a,glow:o,edge:l=.055,edgeInk:c=o,blur:u=1}){if(e!=="color")return;let f=.34,h=Ct-.46,d=r-s,m=null;for(let g=0;g<=1.5;g+=.125){let p=i.flatMap(([v,_],E)=>{let b=(_-g)*kr;return t.font=`400 ${b}px ${Da}`,w1(t,v,h,b).map((A,P)=>({ln:A,s:b,gap:E&&!P?b*.34:0}))}),x=p.reduce((v,_)=>v+_.s*1.2+_.gap,0);(!m||m.h>d&&x<m.h||x<=d&&p.length<m.lines.length)&&(m={lines:p,h:x,pt:i[0][1]-g})}this.typePt=m.pt;let y=Math.min(1,d/m.h);t.textAlign="left",t.textBaseline="alphabetic",t.lineJoin="round";for(let g of[0,1,2]){let p=r-m.h*y;t.shadowColor=o,t.shadowBlur=[.34,.1,0][g]*this.S*u,t.fillStyle=a,t.globalAlpha=1;for(let x of m.lines)p+=(x.s*1.2+x.gap)*y,t.font=`400 ${x.s}px ${Da}`,g===2&&(t.strokeStyle=c,t.lineWidth=x.s*l,t.strokeText(x.ln,f,p-x.s*.24)),t.fillText(x.ln,f,p-x.s*.24)}t.shadowBlur=0,t.shadowColor="transparent"}},ks=null,Eu=new Map,Tu=n=>{ks=n,Eu.clear()};function cn(n,t,e,i){if(!ks)return 0;let s=String(n.fillStyle),r=s[0]==="#"?Eu.get(s):null;if(!r){r=ke(ks.width,ks.height);let o=r.getContext("2d");o.drawImage(ks,0,0),o.globalCompositeOperation="source-in",o.fillStyle=s[0]==="#"?s:"#e9c877",o.fillRect(0,0,r.width,r.height),s[0]==="#"&&Eu.set(s,r)}let a=i*ks.height/ks.width;return n.drawImage(r,t-i/2,e-a*.46,i,a),a}function w1(n,t,e,i){let s=t.split("|"),r=o=>n.measureText(o).width-(/[、。]$/.test(o)?i*.3:0),a=Array(s.length+1).fill(null);a[s.length]=[0,0,[]];for(let o=s.length-1;o>=0;o--)for(let l=o+1,c="";l<=s.length;l++){c+=s[l-1];let u=r(c);if(u>e&&l>o+1)break;let f=a[l];if(!f)continue;let h=[f[0]+1,f[1]+(l===s.length?0:((e-u)/i)**2),[c,...f[2]]];(!a[o]||h[0]<a[o][0]||h[0]===a[o][0]&&h[1]<a[o][1])&&(a[o]=h)}return a[0][2]}var us=n=>{let t=parseInt(n.slice(1),16);return e=>`rgba(${t>>16},${t>>8&255},${t&255},${e})`};function fp(n,t,e,i,s,r){let o=s==="\u30D7\u30E9";n.save(),n.translate(t,e),n.rotate(-Math.PI/2),n.strokeStyle=n.fillStyle=i,n.lineWidth=.05,n.lineJoin="round";for(let l of[0,Math.PI])n.save(),n.rotate(l),n.beginPath(),o?(n.moveTo(-.26,.06),n.lineTo(-.26,-.26),n.lineTo(.26-.1,-.26)):n.arc(0,0,.26,Math.PI*.98,Math.PI*1.78),n.stroke(),n.beginPath(),o?(n.moveTo(.26+.03,-.26),n.lineTo(.26-.12,-.26-.09),n.lineTo(.26-.12,-.26+.09)):(n.translate(.26*Math.cos(Math.PI*1.78),.26*Math.sin(Math.PI*1.78)),n.rotate(Math.PI*.28),n.moveTo(.12,0),n.lineTo(-.03,-.09),n.lineTo(-.03,.09)),n.closePath(),n.fill(),n.restore();n.textAlign="center",n.textBaseline="middle",n.font=`700 ${o?.2:.25}px ${Da}`,n.fillText(s,0,.015),n.font=`500 0.12px ${Da}`,n.fillText(r,0,.26+.12),n.restore()}function Gr(n,t,e,i){n.beginPath(),n.lineWidth=i*.13,n.lineCap="round";for(let s=0;s<6;s++){let r=s*Math.PI/3,a=Math.cos(r),o=Math.sin(r);n.moveTo(t,e),n.lineTo(t+a*i,e+o*i);for(let[l,c]of[[.5,.34],[.76,.22]])for(let u of[-1,1]){let f=r+u*.95;n.moveTo(t+a*i*l,e+o*i*l),n.lineTo(t+a*i*l+Math.cos(f)*i*c,e+o*i*l+Math.sin(f)*i*c)}}n.stroke()}var Fa=(n,t=0,e=12)=>{let i=Array.from({length:10},(r,a)=>{let o=a*Math.PI/5-Math.PI/2+t,l=n*(a%2?.545:1.14);return[Math.cos(o)*l,Math.sin(o)*l]}),s=[];return i.forEach((r,a)=>{let o=i[(a+9)%10],l=i[(a+1)%10],c=a%2?.22:.4,u=[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c],f=[r[0]+(l[0]-r[0])*c,r[1]+(l[1]-r[1])*c];for(let h=0;h<=e;h++){let d=h/e,m=1-d;s.push([m*m*u[0]+2*m*d*r[0]+d*d*f[0],m*m*u[1]+2*m*d*r[1]+d*d*f[1]])}}),s};function qi(n,t,e,i,s=0){n.beginPath(),Fa(i,s,5).forEach(([r,a],o)=>n[o?"lineTo":"moveTo"](t+r,e+a)),n.closePath(),n.fill()}function dp(n,t,e,i){let s=ke(256,256),r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.fillStyle=r.strokeStyle=e,r.globalAlpha=i;for(let[a,o,l]of[[64,64,40],[192,192,40],[192,64,9],[64,192,9]])n(r,a,o,l);return s}function pp(n,t,e){let r=Math.round(2284.8),a=3.15*272,o=ke(640,r),l=ke(640,r),c=o.getContext("2d"),u=l.getContext("2d"),f=n.tip==="theme",h=(E,b,A)=>{let P=I=>[1,3,5].map(G=>parseInt(I.slice(G,G+2),16)),S=P(E),M=P(b);return"#"+S.map((I,G)=>Math.round(I+(M[G]-I)*A).toString(16).padStart(2,"0")).join("")},d={gold:["#c08a35","#ffe9ac","#e2b458"],silver:["#aeb9c6","#ffffff","#cfd8e2"],none:null}[n.ring],m=t.paper||h(n.base,"#ffffff",.9),y=(E,b=!0)=>{E(c,"c"),b&&E(u,"f")},g=(E,b,A)=>{if(!d)return h(n.base,"#ffffff",.5);let P=E.createLinearGradient(0,0,640,0);for(let S=0;S<=8;S++)P.addColorStop(S/8,d[[0,1,2,1][S%4]]);return P},p=(E,b)=>b==="c"?g(E):d?"#0044bb":"#00c800";c.fillStyle=f?m:"#fbfaf6",c.fillRect(0,0,640,r),u.fillStyle="#00c800",u.fillRect(0,0,640,r);for(let E=a;E<r;E+=7)c.fillStyle=`rgba(110,112,120,${E%14<7?.045:.085})`,c.fillRect(0,E,640,3);c.fillStyle={theme:n.base,cork:"#d98f45",white:"#fdfcf8",black:"#16161a"}[n.tip],c.fillRect(0,0,640,a);let x=7,v=()=>(x=x*16807%2147483647)/2147483647;if(n.tip==="cork")for(let E=0;E<620;E++)c.fillStyle=v()<.68?"rgba(255,214,150,.42)":"rgba(142,78,28,.3)",c.beginPath(),c.ellipse(v()*640,v()*a,4+v()*14,4+v()*10,v()*3,0,7),c.fill();if(f){let E={g:c,f:u,both:y,foil:p,metal:d,light:m,cw:640,tip:a,art:e,cfg:n};t.cigTip(E),t.cigBand(E);for(let b=0;b<9;b++)for(let A=0;A<4;A++)c.globalAlpha=.1,c.fillStyle=c.strokeStyle=n.base,t.motif(c,(A+b%2/2)*640/4+60,a+210+b*142,30),c.globalAlpha=1}else d&&y((E,b)=>{E.fillStyle=p(E,b),E.fillRect(0,a-40,640,20),E.fillRect(0,a-12,640,6)});c.fillStyle="rgba(0,0,0,.09)",c.fillRect(640/2,0,2,r),c.fillStyle=f||n.tip==="black"?"rgba(255,255,255,.4)":"rgba(60,36,14,.5)";for(let[E,b]of(t.holes||[1.22,1.32]).entries())for(let A=6;A<640;A+=20)c.beginPath(),c.arc(A+(E%2?10:0),b*272,2.1,0,7),c.fill();let _=f?n.base:"#27406e";return c.textAlign="center",c.fillStyle=_,t.cigName({g:c,both:y,foil:p,metal:d,name:_,cw:640,tip:a,theme:f,art:e,cfg:n}),{color:o,foil:l}}function Au(n,t){let e=ke(256,256),i=e.getContext("2d"),s=11,r=()=>(s=s*16807%2147483647)/2147483647;i.fillStyle=n==="filter"?"#e4e0d6":"#5a3517",i.fillRect(0,0,256,256);for(let a=0;a<(n==="filter"?2600:420);a++){let o=r()*256,l=r()*256,c=r()*7,u=n==="filter"?4:14+r()*26;i.strokeStyle=n==="filter"?r()<.5?"rgba(255,255,255,.75)":"rgba(120,112,96,.42)":["#9c6631","#7a4a20","#3a210d","#b98445"][r()*4|0],i.lineWidth=n==="filter"?1:3+r()*4,i.beginPath(),i.moveTo(o,l),i.lineTo(o+Math.cos(c)*u,l+Math.sin(c)*u),i.stroke()}if(t){let a=i.createRadialGradient(128,122,6,128,128,62);a.addColorStop(0,"#5a4a44"),a.addColorStop(.7,"#8d7c70"),a.addColorStop(1,"#b9aa9b"),i.save(),i.shadowColor="rgba(255,255,255,.9)",i.shadowOffsetY=3,i.shadowBlur=2,i.fillStyle=a,qi(i,128,128,54,0),i.restore()}return i.strokeStyle="#fbfaf6",i.lineWidth=9,i.beginPath(),i.arc(128,128,125,0,7),i.stroke(),e}var bl=[["matte","\u54D1\u5149"],["gloss","\u4EAE\u819C"],["pearl","\u73E0\u5149"],["rainbow","\u6781\u5149"],["ice","\u788E\u51B0"],["wave","\u6C34\u6CE2"],["star","\u661F\u5C18"],["prism","\u68F1\u955C"]];function mp(){let n={uPlate:{value:null},uFilm:{value:4},uAmt:{value:.6}},t=new oi({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.06,vertexColors:!0});return t.userData.u=n,t.onBeforeCompile=e=>{Object.assign(e.uniforms,n);let i=s=>s.replace("varying vec3 vNormal","centroid varying vec3 vNormal");e.vertexShader=e.vertexShader.replace("#include <normal_pars_vertex>",i(re.normal_pars_vertex)).replace("#include <common>",`#include <common>
attribute vec3 aT; attribute float aE; centroid varying vec3 vT; centroid varying float vE;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vT = normalMatrix * aT; vE = aE;`),e.fragmentShader=e.fragmentShader.replace("#include <normal_pars_fragment>",i(re.normal_pars_fragment)).replace("#include <common>",`#include <common>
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
 vec3 goldC = mix(vec3(.42, .23, .05), vec3(1., .76, .32), smoothstep(.0, .55, inkL)), silvC = mix(vec3(.36, .41, .50), vec3(.97, .98, 1.), smoothstep(.04, .5, inkL)); { float hi = max(sampledDiffuseColor.r, max(sampledDiffuseColor.g, sampledDiffuseColor.b)), sat = (hi - min(sampledDiffuseColor.r, min(sampledDiffuseColor.g, sampledDiffuseColor.b))) / max(hi, .001); silvC = mix(silvC, sampledDiffuseColor.rgb * 1.55 + .035, smoothstep(.12, .5, sat) * .85); }
 diffuseColor.rgb = mix(diffuseColor.rgb, goldC, fk.r); diffuseColor.rgb = mix(diffuseColor.rgb, silvC, fk.g); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.25 + .03, fk.b);
 vec4 pk = texture2D(uPlate, vMapUv); float up = pk.b;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = uFilm < .5 ? .62 : .46; roughnessFactor = mix(roughnessFactor, .2, metalK); roughnessFactor = mix(roughnessFactor, .28, fk.b * .8);").replace("#include <metalnessmap_fragment>","float metalnessFactor = clamp(metalK * .6 + fk.b * .42, 0., 1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec2 dx = dFdx(vMapUv), dy = dFdy(vMapUv); float h0 = lift(vMapUv); vec2 dh = vec2(lift(vMapUv + dx) - h0, lift(vMapUv + dy) - h0) * .016;
   vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 g = sign(det) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(det) * normal - g); }`).replace("#include <clearcoat_normal_fragment_maps>","clearcoatNormal = mix(clearcoatNormal, normal, step(.001, up)); clearcoatNormal = normalize(clearcoatNormal);").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.clearcoat = max(uFilm < .5 ? 0. : uFilm < 1.5 ? 1. : .55, up); material.clearcoatRoughness = mix(uFilm < 1.5 ? .05 : .12, .04, up);
 { float bend = clamp(vE, 0., 1.); material.clearcoat *= 1. - .45 * bend; material.clearcoatRoughness = mix(material.clearcoatRoughness, .36, bend); /* \u6298\u75D5\u4E0A\u7684\u819C\u6563\u4E00\u70B9 */
   vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .18); /* \u4E00\u4E2A\u50CF\u7D20\u91CC\u6CD5\u7EBF\u8F6C\u4E86\u591A\u5C11\uFF0C\u5C31\u7CCA\u591A\u5C11\uFF0C\u53CD\u5149\u4E0D\u4F1A\u788E\u6210\u4E00\u8282\u4E00\u8282 */
   float a = material.clearcoatRoughness * material.clearcoatRoughness; material.clearcoatRoughness = min(1., pow(a * a + vary, .25)); a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary, .25)); }`).replace("#include <opaque_fragment>",`
 { vec3 V = normalize(vViewPosition), T = normalize(vT), B = normalize(cross(normal, T)); vec3 Hv = normalize(V + normalize(vec3(-.35, .55, .8)));
   float a = dot(Hv, T), b = dot(Hv, B), lit = pow(max(dot(normal, Hv), 0.), 3.); vec2 q = vMapUv * vec2(15.6, 11.1);
   vec4 lam = laminate(q, a, b); lam.a *= 1. - .72 * pk.a; float plain = 1. - clamp(metalK + fk.b, 0., 1.);
   outgoingLight += lam.rgb * lam.a * uAmt * (.1 + .9 * lit) * (.42 * plain + .3 * metalK) * (.45 + .55 * smoothstep(.0, .35, inkL));
   vec2 s = h22(floor(q * 74.)); float gl = pow(.5 + .5 * cos((a * cos(s.x * 6.28) + b * sin(s.x * 6.28)) * 34. + s.y * 44.), 22.);
   outgoingLight += mix(rainbow(a * 2.4 + b * 1.2 + q.x * .12 + q.y * .1), vec3(.42, .72, 1.08), .74) * fk.b * (.07 + .27 * lit) + gl * (fk.b * .42 + metalK * .1) * (.25 + lit); }
outgoingLight = min(outgoingLight, vec3(1.9));
#include <opaque_fragment>`)},t}function gp(n){return()=>new Ke({transparent:!0,depthWrite:!1,side:Ze,toneMapped:!1,blending:Ns,blendSrc:Fs,blendDst:Hi,uniforms:{uS:{value:n},uCr:{value:0},uFade:{value:1}},vertexShader:`attribute vec3 aT; varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform float uCr;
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
 float veil = .0012 * two + uCr * .03 + fo.g * .008; spec = min(spec, 1.7); gl_FragColor = vec4((vec3(.95, .975, 1.) * spec + vec3(.82, .88, .96) * veil) * uFade, clamp(veil * 2. + spec * .55, 0., .92) * uFade); }`})}var E1="smokesager",qr=typeof De>"u"?{}:De,xp="queen",Ru=n=>xp=n,Xr=n=>n+(qr[n]?"?v="+qr[n][0]:""),Cu=(n,t=xp)=>{let e="assets/"+t+"/"+n;return Xr(qr[e]?e:"assets/"+n)},Yr=n=>Cu(n+".webp"),Wr=n=>new URL(n,location.href).href,T1=n=>new Promise(t=>setTimeout(t,n)),Oa=new Map,vp=new Set,Sl=import.meta.url,wl=globalThis.caches?caches.open(E1).catch(()=>null):Promise.resolve(null);async function El(n){let t=await wl,e=new Set(t?(await t.keys()).map(i=>i.url):[]);return Object.keys(qr).filter(i=>(!/^assets\/[^/]+\//.test(i)||i.startsWith("assets/"+n+"/"))&&!e.has(Wr(Xr(i))))}async function _p(n,t){for(let e=0;;e++){let i=0,s,r=new AbortController,a=()=>{clearTimeout(s),s=setTimeout(()=>r.abort(),15e3)};try{a();let o=await fetch(n,{signal:r.signal}),l=o.headers.get("content-type")||"";if(!o.ok||l.includes("text/html"))throw Error(n+" "+o.status);let c=[];if(o.body)for(let h=o.body.getReader();;){let{done:d,value:m}=await h.read();if(d)break;a(),c.push(m),i+=m.length,t(m.length)}else c.push(await o.arrayBuffer());let u=new Blob(c,{type:l}),f=await wl;if(!u.size)throw Error(n+" \u7A7A\u7684");return f&&await f.put(Wr(n),new Response(u,{headers:{"content-type":l}})).then(()=>vp.add(n),()=>{}),u}catch(o){if(t(-i),e>=3)throw o;await T1(500*2**e)}finally{clearTimeout(s)}}}function Tl(n,t){let e=n.reduce((a,o)=>a+qr[o][1],0)||1,i=[],s=0,r=a=>{s+=a,t(Math.min(1,s/e))};for(let a of n){let o=Xr(a);Oa.set(o,new Promise((l,c)=>i.push(()=>_p(o,r).then(l,c)))),Oa.get(o).catch(()=>{})}for(let a=0;a<6;a++)(async()=>{for(;i.length;)await i.shift()()})();return Promise.all(Oa.values()).then(()=>{for(let a of vp)Oa.delete(a)})}async function zs(n){let t=Oa.get(n);if(t)return t;let e=await(await wl)?.match(Wr(n));return e?e.blob():_p(n,()=>{})}async function Iu(){let n=await wl;if(!n)return;let t=await fetch("./",{cache:"no-cache"});if(!t.ok||!(await t.clone().text()).includes(new URL(Sl).search.slice(1)))return;await n.match(Sl)||await n.add(Sl),await n.put(Wr("./"),t);let e=new Set([Sl,...Object.keys(qr).map(i=>Wr(Xr(i)))]);for(let i of await n.keys())i.url!==Wr("./")&&!e.has(i.url)&&await n.delete(i);navigator.storage?.persist?.().catch(()=>{})}async function yp(n){let t=await zs(Yr(n));try{return await createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let e=new Image,i=URL.createObjectURL(t);return e.src=i,await e.decode(),URL.revokeObjectURL(i),e}}var Al=n=>(n.wrapS=n.wrapT=bi,n.repeat.set(1,-1),n.offset.set(0,1),n);async function xi(n,{mips:t=!0,srgb:e=!0,aniso:i=4}={}){let s=await yp(n),r=new xn(s);return r.flipY=!1,e&&(r.colorSpace=Un),r.generateMipmaps=t,t||(r.minFilter=fn),r.anisotropy=i,r.aspect=s.height/s.width,r.needsUpdate=!0,r.onUpdate=()=>{s.close?.(),r.onUpdate=null},Al(r)}function Rn(n,{srgb:t=!0,up:e=!0}={}){let i=new Qo(n);return t&&(i.colorSpace=Un),i.anisotropy=4,i.wrapS=i.wrapT=bi,e&&(i.flipY=!1,Al(i)),i}var Zr=n=>{n&&(n.userData.rt?.dispose(),n.dispose())};function Mp(n,t){let e=`uniform sampler2D t; uniform vec2 px; float q(vec2 o){ vec2 p = vec2(v.x, V) * .5; p = clamp(p, px * .5, .5 - px * .5); return texture2D(t, p + o * .5).r; }
`,i=l=>e.replace("V)",l?"1. - v.y)":"v.y)"),s={normal:t.mat(i(!0)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(vec2(-d(q(vec2(0.))), d(q(vec2(1., 0.)))) * .5 + .5, 1., 1.); }",{t:{value:null},px:{value:new at}}),orm:t.mat(i(!0)+"void main(){ gl_FragColor = vec4(q(vec2(1.)), q(vec2(0., 1.)), 1., 1.); }",{t:{value:null},px:{value:new at}}),planes:t.mat(i(!1)+"void main(){ gl_FragColor = vec4(q(vec2(0.)), q(vec2(1., 0.)), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new at}}),slopes:t.mat(i(!1)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(d(q(vec2(0.))), d(q(vec2(1., 0.))), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new at}}),mask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ float m = texture2D(t, vec2(v.x, v.y)).r; gl_FragColor = vec4(m, mix(.80, .24, m), m, 1.); }",{t:{value:null},px:{value:new at}}),merge:t.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 a = texture2D(t, v).rgb, b = texture2D(u, v).rgb; gl_FragColor = vec4(a.g, a.b, b.r, b.g); }",{t:{value:null},u:{value:null},px:{value:new at}}),cigmask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb; gl_FragColor = vec4(c.b / .733, c.g, c.b / .733, 1.); }",{t:{value:null},px:{value:new at}})},r=(l,c,u,f=!0)=>new ti(l,c,{type:u?Gi:Qn,format:Nn,depthBuffer:!1,generateMipmaps:f,minFilter:f?pi:fn,magFilter:fn,wrapS:bi,wrapT:bi,anisotropy:4}),a=(l,c,u,f)=>{let h=s[l];h.uniforms.t.value=c;let d=c.image;return h.uniforms.px.value.set(1/d.width,1/d.height),f&&(h.uniforms.u.value=f),t.run(h,u),n.setRenderTarget(null),u.texture.userData.rt=u,u.texture},o=async l=>{let c=await yp(l),u=new xn(c);return u.flipY=!1,u.generateMipmaps=!1,u.minFilter=u.magFilter=fn,u.needsUpdate=!0,{t:u,w:c.width,h:c.height,done:()=>{u.dispose(),c.close?.()}}};return{raw:o,out:r,pass:a,async relief(l){let c=await o(l),u=a("normal",c.t,r(c.w/2,c.h/2,!0)),f=a("orm",c.t,r(c.w/2,c.h/2,!1));return c.done(),[u,f]},async planes(l){let c=await o(l),u=a("planes",c.t,r(c.w/2,c.h/2,!1));return c.done(),u},async slopes(l){let c=await o(l),u=a("slopes",c.t,r(c.w/2,c.h/2,!0,!1));return c.done(),u},async mask(l){let c=await o(l),u=a("mask",c.t,r(c.w,c.h,!1));return c.done(),Al(u)},merge(l,c){let u=Rn(l,{srgb:!1}),f=Rn(c,{srgb:!1}),h=a("merge",u,r(l.width,l.height,!1),f);return u.dispose(),f.dispose(),h},cigmask(l){let c=Rn(l,{srgb:!1}),u=a("cigmask",c,r(l.width,l.height,!1));return c.dispose(),Al(u)}}}var A1="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",Hs=(n,t,e={})=>new ti(Math.max(1,n|0),Math.max(1,t|0),{type:Gi,format:Nn,depthBuffer:!1,minFilter:fn,magFilter:fn,generateMipmaps:!1,...e});function bp(n){let t=new de(new vn(2,2)),e=new Rr,i=new ba(-1,1,1,-1,0,1);return t.frustumCulled=!1,e.add(t),{mat:(s,r)=>new Ke({vertexShader:A1,fragmentShader:`precision highp float; varying vec2 v;
`+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1}),run(s,r){t.material=s,n.setRenderTarget(r),n.render(e,i)},geo:t.geometry}}var Pu="float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }";function Sp(n,t){let e=(o,l)=>Hs(o,o,{type:Qn,generateMipmaps:!0,minFilter:pi,wrapS:l,wrapT:l,anisotropy:4}),i=e(1024,ga),s=e(256,bi),r=t.mat(Pu+`float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.5 + sn(p*2.03+3.7)*.27 + sn(p*4.1+7.1)*.15 + sn(p*8.3+1.9)*.08; }
void main(){ vec2 q = (v - .5) * 40.; float grain = sf(q * .55 + 3.), vein = pow(1. - abs(sf(q * .32 + sf(q * .8) * 1.4) * 2. - 1.), 9.) * smoothstep(.35, .75, sf(q * .21 + 9.)); gl_FragColor = vec4(grain, vein, sn(q * 11.) * .6 + h(floor(q * 25.6)) * .4, 1.); }`,{}),a=t.mat(Pu+`float pn(vec2 p, float w, float s){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 a = mod(i, w) + s, c = mod(i + 1., w) + s; return mix(mix(h(a), h(vec2(c.x, a.y)), f.x), mix(h(vec2(a.x, c.y)), h(c), f.x), f.y); } float pf(float w, float s){ float r = 0., k = .5; for (int i = 0; i < 5; i++) { r += pn(v * w, w, s) * k; w *= 2.; k *= .5; s += 17.3; } return r / .97; }
void main(){ gl_FragColor = vec4(pf(4., 1.), pf(5., 41.), pf(8., 83.), pf(3., 127.)); }`,{});return t.run(r,i),t.run(a,s),r.dispose(),a.dispose(),n.setRenderTarget(null),{stone:i,cloud:s}}async function Rl(n,t,e,i="env"){let s=await e.raw(i),r=Hs(s.w,s.h),a=t.mat("uniform sampler2D t; void main(){ vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); gl_FragColor = vec4(c / (1. - c * .985), 1.); }",{t:{value:s.t}});t.run(a,r),r.texture.mapping=ma;let o=new Ar(n),l=o.fromEquirectangular(r.texture);return o.dispose(),r.dispose(),a.dispose(),s.done(),n.setRenderTarget(null),l}var Cl=new D(-6.2,8.2,9);async function wp(n,t,e,i){let s=await xi("cave",{mips:!1}),r=new be;r.matrixAutoUpdate=!1,t.add(r);let a=new de(new vn(150,120),new Ke({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:s},uDim:{value:1},uBeam:{value:new D}},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 p; uniform sampler2D t; uniform float uDim; uniform vec3 uBeam; void main(){ float y = abs(p.y) + .2, x = p.x / 34. + .5; vec3 c = texture2D(t, vec2(1. - abs(mod(x, 2.) - 1.), .545 - min(y / 48., .53))).rgb; c *= mix(1.15, .16, smoothstep(0., 30., y)) * mix(.34, 1., smoothstep(1.25, .25, abs(x - .5) * 1.6)); vec2 d = normalize(vec2(.62, -.78)), o = p - vec2(-17., 30.); float al = dot(o, d), ac = dot(o, vec2(-d.y, d.x)); float beam = exp(-ac * ac / (3. + al * al * .035)) * smoothstep(0., 9., al) * smoothstep(46., 10., al); gl_FragColor = vec4((c * .60 + uBeam * beam * .75) * uDim, 1.); }"}));a.position.z=-30,a.renderOrder=-3,r.add(a);let o=()=>Array.from({length:3},()=>new xe(0,0,0,0)),l={tR:{value:null},tA:{value:null},tB:{value:null},tC:{value:null},tS:{value:i.texture},uRes:{value:new at(1,1)},uA:{value:1},uDim:{value:1},uFoot:{value:o()},uTurn:{value:o()},uTall:{value:new D},uKey:{value:Cl.clone()},uAmb:{value:new D},uDark:{value:new D},uPale:{value:new D},uVein:{value:new D},uFire:{value:new xe(0,0,0,0)},uEmber:{value:new xe(0,0,0,0)}},c=new de(new vn(130,110).rotateX(-Math.PI/2),new Ke({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:l,vertexShader:"varying vec3 p; varying vec3 w; varying vec3 n; void main(){ p = position; n = normalMatrix * vec3(0., 1., 0.); vec4 m = modelViewMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 p; varying vec3 w; varying vec3 n; uniform sampler2D tR, tA, tB, tC, tS; uniform vec2 uRes; uniform float uA, uDim; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber; uniform vec3 uKey, uTall, uAmb, uDark, uPale, uVein;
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
 float far = length(q * vec2(.62, 1.)); gl_FragColor = vec4(c, uA * smoothstep(27., 9., far)); }`}));c.renderOrder=-2,r.add(c);let u=n.getContext(),f=u.getInternalformatParameter(u.RENDERBUFFER,u.RGBA16F,u.SAMPLES)||[],h=Math.min(4,f.length?Math.max(...f):0),d,m,y=[],g=[],p={w:0,h:0},x=()=>({value:new at}),v=()=>({value:null}),_=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = vec3(0.); float n = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 c = min(texture2D(t, v + (vec2(x, y) * 2. - 1.) * px).rgb, 24.); float l = max(c.r, max(c.g, c.b)), k = 1. / (1. + l * .4); s += c * (smoothstep(.85, 2.2, l) + .012) * k; n += k; } gl_FragColor = vec4(s / n, 1.); }",{t:v(),px:x()}),E=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = texture2D(t, v).rgb * 4.; s += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(s / 8., 1.); }",{t:v(),px:x()}),b=e.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 s = 2. * (texture2D(u, v + px).rgb + texture2D(u, v - px).rgb + texture2D(u, v + vec2(px.x, -px.y)).rgb + texture2D(u, v - vec2(px.x, -px.y)).rgb) + texture2D(u, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(0., px.y) * 2.).rgb + texture2D(u, v - vec2(0., px.y) * 2.).rgb; gl_FragColor = vec4(texture2D(t, v).rgb + s / 12., 1.); }",{t:v(),u:v(),px:x()}),A=e.mat(Pu+`uniform sampler2D t, b; uniform float uT;
vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)), s = .8 - .04; if (p < s) return c; float d = 1. - s, n = 1. - d * d / (p + d - s); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
void main(){ vec3 c = texture2D(t, v).rgb + texture2D(b, v).rgb * .16; vec2 e = v - .5; c *= 1. - .58 * smoothstep(.25, .95, length(e * vec2(.9, 1.05)) * 1.25); c = neutral(max(c * 1.16, 0.));
 c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c = mix(c, c * c * (3. - 2. * c), .16); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c += (h(v * 911. + fract(uT)) - .5) * .012; gl_FragColor = vec4(c, 1.); }`,{t:v(),b:v(),uT:{value:0}}),P=()=>{d?.dispose(),m?.dispose(),[...y,...g.flat()].forEach(k=>k.dispose()),y=[],g=[]},S=new Se,M=new Se,I=(k,H,Q)=>{k.uniforms.t.value=H.texture,k.uniforms.px.value.set(1/H.width,1/H.height),e.run(k,Q)};return{world:r,U:l,back:a,table:c,last:A,res:p,dress:({beam:k=[.075,.115,.15],amb:H=[.2,.3,.4],stone:Q=[.01,.0125,.017,.036,.046,.06,.03,.046,.062]},V)=>{a.material.uniforms.uBeam.value.fromArray(k),l.uAmb.value.fromArray(H),l.uDark.value.fromArray(Q),l.uPale.value.fromArray(Q,3),l.uVein.value.fromArray(Q,6),V&&(a.material.uniforms.t.value.dispose(),a.material.uniforms.t.value=V)},get full(){return d},size(k,H,Q){let V=Math.round(k*Q),F=Math.round(H*Q);if(!(V===p.w&&F===p.h)){n.setPixelRatio(1),n.setSize(V,F,!1),p.w=V,p.h=F,P(),d=Hs(V,F,{depthBuffer:!0,samples:h}),m=Hs(V/2,F/2,{depthBuffer:!0}),y=[4,8,16].map(O=>Hs(V/O,F/O));for(let O=0,J=V/2,$=F/2;O<5;O++,J/=2,$/=2)g.push([Hs(J,$),Hs(J,$)]);l.uRes.value.set(V,F),[l.tR.value,l.tA.value,l.tB.value,l.tC.value]=[m,...y].map(O=>O.texture)}},render(k,H,Q,{mirror:V=!0,hide:F=[]}={}){S.makeRotationX(H),r.matrix.copy(S),c.position.y=a.position.y=Q;let O=Math.max(0,Math.min(1,(H+.1)/.13));if(l.uA.value=O,c.visible=O>.01,n.setClearColor(0,1),V&&O>.01&&H>.005){M.makeScale(1,-1,1),M.elements[13]=2*Q,r.matrix.multiply(M),c.visible=!1;let $=F.map(kt=>kt.visible);F.forEach(kt=>kt.visible=!1),t.updateMatrixWorld(!0),n.setRenderTarget(m),n.render(t,k),F.forEach((kt,ne)=>kt.visible=$[ne]),c.visible=!0,r.matrix.copy(S);let xt=m;for(let kt of y)I(E,xt,kt),xt=kt}t.updateMatrixWorld(!0),n.setRenderTarget(d),n.render(t,k),I(_,d,g[0][0]);for(let $=1;$<5;$++)I(E,g[$-1][0],g[$][0]);let J=g[4][0];for(let $=3;$>=0;$--)b.uniforms.t.value=g[$][0].texture,b.uniforms.u.value=J.texture,b.uniforms.px.value.set(1/J.width,1/J.height),e.run(b,g[$][1]),J=g[$][1];A.uniforms.t.value=d.texture,A.uniforms.b.value=J.texture,e.run(A,null)}}}var ni=56,Lu=5.6,Il=30,Pl=class{constructor(t,e){let i=this.g=new we,s=[];this.pos=new rn(new Float32Array(ni*6),3).setUsage(Ur),this.k=new rn(new Float32Array(ni*8),4).setUsage(Ur),i.setAttribute("position",this.pos),i.setAttribute("k",this.k),this.m=new rn(new Float32Array(ni*2),1).setUsage(Ur),i.setAttribute("m",this.m);for(let l=0;l<ni-1;l++)s.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);i.setIndex(s);let r={transparent:!0,depthWrite:!1,toneMapped:!1,side:Ze,blending:Ns,blendSrc:Fs,blendDst:Hi};this.u={t:{value:e.texture},uT:{value:0},uGlow:{value:0},uTint:{value:new D(1,1,1)}},this.line=new de(i,new Ke({...r,uniforms:this.u,vertexShader:"attribute vec4 k; attribute float m; varying vec4 q; varying float far; void main(){ q = k; far = m; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec4 q; varying float far; uniform sampler2D t; uniform float uT, uGlow; uniform vec3 uTint;
void main(){ float w = q.w, x = q.x / w, a = q.y, e = uT - a, old = smoothstep(.25, 1.7, a); // e\uFF1A\u8FD9\u4E00\u6BB5\u662F\u54EA\u4E00\u523B\u5192\u51FA\u6765\u7684\uFF0C\u7EB9\u8DEF\u8DDF\u7740\u5B83\u8D70
 vec4 n = textureLod(t, vec2(x * .10 + .3, e * .115), 2.4); float bend = (n.r - .5) * 1.5 + (textureLod(t, vec2(x * .22 + .7, e * .27 + a * .03), 2.4).g - .5) * .8; float y = x + bend * old;
 float line = exp(-pow(x * w / (.030 + a * .022), 2.)) * (1. - smoothstep(.5, 1.6, a) * .75);
 float r = textureLod(t, vec2(y * .30 + .1, e * .085 + .4), 2.4).b, r2 = textureLod(t, vec2(y * .52 - a * .02, e * .16), 2.4).a; float silk = pow(1. - abs(r * 2. - 1.), 7.) + .55 * pow(1. - abs(r2 * 2. - 1.), 9.);
 float body = exp(-y * y * 3.4) * smoothstep(1., .55, abs(x)); float d = line * .62 + old * body * (.13 + silk * .62); d *= q.z * smoothstep(.05, .7, far) * smoothstep(0., .95, far - y * y * .45 + (n.a - .5) * 1.3 * old) * /* \u65AD\u53E3\uFF1A\u79BB\u65AD\u5F00\u5904\u8D8A\u8FD1\u8D8A\u6DE1\uFF0C\u4E24\u8FB9\u5148\u6CA1\u3001\u4E2D\u95F4\u540E\u6CA1\uFF0C\u518D\u88AB\u4E91\u7EB9\u54AC\u788E\uFF0C\u4E0D\u4F1A\u662F\u4E00\u5200\u5207\u5E73 */ smoothstep(${Lu.toFixed(1)}, 1.8, a) * smoothstep(0., .05, a);
 vec3 c = mix(vec3(.34, .42, .54), vec3(.55, .62, .72), clamp(silk * .6 + line, 0., 1.)) * uTint + vec3(1., .30, .07) * uGlow * exp(-a * 7.); d = min(d, .8); gl_FragColor = vec4(c * d, d); }`})),this.line.frustumCulled=!1,this.line.renderOrder=6,this.line.visible=!1,t.add(this.line);let a=this.pg=new ul,o=new vn(1,1);a.index=o.index,a.setAttribute("position",o.attributes.position),a.setAttribute("uv",o.attributes.uv),this.a=new Sa(new Float32Array(Il*4),4).setUsage(Ur),this.b=new Sa(new Float32Array(Il*4),4).setUsage(Ur),a.setAttribute("A",this.a),a.setAttribute("B",this.b),this.cloud=new de(a,new Ke({...r,uniforms:{t:{value:e.texture},uTint:this.u.uTint},vertexShader:"attribute vec4 A, B; varying vec2 v; varying vec3 q; void main(){ v = uv; q = B.yzw; vec4 m = modelViewMatrix * vec4(A.xyz, 1.); float c = cos(B.x), s = sin(B.x); m.xy += mat2(c, s, -s, c) * position.xy * A.w; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying vec3 q; uniform sampler2D t; uniform vec3 uTint; // q\uFF1A\u6D53\u5EA6\u3001\u6D3B\u4E86\u591A\u5C11\u3001\u968F\u673A\u6570
void main(){ vec2 p = v - .5; float r = length(p) * 2.; if (r >= 1. || q.x < .002) discard; vec2 s = vec2(q.z, q.z * 1.7); vec4 a = textureLod(t, p * vec2(.30, .24) + s + q.y * .06, 1.6); vec4 b = textureLod(t, p * vec2(.62, .46) + s * 2.3 - q.y * .12 + (a.rg - .5) * .34, 1.);
 float n = a.r * .55 + b.g * .45, m = 1. - r; float e = mix(.34, .60, q.y), silk = pow(1. - abs(b.b * 2. - 1.), 3.); float d = smoothstep(e, e + .62, n * .70 + m * .42) * smoothstep(0., .75, m) * (.55 + .75 * silk); d *= q.x; float lit = clamp(.45 + (textureLod(t, p * vec2(.30, .24) + s + q.y * .06 + vec2(-.030, .040), 1.6).r - a.r) * -2.4 + p.y * .3, 0., 1.); vec3 c = mix(vec3(.17, .24, .34), vec3(.52, .60, .70), lit) * uTint; gl_FragColor = vec4(c * d, d); }`})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=7,this.cloud.visible=!1,t.add(this.cloud),this.path=[],this.p=[],this.row=Array.from({length:ni},()=>({a:0,x:0,y:0,z:0,w:0,s:0}))}trail(t,e,i){let s=this.path;for(s.length||(this.born=t),i*=Math.min(1,(t-this.born)/1.1),!s.length||t-s[0].t>.05?s.unshift({t,x:e.x,y:e.y,z:e.z,s:i}):Object.assign(s[0],{x:e.x,y:e.y,z:e.z,s:i});s.length>2&&t-s[s.length-1].t>Lu+.2;)s.pop()}puff(t,e,i,s,r,a,o,l,c,u){this.p.length>=Il&&this.p.shift(),this.p.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,size:o,grow:l,life:c,dens:u,age:0,r:Math.random()*6.3,w:(Math.random()-.5)*.35,k:Math.random()})}step(t,e){let i=t/1e3,s=this.path,r=!1;if(this.u.uT.value=e,s.length>1&&s.some(a=>a.s>.01)){r=!0;for(let l=0,c=0;l<ni;l++){let u=(l/(ni-1))**1.25*Lu,f=e-u;for(;c<s.length-2&&s[c+1].t>f;)c++;let h=s[c],d=s[c+1],m=Math.max(0,Math.min(1,(h.t-f)/Math.max(1e-4,h.t-d.t))),y=Math.min(1,u/2.2),g=f,p=h.x+(d.x-h.x)*m+y*y*(Math.sin(g*.9+u*.7)*.75+Math.sin(g*1.9+1.3)*.42+Math.sin(g*3.7+u)*.16*y),x=h.y+(d.y-h.y)*m+u*(2.7-.15*u)+.03,v=h.z+(d.z-h.z)*m,_=.16+1.75*y**1.7+u*.1,E=f<s[s.length-1].t?0:h.s+(d.s-h.s)*m;Object.assign(this.row[l],{a:u,x:p,y:x,z:v,w:_,s:E})}let a=this.row,o=(l,c,u)=>{let f=Math.max(0,Math.min(1,(l-c)/(u-c)));return f*f*(3-2*f)};for(let l=0;l<5;l++)for(let c=1;c<ni-1;c++){let u=a[c],f=a[c-1],h=a[c+1],d=Math.min(.5,u.a*.45),m=(u.a-f.a)/(h.a-f.a);u.x+=(f.x+(h.x-f.x)*m-u.x)*d,u.y+=(f.y+(h.y-f.y)*m-u.y)*d}for(let l=0;l<ni;l++){let c=a[l],u=a[Math.max(0,l-1)],f=a[Math.min(ni-1,l+1)],h=(f.y-u.y)/(f.a-u.a),d=1-o(c.w,.22,.6)*(1-o(h,.5,2));c.k=c.s*Math.min(1,Math.sqrt(3.4/Math.max(Math.hypot(h,(f.x-u.x)/(f.a-u.a)),.1))),c.m=3*Math.min(d,Math.min(1,c.s*4)),c.l=l?Math.hypot(c.x-u.x,c.y-u.y)/(c.w*.8+.12):0}for(let l=1;l<ni;l++)a[l].m=Math.min(a[l].m,a[l-1].m+a[l].l);for(let l=ni-2;l>=0;l--)a[l].m=Math.min(a[l].m,a[l+1].m+a[l+1].l);for(let l=0;l<ni;l++){let c=a[l];for(let u of[0,1])this.pos.setXYZ(l*2+u,c.x+(u?c.w:-c.w),c.y,c.z),this.k.setXYZW(l*2+u,u?c.w:-c.w,c.a,c.k,c.w),this.m.setX(l*2+u,c.m)}this.m.needsUpdate=!0,this.pos.needsUpdate=this.k.needsUpdate=!0}if(this.line.visible=r,this.p=this.p.filter(a=>(a.age+=i)<a.life),this.cloud.visible=this.p.length>0,this.p.length){r=!0;for(let a=0;a<Il;a++){let o=this.p[a];if(!o){this.b.setXYZW(a,0,0,1,0),this.a.setXYZW(a,0,0,0,0);continue}let l=Math.exp(-i*1.05),c=o.age/o.life;o.vx=o.vx*l+Math.sin(e*.8+o.k*9+o.y*.4)*i*.55,o.vy=o.vy*l+.62*i,o.vz*=l,o.x+=o.vx*i,o.y+=o.vy*i,o.z+=o.vz*i,o.r+=o.w*i,this.a.setXYZW(a,o.x,o.y,o.z,o.size+o.grow*(1-Math.exp(-o.age*.9))),this.b.setXYZW(a,o.r,o.dens*Math.min(1,c*9)*(1-c)**1.15,c,o.k)}this.a.needsUpdate=this.b.needsUpdate=!0}return r}clear(){this.path.length=0,this.p.length=0,this.line.visible=this.cloud.visible=!1}};var Ep=async n=>{let t=new Image;t.src=await n,await t.decode();let e=ke(t.naturalWidth,t.naturalHeight);return e.getContext("2d").drawImage(t,0,0),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),e};function R1(n){let e=Math.round(100*n.height/n.width),i=ke(100,e),s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,100,e);let r=s.getImageData(0,0,100,e).data,a=100,o=0,l=e,c=0;for(let u=3;u<r.length;u+=4)if(r[u]>24){let f=(u-3)/4%100,h=(u-3)/4/100|0;a=Math.min(a,f),o=Math.max(o,f),l=Math.min(l,h),c=Math.max(c,h)}return[a/100,l/e,(o+1)/100,(c+1)/e]}var Du=async n=>Tu(await Ep(n("logo")));async function Tp(n,t){let e=await Promise.all(n.sources.map(async s=>{let r=await Ep(t(s));return[s,{img:r,box:R1(r)}]})),i=Object.fromEntries(e);return Tu(i.logo.img),i}var Uu={};ec(Uu,{COLORS:()=>P1,FIXED:()=>I1,LOOK:()=>C1,back:()=>z1,cigBand:()=>Z1,cigName:()=>$1,cigTip:()=>Y1,frame:()=>U1,front:()=>k1,label:()=>N1,mark:()=>G1,motif:()=>D1,set:()=>F1,side:()=>H1,sources:()=>L1,top:()=>V1});var C1={film:"gloss",amt:.42,base:"#0c2247",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"silver",liner:"silver",tape:"silver"},I1={brand:"FROZEN QUEEN",kana:"\u30D5\u30ED\u30FC\u30BA\u30F3\u30FB\u30AF\u30A4\u30FC\u30F3",from:"BROWN DUST II",maker:"BROWN DUST II TOBACCO",tar:8,nic:.7,count:20,jan:"2000213",brandFx:"silver"},P1=[["#0c2247","\u591C\u84DD"],["#1d4f8f","\u51B0\u84DD"],["#2b1f55","\u7D2B"],["#0d0d11","\u9ED1"],["#a9cdec","\u6D45\u84DD"],["#f2f4f7","\u767D"]],L1=["bg","arch","queen","queen-fx","sign","logo"],D1=Gr,U1="#e6eef8",N1="\u51B0\u96EA\u5973\u738B",F1={tray:3107764,trayInk:"#e8eef6"},Ap=n=>({...n,fx:"none",k:Math.max(Et/n.img.height,Ct/n.img.width),x:Ct/2,y:Et/2}),O1=n=>({...n.arch,fx:"silver",k:.00465,x:2.75,y:5.59}),Rp=n=>({...n.queen,fx:"auto",plate:n["queen-fx"].img,k:.0033,x:2.96,y:5.945});function B1(n,t){let e=n.sign,i=e.img.width,s=e.img.height,[r,a,o,l]=e.box,c=t.warnB?[4.3,2.7,2.05]:[4.8,4,4],u=Math.min(c[0]/((o-r)*i),c[1]/((l-a)*s));return{...e,fx:"silver",k:u,x:Ct/2-((r+o)/2-.5)*i*u,y:c[2]-((a+l)/2-.5)*s*u}}var Cp=(n,t)=>{if(n.plate!=="color")return;let{g:e}=n,i=n.art.bg.img,s=Math.max(Et/i.height,Ct/i.width),r=i.width*s,a=i.height*s;e.save(),e.globalAlpha=.32,e.translate(t,0),e.scale(-1,1),e.drawImage(i,Ct/2-r/2,Et/2-a/2,r,a),e.restore()};function k1(n){let{g:t,plate:e,base:i,cfg:s,art:r}=n;if(n.put(Ap(r.bg)),n.put(O1(r)),n.put(Rp(r)),e==="color"){let o=us(i),l=t.createLinearGradient(0,0,0,2.7);l.addColorStop(0,o(.94)),l.addColorStop(.5,o(.62)),l.addColorStop(1,o(0)),t.fillStyle=l,t.fillRect(0,0,Ct,2.7)}n.plated(o=>q1(o,s,Ct/2,.56,1));let a=Et-3.1;if(e==="relief"&&s.warnF){let o=c=>`rgba(0,255,0,${c})`,l=t.createLinearGradient(0,a-.5,0,Et);l.addColorStop(0,o(0)),l.addColorStop(.2,o(.9)),l.addColorStop(1,o(1)),t.fillStyle=l,t.fillRect(0,a-.5,Ct,4)}s.warnF&&n.notice([[zr[s.nf],14]],a-.9,Et-.27,{ink:"#ffffff",glow:i})}function z1(n){let{cfg:t,art:e,base:i}=n,s=Ap(e.bg);n.put(s),n.put(B1(e,t)),W1(n,s,t.warnB?yl:Et-.6,t.warnB?1:.8);let r=t.warnB?yl-.12:Et-.45;n.plated(a=>cn(a,Ct/2,r-.2,1.5)),t.warnB&&n.notice([[Hr[t.nb],14],[Vr,13]],yl+.1,Et-.27,{ink:"#ffffff",glow:i})}function H1(n,t){Cp(n,Qt),!n.cfg.warnF&&(n.g.save(),n.g.translate(t==="left"?Qt:-Ct,0),n.put(Rp(n.art)),n.g.restore())}function V1(n){let{g:t,plate:e,cfg:i}=n;Cp(n,Qt*2+1),n.brand(Ct/2,Qt/2-.02,.6,Ct-1),n.plated(s=>cn(s,Ct/2,Qt/2+.36,1.3)),e!=="relief"&&(t.fillStyle=e==="color"?"#dfe6ee":"#00ff00",t.fillRect(.45,.42,Ct-.9,.025),t.fillRect(.45,Qt-.445,Ct-.9,.025))}var G1=(n,t)=>t==="side"?n.brand(2.9,.92,.47,3.4,{align:"left"}):n.brand(2.78,1.12,.36,1.75);function W1(n,t,e,i){let{g:s,plate:r,S:a,base:o,sheet:l}=n,c=l.tmp||=ke(Ct*a,Et*a),u=c.getContext("2d"),f=(h,d,m)=>{let y=h.createLinearGradient(0,e-i,0,Et);for(let[g,p]of d)y.addColorStop(Math.min(1,Math.max(0,(g-(e-i))/(Et-e+i))),m(p));return y};if(r!=="color"){s.fillStyle=f(s,[[e-i,0],[e,.66],[Et,1]],h=>r==="relief"?`rgba(0,255,0,${h})`:`rgba(0,0,0,${h})`),s.fillRect(0,e-i,Ct,Et);return}u.setTransform(a,0,0,a,0,0),u.globalCompositeOperation="source-over",u.clearRect(0,0,Ct,Et),u.imageSmoothingQuality="high",l.stamp(u,r,t),u.globalCompositeOperation="destination-in",u.fillStyle=f(u,[[e-i,0],[e-i*.3,.05],[e+.6,.16],[Et-.9,.3],[Et,.72]],h=>`rgba(0,0,0,${h})`),u.fillRect(0,0,Ct,Et),u.globalCompositeOperation="source-over",s.drawImage(c,0,0,Ct,Et),s.fillStyle=f(s,[[e-i,0],[e-i*.35,.16],[e+.25,.36],[Et-.8,.46],[Et,.76]],us(o)),s.fillRect(0,e-i,Ct,Et)}function q1(n,t,e,i,s){let r="letterSpacing"in n,a=.69*s,o=.018*a;n.font=`${a}px ${Ml}`,n.textAlign="left",n.textBaseline="alphabetic",r&&(n.letterSpacing=o+"px");let l=n.measureText(t.brand).width-(r?o:0),c=4.82*s/l;n.save(),n.translate(e-2.41*s,i+.46*s),n.scale(c,c),n.fillText(t.brand,0,0),n.restore(),r&&(n.letterSpacing="0px");let u=1.62*s,f=i+.98*s;cn(n,e,f,u);for(let h of[-1,1]){let d=e+h*1.08*s,m=e+h*2.41*s;n.fillRect(Math.min(d,m),f-.0065*s,Math.abs(m-d),.013*s),X1(n,e+h*.98*s,f,.06*s)}}function X1(n,t,e,i){n.beginPath(),n.moveTo(t,e-i),n.quadraticCurveTo(t+i*.1,e-i*.1,t+i,e),n.quadraticCurveTo(t+i*.1,e+i*.1,t,e+i),n.quadraticCurveTo(t-i*.1,e+i*.1,t-i,e),n.quadraticCurveTo(t-i*.1,e-i*.1,t,e-i),n.fill()}function Y1({both:n,foil:t,cw:e}){n((i,s)=>{i.fillStyle=t(i,s),i.fillRect(0,20,e,12),i.fillRect(0,40,e,3)});for(let i=0;i<4;i++)for(let s=0;s<6;s++)n((r,a)=>{r.globalAlpha=a==="c"?.5:.6,r.fillStyle=r.strokeStyle=t(r,a),Gr(r,(s+i%2/2)*e/6+26,96+i*62,13),r.globalAlpha=1});for(let i of[e*.25,e*.75])n((s,r)=>{s.fillStyle=s.strokeStyle=t(s,r),Gr(s,i,480,62)})}function Z1({both:n,foil:t,metal:e,light:i,cw:s,tip:r,art:a}){n((c,u)=>{c.fillStyle=t(c,u),c.fillRect(0,622,s,5),c.fillRect(0,765,s,5),e&&c.fillRect(0,r-40,s,40)}),n((c,u)=>{let f=ke(480,82),h=f.getContext("2d");h.translate(0,82),h.rotate(-Math.PI/2),h.drawImage(a.arch.img,102,460,84,480,0,0,82,480),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-in",h.fillStyle=u==="c"?e?"#f2f6fb":i:t(c,u),h.fillRect(0,0,480,82);for(let d=0;d<2;d++)c.drawImage(f,0,640,s,112)})}function $1({g:n,both:t,foil:e,metal:i,name:s,cw:r,tip:a,theme:o,art:l,cfg:c}){n.textAlign="center",n.fillStyle=s;for(let u of[r*.25,r*.75])n.font=`700 44px ${Ml}`,n.fillText(c.brand,u,a+66,286),cn(n,u,a+112,140),n.textAlign="center",o&&t((f,h)=>{let d=l.sign,m=d.box,y=(m[2]-m[0])*d.img.width,g=(m[3]-m[1])*d.img.height,p=470,x=Math.min(180,p*g/y),v=ke(p,x),_=v.getContext("2d");_.drawImage(d.img,m[0]*d.img.width,m[1]*d.img.height,y,g,0,0,p,x),_.globalCompositeOperation="source-in",_.fillStyle=h==="c"?i?i[2]:s:e(f,h),_.fillRect(0,0,p,x),f.save(),f.translate(u+x/2,a+190),f.rotate(Math.PI/2),f.drawImage(v,0,0),f.restore()})}var Bu={};ec(Bu,{COLORS:()=>j1,FIXED:()=>K1,LOOK:()=>J1,back:()=>pM,cigBand:()=>MM,cigName:()=>bM,cigTip:()=>yM,emblem:()=>hM,faceOut:()=>aM,frame:()=>nM,front:()=>dM,holes:()=>vM,hollow:()=>rM,ink:()=>Ip,inside:()=>sM,label:()=>lM,light:()=>oM,liner:()=>iM,mark:()=>xM,motif:()=>eM,paper:()=>_M,set:()=>cM,side:()=>mM,sources:()=>Q1,title:()=>Ou,titleFile:()=>tM,top:()=>gM});var J1={film:"gloss",amt:.42,base:"#f7a8bf",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"silver",tape:"gold"},K1={brand:"KIRBY",kana:"\u661F\u306E\u30AB\u30FC\u30D3\u30A3\u30FB\u30AF\u30EA\u30FC\u30E0\u30FB1",maker:"DREAM LAND TOBACCO",tar:1,nic:.1,count:20,jan:"2000220",brandFx:"gold"},j1=[["#f7a8bf","\u7C89"],["#fbf0df","\u5976\u6CB9"],["#e2506f","\u8349\u8393"],["#9fd3f2","\u5929\u84DD"],["#c3b1ee","\u6DE1\u7D2B"],["#1b1557","\u591C\u84DD"]],Q1=["logo","logo-c","logo-fx","face","crowd"],Ou='"Round","Hiragino Maru Gothic ProN",sans-serif',tM=["Round","round.woff2"],eM=(n,t,e,i)=>qi(n,t,e,i,.15),nM="#f0c458",iM="#eab8c6",sM="#e9bb55",rM=!0,aM=!0,oM=.72,lM="\u661F\u4E4B\u5361\u6BD4",cM={smoke:[1.16,1.03,.98],tray:16292532,trayInk:"#ffe2a8",beam:[.16,.085,.115],amb:[.36,.22,.34],stone:[.014,.0105,.016,.052,.04,.058,.058,.038,.056]},hM="star",Fu="#241a6e",Ip=n=>Na(n.base)==="#ffffff"?"#ffffff":Fu,Nu=(n,t,e,i,s={})=>({...n,fx:"none",k:t/n.img.width,x:e,y:i+t*n.img.height/n.img.width/2,...s}),Ll=(n,t)=>{n.plate==="color"&&(n.g.save(),t(n.g),n.g.restore())},Pp=(n,t,e)=>n.notice(t,e,Et-.27,Ip(n.cfg)===Fu?{ink:Fu,glow:"#ffe9ef",edge:.03,blur:.7}:{ink:"#ffffff",glow:n.base,edge:.05}),Lp=(n,t)=>n.plated(e=>{for(let[i,s,r,a]of t)qi(e,i,s,r,a||0)}),uM=(n,t,e,i,s)=>{let r=n.createRadialGradient(t,e,0,t,e,i),a=us("#ffe9ee");r.addColorStop(0,a(s)),r.addColorStop(.45,a(s*.55)),r.addColorStop(1,a(0)),n.fillStyle=r,n.fillRect(t-i,e-i,2*i,2*i)};function fM(n,t,e,i){let s=n,r=()=>(s=s*16807%2147483647)/2147483647,a=[];for(let o=0;o<t*30&&a.length<t;o++){let l=.05+.08*r()**2.2,c=.1+(e-.2)*r(),u=.1+(i-.2)*r();a.some(f=>Math.hypot(f[0]-c,f[1]-u)<f[2]+l+.28)||a.push([c,u,l,(r()-.5)*.9])}return a}var Dp=(n,t,e,i)=>Ll(n,s=>{s.fillStyle="rgba(255,255,255,.30)";for(let[r,a,o,l]of fM(i,26,t,e))qi(s,r,a,o,l)});function dM(n){let{cfg:t,art:e,plate:i}=n;Ll(n,l=>uM(l,2.2,3.4,6,.7));let s=Nu(e.face,4.15,Ct/2,2.86);n.put(s),i==="relief"&&n.put({...s,fx:"emboss"});let r=3.7,a=r*e["logo-c"].img.height/e["logo-c"].img.width,o=1.02;n.put({...Nu(e["logo-c"],r,Ct/2,o-a/2),fx:"auto",plate:e["logo-fx"].img}),i==="relief"&&n.put({...Nu(e.logo,r,Ct/2,o-a/2),fx:"emboss"}),n.text("CREAM 1",Ct/2+.02,2.72,.2,{font:Ou,weight:800,align:"center",track:.14,fx:"gold"}),Lp(n,[[Ct/2-.78,2.655,.065,.2],[Ct/2+.78,2.655,.065,-.2]]),t.warnF&&Pp(n,[[zr[t.nf],14]],5.72)}function pM(n){let{cfg:t,art:e,base:i,plate:s}=n,r=e.crowd.img;if(Ll(n,a=>{let o=Ct/r.width;a.drawImage(r,0,-.35,Ct,r.height*o)}),!!t.warnB){if(Ll(n,a=>{let o=us(i),l=a.createLinearGradient(0,3.45,0,4.8);l.addColorStop(0,o(0)),l.addColorStop(.55,o(.82)),l.addColorStop(1,o(1)),a.fillStyle=l,a.fillRect(0,3.45,Ct,Et)}),s==="relief"){let a=n.g,o=c=>`rgba(0,255,0,${c})`,l=a.createLinearGradient(0,4.1,0,4.8);l.addColorStop(0,o(0)),l.addColorStop(1,o(1)),a.fillStyle=l,a.fillRect(0,4.1,Ct,Et)}Pp(n,[[Hr[t.nb],14],[Vr,13]],4.5)}}function mM(n,t){Dp(n,Qt,Et,t==="left"?5:77)}function gM(n){Dp(n,Ct,Qt,31),n.plated(t=>cn(t,Ct/2,Qt/2,2.6)),Lp(n,[[.75,Qt/2,.13,.2],[Ct-.75,Qt/2,.13,-.2]])}function xM(n,t){n.plated(e=>t==="side"?cn(e,3.8,.68,1.75):cn(e,2.78,.98,1.2))}var vM=[1.18,1.27,1.36,1.45],_M="#fff5e4";function yM({g:n,both:t,foil:e,cw:i,art:s}){let r=s.face.img,a=250,o=a*r.height/r.width;t((l,c)=>{l.fillStyle=e(l,c),l.fillRect(0,20,i,12)});for(let l of[i*.25,i*.75])n.drawImage(r,l-a/2,104,a,o);t((l,c)=>{l.globalAlpha=c==="c"?.9:1,l.fillStyle=e(l,c);for(let u=0;u<3;u++)for(let f=0;f<6;f++)qi(l,(f+u%2/2)*i/6+30,436+u*72,14,.2);l.globalAlpha=1})}function MM({g:n,f:t,both:e,foil:i,cw:s,tip:r,cfg:a}){let o=[96,172,70,132,206,84,150,110],l=o.length,c=s/l,u=r+26,f=h=>{h.beginPath(),h.moveTo(-4,r-40),h.lineTo(-4,u);for(let d=0;d<l;d++){let m=d*c,y=c*.36,g=r+o[d];h.lineTo(m+c*.14,g-y),h.arc(m+c/2,g-y,y,Math.PI,0,!0),h.lineTo(m+c*.86,u),h.arc(m+c,u,c*.14,Math.PI,0)}h.lineTo(s+4,r-40),h.closePath()};e((h,d)=>{f(h),h.strokeStyle=i(h,d),h.lineWidth=9,h.stroke()}),f(n),n.fillStyle=a.base,n.fill(),f(t),t.fillStyle="#00c800",t.fill(),n.fillRect(0,r-48,s,16),t.fillRect(0,r-48,s,16)}function bM({both:n,foil:t,cw:e,tip:i}){n((s,r)=>{s.fillStyle=t(s,r),s.textAlign="center",s.font=`800 25px ${Ou}`;for(let a of[e*.25,e*.75])cn(s,a,i+290,190),s.fillText("CREAM 1",a,i+380),[[0,430,20],[30,486,14],[-20,536,11],[11,582,8],[-7,620,6]].forEach(([o,l,c],u)=>qi(s,a+o,i+l,c,u*.5))})}var Hu={};ec(Hu,{COLORS:()=>wM,FIXED:()=>SM,LOOK:()=>Fp,back:()=>zM,cigBand:()=>qM,cigName:()=>XM,cigTip:()=>WM,emblem:()=>IM,frame:()=>RM,front:()=>kM,holes:()=>PM,ink:()=>Op,inside:()=>CM,label:()=>DM,light:()=>LM,mark:()=>GM,motif:()=>NM,paper:()=>zp,set:()=>UM,side:()=>HM,sources:()=>EM,title:()=>TM,titleFile:()=>AM,top:()=>VM});var Fp={film:"gloss",amt:.42,base:"#234a1f",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"gold",tape:"gold"},SM={brand:"SNAKE EATER",kana:"\u30B9\u30CD\u30FC\u30AF\u30A4\u30FC\u30BF\u30FC\u30FB21",maker:"FOX UNIT TOBACCO",tar:21,nic:1.9,count:20,jan:"2000237",brandFx:"silver"},wM=[["#234a1f","\u4E1B\u6797"],["#6a5a2c","\u67AF\u8349"],["#8b7a58","\u6C99\u6F20"],["#3a4a55","\u96E8\u6797\u591C"],["#5a2a26","\u7EA2\u571F"],["#26282a","\u591C\u6218"]],EM=["logo","logo-c","three","face","duo","camo","strokes"],TM='"Slab",sans-serif',AM=["Slab","slab.woff2"],RM="#c9b45e",CM="#b9c79a",IM="shell",PM=[],LM=1.25,DM="\u98DF\u86C7\u8005",UM={smoke:[1,1,.97],tray:12160325,trayInk:14728048,beam:[.085,.095,.07],amb:[.2,.235,.19],stone:[.011,.0135,.008,.044,.05,.032,.046,.058,.034]},Op=n=>Na(n.base)==="#ffffff"?"#f3f4e8":"#12160d",NM=(n,t,e,i)=>{n.save(),n.translate(t,e),n.rotate(.5+t*.7+e*.3),n.beginPath(),n.moveTo(-i,.1*i),n.quadraticCurveTo(-.35*i,-.62*i,.55*i,-.34*i),n.quadraticCurveTo(.95*i,-.2*i,i,.12*i),n.quadraticCurveTo(.3*i,.42*i,-i,.1*i),n.fill(),n.restore()},Up="#0f2210",FM="#aebd12",Dl=(n,t)=>{n.plate==="color"&&(n.g.save(),t(n.g),n.g.restore())},ku=(n,t,e,i,s)=>Dl(n,r=>{let a=us(i),o=r.createLinearGradient(0,t,0,e);for(let[l,c]of s)o.addColorStop(l,a(c));r.fillStyle=o,r.fillRect(0,t,Ct,Et-t)}),Bp=(n,t,e)=>n.notice(t,e,Et-.27,{ink:"#ffffff",glow:"#12210d",edge:.05}),OM=(n,t)=>"#"+[1,3,5].map(e=>Math.round(parseInt(n.slice(e,e+2),16)*t).toString(16).padStart(2,"0")).join(""),Np=new Map,BM=(n,t,e,i,s,r,a)=>{let o=Np.get(a);if(!o){o=ke(t.width,t.height);let l=o.getContext("2d");l.drawImage(t,0,0),l.globalCompositeOperation="source-in",l.fillStyle=a,l.fillRect(0,0,o.width,o.height),Np.set(a,o)}n.drawImage(o,e,i,s,r)};function kp(n,t,e,i){let{g:s,plate:r,art:a}=n,o=a["logo-c"].img,l=i*o.height/o.width;s.save(),r==="color"?s.drawImage(o,t-i/2,e,i,l):(s.fillStyle=r==="foil"?"#00ff00":"#b00000",cn(s,t,e+l*.46,i)),s.restore()}var zu=(n,t,e,i,s,r,a)=>{n.save(),a!==Fp.base&&(n.fillStyle=a,n.fillRect(e,i,s,r),n.globalAlpha=.82,n.globalCompositeOperation="luminosity"),n.drawImage(t,e,i,s,r),n.restore()};function kM(n){let t=n.art.face,e=Ct/t.img.width;n.put({...t,fx:"none",k:e,x:Ct/2,y:t.img.height*e/2}),ku(n,0,2.6,Up,[[0,.72],[.6,.5],[1,0]]),kp(n,Ct/2,.52,4.76),ku(n,5,Et,Up,[[0,0],[.25,.34],[1,.5]]),n.cfg.warnF&&Bp(n,[[zr[n.cfg.nf],14]],5.72)}function zM(n){let{cfg:t,art:e}=n,i=e.duo.img,s=Ct/883,r=-61*s,a=i.width*s,o=i.height*s;Dl(n,l=>{let c=ke(i.width,i.height),u=c.getContext("2d");u.fillStyle="#fff",u.fillRect(0,0,c.width,c.height),u.globalCompositeOperation="destination-out",u.drawImage(i,0,0),l.fillStyle="#cfdcb4",l.fillRect(0,0,Ct,Et),l.globalCompositeOperation="multiply",l.drawImage(i,r,.1,a,o),l.globalCompositeOperation="source-over",l.drawImage(c,r,.1,a,o)}),t.warnB&&(ku(n,3.7,Et,OM(t.base,.78),[[0,0],[.24,.62],[.5,.84],[1,.95]]),Bp(n,[[Hr[t.nb],14],[Vr,13]],4.5))}function HM(n){Dl(n,t=>zu(t,n.art.camo.img,0,0,3.283,Et,n.base))}function VM(n){Dl(n,t=>{t.translate(0,Qt),t.rotate(-Math.PI/2),zu(t,n.art.camo.img,0,0,Qt,Ct*1.12,n.base)}),kp(n,Ct/2,.66,3.7)}function GM(n,t){n.plate==="color"&&(n.g.fillStyle=Op(n.cfg),t==="side"?cn(n.g,3.98,.72,2.12):cn(n.g,2.78,.98,1.4))}var zp="#583419";function WM({g:n,both:t,foil:e,cw:i,tip:s,art:r,cfg:a}){let o=21,l=()=>(o=o*16807%2147483647)/2147483647,c=2300;n.save(),n.beginPath(),n.rect(0,s,i,c),n.clip(),n.fillStyle=zp,n.fillRect(0,s,i,c);for(let f=0;f<1500;f++){let h=l()*i,d=s+l()*(c-s),m=20+l()*90;n.strokeStyle=l()<.5?`rgba(38,20,8,${.05+l()*.12})`:`rgba(196,140,86,${.04+l()*.1})`,n.lineWidth=.6+l()*1.6,n.beginPath(),n.moveTo(h,d),n.quadraticCurveTo(h+m*.4,d+m*.62,h+m*.8,d+m*1.5),n.stroke()}let u=(f,h,d,m)=>{n.strokeStyle=d,n.lineWidth=m,n.beginPath(),n.moveTo(0,f),n.lineTo(i,h),n.stroke()};for(let f=-3;f<9;f++){let h=s+f*330;u(h,h+330,"rgba(30,15,6,.55)",3),u(h+4,h+334,"rgba(214,160,104,.28)",2);for(let d=1;d<6;d++){let m=d*54+l()*14;n.strokeStyle="rgba(40,21,9,.26)",n.lineWidth=1.6+l(),n.beginPath(),n.moveTo(0,h+m),n.bezierCurveTo(i*.3,h+m+74,i*.7,h+m+250,i,h+m+316),n.stroke()}}n.restore();for(let[f,h]of[[0,1],[i,-1]])n.save(),n.translate(f,0),n.scale(h,1),zu(n,r.strokes.img,0,0,i/2+1,s,a.base),n.restore();t((f,h)=>{f.fillStyle=e(f,h),f.fillRect(0,20,i,10)})}function qM({g:n,f:t,both:e,foil:i,cw:s,tip:r}){let a=r-70,o=r+96,l=(c,u)=>{c.beginPath();for(let f of[0,1])for(let h=0;h<=80;h++){let d=f?1-h/80:h/80,m=Math.max(0,Math.cos(d*Math.PI*4+Math.PI))**.8*46;c[!f&&!h?"moveTo":"lineTo"](d*s,f?o+m+u:a-m-u)}c.closePath()};e((c,u)=>{l(c,12),c.fillStyle=i(c,u),c.fill()}),l(n,0),n.fillStyle="#0d120a",n.fill(),l(t,0),t.fillStyle="#00c800",t.fill(),e((c,u)=>{l(c,-7),c.strokeStyle=i(c,u),c.lineWidth=2.5,c.stroke()})}function XM({g:n,both:t,foil:e,cw:i,tip:s,theme:r,art:a}){let o=a.logo.img,l=196,c=l*o.height/o.width;for(let u of[i*.25,i*.75])r?(t((f,h)=>{f.fillStyle=h==="c"?"#e9c877":e(f,h),cn(f,u,s+13-c*.04,l)}),BM(n,a.three.img,u-l/2,s+13-c/2,l,c,FM)):(n.fillStyle="#1c2a14",cn(n,u,s+150,200))}var vi={queen:{id:"queen",...Uu},kirby:{id:"kirby",...Bu},snake:{id:"snake",...Hu}};var Hp=(n,t,e,i)=>{let s=ke(384,384),r=s.getContext("2d");r.scale(384/(2*t),384/(2*t)),i(r,t);let a=new de(new Ps(t,48).rotateX(-Math.PI/2),new Be({map:Rn(s,{up:!1}),transparent:!0,metalness:.9,roughness:.25,depthWrite:!1}));a.position.y=e,n.add(a)};function Vp(n){let t=new be,{tray:e,trayInk:i}=n.set;if(Object.assign(t.userData,{r:1.95,reach:2.64,rim:1.1,floor:.225}),n.emblem==="shell"){let g=x=>new oi({color:e,metalness:1,roughness:.34,side:Ze,...x}),p=x=>new Vi(x.map(([v,_])=>new at(v,_)),72);return t.add(new de(p([[0,0],[2.5,0],[2.62,.05],[2.66,.12],[2.66,.24],[2.6,.3],[2.42,.33],[2.38,.38],[2.38,.46],[2.42,.5],[2.5,.54],[2.5,1.12],[2.47,1.18],[2.42,1.2],[2.37,1.18],[2.34,1.12]]),g()),new de(p([[2.34,1.12],[2.32,.5],[2.2,.32],[2,.26],[.82,.25],[.8,.21],[.76,.21],[.74,.25],[.3,.25],[.28,.2],[0,.19]]),g({roughness:.27,color:i}))),Object.assign(t.userData,{r:2.1,reach:2.68,rim:1.2,floor:.255}),t}if(n.emblem!=="star")return t.add(new de(new Vi([[0,0],[1.9,0],[2.05,.08],[2.55,.95],[2.62,1],[2.62,1.06],[2.56,1.1],[2.3,1.1],[2.22,1.04],[1.86,.34],[1.7,.22],[0,.22]].map(([g,p])=>new at(g,p)),20).toNonIndexed(),new oi({color:e,roughness:.06,metalness:.55,clearcoat:1,clearcoatRoughness:.03,side:Ze,flatShading:!0}))),Hp(t,1.7,.235,(g,p)=>{g.strokeStyle=i,Gr(g,p,p,.85)}),t;let s=3.05,r=.2,a=Fa(1,r,8),o=a.length,l=[[.62,0,.55],[.74,.05,.32],[.86,.34,.14],[.95,.78,.04],[.99,.98,0],[1,1.06,0],[.985,1.13,0],[.95,1.16,0],[.915,1.13,0],[.89,1.04,0],[.83,.72,.05],[.75,.42,.18],[.66,.28,.4],[.52,.24,.7],[.02,.235,1]],c=[],u=[],f=[],h=new le(e),d=new le(16773341);l.forEach(([g,p,x],v)=>{for(let[_,E]of a){let b=Math.hypot(_,E),A=s*g*(b*(1-x)+.76*x)/b;c.push(_*A,p,E*A);let P=v>8?d:h;u.push(P.r,P.g,P.b)}});for(let g=0;g+1<l.length;g++)for(let p=0;p<o;p++){let x=g*o+p,v=g*o+(p+1)%o;f.push(x,x+o,v,v,x+o,v+o)}let m=new we;m.setAttribute("position",new jt(c,3)),m.setAttribute("color",new jt(u,3)),m.setIndex(f),m.computeVertexNormals(),t.add(new de(m,new oi({vertexColors:!0,roughness:.3,clearcoat:1,clearcoatRoughness:.04,side:Ze})));let y=new Is(a.filter((g,p)=>p%3===0).map(([g,p])=>new D(g*s*.952,1.155,p*s*.952)),!0);return t.add(new de(new Ir(y,160,.045,8,!0),new Be({color:15908181,metalness:1,roughness:.2}))),Hp(t,1.45,.25,(g,p)=>{g.fillStyle="#e0a83e",cn(g,p,p,1.75);for(let[x,v,_,E]of[[.62,.72,.13,.2],[2.3,.62,.1,-.3],[2.24,2.18,.14,.3],[.7,2.24,.09,0],[1.45,2.42,.08,.4]])qi(g,x,v,_,E)}),Object.assign(t.userData,{r:2.1,reach:3.35,rim:1.2,floor:.255}),t}var Xu=Math.PI*2,za=(n,t,e)=>Math.max(t,Math.min(e,n)),qp=(n,t,e)=>n+(t-n)*e,Cn=(n,t,e)=>{let i=za((e-n)/(t-n),0,1);return i*i*(3-2*i)},qu=n=>()=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ze=(n,t)=>new Float32Array(Math.ceil(n*t));function Ha(n,t,e,i,s,r,a=0){if(i>e*.45)return;let o=Math.exp(-6.91/(s*e)),l=Xu*i/e,c=2*o*Math.cos(l),u=-o*o,f=r*Math.sin(l),h=t.length,d=Math.min(n.length,a+h+Math.ceil(s*e*1.15)),m=0,y=0;for(let g=a;g<d;g++){let p=g-a,x=c*m+u*y+(p<h?f*t[p]:0);n[g]+=x,y=m,m=x}}function Pe(n,t,e,i=.3){let s=Math.max(3,Math.round(n*t/1e3)),r=new Float32Array(s),a=0;for(let o=0;o<s;o++)r[o]=Math.sin(Math.PI*(o+.5)/s)**2*(1+i*(e()*2-1)*2),a+=r[o];for(let o=0;o<s;o++)r[o]/=a;return r}var Ee=(n,t,e,i,s,r)=>{let a=Math.round(e*t);for(let[o,l,c]of i)Ha(n,s,t,o,c,l*r,a)},ka=(n,t,e,i)=>Ne($e(n,t),e,i,.7,"low"),$e=(n,t)=>{let e=new Float32Array(n);for(let i=0;i<n;i++)e[i]=t()*2-1;return e};function Ne(n,t,e,i,s="band"){let r=new Float32Array(n.length),a=typeof e=="function"?e:()=>e,o=0,l=0,c=0,u=1/i,f=0,h=0,d=0;for(let m=0;m<n.length;m++){m%32===0&&(c=Math.tan(Math.PI*za(a(m/t),20,t*.45)/t),f=1/(1+c*(c+u)),h=c*f,d=c*h);let y=n[m]-o,g=f*l+h*y,p=o+h*l+d*y;l=2*g-l,o=2*p-o,r[m]=s==="band"?g*u:s==="low"?p:n[m]-u*g-p}return r}var He=(n,t,e,i,s=0)=>{let r=Math.round(s*i),a=Math.min(t.length,n.length-r);for(let o=0;o<a;o++)n[r+o]+=t[o]*(typeof e=="function"?e(o/i):e)};function je(n,t,e){let i=Math.ceil(e*t)+3,s=Array.from({length:i},n);return r=>{let a=za(r*t,0,i-2.001),o=a|0,l=a-o;return qp(s[o],s[o+1],l*l*(3-2*l))}}function $r(n,t,e,i,s,r,a){let o=$e(2+a()*t/5e3|0,a);Ha(n,o,t,i,s,r,Math.round(e*t)),Ha(n,o,t,i*(1.5+a()*.9),s*.55,r*.6,Math.round(e*t))}function _i(n,t,e,{from:i=0,to:s,rate:r,amp:a=()=>1,lo:o,hi:l,t0:c=.0015,t1:u=.007,heavy:f=.75}){let h=i;for(;h<s;){let d=Math.max(.5,r(h));if(h+=-Math.log(1-e()*.9999)/d,h>=s)break;let m=Math.min(1,.035*(1-e())**-f);$r(n,t,h,o*(l/o)**e(),qp(c,u,e()**2)*(.7+m),m*a(h),e)}}function Ul(n,{f0:t,n:e,step:i,t:s,slope:r=.6,tilt:a=.5,split:o=.004,jitter:l=.06}){let c=[];for(let u=0;u<e;u++){let f=t*(1+i*u**1.08)*(1+(n()-.5)*l),h=(.45+.55*n())*(t/f)**a,d=s*(t/f)**r*(.75+.5*n());c.push([f,h,d],[f*(1+o*(.5+n())),h*(.4+.4*n()),d*.9])}return c}function YM(n,t,e,{hp:i=150,crest:s=0,tail:r=.01}={}){for(let c=0;c<2;c++){let u=Math.exp(-Xu*i/t),f=0,h=0;for(let d=0;d<n.length;d++){let m=n[d];h=u*(h+m-f),f=m,n[d]=h}}if(s){let c=0;for(let f of n)c+=f*f;let u=Math.sqrt(c/n.length)*s;for(let f=0;f<n.length;f++)n[f]=u*Math.tanh(n[f]/u)}let a=0;for(let c of n)a=Math.max(a,Math.abs(c));let o=Math.min(n.length,Math.round(r*t)),l=e/(a||1);for(let c=0;c<n.length;c++)n[c]*=l*Math.min(1,(n.length-c)/o);return n}function Vu(n,t,e,i=.4){let s=Math.round(i*t),r=n.slice(s);for(let l=0;l<s;l++){let c=l/s;r[r.length-s+l]=r[r.length-s+l]*Math.cos(c*Math.PI/2)+n[l]*Math.sin(c*Math.PI/2)}let a=0;for(let l of r)a+=l*l;let o=e/Math.sqrt(a/r.length);for(let l=0;l<r.length;l++)r[l]*=o;return r}var Gp=n=>Ul(n,{f0:2380,n:15,step:.235,t:.34,slope:.75,tilt:.28}),Ba=n=>Ul(n,{f0:1120,n:9,step:.38,t:.07,slope:.6,tilt:.45}),Gu=[[720,.9,.032],[1060,.55,.024],[330,.7,.05],[205,.5,.06]],Ei=(n,t=.045)=>[[196,.22,t*1.4],[335,.42,t*1.2],[520,.8,t],[790,1,t*.85],[1180,.95,t*.66],[1760,.75,t*.5],[2650,.55,t*.36],[3900,.32,t*.26]].map(([e,i,s])=>[e*(.94+n()*.12),i*(.7+n()*.6),s]),Wp=[[410,.6,.03],[930,.4,.02],[1900,.22,.012]],Wu={glass:n=>Ul(n,{f0:1860,n:8,step:.62,t:.42,slope:.7,tilt:.7,split:.003}),china:n=>Ul(n,{f0:1240,n:8,step:.55,t:.17,slope:.8,tilt:.75,split:.005})},Va={tape:{n:2,crest:7,peak:.42,make(n,t){let i=ze(n,1.27),s=a=>{let o=za(a/1.15,0,1);return o<.5?12*o*o/3:3*(-2*o+2)**2/3},r=je(t,24,1.15);_i(i,n,t,{to:1.15,rate:a=>60+1500*s(a),amp:a=>.35+.5*s(a),lo:2200,hi:7600,t0:8e-4,t1:.004,heavy:.42}),He(i,Ne($e(Math.round(n*1.15),t),n,a=>2400+2200*s(a),1.4),a=>.17*Math.min(1,s(a))*(.3+r(a)),n);for(let a of[.27,.43,.57,.71]){let o=1.15*(a+(t()-.5)*.02);for(let l=0;l<9;l++)$r(i,n,o+t()*.012,1900+t()*5200,.004+t()*.006,.12+t()*.2,t);Ee(i,n,o,Ei(t,.02),Pe(n,1.2,t),.22)}for(let a=0;a<14;a++)$r(i,n,1.15-.03+t()*.03,2400+t()*6e3,.005,.16+t()*.26,t);return i}},film:{n:3,crest:8,peak:.36,make(n,t){let i=ze(n,1.05),s=je(t,13,.95),r=a=>Cn(0,.05,a)*(1-Cn(.35,.95,a)*.93);return _i(i,n,t,{to:.95,rate:a=>50+1300*r(a)*s(a)**1.4,amp:a=>.25+r(a),lo:1500,hi:8200,t0:.001,t1:.01,heavy:.58}),He(i,Ne($e(Math.round(n*.95),t),n,a=>3900-1400*a,.9),a=>.085*r(a)*s(a),n),i}},lidLift:{n:3,peak:.42,make(n,t){let e=ze(n,.26),i=je(t,90,.26);return He(e,Ne($e(Math.round(n*.2),t),n,s=>1200+1200*Cn(0,.12,s),.9),s=>.55*Cn(0,.012,s)*(1-Cn(.03,.17,s))*(.25+i(s)),n),Ee(e,n,.006,Ei(t,.032),Pe(n,.9,t,.6),.8),_i(e,n,t,{from:.03,to:.2,rate:()=>90,lo:700,hi:2600,t0:.003,t1:.008,amp:()=>.2}),e}},lidStop:{n:2,peak:.34,make(n,t){let e=ze(n,.16);return Ee(e,n,0,Ei(t,.03),Pe(n,1.1,t,.3),1),_i(e,n,t,{to:.09,rate:()=>120,lo:600,hi:2400,t0:.002,t1:.007,amp:()=>.22}),e}},lidShut:{n:3,peak:.62,make(n,t){let e=ze(n,.3);Ee(e,n,0,Ei(t,.05),Pe(n,.8,t,.5),1),Ee(e,n,.011+t()*.006,Ei(t,.03),Pe(n,.6,t,.6),.45),He(e,Ne($e(Math.round(n*.09),t),n,i=>1300-7e3*i,.7),i=>.42*Math.exp(-i*62),n);for(let i=0;i<3;i++)$r(e,n,t()*.006,2600+t()*2600,.004,.3,t);return e}},foil:{n:2,crest:7,peak:.4,make(n,t){let i=ze(n,.84),s=je(t,30,.62+.2),r=a=>Cn(0,.03,a)*(1-Cn(.36,.62,a));return _i(i,n,t,{to:.62,rate:a=>30+2600*r(a)*(.35+s(a)),amp:a=>.3+.7*r(a),lo:1300,hi:6200,t0:7e-4,t1:.003,heavy:.42}),He(i,Ne($e(Math.round(n*.62),t),n,a=>1700+2600*a,1),a=>.24*r(a)*(.3+s(a)),n),_i(i,n,t,{to:.62+.18,rate:a=>70*(.4+r(a)),amp:a=>a<.62?.8:.35,lo:2800,hi:8800,t0:.006,t1:.024,heavy:.55}),i}},slide:{n:3,peak:.3,make(n,t){let i=ze(n,.52),s=o=>{let l=o/.42;return l<.5?4*l*l:(2-2*l)**2},r=je(t,70,.42),a=je(t,11,.42);return He(i,Ne(ka(Math.round(n*.42),t,n,4200),n,o=>1300+1500*s(o),.8),o=>.5*s(o)*(.45+.6*r(o))*(.5+a(o)),n),He(i,Ne($e(Math.round(n*.42),t),n,520,1.1),o=>.36*s(o)*(.4+r(o)),n),Ee(i,n,.42*.93,[[430,1,.022],[980,.6,.014],[2100,.3,.008]],Pe(n,1.6,t),.5),i}},slideIn:{n:2,peak:.36,make(n,t){let i=ze(n,.44),s=a=>{let o=a/.3;return o<.5?4*o*o:(2-2*o)**2},r=je(t,70,.3);return He(i,Ne(ka(Math.round(n*.3),t,n,4200),n,a=>1200+1300*s(a),.8),a=>.5*s(a)*(.4+r(a)),n),Ee(i,n,.3*.97,Ei(t,.026),Pe(n,.9,t),.7),i}},put:{n:3,peak:.42,make(n,t){let e=ze(n,.32),i=.02+t()*.012;for(let[s,r]of[[0,1],[i,.55]])Ee(e,n,s,Ei(t,.042),Pe(n,.75,t,.4),r),Ee(e,n,s,Wp,Pe(n,.7,t,.5),r*.7);return _i(e,n,t,{from:.01,to:.12,rate:()=>160,lo:500,hi:1700,t0:.004,t1:.012,amp:s=>.22*(1-s/.12)}),e}},pick:{n:2,peak:.3,make(n,t){let e=ze(n,.3),i=je(t,60,.3);return Ee(e,n,0,Ei(t,.035),Pe(n,1,t),.8),He(e,Ne($e(Math.round(n*.2),t),n,s=>1100+2600*s,.9),s=>.42*Cn(0,.03,s)*(1-Cn(.06,.2,s))*(.35+i(s)),n,.03),e}},zipLift:{n:3,peak:.34,make(n,t){let e=ze(n,.16);return Ee(e,n,0,Ba(t),Pe(n,.18,t,.6),1),Ee(e,n,0,Gu,Pe(n,.5,t),.5),Ee(e,n,.007+t()*.003,[[1480,.6,.05],[3260,.5,.035],[5150,.4,.02]],Pe(n,.15,t),.7),e}},zipStop:{n:4,peak:.6,make(n,t){let e=ze(n,.62),i=Gp(t);Ee(e,n,0,i,Pe(n,.13,t,.5),1),Ee(e,n,.0032+t()*.0016,i,Pe(n,.1,t,.5),.35),Ee(e,n,0,Ba(t),Pe(n,.22,t,.4),.7),Ee(e,n,0,Gu,Pe(n,.6,t),.35);for(let s=0;s<4;s++)$r(e,n,t()*.001,6e3+t()*6e3,.003,.35,t);return e}},zipShut:{n:4,peak:.68,make(n,t){let e=ze(n,.4),i=Gp(t).map(([s,r,a])=>[s*.93,r,a*.2+.008]);return Ee(e,n,0,i,Pe(n,.16,t,.6),.85),Ee(e,n,0,Ba(t).map(([s,r,a])=>[s*.86,r,a*1.1]),Pe(n,.3,t,.5),1.1),Ee(e,n,0,Gu,Pe(n,.9,t),1.3),Ee(e,n,.009+t()*.005,Ba(t),Pe(n,.16,t,.6),.42),Ee(e,n,.026+t()*.01,i,Pe(n,.12,t),.12),e}},flint:{n:4,peak:.44,make(n,t){let e=ze(n,.3),i=[[2980,.9,.008],[4350,1,.007],[6100,.7,.005],[8600,.35,.004]],s=[[1580,.8,.014],[2260,.6,.012]],r=.002,a=0;for(;r<.12;){let l=r/.12,c=Math.sin(Math.PI*Math.min(1,l*.9+.12))**.7,u=c*(.55+.45*t()),f=$e(Math.round(n*7e-4),t);for(let h=0;h<f.length;h++)f[h]/=6;Ee(e,n,r,i,f,u),a++%2===0&&Ee(e,n,r,s,f,u*.8),r+=.0044/Math.max(.3,c)*(.85+t()*.3)}let o=je(t,260,.13);He(e,Ne(Ne($e(Math.round(n*.125),t),n,l=>3e3+16e3*l,.8),n,1500,.7,"high"),l=>.26*Math.sin(Math.PI*za(l/.122,0,1))**.8*(.25+.9*o(l)),n);for(let l=0,c=.132;l<4;l++)Ee(e,n,c,[...i.slice(0,2),s[0]],Pe(n,.15,t),.16*.68**l),c+=.013*1.4**l;return e}},whoomp:{n:3,hp:45,peak:.42,make(n,t){let i=Math.round(n*.5),s=ze(n,.5),r=je(t,26,.5),a=l=>Cn(0,.022,l)*Math.exp(-Math.max(0,l-.03)*9.5);He(s,Ne($e(i,t),n,l=>170+900*Math.exp(-Math.abs(l-.035)*14),.8,"low"),l=>1.5*a(l)*(.6+.6*r(l)),n),He(s,Ne($e(i,t),n,l=>1250-1200*l,.8),l=>.62*a(l)*(.4+r(l)),n);let o=0;for(let l=0;l<i;l++){let c=l/n;o+=Xu*(62+58*Math.exp(-c*16))/n,s[l]+=.16*Math.sin(o)*a(c)}return s}},snuff:{n:2,peak:.16,make(n,t){let e=ze(n,.16);return He(e,Ne($e(Math.round(n*.15),t),n,i=>700-3e3*i,.7),i=>Cn(0,.006,i)*Math.exp(-i*34),n),e}},catchFire:{n:2,crest:9,peak:.34,make(n,t){let i=ze(n,1.1),s=je(t,9,1.1),r=a=>Cn(0,.16,a)*(1-Cn(.5,1.1,a)*.9);return _i(i,n,t,{to:1.1-.02,rate:a=>20+300*r(a)*(.3+s(a)),lo:1100,hi:6200,t0:8e-4,t1:.006,heavy:.6}),He(i,Ne($e(Math.round(n*1.1),t),n,a=>1700+700*s(a),.8),a=>.05*r(a)*(.4+s(a)),n),i}},tap:{n:3,peak:.46,make(n,t){let e=ze(n,.3);for(let[i,s]of[[0,1],[.158,.82]])Ee(e,n,i+t()*.004,[[390,.55,.02],[720,1,.017],[1340,.9,.012],[2350,.5,.008]].map(([r,a,o])=>[r*(.95+t()*.1),a,o]),Pe(n,.9,t,.25),s),He(e,Ne($e(Math.round(n*.012),t),n,2300,.8),r=>.1*s*Math.exp(-r*420),n,i);return e}},ash:{n:3,crest:8,peak:.12,make(n,t){let e=ze(n,.34);return _i(e,n,t,{to:.2,rate:i=>330*Math.exp(-i*11),lo:700,hi:3300,t0:.002,t1:.006,heavy:.5}),e}},...Object.fromEntries(Object.entries(Wu).map(([n,t])=>["stub_"+n,{n:2,crest:8,peak:.4,make(e,i){let r=ze(e,1.25),a=t(i),o=h=>Math.abs(Math.cos(h*27.4))*(1-Cn(.52,.72,h)),l=je(i,55,1),c=h=>Math.exp(-h*3.4);Ee(r,e,0,a,Pe(e,2.2,i,.2),.16),Ee(r,e,0,Ei(i,.018),Pe(e,1.8,i),.42);let u=Ne($e(Math.round(e*.74),i),e,h=>1500+1100*o(h),.8);for(let h=0;h<u.length;h++)u[h]*=o(h/e)*(.3+.8*l(h/e));He(r,u,.36,e);let f=u.map(h=>h*.004);for(let[h,d,m]of a.slice(0,8))Ha(r,f,e,h,m*.4,d*.5);return _i(r,e,i,{to:.7,rate:h=>230*o(h),lo:900,hi:4200,t0:.002,t1:.006,amp:()=>.55}),_i(r,e,i,{to:1,rate:h=>190*c(h),lo:2300,hi:9e3,t0:8e-4,t1:.005,heavy:.95,amp:h=>.9*c(h)}),He(r,Ne($e(Math.round(e*1),i),e,h=>5200-2600*h,.7),h=>.075*Cn(0,.03,h)*c(h)*(.5+l(h)),e),r}}])),...Object.fromEntries([["zipGlide",n=>Ba(n),.62,.24,2300],["packGlide",n=>Ei(n,.02),.62,.22,1250],["dish_glass",Wu.glass,.9,.15,1700],["dish_china",Wu.china,.9,.15,1450]].map(([n,t,e,i,s])=>[n,{n:2,peak:i,make(r,a){let o=ze(r,e+.34),l=t(a),c=m=>(1-m/e)**1.6*Cn(0,.05,m),u=je(a,48,e),f=je(a,9,e),h=Ne(ka(Math.round(r*e),a,r,3600),r,m=>s*(.45+.6*c(m)),.7);for(let m=0;m<h.length;m++){let y=m/r;h[m]*=c(y)*(.3+.8*u(y))*(.5+f(y))}He(o,h,.4,r);let d=h.map(m=>m*.006);for(let[m,y,g]of l.slice(0,10))Ha(o,d,r,m,g*.6,y*.7);return Ee(o,r,e*.94,l,Pe(r,1,a),.05),Ee(o,r,e*.94,Wp,Pe(r,1.2,a),.16),o}}])),ember:{n:22,peak:.5,make(n,t){let e=ze(n,.03);for(let i=0,s=0;i<1+(t()*3|0);i++)$r(e,n,s,1300*6**t(),.0012+t()**2*.009,.4+t()*.6,t),s+=t()*.006;return e}}},Xp={flame:(n,t)=>{let i=Math.round(n*5.4),s=ze(n,5.4),r=je(t,11,5.4),a=je(t,4.2,5.4),o=je(t,23,5.4),l=c=>.25+.75*r(c)*(.4+.8*a(c))+.2*o(c);return He(s,Ne($e(i,t),n,c=>260+420*r(c),.75,"low"),c=>l(c)**1.4,n),He(s,Ne($e(i,t),n,c=>760+620*o(c),.8),c=>.42*l(c)**2,n),Vu(s,n,.16)},inhale:(n,t)=>{let i=Math.round(n*4.4),s=ze(n,4.4),r=je(t,7,4.4),a=je(t,38,4.4),o=ka(i,t,n,3e3);return He(s,Ne(o,n,l=>980+150*r(l),1.5),l=>.8+.3*a(l),n),He(s,Ne(o,n,l=>2150+240*r(l),2),l=>.55+.25*a(l),n),He(s,Ne($e(i,t),n,420,.8),l=>.22*(.6+.5*r(l)),n),Vu(s,n,.16)},exhale:(n,t)=>{let i=Math.round(n*4.4),s=ze(n,4.4),r=je(t,5,4.4),a=je(t,30,4.4),o=ka(i,t,n,1900);return He(s,Ne(o,n,l=>580+130*r(l),1.1),l=>.9+.35*a(l),n),He(s,Ne(o,n,l=>1350+200*r(l),1.5),l=>.62+.3*a(l),n),Vu(s,n,.16)}};function ZM(n,t){let i=Math.round(n*.5);return[0,1].map(s=>{let r=$e(i,t),a=0;for(let l=0;l<i;l++){let c=l/n,u=.18+.72*Math.min(1,c/.28);a+=(r[l]-a)*(1-u),r[l]=l<n*.011?0:a*Math.exp(-c*13.8)*.5}for(let[l,c]of[[7.3,.5],[11.9,.38],[17.2,.3],[23.8,.22],[31.1,.16]])r[Math.round((l+s*1.7)/1e3*n)]+=c*(s?.9:1);let o=0;for(let l of r)o+=l*l;return o=1/Math.sqrt(o),r.map(l=>l*o)})}var $M=(n,t,e)=>{let i=Va[n],s=qu(n.length*7919+n.charCodeAt(0)*131+t*977+5);return YM(i.make(e,s),e,i.peak,i)},Yp=(n,t)=>n==="~room"?ZM(t,qu(9)):[n[0]==="~"?Xp[n.slice(1)](t,qu(41)):$M(n.replace(/\d+$/,""),+n.match(/\d+$/)[0],t)],Zp=["~room",...Object.keys(Xp).map(n=>"~"+n),...Object.keys(Va).flatMap(n=>Array.from({length:Va[n].n},(t,e)=>n+e))];var $p=`(()=>{var G=Math.PI*2,j=(t,n,o)=>Math.max(n,Math.min(o,t)),N=(t,n,o)=>t+(n-t)*o,v=(t,n,o)=>{let e=j((o-t)/(n-t),0,1);return e*e*(3-2*e)},z=t=>()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},g=(t,n)=>new Float32Array(Math.ceil(t*n));function F(t,n,o,e,h,l,a=0){if(e>o*.45)return;let i=Math.exp(-6.91/(h*o)),c=G*e/o,p=2*i*Math.cos(c),T=-i*i,M=l*Math.sin(c),u=n.length,x=Math.min(t.length,a+u+Math.ceil(h*o*1.15)),f=0,A=0;for(let I=a;I<x;I++){let O=I-a,Y=p*f+T*A+(O<u?M*n[O]:0);t[I]+=Y,A=f,f=Y}}function k(t,n,o,e=.3){let h=Math.max(3,Math.round(t*n/1e3)),l=new Float32Array(h),a=0;for(let i=0;i<h;i++)l[i]=Math.sin(Math.PI*(i+.5)/h)**2*(1+e*(o()*2-1)*2),a+=l[i];for(let i=0;i<h;i++)l[i]/=a;return l}var m=(t,n,o,e,h,l)=>{let a=Math.round(o*n);for(let[i,c,p]of e)F(t,h,n,i,p,c*l,a)},_=(t,n,o,e)=>d(b(t,n),o,e,.7,"low"),b=(t,n)=>{let o=new Float32Array(t);for(let e=0;e<t;e++)o[e]=n()*2-1;return o};function d(t,n,o,e,h="band"){let l=new Float32Array(t.length),a=typeof o=="function"?o:()=>o,i=0,c=0,p=0,T=1/e,M=0,u=0,x=0;for(let f=0;f<t.length;f++){f%32===0&&(p=Math.tan(Math.PI*j(a(f/n),20,n*.45)/n),M=1/(1+p*(p+T)),u=p*M,x=p*u);let A=t[f]-i,I=M*c+u*A,O=i+u*c+x*A;c=2*I-c,i=2*O-i,l[f]=h==="band"?I*T:h==="low"?O:t[f]-T*I-O}return l}var r=(t,n,o,e,h=0)=>{let l=Math.round(h*e),a=Math.min(n.length,t.length-l);for(let i=0;i<a;i++)t[l+i]+=n[i]*(typeof o=="function"?o(i/e):o)};function y(t,n,o){let e=Math.ceil(o*n)+3,h=Array.from({length:e},t);return l=>{let a=j(l*n,0,e-2.001),i=a|0,c=a-i;return N(h[i],h[i+1],c*c*(3-2*c))}}function L(t,n,o,e,h,l,a){let i=b(2+a()*n/5e3|0,a);F(t,i,n,e,h,l,Math.round(o*n)),F(t,i,n,e*(1.5+a()*.9),h*.55,l*.6,Math.round(o*n))}function w(t,n,o,{from:e=0,to:h,rate:l,amp:a=()=>1,lo:i,hi:c,t0:p=.0015,t1:T=.007,heavy:M=.75}){let u=e;for(;u<h;){let x=Math.max(.5,l(u));if(u+=-Math.log(1-o()*.9999)/x,u>=h)break;let f=Math.min(1,.035*(1-o())**-M);L(t,n,u,i*(c/i)**o(),N(p,T,o()**2)*(.7+f),f*a(u),o)}}function E(t,{f0:n,n:o,step:e,t:h,slope:l=.6,tilt:a=.5,split:i=.004,jitter:c=.06}){let p=[];for(let T=0;T<o;T++){let M=n*(1+e*T**1.08)*(1+(t()-.5)*c),u=(.45+.55*t())*(n/M)**a,x=h*(n/M)**l*(.75+.5*t());p.push([M,u,x],[M*(1+i*(.5+t())),u*(.4+.4*t()),x*.9])}return p}function J(t,n,o,{hp:e=150,crest:h=0,tail:l=.01}={}){for(let p=0;p<2;p++){let T=Math.exp(-G*e/n),M=0,u=0;for(let x=0;x<t.length;x++){let f=t[x];u=T*(u+f-M),M=f,t[x]=u}}if(h){let p=0;for(let M of t)p+=M*M;let T=Math.sqrt(p/t.length)*h;for(let M=0;M<t.length;M++)t[M]=T*Math.tanh(t[M]/T)}let a=0;for(let p of t)a=Math.max(a,Math.abs(p));let i=Math.min(t.length,Math.round(l*n)),c=o/(a||1);for(let p=0;p<t.length;p++)t[p]*=c*Math.min(1,(t.length-p)/i);return t}function B(t,n,o,e=.4){let h=Math.round(e*n),l=t.slice(h);for(let c=0;c<h;c++){let p=c/h;l[l.length-h+c]=l[l.length-h+c]*Math.cos(p*Math.PI/2)+t[c]*Math.sin(p*Math.PI/2)}let a=0;for(let c of l)a+=c*c;let i=o/Math.sqrt(a/l.length);for(let c=0;c<l.length;c++)l[c]*=i;return l}var $=t=>E(t,{f0:2380,n:15,step:.235,t:.34,slope:.75,tilt:.28}),P=t=>E(t,{f0:1120,n:9,step:.38,t:.07,slope:.6,tilt:.45}),D=[[720,.9,.032],[1060,.55,.024],[330,.7,.05],[205,.5,.06]],S=(t,n=.045)=>[[196,.22,n*1.4],[335,.42,n*1.2],[520,.8,n],[790,1,n*.85],[1180,.95,n*.66],[1760,.75,n*.5],[2650,.55,n*.36],[3900,.32,n*.26]].map(([o,e,h])=>[o*(.94+t()*.12),e*(.7+t()*.6),h]),H=[[410,.6,.03],[930,.4,.02],[1900,.22,.012]],q={glass:t=>E(t,{f0:1860,n:8,step:.62,t:.42,slope:.7,tilt:.7,split:.003}),china:t=>E(t,{f0:1240,n:8,step:.55,t:.17,slope:.8,tilt:.75,split:.005})},C={tape:{n:2,crest:7,peak:.42,make(t,n){let e=g(t,1.27),h=a=>{let i=j(a/1.15,0,1);return i<.5?12*i*i/3:3*(-2*i+2)**2/3},l=y(n,24,1.15);w(e,t,n,{to:1.15,rate:a=>60+1500*h(a),amp:a=>.35+.5*h(a),lo:2200,hi:7600,t0:8e-4,t1:.004,heavy:.42}),r(e,d(b(Math.round(t*1.15),n),t,a=>2400+2200*h(a),1.4),a=>.17*Math.min(1,h(a))*(.3+l(a)),t);for(let a of[.27,.43,.57,.71]){let i=1.15*(a+(n()-.5)*.02);for(let c=0;c<9;c++)L(e,t,i+n()*.012,1900+n()*5200,.004+n()*.006,.12+n()*.2,n);m(e,t,i,S(n,.02),k(t,1.2,n),.22)}for(let a=0;a<14;a++)L(e,t,1.15-.03+n()*.03,2400+n()*6e3,.005,.16+n()*.26,n);return e}},film:{n:3,crest:8,peak:.36,make(t,n){let e=g(t,1.05),h=y(n,13,.95),l=a=>v(0,.05,a)*(1-v(.35,.95,a)*.93);return w(e,t,n,{to:.95,rate:a=>50+1300*l(a)*h(a)**1.4,amp:a=>.25+l(a),lo:1500,hi:8200,t0:.001,t1:.01,heavy:.58}),r(e,d(b(Math.round(t*.95),n),t,a=>3900-1400*a,.9),a=>.085*l(a)*h(a),t),e}},lidLift:{n:3,peak:.42,make(t,n){let o=g(t,.26),e=y(n,90,.26);return r(o,d(b(Math.round(t*.2),n),t,h=>1200+1200*v(0,.12,h),.9),h=>.55*v(0,.012,h)*(1-v(.03,.17,h))*(.25+e(h)),t),m(o,t,.006,S(n,.032),k(t,.9,n,.6),.8),w(o,t,n,{from:.03,to:.2,rate:()=>90,lo:700,hi:2600,t0:.003,t1:.008,amp:()=>.2}),o}},lidStop:{n:2,peak:.34,make(t,n){let o=g(t,.16);return m(o,t,0,S(n,.03),k(t,1.1,n,.3),1),w(o,t,n,{to:.09,rate:()=>120,lo:600,hi:2400,t0:.002,t1:.007,amp:()=>.22}),o}},lidShut:{n:3,peak:.62,make(t,n){let o=g(t,.3);m(o,t,0,S(n,.05),k(t,.8,n,.5),1),m(o,t,.011+n()*.006,S(n,.03),k(t,.6,n,.6),.45),r(o,d(b(Math.round(t*.09),n),t,e=>1300-7e3*e,.7),e=>.42*Math.exp(-e*62),t);for(let e=0;e<3;e++)L(o,t,n()*.006,2600+n()*2600,.004,.3,n);return o}},foil:{n:2,crest:7,peak:.4,make(t,n){let e=g(t,.84),h=y(n,30,.62+.2),l=a=>v(0,.03,a)*(1-v(.36,.62,a));return w(e,t,n,{to:.62,rate:a=>30+2600*l(a)*(.35+h(a)),amp:a=>.3+.7*l(a),lo:1300,hi:6200,t0:7e-4,t1:.003,heavy:.42}),r(e,d(b(Math.round(t*.62),n),t,a=>1700+2600*a,1),a=>.24*l(a)*(.3+h(a)),t),w(e,t,n,{to:.62+.18,rate:a=>70*(.4+l(a)),amp:a=>a<.62?.8:.35,lo:2800,hi:8800,t0:.006,t1:.024,heavy:.55}),e}},slide:{n:3,peak:.3,make(t,n){let e=g(t,.52),h=i=>{let c=i/.42;return c<.5?4*c*c:(2-2*c)**2},l=y(n,70,.42),a=y(n,11,.42);return r(e,d(_(Math.round(t*.42),n,t,4200),t,i=>1300+1500*h(i),.8),i=>.5*h(i)*(.45+.6*l(i))*(.5+a(i)),t),r(e,d(b(Math.round(t*.42),n),t,520,1.1),i=>.36*h(i)*(.4+l(i)),t),m(e,t,.42*.93,[[430,1,.022],[980,.6,.014],[2100,.3,.008]],k(t,1.6,n),.5),e}},slideIn:{n:2,peak:.36,make(t,n){let e=g(t,.44),h=a=>{let i=a/.3;return i<.5?4*i*i:(2-2*i)**2},l=y(n,70,.3);return r(e,d(_(Math.round(t*.3),n,t,4200),t,a=>1200+1300*h(a),.8),a=>.5*h(a)*(.4+l(a)),t),m(e,t,.3*.97,S(n,.026),k(t,.9,n),.7),e}},put:{n:3,peak:.42,make(t,n){let o=g(t,.32),e=.02+n()*.012;for(let[h,l]of[[0,1],[e,.55]])m(o,t,h,S(n,.042),k(t,.75,n,.4),l),m(o,t,h,H,k(t,.7,n,.5),l*.7);return w(o,t,n,{from:.01,to:.12,rate:()=>160,lo:500,hi:1700,t0:.004,t1:.012,amp:h=>.22*(1-h/.12)}),o}},pick:{n:2,peak:.3,make(t,n){let o=g(t,.3),e=y(n,60,.3);return m(o,t,0,S(n,.035),k(t,1,n),.8),r(o,d(b(Math.round(t*.2),n),t,h=>1100+2600*h,.9),h=>.42*v(0,.03,h)*(1-v(.06,.2,h))*(.35+e(h)),t,.03),o}},zipLift:{n:3,peak:.34,make(t,n){let o=g(t,.16);return m(o,t,0,P(n),k(t,.18,n,.6),1),m(o,t,0,D,k(t,.5,n),.5),m(o,t,.007+n()*.003,[[1480,.6,.05],[3260,.5,.035],[5150,.4,.02]],k(t,.15,n),.7),o}},zipStop:{n:4,peak:.6,make(t,n){let o=g(t,.62),e=$(n);m(o,t,0,e,k(t,.13,n,.5),1),m(o,t,.0032+n()*.0016,e,k(t,.1,n,.5),.35),m(o,t,0,P(n),k(t,.22,n,.4),.7),m(o,t,0,D,k(t,.6,n),.35);for(let h=0;h<4;h++)L(o,t,n()*.001,6e3+n()*6e3,.003,.35,n);return o}},zipShut:{n:4,peak:.68,make(t,n){let o=g(t,.4),e=$(n).map(([h,l,a])=>[h*.93,l,a*.2+.008]);return m(o,t,0,e,k(t,.16,n,.6),.85),m(o,t,0,P(n).map(([h,l,a])=>[h*.86,l,a*1.1]),k(t,.3,n,.5),1.1),m(o,t,0,D,k(t,.9,n),1.3),m(o,t,.009+n()*.005,P(n),k(t,.16,n,.6),.42),m(o,t,.026+n()*.01,e,k(t,.12,n),.12),o}},flint:{n:4,peak:.44,make(t,n){let o=g(t,.3),e=[[2980,.9,.008],[4350,1,.007],[6100,.7,.005],[8600,.35,.004]],h=[[1580,.8,.014],[2260,.6,.012]],l=.002,a=0;for(;l<.12;){let c=l/.12,p=Math.sin(Math.PI*Math.min(1,c*.9+.12))**.7,T=p*(.55+.45*n()),M=b(Math.round(t*7e-4),n);for(let u=0;u<M.length;u++)M[u]/=6;m(o,t,l,e,M,T),a++%2===0&&m(o,t,l,h,M,T*.8),l+=.0044/Math.max(.3,p)*(.85+n()*.3)}let i=y(n,260,.13);r(o,d(d(b(Math.round(t*.125),n),t,c=>3e3+16e3*c,.8),t,1500,.7,"high"),c=>.26*Math.sin(Math.PI*j(c/.122,0,1))**.8*(.25+.9*i(c)),t);for(let c=0,p=.132;c<4;c++)m(o,t,p,[...e.slice(0,2),h[0]],k(t,.15,n),.16*.68**c),p+=.013*1.4**c;return o}},whoomp:{n:3,hp:45,peak:.42,make(t,n){let e=Math.round(t*.5),h=g(t,.5),l=y(n,26,.5),a=c=>v(0,.022,c)*Math.exp(-Math.max(0,c-.03)*9.5);r(h,d(b(e,n),t,c=>170+900*Math.exp(-Math.abs(c-.035)*14),.8,"low"),c=>1.5*a(c)*(.6+.6*l(c)),t),r(h,d(b(e,n),t,c=>1250-1200*c,.8),c=>.62*a(c)*(.4+l(c)),t);let i=0;for(let c=0;c<e;c++){let p=c/t;i+=G*(62+58*Math.exp(-p*16))/t,h[c]+=.16*Math.sin(i)*a(p)}return h}},snuff:{n:2,peak:.16,make(t,n){let o=g(t,.16);return r(o,d(b(Math.round(t*.15),n),t,e=>700-3e3*e,.7),e=>v(0,.006,e)*Math.exp(-e*34),t),o}},catchFire:{n:2,crest:9,peak:.34,make(t,n){let e=g(t,1.1),h=y(n,9,1.1),l=a=>v(0,.16,a)*(1-v(.5,1.1,a)*.9);return w(e,t,n,{to:1.1-.02,rate:a=>20+300*l(a)*(.3+h(a)),lo:1100,hi:6200,t0:8e-4,t1:.006,heavy:.6}),r(e,d(b(Math.round(t*1.1),n),t,a=>1700+700*h(a),.8),a=>.05*l(a)*(.4+h(a)),t),e}},tap:{n:3,peak:.46,make(t,n){let o=g(t,.3);for(let[e,h]of[[0,1],[.158,.82]])m(o,t,e+n()*.004,[[390,.55,.02],[720,1,.017],[1340,.9,.012],[2350,.5,.008]].map(([l,a,i])=>[l*(.95+n()*.1),a,i]),k(t,.9,n,.25),h),r(o,d(b(Math.round(t*.012),n),t,2300,.8),l=>.1*h*Math.exp(-l*420),t,e);return o}},ash:{n:3,crest:8,peak:.12,make(t,n){let o=g(t,.34);return w(o,t,n,{to:.2,rate:e=>330*Math.exp(-e*11),lo:700,hi:3300,t0:.002,t1:.006,heavy:.5}),o}},...Object.fromEntries(Object.entries(q).map(([t,n])=>["stub_"+t,{n:2,crest:8,peak:.4,make(o,e){let l=g(o,1.25),a=n(e),i=u=>Math.abs(Math.cos(u*27.4))*(1-v(.52,.72,u)),c=y(e,55,1),p=u=>Math.exp(-u*3.4);m(l,o,0,a,k(o,2.2,e,.2),.16),m(l,o,0,S(e,.018),k(o,1.8,e),.42);let T=d(b(Math.round(o*.74),e),o,u=>1500+1100*i(u),.8);for(let u=0;u<T.length;u++)T[u]*=i(u/o)*(.3+.8*c(u/o));r(l,T,.36,o);let M=T.map(u=>u*.004);for(let[u,x,f]of a.slice(0,8))F(l,M,o,u,f*.4,x*.5);return w(l,o,e,{to:.7,rate:u=>230*i(u),lo:900,hi:4200,t0:.002,t1:.006,amp:()=>.55}),w(l,o,e,{to:1,rate:u=>190*p(u),lo:2300,hi:9e3,t0:8e-4,t1:.005,heavy:.95,amp:u=>.9*p(u)}),r(l,d(b(Math.round(o*1),e),o,u=>5200-2600*u,.7),u=>.075*v(0,.03,u)*p(u)*(.5+c(u)),o),l}}])),...Object.fromEntries([["zipGlide",t=>P(t),.62,.24,2300],["packGlide",t=>S(t,.02),.62,.22,1250],["dish_glass",q.glass,.9,.15,1700],["dish_china",q.china,.9,.15,1450]].map(([t,n,o,e,h])=>[t,{n:2,peak:e,make(l,a){let i=g(l,o+.34),c=n(a),p=f=>(1-f/o)**1.6*v(0,.05,f),T=y(a,48,o),M=y(a,9,o),u=d(_(Math.round(l*o),a,l,3600),l,f=>h*(.45+.6*p(f)),.7);for(let f=0;f<u.length;f++){let A=f/l;u[f]*=p(A)*(.3+.8*T(A))*(.5+M(A))}r(i,u,.4,l);let x=u.map(f=>f*.006);for(let[f,A,I]of c.slice(0,10))F(i,x,l,f,I*.6,A*.7);return m(i,l,o*.94,c,k(l,1,a),.05),m(i,l,o*.94,H,k(l,1.2,a),.16),i}}])),ember:{n:22,peak:.5,make(t,n){let o=g(t,.03);for(let e=0,h=0;e<1+(n()*3|0);e++)L(o,t,h,1300*6**n(),.0012+n()**2*.009,.4+n()*.6,n),h+=n()*.006;return o}}},U={flame:(t,n)=>{let e=Math.round(t*5.4),h=g(t,5.4),l=y(n,11,5.4),a=y(n,4.2,5.4),i=y(n,23,5.4),c=p=>.25+.75*l(p)*(.4+.8*a(p))+.2*i(p);return r(h,d(b(e,n),t,p=>260+420*l(p),.75,"low"),p=>c(p)**1.4,t),r(h,d(b(e,n),t,p=>760+620*i(p),.8),p=>.42*c(p)**2,t),B(h,t,.16)},inhale:(t,n)=>{let e=Math.round(t*4.4),h=g(t,4.4),l=y(n,7,4.4),a=y(n,38,4.4),i=_(e,n,t,3e3);return r(h,d(i,t,c=>980+150*l(c),1.5),c=>.8+.3*a(c),t),r(h,d(i,t,c=>2150+240*l(c),2),c=>.55+.25*a(c),t),r(h,d(b(e,n),t,420,.8),c=>.22*(.6+.5*l(c)),t),B(h,t,.16)},exhale:(t,n)=>{let e=Math.round(t*4.4),h=g(t,4.4),l=y(n,5,4.4),a=y(n,30,4.4),i=_(e,n,t,1900);return r(h,d(i,t,c=>580+130*l(c),1.1),c=>.9+.35*a(c),t),r(h,d(i,t,c=>1350+200*l(c),1.5),c=>.62+.3*a(c),t),B(h,t,.16)}};function K(t,n){let e=Math.round(t*.5);return[0,1].map(h=>{let l=b(e,n),a=0;for(let c=0;c<e;c++){let p=c/t,T=.18+.72*Math.min(1,p/.28);a+=(l[c]-a)*(1-T),l[c]=c<t*.011?0:a*Math.exp(-p*13.8)*.5}for(let[c,p]of[[7.3,.5],[11.9,.38],[17.2,.3],[23.8,.22],[31.1,.16]])l[Math.round((c+h*1.7)/1e3*t)]+=p*(h?.9:1);let i=0;for(let c of l)i+=c*c;return i=1/Math.sqrt(i),l.map(c=>c*i)})}var Q=(t,n,o)=>{let e=C[t],h=z(t.length*7919+t.charCodeAt(0)*131+n*977+5);return J(e.make(o,h),o,e.peak,e)},W=(t,n)=>t==="~room"?K(n,z(9)):[t[0]==="~"?U[t.slice(1)](n,z(41)):Q(t.replace(/\\d+$/,""),+t.match(/\\d+$/)[0],n)],V=["~room",...Object.keys(U).map(t=>"~"+t),...Object.keys(C).flatMap(t=>Array.from({length:C[t].n},(n,o)=>t+o))];onmessage=({data:[t,n]})=>{for(let o of t){let e=W(o,n);postMessage([o,e],e.map(h=>h.buffer))}close()};})();
`;var KM=.32,Ga=48e3,Wa=new Map,Jp=new Map,Yu=()=>null,dn=null,qa=null,Ol=null,Zu=null,Fl=null,jp=n=>Yu=n,jM=(n,t=Ga)=>{let e=n+"@"+t;return Wa.has(e)||Wa.set(e,Yp(n,t)),Wa.get(e)};function Qp(){try{let n=URL.createObjectURL(new Blob([$p],{type:"text/javascript"})),t=new Worker(n);t.onmessage=({data:[e,i]})=>Wa.has(e+"@"+Ga)||Wa.set(e+"@"+Ga,i),t.onerror=()=>t.terminate(),t.postMessage([Zp,Ga]),setTimeout(()=>URL.revokeObjectURL(n),5e3)}catch{}}var $u=(n,t=Ga)=>{let e=dn.bufs||=new Map;if(!e.has(n)){let i=jM(n,t),s=dn.createBuffer(i.length,i[0].length,t);i.forEach((r,a)=>s.copyToChannel(r,a)),e.set(n,s)}return e.get(n)};function tm(){let n=Yu();if(dn=n?.ctx||null,!dn)return!1;if(qa?.context!==dn){qa=dn.createGain(),qa.connect(n.out),Fl=dn.createGain();let t=dn.createConvolver();t.normalize=!1,t.buffer=$u("~room",dn.sampleRate),Fl.connect(t).connect(n.out);let e=i=>{let s=dn.createBiquadFilter(),r=dn.createGain();return s.type="lowpass",s.frequency.value=2700,s.Q.value=.5,r.gain.value=KM,s.connect(r).connect(i),s};Ol=e(n.out),Zu=e(Fl)}return!0}var Kp=n=>1+(Math.random()-.5)*2*n;function We(n,{at:t=0,vol:e=1,rate:i=1,pan:s=0,air:r=.16,loose:a=.025,crisp:o=!1}={}){if(!tm())return;let l=Va[n],c=Math.random()*l.n|0;l.n>1&&c===Jp.get(n)&&(c=(c+1)%l.n),Jp.set(n,c);let u=dn.createBufferSource(),f=dn.createGain(),h=dn.createGain(),d=dn.createStereoPanner?.(),m=dn.currentTime+t;u.buffer=$u(n+c),u.playbackRate.value=i*Kp(a),f.gain.value=e*Kp(.1),h.gain.value=r,u.connect(f),d?(d.pan.value=s,f.connect(d).connect(o?qa:Ol)):f.connect(o?qa:Ol),f.connect(h).connect(o?Fl:Zu),u.start(m),u.onended=()=>{f.disconnect(),h.disconnect(),d?.disconnect()}}var QM={flame:{src:"flame",vol:.13,lo:700,hi:1700},in:{src:"inhale",vol:.24,lo:1300,hi:3400,spark:40},out:{src:"exhale",vol:.36,lo:600,hi:2600},ember:{spark:3}};function Ju(n){if(!tm())return{set(){},stop(){},dead:!0};let t=QM[n],e=dn,i=0,s=0,r=null,a=null,o=null,l=0,c=e.currentTime;if(t.src){r=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createGain(),r.buffer=$u("~"+t.src),r.loop=!0,a.type="lowpass",a.Q.value=.5,a.frequency.value=t.lo,o.gain.value=0,r.connect(a).connect(o).connect(Ol);let u=e.createGain();u.gain.value=.12,o.connect(u).connect(Zu),r.start(0,Math.random()*r.buffer.duration)}return t.spark&&(l=setInterval(()=>{if(e!==dn||e.state!=="running")return;let u=e.currentTime;for(c=Math.max(c,u);c<u+.16;){let f=t.spark*i**1.5;if(f<.05){c=u+.16;break}c+=-Math.log(1-Math.random()*.999)/f,c<u+.4&&We("ember",{at:c-u,vol:Math.min(.8,.12*(1-Math.random())**-.6)*(.4+.6*i),loose:.35,air:.1,pan:-.1+Math.random()*.2})}},80)),{get dead(){return Yu()?.ctx!==e},set(u,f=u){if(Math.abs(u-i)+Math.abs(f-s)<.02||(i=u,s=f,!r))return;let h=e.currentTime;o.gain.setTargetAtTime(u*t.vol,h,u>.02?.11:.09),a.frequency.setTargetAtTime(t.lo+(t.hi-t.lo)*f,h,.14)},stop(){if(clearInterval(l),!r)return;let u=e.currentTime;o.gain.setTargetAtTime(0,u,.07),r.stop(u+.6),r=null}}}var Nl=(n,t)=>Math.min(1,Math.max(0,n/t))**.8,Ae={tape:()=>We("tape",{loose:.01,vol:.75}),film:()=>We("film",{vol:.75,pan:Math.random()*.5-.25}),foil:()=>We("foil",{vol:.78}),lidLift:()=>We("lidLift"),lidStop:n=>We("lidStop",{vol:Nl(n,2.4)}),lidShut:n=>We("lidShut",{vol:Nl(n,6),air:.2}),slide:()=>We("slide",{vol:.8}),slideIn:()=>We("slideIn"),put:()=>We("put",{air:.2}),pick:()=>We("pick",{air:.22}),zipLift:()=>We("zipLift",{air:.2,crisp:!0}),zipStop:n=>We("zipStop",{vol:Nl(n,6),air:.3,loose:.012,crisp:!0}),zipShut:n=>We("zipShut",{vol:Nl(n,5.5),air:.26,loose:.012,crisp:!0}),zipGlide:()=>We("zipGlide",{pan:.2}),packGlide:()=>We("packGlide",{pan:-.2}),flint:()=>We("flint",{vol:.85,air:.14,loose:.05}),whoomp:()=>We("whoomp"),snuff:()=>We("snuff"),catchFire:()=>We("catchFire"),tap:()=>We("tap"),ash:()=>We("ash",{pan:-.35,at:.01}),stub:n=>We("stub_"+n,{pan:-.3,vol:.8}),dish:n=>We("dish_"+n,{pan:-.3})};var tb=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},Re=null,Xa=null,Ya=null,em=0,Za=tb("sager.sound",!0);try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}var Bl=()=>Ya=Re?{t:Re.currentTime,w:performance.now()}:null,nm=()=>!!(Re&&Ya&&performance.now()-Ya.w>400&&Re.currentTime-Ya.t<.02);function im(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{Re=new n({latencyHint:"interactive"})}catch{Re=new n}let t=Re.createDynamicsCompressor();return t.threshold.value=-7,t.knee.value=6,t.ratio.value=8,t.attack.value=.003,t.release.value=.12,Xa=Re.createGain(),Xa.gain.value=1.2,Xa.connect(t).connect(Re.destination),Bl(),Re}function sm(){let n=Re;return Re=Xa=null,n?.close?.().catch(()=>{}),im()}function rm(){if(Za){if(Re?.state==="running"){if(!nm())return void Bl();sm()}if((!Re||Re.state==="closed")&&im(),!!Re){em=performance.now(),Re.resume().catch(()=>{});try{let n=Re.createBufferSource();n.buffer=Re.createBuffer(1,1,22050),n.connect(Re.destination),n.start(0)}catch{}Bl()}}}for(let n of["touchend","pointerup","click","keydown"])addEventListener(n,rm,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{Re&&(document.hidden?(Re.suspend().catch(()=>{}),Ya=null):Za&&(Re.resume().catch(()=>{}),Bl(),setTimeout(()=>{!document.hidden&&Re&&(Re.state!=="running"||nm())&&sm()},700)))});var am=()=>Za&&Re&&(Re.state==="running"||performance.now()-em<600)?{ctx:Re,out:Xa}:null,om=()=>Za;function lm(n){Za=n;try{localStorage.setItem("sager.sound",JSON.stringify(n))}catch{}n?rm():Re?.suspend().catch(()=>{})}var Fn=-1.03,yn=.73,In=.47,Xi=1.37,_n=.2,fs=.064,eb=[1.09,.62],kl=.385,zl=.58,Vs=[-1.4,.3],ds=(n,t,e=0,i=2)=>new al(n,{depth:t,curveSegments:20,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:i}),ps=n=>{let t=new Ta;return n(t),t},Ja=(n,t=32)=>new Vi(n.map(([e,i])=>new at(e,i)),t),Yi=(n,t=0,e=0,i=0,s=0,r=0,a=0)=>n.applyMatrix4(new Se().makeRotationFromEuler(new Gn(s,r,a))).translate(t,e,i),nb=(n,t)=>{let e=(yn-Fn)/2-n,i=In-n,s=Math.max(.02,_n-n),r=(Fn+yn)/2,a=[];for(let[o,l,c]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let u=0;u<=8;u++){let f=(c+u/8)*Math.PI/2;a.push(new D(r+o*(e-s)+Math.cos(f)*s,t,l*(i-s)+Math.sin(f)*s))}return a};function $a(n,t){let e=[],i=[],s=[],r=[];for(let o of n){let l=o.index?o.toNonIndexed():o,c=l.attributes.position,u=l.attributes.normal,f=l.attributes.uv;for(let h=0;h<c.count;h++)if(e.push(c.getX(h),c.getY(h),c.getZ(h)),i.push(u.getX(h),u.getY(h),u.getZ(h)),f?s.push(f.getX(h),f.getY(h)):s.push(0,0),t){let d=t(c.getX(h),c.getY(h),c.getZ(h),u.getX(h),u.getY(h),u.getZ(h));r.push(d,d*(.94+.06*d),d*(.88+.12*d))}l.dispose(),l!==o&&o.dispose()}let a=new we;return a.setAttribute("position",new jt(e,3)),a.setAttribute("normal",new jt(i,3)),a.setAttribute("uv",new jt(s,2)),t&&a.setAttribute("color",new jt(r,3)),a}var cm=(n,t,e,i,s)=>[1,-1].map(r=>Yi(Ja([[i*.98,0],[i,s*.35],[i*.93,s*.72],[i*.7,s*.95],[i*.3,s*1.06],[0,s*1.08]],28),n,t,r*e,r*Math.PI/2));function ib(){let i=[],s=[],r=c=>Math.abs((c%1+1)%1*2-1),a=(c,u)=>{let f=c/(2*Math.PI)*40,h=Math.min(1,(zl/2-Math.abs(u))/.05);return kl-.034*Math.max(r(f+u*5.2),r(f-u*5.2)*.72)**1.7-.02*(1-h)};for(let c=0;c<=14;c++)for(let u=0;u<240;u++){let f=u/240*2*Math.PI,h=-zl/2+zl*c/14,d=a(f,h);i.push(Math.cos(f)*d,Math.sin(f)*d,h)}for(let c=0;c<14;c++)for(let u=0;u<240;u++){let f=c*240+u,h=c*240+(u+1)%240;s.push(f,h,h+240,f,h+240,f+240)}let o=new we;o.setAttribute("position",new jt(i,3)),o.setIndex(s);let l=o.toNonIndexed();return l.computeVertexNormals(),[l,...[1,-1].map(c=>Yi(Ja([[kl-.03,-.012],[kl-.05,.004],[kl-.07,.012],[.2,.012],[.19,.022],[0,.022]],48),0,0,c*zl/2,c*Math.PI/2))]}function sb(){let n=ke(128,256),t=n.getContext("2d"),e=9,i=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<256;s++){let r=118+i()*60;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(0,s,128,1)}return n}function rb(){let n=ke(128,256),t=n.getContext("2d");t.fillStyle="#cfc6b2",t.fillRect(0,0,128,256);for(let i=-8,s=0;i<260;i+=5,s++)for(let r=0,a=0;r<128;r+=8,a++){let o=(a+s)%2*2-1;t.save(),t.translate(r+4,i+3),t.rotate(o*.6),t.fillStyle=(a*5+s*3)%16===0?"#94714e":o>0?"#dad2c0":"#bdb3a0",t.fillRect(-5,-1.8,10,3.6),t.fillStyle="rgba(60,48,34,.32)",t.fillRect(-5,1.1,10,1),t.restore()}let e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"rgba(10,8,7,1)"),e.addColorStop(.2,"rgba(14,11,9,.96)"),e.addColorStop(.42,"rgba(60,38,20,.6)"),e.addColorStop(.62,"rgba(60,38,20,0)"),t.fillStyle=e,t.fillRect(0,0,128,256),n}function ab(){let n=ke(368,116),t=n.getContext("2d"),e=100,i=(s,r,a,o,l)=>{t.shadowColor=`rgba(0,0,0,${o})`,t.shadowBlur=l,t.shadowOffsetX=1e3,t.fillStyle="#000",t.beginPath(),t.roundRect((s+1.84)*e-1e3,(.58-a)*e,(r-s)*e,2*a*e,14),t.fill()};return i(Fn,yn,In,.95,9),i(Fn,yn,In,.8,22),i(Fn+.08,yn-.08,In-.08,.9,6),i(.9,1.28,.2,.9,12),i(Vs[0]-.24,Vs[0]+.24,.26,.9,10),n}function hm(n,t,{steel:e,env:i}){let s=new be;s.position.y=t,n.add(s);let r=F=>new Be({metalness:1,envMap:i,envMapIntensity:.7,...F}),a=(F,O,J=s)=>{let $=new de(F,O);return J.add($),$},o=e.clone();Object.assign(o,{vertexColors:!0,roughness:.55,normalScale:new at(.02,.02),envMapIntensity:.78});let l=o.clone();l.vertexColors=!1;let c=r({color:5659233,roughness:.5}),u=r({color:2434602,metalness:.85,roughness:.44,envMapIntensity:.9}),f=r({color:10717790,roughness:.32,envMapIntensity:.5}),h=r({color:14673647,roughness:.2}),d=yn-Fn-2*_n,m=ps(F=>{F.moveTo(0,0),F.lineTo(d,0),F.lineTo(d,Xi),F.lineTo(0,Xi),F.closePath()}),y=[];for(let[F,O]of[[1.09,[.22,.67,1.12]],[.72,[.445,.895]],[.35,[.22,.67,1.12]]])for(let J of O){let $=new Cr;$.absarc(J,F,.128,0,2*Math.PI,!0),m.holes.push($),y.push([Fn+_n+J,F])}let g=[];for(let F of[1,-1])g.push(Yi(ds(m,fs),Fn+_n,0,F>0?In-fs:-In));let p=In-_n,x=ps(F=>{F.moveTo(-p,0),F.lineTo(-.17,0),F.lineTo(-.17,.36),F.absarc(0,.36,.17,Math.PI,0,!0),F.lineTo(.17,0),F.lineTo(p,0),F.lineTo(p,Xi),F.lineTo(-p,Xi),F.closePath()});g.push(Yi(ds(x,fs),yn-fs,0,0,0,Math.PI/2));for(let F of[1,-1])g.push(Yi(ds(ps(O=>{let J=$=>F*$;O.moveTo(J(p),0),O.lineTo(J(.235),0),O.bezierCurveTo(J(.2),.2,J(.045),.34,J(.034),.62),O.lineTo(J(.034),Xi),O.lineTo(J(p),Xi),O.closePath()}),fs),Fn,0,0,0,Math.PI/2));for(let[F,O,J]of[[yn-_n,In-_n,0],[Fn+_n,In-_n,1],[Fn+_n,-In+_n,2],[yn-_n,-In+_n,3]])for(let[$,xt]of[[_n,!1],[_n-fs,!0]]){let kt=new Si($,$,Xi,10,1,!0,Math.PI/2-(J+1)*Math.PI/2,Math.PI/2);if(xt){let ne=kt.attributes.normal,K=kt.index;for(let lt=0;lt<ne.count;lt++)ne.setXYZ(lt,-ne.getX(lt),ne.getY(lt),-ne.getZ(lt));for(let lt=0;lt<K.count;lt+=3){let yt=K.getX(lt);K.setX(lt,K.getX(lt+1)),K.setX(lt+1,yt)}}g.push(kt.translate(F,Xi/2,O))}let v=new Is(nb(fs/2,Xi),!0,"catmullrom",.1);g.push(new Ir(v,160,fs/2+.008,8,!0));for(let[F,O]of y)for(let J of[1,-1])g.push(new cl(.133,.017,8,28).translate(F,O,J*(In-.004)));let[_,E]=eb,b=.27,A=ps(F=>{F.moveTo(yn-.12,.2),F.lineTo(yn-.12,1.27),F.quadraticCurveTo(yn+.02,1.27,yn+.1,1.17);let O=.68;F.lineTo(_+Math.cos(O)*b,E+Math.sin(O)*b),F.absarc(_,E,b,O,-Math.PI/2,!0),F.lineTo(yn+.02,E-b),F.closePath()});for(let F of[1,-1])g.push(Yi(ds(A,.05,.014),0,0,F>0?In-.098:-In+.048));a($a(g.map(F=>{let O=F.attributes.uv,J=F.attributes.position;for(let $=0;$<O.count;$++)O.setXY($,(J.getX($)+J.getZ($))/2.1,J.getY($)/1.5);return F}),(F,O,J,$,xt,kt)=>{let ne=F>Fn+.02&&F<yn-.02,K=Math.abs(J)>In-.02||!ne;return(ne&&kt*J<-.05||F<Fn+_n&&$>.3||F>yn-_n&&F<yn+.01&&$<-.3)&&!(K&&xt>.5)?.3:1}),o);let P=ps(F=>{F.moveTo(-1.72+.17,-.475),F.lineTo(1.72-.17,-.475),F.quadraticCurveTo(1.72,-.475,1.72,-.475+.17),F.lineTo(1.72,.475-.17),F.quadraticCurveTo(1.72,.475,1.72-.17,.475),F.lineTo(-1.72+.17,.475),F.quadraticCurveTo(-1.72,.475,-1.72,.475-.17),F.lineTo(-1.72,-.475+.17),F.quadraticCurveTo(-1.72,-.475,-1.72+.17,-.475)}),S=Yi(ds(P,.03,.022,3),0,0,0,-Math.PI/2);S.translate(0,-.012,0);{let F=S.attributes.uv,O=S.attributes.position;for(let J=0;J<F.count;J++)F.setXY(J,O.getX(J)/2.1,O.getZ(J)/1.5)}a(S,l);let M=a(new vn(3.68,1.16).rotateX(-Math.PI/2).translate(0,.0445,0),new Er({map:Rn(ab(),{up:!1}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));M.renderOrder=1;let I=new be;I.position.set(_,E,0),s.add(I);let[G,...k]=ib();a(G,c,I),a($a(k),r({color:8159883,roughness:.4,bumpMap:Rn(sb(),{srgb:!1}),bumpScale:.6}),I),a($a([...cm(_,E,In-.052,.135,.062),...cm(Vs[0],Vs[1],.262,.088,.05)]),h),a($a([Ja([[.2,.04],[.2,.075],[.18,.1],[.14,.1],[.135,.115],[.135,.205],[.125,.22],[.105,.222],[.095,.21],[.095,.06]]).translate(_,0,0),Ja([[.2,.04],[.2,.07],[.175,.095],[.135,.095],[.135,.04]]).translate(-.15,0,0)]),f),a(new Si(.075,.075,.2,16).translate(_,.16,0),u);let H=ps(F=>{let[O,J]=Vs,$=.135;F.moveTo(O-.24,.02),F.lineTo(O-$*.95,J+$*.3),F.absarc(O,J,$,Math.PI-.32,.32,!0),F.lineTo(O+.24,.02),F.closePath()});a($a([1,-1].map(F=>Yi(ds(H,.035,.01),0,0,F>0?.215:-.25))),l);let Q=new be;Q.position.set(Vs[0],Vs[1],0),s.add(Q),a(ds(ps(F=>{F.moveTo(.12,-.12),F.quadraticCurveTo(.2,.02,.1,.13),F.quadraticCurveTo(0,.2,-.12,.15),F.bezierCurveTo(-.3,.06,-.4,.09,-.56,.17),F.quadraticCurveTo(-.68,.22,-.74,.12),F.lineTo(-.77,0),F.quadraticCurveTo(-.77,-.09,-.66,-.1),F.bezierCurveTo(-.44,-.12,-.36,-.12,-.22,-.16),F.quadraticCurveTo(-.02,-.21,.12,-.12)}),.31,.028,3).translate(0,0,-.155),u,Q),a(Yi(ds(ps(F=>{F.moveTo(-1.36,.075),F.quadraticCurveTo(-1.2,.06,Fn+.03,.05),F.lineTo(Fn+.03,.068),F.quadraticCurveTo(-1.2,.08,-1.36,.095),F.closePath()}),.26),0,0,-.13),l);let V=Ja([[.118,.04],[.122,.45],[.13,.72],[.125,.86],[.1,.94],[.05,.97],[0,.975]],20);{let F=V.attributes.position;for(let O=0;O<F.count;O++){let J=F.getY(O);F.setX(O,F.getX(O)-.15+.05*Math.max(0,J-.5)**2*3)}V.computeVertexNormals()}return a(V,new Be({map:Rn(rb(),{up:!1}),roughness:1,metalness:0})),{wheel:I,cam:F=>Q.rotation.z=(1-F)*-1.35}}var Ws=3.8,Wn=5.7,Jr=1.3,On=3.52,Ku=2*(Ws+Jr),ju=Wn+.5,ob=.24;function Gs(n,{inside:t=!1,capTop:e=!1,capBottom:i=!1,inset:s=0}={}){let r=new Bs,a=t?-1:1,o=yu(Ws,Jr,s,ob,!1),l=null,c,u=(h,d)=>[(h+Ws)/(Ku*1.2),.25/ju];for(let[h,d,m]of n){let y=Math.sqrt(1-m*m),g=o.map(p=>r.v(p.x-p.nx*d,h,p.z-p.nz*d,p.nx*y*a,m*a,p.nz*y*a,p.u/Ku,1-(Wn-h)/ju,p.nz,0,-p.nx));if(l)for(let p=0;p+1<g.length;p++)t?r.quad(l[p],g[p],g[p+1],l[p+1]):r.quad(l[p],l[p+1],g[p+1],g[p]);l=g,c=[h,d]}let f=(h,d)=>{let[m,y]=h,g=(d?1:-1)*a,p=o.map(E=>{let b=E.x-E.nx*y,A=E.z-E.nz*y,[P,S]=u(b,A);return r.v(b,m,A,0,g,0,P,S,1,0,0)}),[x,v]=u(0,0),_=r.v(0,m+(d?.03:0),0,0,g,0,x,v,1,0,0);for(let E=0;E+1<p.length;E++)g>0?r.tri(_,p[E],p[E+1]):r.tri(_,p[E+1],p[E])};return e&&f(c,!0),i&&f(n[0],!1),r.build()}async function um(n,t){let e=t.emblem||"crown",i=e==="crown",[s,[r,a],o,[l,c],[u,f]]=await Promise.all([xi("zip-c"),n.relief("zip-d"),i?xi("crown-c"):null,i?n.relief("crown-d"):[],n.relief("steel-d")]);return{badge:e,map:s,normal:r,orm:a,crown:o,crownN:l,crownO:c,steelN:u,steelO:f}}function lb(n,t,e=.16){let i=Fa(n,e,9),s=i.length,r=14,a=[],o=[];for(let c=0;c<=r;c++){let u=Math.cos(c/r*Math.PI*.5)**.72,f=t*Math.sin(c/r*Math.PI*.5)**.92;for(let[h,d]of i)a.push(h*u,-d*u,f)}for(let c=0;c<r;c++)for(let u=0;u<s;u++){let f=c*s+u,h=c*s+(u+1)%s;o.push(f,f+s,h,h,f+s,h+s)}let l=new we;return l.setAttribute("position",new jt(a,3)),l.setIndex(o),l.computeVertexNormals(),l}function fm(n,t){let e=new be,i=new be;i.position.y=-Wn/2,e.add(i);let s=new oi({map:n.map,normalMap:n.normal,normalScale:new at(1,1),roughness:1,metalness:1,roughnessMap:n.orm,clearcoat:1,clearcoatMap:n.orm,clearcoatRoughness:.03,envMap:t,envMapIntensity:.62}),r={normalMap:n.steelN,normalScale:new at(.07,.07),roughnessMap:n.steelO,metalness:1,envMap:t,envMapIntensity:.62},a=new Be({...r,color:15133424,roughness:.95}),o=new Be({...r,color:12173514,roughness:1.3}),l=new Be({color:2827554,roughness:1}),c=4.8,u=M=>{let I=M.attributes.uv,G=M.type,k=G==="ExtrudeGeometry"?[1,1]:G==="BoxGeometry"?[1.2,1.2]:G==="CylinderGeometry"?[.6,.5]:[Ku,ju];if(!M.userData.cm){M.userData.cm=!0;for(let H=0;H<I.count;H++)I.setXY(H,I.getX(H)*k[0]/c,I.getY(H)*k[1]/c)}return M},f=(M,I,G=i,k=0,H=0,Q=0)=>{(I===a||I===o)&&u(M);let V=new de(M,I);return V.position.set(k,H,Q),G.add(V),V},h=f(Gs([[0,.05,-.7],[.05,0,0],[On-.02,0,0],[On,.02,.7]],{capBottom:!0}),s);f(Gs([[1.5,0,0],[On,0,0]],{inset:.085,inside:!0}),o),f(Gs([[On,.02,1],[On,.085,1]]),a);let d=new be,m=new be;d.position.set(-Ws/2-.02,On+.01,0),m.position.copy(d.position).negate(),d.add(m),i.add(d);let y=[0,1,2,3,4,5].map(M=>{let I=Math.PI/2*(M/5),G=.17;return[Wn-G+Math.sin(I)*G,G*(1-Math.cos(I)),Math.sin(I)]}),g=f(Gs([[On+.02,.02,-.7],[On+.04,0,0],...y],{capTop:!0}),s,m);f(Gs([[On+.02,0,0],[Wn-.2,0,0],[Wn-.08,.1,.8]],{inset:.09,inside:!0,capTop:!0}),o,m),f(Gs([[On+.02,.09,-1],[On+.02,.02,-1]]),a,m);for(let M=0;M<5;M++){let I=f(new Vi([[0,-.094],[.068,-.094],[.084,-.078],[.084,.078],[.068,.094],[0,.094]].map(([G,k])=>new at(G,k)),18),a,M%2?d:i,M%2?0:-Ws/2-.02,M%2?0:On+.01,(M-2)*.2);I.rotation.x=Math.PI/2}f(Gs([[1.4,0,0],[On+.1,0,0],[On+.13,.04,.8]],{inset:.1,capTop:!0}),a);let p=On+.13,{wheel:x,cam:v}=hm(i,p,{steel:a,env:t});if(n.badge==="star")f(lb(.8,.27),new oi({color:16762442,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.03,envMap:t,envMapIntensity:.8}),m,0,Wn-1.18,Jr/2-.03);else if(n.badge==="crown"){let M=new vn(2.72,2.72*n.crown.aspect),I=k=>new oi({map:n.crown,alphaTest:.5,metalness:1,roughness:.3,side:Ze,...k}),G=I({color:5923954});for(let k=0;k<5;k++)f(M,k<4?G:I({normalMap:n.crownN,normalScale:new at(.6,.6),roughness:1,roughnessMap:n.crownO,clearcoat:1,clearcoatMap:n.crownO,envMap:t,envMapIntensity:.66}),m,0,Wn-1.18,Jr/2+.012+k*.016)}let _=new Map;e.traverse(M=>{M.material?.envMap&&_.set(M.material,M.material.envMapIntensity)});let E=0,b=0,A=0,P=()=>{d.rotation.z=E*2.2,v(Math.min(1,Math.max(0,E*1.6-.25)))};P();let S={hit:null,group:e,body:h,lidOut:g,wheel:x,parts:[h,g,x],get open(){return b>.5},drop(){e.removeFromParent(),e.traverse(M=>{M.geometry?.dispose();for(let I of["map","bumpMap"])M.material?.[I]?.isCanvasTexture&&M.material[I].dispose();M.material?.dispose()});for(let M of Object.values(n))M?.isTexture&&Zr(M)},lit(M){for(let[I,G]of _)I.envMapIntensity=G*M},set(M){b=M,A=M?6:-5},snap(M){b=E=M,A=0,P()},wick(M){return i.localToWorld(M.set(-.15,p+.95,0))},spark(M){return i.localToWorld(M.set(.8,p+.62,0))},step(M){let I=M/1e3;return Math.abs(b-E)+Math.abs(A)<.002?(E=b,!1):(A+=((b-E)*260-A*15)*I,E+=A*I,E<0&&(E=0,A<-.35&&S.hit?.(!1,-A),A*=-.22),E>1&&(E=1,A>.35&&S.hit?.(!0,A),A*=-.35),P(),!0)}};return S}function dm(){let n=new Ke({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ns,blendSrc:Fs,blendDst:Hi,uniforms:{uT:{value:0},uOn:{value:0},uLean:{value:0},uPull:{value:0}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; uniform float uT, uOn, uLean, uPull;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float y = v.y, x = (v.x - .5) * 2.; float t = uT; float H = (.66 + .12 * n(vec2(t * 2.3, 1.)) + .04 * sin(t * 11.)) * uOn;
 float sway = (n(vec2(t * 1.1, y * 1.3)) - .5) * .55 * y + (n(vec2(t * 3.4 , y * 3. - t * 3.)) - .5) * .28 * y + uLean * y * y; x -= sway; x += (n(vec2(x * 3., y * 5. - t * 4.5)) - .5) * .16 * smoothstep(.1, .7, y);
 float q = clamp(y / max(H, .01), 0., 1.2); float w = .30 * pow(q + .02, .38) * pow(max(1. - q, 0.), .72) * 1.35 + .012; float d = abs(x) / max(w, .001); float body = smoothstep(1.08, .30, d) * step(q, 1.);
 vec3 col = mix(vec3(1., .36, .05), vec3(1., .74, .26), smoothstep(1., .35, d)); col = mix(col, vec3(1., .95, .74), smoothstep(.62, .0, d) * smoothstep(.12, .42, q) * smoothstep(1., .55, q));
 float a = body * (.30 + .70 * smoothstep(.06, .34, q)); vec3 blue = vec3(.10, .32, 1.) * exp(-q * 11.) * smoothstep(1.5, .3, abs(x) / .19) * 1.2; float halo = exp(-pow(length(vec2(x * 1.15, (y - H * .5) * 1.25)), 2.) * 7.) * .16;
 vec3 hue = mix(vec3(1., .20, .015), vec3(1., .47, .07), smoothstep(1., .45, d)); hue = mix(hue, vec3(1., .72, .28), smoothstep(.6, .05, d) * smoothstep(.10, .40, q)); float dark = smoothstep(.55, .0, d) * smoothstep(.30, .05, q); vec3 c = hue * a * a * (1.5 + 1.6 * smoothstep(.75, .1, d)) * (1. - dark * .7) + (vec3(.02, .10, .75) * exp(-q * 9.) * smoothstep(1.4, .4, abs(x) / .19) * .9 + vec3(1., .34, .08) * halo * .22) * uOn; gl_FragColor = vec4(c, clamp(a * a * .55 * (1. - dark * .6), 0., 1.)); }`}),t=new de(new vn(3.4,4.6).translate(0,2.3,0),n);return t.renderOrder=8,t.visible=!1,t}var pm="float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }",qn=8.4,Bn=.374,mm=5;function gm(n,t){let e={uB:{value:-qn/2},uE:{value:-qn/2-1},uG:{value:0},uL:{value:0},uT:{value:0}},i=new be,s=(h,d)=>(h.onBeforeCompile=m=>{Object.assign(m.uniforms,e),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL; varying float vY, vA; ${pm}`).replace("#include <begin_vertex>",d?`#include <begin_vertex>
 vA = atan(position.z, position.x); vY = uE + .12; transformed.xz *= .84 + .14 * sn(vec2(cos(vA) * 2. + 3., sin(vA) * 2. + 5.)); transformed.y *= .55 + .9 * sn(position.xz * 6.);`:`#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); float past = smoothstep(uB + .03, uB - .16, position.y) * uL; transformed.xz *= 1. - past * (.05 + .11 * sn(vec2(cos(vA) * 2.2 + sin(vA) * 1.7, position.y * 4.6))); transformed.x += past * pow(max(uB - position.y, 0.), 2.) * .05;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uG, uL, uT; varying float vY, vA; ${pm}`).replace("#include <map_fragment>",`#include <map_fragment>
 vec2 ap = vec2(cos(vA) * 1.6 + sin(vA) * .7, sin(vA) * 1.6); float line = uB + .09 * (sf(ap * 1.7 + 4.) - .5); ${d?"":"if (uL > .5 && vY < uE + .10 * sn(ap * 3.)) discard;"}
 float ash = uL * ${d?"1.":"step(vY, line)"}; float scorch = uL * smoothstep(line + .42, line, vY); vec2 gp = vec2(ap.x * 2.2 + ap.y * 1.3, vY * 5.);
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.27, .13, .045), scorch * scorch * .8); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.010, .008, .007), uL * smoothstep(line + .10, line + .02, vY));
 float cr = sf(gp * 2.6), fl = sf(vec2(vA * 3.2, vY * 15.) + sf(gp * 3.) * 2.), rib = smoothstep(.42, .60, fl); vec3 grey = mix(vec3(.055, .052, .055), mix(vec3(.30, .295, .30), vec3(.62, .61, .60), smoothstep(.35, .7, cr)), rib);
 diffuseColor.rgb = mix(diffuseColor.rgb, grey, ash);
 float band = ${d?"exp(-max(uB - uE, 0.) * 3.4)":"smoothstep(line - .55, line - .04, vY) * ash"}; float seam = 1. - rib; float lick = smoothstep(line - .13, line - .015, vY) * ash${d?" * 0.":""};
 float breathe = .8 + .2 * sn(vec2(uT * 1.3, vA * 2.)); float hot = uL * breathe * (band * (.10 + seam * 1.25 + clamp(uG - .5, 0., 1.) * .55) + lick * (.5 + .9 * sn(vec2(vA * 5., uT * .7))));
 vec3 glow = mix(vec3(1., .055, .004), vec3(1., .21, .025), clamp(uG, 0., 1.)); glow = mix(glow, vec3(1., .46, .10), smoothstep(.7, 1.25, uG) * seam);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, 1., max(ash, scorch));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor *= 1. - max(ash, scorch);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += glow * hot * (.55 + uG * 3.6);`)},h.customProgramCacheKey=()=>d?"tip":"rod",h),r=s(new Be({roughness:1,metalness:1})),a=s(new Be({roughness:1,color:16777215}),!0);a.map=new $o(new Uint8Array([255,255,255,255]),1,1),a.map.needsUpdate=!0;let o=new de(new Si(Bn,Bn,qn,36,150,!0),r),l=new de(new ll(Bn*.95,28,12),a),c=new de(new Ps(Bn,28).rotateX(-Math.PI/2),t),u=new de(new Ps(Bn,28).rotateX(Math.PI/2),null);c.position.y=qn/2,u.position.y=-qn/2,i.add(o,l,c,u),i.visible=!1;let f={burnt:0,ash:0,lit:!1,heat:0};return{group:i,rod:o,S:f,dress(h){r.map=n.map,r.metalnessMap=r.roughnessMap=r.bumpMap=n.metalnessMap,r.bumpScale=n.bumpScale,r.needsUpdate=!0,u.material=h},update(h){e.uT.value=h,e.uL.value=f.lit||f.burnt>0?1:0,e.uB.value=-qn/2+f.burnt,e.uE.value=e.uB.value-f.ash,e.uG.value=f.heat,l.visible=f.burnt>0,l.position.y=e.uE.value+.06,l.scale.y=.62,u.visible=!l.visible},end(h){return i.localToWorld(h.set(0,e.uE.value-.05,0))},coal(h){return i.localToWorld(h.set(0,e.uB.value-.1,0))},tipM:a}}var Hl=class{constructor(t){this.p=[];let e=this.N=60,i=new we;this.a=new rn(new Float32Array(e*6),3),this.c=new rn(new Float32Array(e*6),3),i.setAttribute("position",this.a),i.setAttribute("color",this.c),this.o=new jo(i,new wa({vertexColors:!0,transparent:!0,blending:Oo,depthWrite:!1,toneMapped:!1})),this.o.frustumCulled=!1,this.o.renderOrder=9,t.add(this.o)}burst(t,e,i=1,s=-1){for(let r=0;r<e;r++)this.p.push({x:t.x,y:t.y,z:t.z,vx:(s*(2+Math.random()*7)+(Math.random()-.5)*5)*i,vy:(1.5+Math.random()*7)*i,vz:(Math.random()-.3)*7*i,age:0,life:.12+Math.random()*.34});for(;this.p.length>this.N;)this.p.shift()}step(t){let e=t/1e3;this.p=this.p.filter(i=>(i.age+=e)<i.life);for(let i=0;i<this.N;i++){let s=this.p[i],r=i*2;if(!s){this.a.setXYZ(r,0,0,-99),this.a.setXYZ(r+1,0,0,-99);continue}s.vy-=22*e;let a=s.x,o=s.y,l=s.z;s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let c=1-s.age/s.life;this.a.setXYZ(r,a-s.vx*.012,o-s.vy*.012,l),this.a.setXYZ(r+1,s.x,s.y,s.z),this.c.setXYZ(r,3*c,c,.05),this.c.setXYZ(r+1,9*c,5.5*c,2*c)}return this.a.needsUpdate=this.c.needsUpdate=!0,this.o.visible=this.p.length>0,this.o.visible}};var ms=n=>n[Math.random()*n.length|0],Qu="ABCDEFGHJKLMNPQRSTUVWXYZ",Vl="0123456789",xm=()=>{let n=new Date;return n.setMonth(n.getMonth()+10,1),{code:Array.from({length:12},()=>ms("23456789"+Qu)).join(""),lot:ms(Qu)+ms("123456789")+ms(Vl)+ms(Qu)+ms(Vl)+ms(Vl)+ms(Vl),best:n.getFullYear()+"."+String(n.getMonth()+1).padStart(2,"0")}},Mm=n=>{let t;return()=>t||=n()},bm=async(n,t)=>{try{let e=new FontFace(n,await(await zs(t)).arrayBuffer(),{weight:"100 900"});await e.load(),document.fonts.add(e)}catch{}},cb=Mm(()=>Promise.all([["Gothic","gothic"],["Title","title"],["Num","num"],["Code","code"]].map(([n,t])=>bm(n,Xr("fonts/"+t+".woff2"))))),vm=new Map,hb=({id:n,titleFile:[t,e]})=>vm.get(n)||vm.set(n,bm(t,Cu(e,n))).get(n),ub=()=>new Promise(requestAnimationFrame),kn=n=>n<.5?4*n**3:1-(-2*n+2)**3/2,Ka=n=>1-(1-n)**3,ii=(n,t,e)=>Math.max(t,Math.min(e,n)),ve=(n=0,t=0,e=0)=>new D(n,t,e),fb=ve(0,-1,0),Sm=ve(0,1,0),ja=(n,t,e=0)=>{t.normalize();let i=new An().setFromUnitVectors(fb,t).multiply(new An().setFromAxisAngle(Sm,e));return{p:n.clone().addScaledVector(t,-qn/2),q:i}},Yn=-Et/2,Xn=ve(-2.15,Yn,-1.1),_m=ja(ve(-1.2,3.75,-.2),ve(-.86,.34,-.36),1.5),Kr=ja(ve(-1.75,2.62,-1),ve(-.57,.75,-.28),1.2),ym=ja(ve(1.55,1,-2.4),ve(-.13,.3,-.95),1.2),db=.24;async function tf(n){let{calm:t,host:e,bar:i,title:s,count:r,lighterB:a,setB:o,packB:l}=n,c=()=>performance.now()/1e3;jp(am),Qp();let u=n.load()||{},f=u.packs||(u.cfg?{queen:{cfg:u.cfg,stage:u.stage,gone:u.gone}}:{}),h=vi[u.theme]||vi.queen;Ru(h.id);let d=()=>f[h.id]||{},m={},y=()=>{for(let C in m)delete m[C];Object.assign(m,h.LOOK,xm(),d().cfg,h.FIXED)};y();let g=()=>["base","warnF","warnB","nf","nb"].every(C=>m[C]===h.LOOK[C]),p=()=>m.tip===h.LOOK.tip&&m.ring===h.LOOK.ring&&m.base===h.LOOK.base,x=new Zo({antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),v=x.domElement,_=bp(x),E=Mp(x,_),b=Sp(x,_),A=new Rr,P=new Tn(26,1,4,140),S=async C=>URL.createObjectURL(await zs(Yr(C))),M=()=>Promise.all([cb(),h.titleFile&&hb(h)]),I=null,G=()=>I||=Promise.all([Tp(h,S),M()]).then(([C])=>C),[k,H,Q,V]=await Promise.all([Rl(x,_,E),wp(x,A,_,b.stone),E.slopes("film-d"),g()?Promise.all([xi("sheet-c",{aniso:8}),E.planes("sheet-f")]):G().then(()=>null)]);e.append(v);let F=H.world,O=new be,J=new be,$=new be,xt=new be,kt=Cl.y-Yn;A.environment=k.texture,H.dress(h.set),A.add(xt),F.add(O),O.add(J),J.add($),J.position.y=-Et/2,H.U.uKey.value.y=kt;let ne=new Lr(16774116,0,0,2),K=new Lr(16751170,0,0,1.6),lt=new Lr(16734752,0,2.6,1.8);ne.position.copy(Cl),F.add(ne,K,lt);let yt=(C,U,Y=J)=>{let nt=new de(C,U);return Y.add(nt),nt},mt=(C,U={})=>new Be({color:C,roughness:.82,vertexColors:!0,...U}),Nt=mp(),Zt=Nt.userData.u,Ht=mt(16777215),ce=new Be({color:2763306,roughness:.9}),st=mt(16777215),dt=.035,L=-6e-4,zt=C=>(U,Y)=>ii(1-(Et-Y-C)*.16,.28,1),ut=C=>La(C.z)-L,Dt=C=>La(C.z)+L,vt=yt(Mu({y0:()=>0,y1:ut}),Nt);yt(Wi({inset:dt,y0:()=>dt,y1:ut,inside:!0,shade:zt(.8)}),Ht,$),yt(vl({a:0,b:dt,y:ut}),ce);let Gt=new be,Tt=new be;Gt.position.set(0,La(-Qt/2),-Qt/2),Tt.position.copy(Gt.position).negate(),Gt.add(Tt),J.add(Gt);let R=new be;Tt.add(R);let w=yt(Mu({y0:Dt,y1:()=>Et,top:!0}),Nt,Tt);yt(Wi({inset:dt,y0:Dt,y1:()=>Et-dt,inside:!0,capTop:!0,shade:(C,U)=>1-.12*(U-La(C.z))}),Ht,R),yt(vl({a:0,b:dt,y:Dt,up:!1}),ce,Tt);let q={fine:!0,skip:op};yt(Wi({inset:.045,y0:()=>3,y1:_l,...q}),st,$),yt(Wi({inset:.075,y0:()=>3,y1:_l,inside:!0,shade:zt(.4),...q}),Ht,$),yt(vl({a:.045,b:.075,y:_l,...q}),ce,$);let it=C=>{C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_maps>",re.normal_fragment_maps.replace("mapN.xy *= normalScale;",`mapN.xy *= normalScale; { vec2 q = vNormalMapUv * vec2(${Or.toFixed(2)}, ${Br.toFixed(2)}) / .085; vec2 a = vec2(q.x + q.y, q.x - q.y) * 3.14159, g = cos(a) * pow(abs(sin(a)), vec2(5.)) * sign(sin(a)); float far = clamp(1.3 - length(fwidth(a)) * .45, 0., 1.); mapN.xy += vec2(g.x + g.y, g.x - g.y) * .34 * far; }`))},rt=new Be({color:16185595,metalness:1,roughness:1,normalScale:new at(1.25,1.25),envMapIntensity:2,side:Ze,vertexColors:!0}),tt=rt.clone();tt.transparent=tt.forceSinglePass=!0,rt.onBeforeCompile=tt.onBeforeCompile=it,yt(Wi({inset:.085,y0:()=>.05,y1:bu,fine:!0,shade:zt(.5)}),rt,$);let Ft=yt(Wi({inset:.085,y0:bu,y1:()=>Et-.3,fine:!0,capTop:!0}),tt,$),St=gp(Q),It=Et-2.03,he=(C,U)=>yt(Wi({inset:-.014,fine:!0,rows:U,...C}),St()),ht=he({y0:()=>It-.05,y1:()=>Et+.014,capTop:!0},12),At=he({y0:()=>-.014,y1:()=>It-.05,capBottom:!0},26),Jt=new Be({color:15330802,metalness:.7,roughness:.18,transparent:!0,opacity:.88,side:Ze,forceSinglePass:!0}),Kt=yt(lp(It,.13,-.02),Jt),Pt=yt(new vn(2.4,.13,24,1),Jt);Pt.visible=!1,ht.renderOrder=At.renderOrder=3,Kt.renderOrder=Pt.renderOrder=4;let qt=new Be({roughness:1,metalness:1,bumpScale:1.4}),ee=new Be({roughness:1,color:14605526,normalScale:new at(.32,.32)}),_e=new Be({roughness:1}),z=new Si(Bn,Bn,qn,40,1),gt=[],j=new Si(Bn,Bn,5,40,1).translate(0,(qn-5)/2,0);{let C=j.attributes.uv;for(let U=0;U<82;U++)C.setY(U,1-(1-C.getY(U))*(5/qn))}[7,6,7].forEach((C,U)=>{for(let Y=0;Y<C;Y++){let nt=yt(j,[qt,ee,_e],$);nt.home=ve((Y-(C-1)/2)*Bn*2.006,.06+qn/2,(1-U)*.652),nt.position.copy(nt.home),nt.row=U,nt.col=Y,gt.push(nt)}});let ot=()=>{for(let C of gt)C.rotation.set(0,h.faceOut?-Math.PI/2+Math.sin(C.row*5.1+C.col*2.3)*.14:C.row*1.7+C.col*2.1,0),C.homeQ=C.quaternion.clone()};ot(),vt.renderOrder=w.renderOrder=-1;let ct=null,_t=dm(),Lt=gm(qt,ee),Fe=new Hl(F),Ce=new Pl(F,b.cloud);F.add(_t,Lt.group);let Wt=new be;Wt.visible=!1,Wt.position.copy(Xn),F.add(Wt);let Zn=new Be({color:10197142,roughness:1}),Mn=Array.from({length:7},(C,U)=>{let Y=new ol(1,1),nt=Y.attributes.position;for(let et=0;et<nt.count;et++){let bt=.75+.5*Math.abs(Math.sin(nt.getX(et)*7+nt.getY(et)*5+nt.getZ(et)*9+U));nt.setXYZ(et,nt.getX(et)*bt,nt.getY(et)*bt,nt.getZ(et)*bt)}Y.computeVertexNormals();let pt=yt(Y,Zn,F);return pt.visible=!1,pt.v=ve(),pt}),Pn=(C,U)=>{Zr(C[U]),C[U]=null};async function Ti(){if(g()){if(!Zt.uPlate.value||Nt.custom){let[U,Y]=V||await Promise.all([xi("sheet-c",{aniso:8}),E.planes("sheet-f")]);V=null,Pn(Nt,"map"),Zr(Zt.uPlate.value),Nt.map=U,Zt.uPlate.value=Y,Nt.custom=!1,x.initTexture(U)}let C=h.id;Promise.all([M(),I||Du(S)]).then(()=>{if(Nt.custom||h.id!==C)return;let U=new Ua(160,"bottom");U.draw(m,h);let Y=Rn(U.color);x.copyTextureToTexture(Y,Nt.map,null,new at(gi.bottom.x*160,gi.bottom.y*160)),Y.dispose(),U.close(),ye()})}else{let C=await G(),U=new Ua(160);U.draw(m,h,C);let Y=Rn(U.color),nt=E.merge(U.foil,U.relief);x.initTexture(Y),U.close(),V=null,Pn(Nt,"map"),Zr(Zt.uPlate.value),Nt.map=Y,Zt.uPlate.value=nt,Nt.custom=!0}Nt.needsUpdate=!0,Zt.uFilm.value=bl.findIndex(C=>C[0]===m.film),Zt.uAmt.value=m.amt*1.5,ye()}async function li(){if(p()){if(!qt.map||qt.custom){let[Y,nt]=await Promise.all([xi("cig-c"),E.mask("cig-f")]);Pn(qt,"map"),Pn(qt,"metalnessMap"),qt.map=Y,qt.metalnessMap=nt,qt.custom=!1}}else{let Y=await G(),nt=pp(m,h,Y);Pn(qt,"map"),Pn(qt,"metalnessMap"),qt.map=Rn(nt.color),qt.metalnessMap=E.cigmask(nt.foil),qt.custom=!0}qt.roughnessMap=qt.bumpMap=qt.metalnessMap,qt.needsUpdate=!0,Lt.dress(_e);let C=m.liner==="gold",U=(Y,nt,pt,et,bt=!0)=>{let Rt=Rn(dp(h.motif,nt,pt,et),{srgb:bt,up:!1});return Rt.repeat.set(Y*1.4,Y),Rt};Pn(rt,"map"),Pn(st,"map"),Pn(st,"metalnessMap"),rt.map=tt.map=U(9,C?"#f0c878":"#f3f6fa",C?"#c99a45":h.liner||"#b4bfcd",.5),st.map=U(11,m.base,h.frame,.9),st.metalnessMap=st.roughnessMap=U(11,"#00c800","#0038ff",1,!1),rt.needsUpdate=tt.needsUpdate=st.needsUpdate=!0,Jt.color.set({gold:15781240,silver:15330802,red:13115436}[m.tape]),ye()}let qs=null,$i=Mm(async()=>{let[[C,U],[Y],[nt]]=await Promise.all([E.relief("foil-d"),E.relief("board-d"),E.relief("board-d"),jr()]);Y.repeat.set(Or/3.41,Br/3.41),nt.repeat.set(.26,.26);for(let et of[rt,tt])Object.assign(et,{normalMap:C,roughnessMap:U,envMapIntensity:.75});Object.assign(Ht,{roughness:1,metalness:1,normalMap:Y,normalScale:new at(.5,.5)}),Object.assign(st,{roughness:1,metalness:1,normalMap:Y,normalScale:new at(.3,.3)}),ee.normalMap=nt,_e.map=Rn(Au("leaf"),{up:!1});for(let et of[Ht,st,rt,tt,ee,_e])et.needsUpdate=!0;x.setRenderTarget(H.full);let pt=x.compileAsync(A,P);x.setRenderTarget(null),await pt,bn=!0,Me(),ye()});async function jr(){let[C,U,Y,nt]=await Promise.all([Rl(x,_,E,"env-m"),um(E,h),xi("inside-c"),E.mask("inside-f"),li(),Du(S)]);ct?.drop(),qs?.dispose(),qs=C,rt.envMap=tt.envMap=C.texture,Pn(Ht,"map"),Pn(Ht,"metalnessMap"),Ht.map=Y,Ht.metalnessMap=Ht.roughnessMap=nt,Pn(ee,"map"),ee.map=Rn(Au("filter",h.hollow),{up:!1});for(let et of[Ht,rt,tt,ee])et.needsUpdate=!0;ct=fm(U,C.texture),ct.hit=(et,bt)=>{if(et)return Ae.zipStop(bt);Z.flameGo&&(jl(),Ae.snuff()),Ae.zipShut(bt)},ct.group.visible=!1,F.add(ct.group),Wt.traverse(et=>{et.geometry?.dispose(),et.material?.map?.dispose(),et.material?.dispose()});let pt=Vp(h);Wt.clear(),Wt.add(pt),Object.assign(Wt.userData,pt.userData),Ce.u.uTint.value.fromArray(h.set.smoke||[1,1,1]);for(let et of[U.map,U.crown,Y,qt.map])et&&(await ub(),x.initTexture(et))}async function Xs(C){if(C===h.id||!vi[C])return;await $i(),N=!0,Me(),Ln(),W&&($.attach(W),W=null),h=vi[C],Ru(C),I=null,y(),Nt.custom=qt.custom=!0;let[U,Y]=await Promise.all([Rl(x,_,E),xi("cave",{mips:!1}),Ti(),jr()]);k.dispose(),k=U,A.environment=U.texture,H.dress(h.set,Y),ot();for(let bt of gt)$.attach(bt),bt.position.copy(bt.home),bt.quaternion.copy(bt.homeQ),bt.scale.set(1,1,1),bt.geometry=j;let nt=d(),pt=nt.stage||0;gt.forEach((bt,Rt)=>{bt.gone=pt===3&&Rt<(nt.gone||0),bt.visible=!bt.gone}),no(pt),Ci(0),Xt=0,Object.assign(Ve,{yaw:0,pitch:0}),Object.assign(ie,{yaw:-.42,pitch:pt>=2?.42:.13,zoom:1}),Object.assign(Xe,ie),Gt.rotation.x=-T*2.15,ce.color.setScalar(.03+.93*T),$.visible=R.visible=T>0,Object.assign(Qe,Ri()),x.setRenderTarget(H.full);let et=x.compileAsync(A,P);x.setRenderTarget(null),await et,N=!1,Ln(),Me(),ye()}let Xe={yaw:-.42,pitch:.13,zoom:1},ie={...Xe},Ve={yaw:0,pitch:0},Qe={h:0,w:0,x:0,y:0},Ai={t:0,b:0},Te="pack",tn=d().stage||0,T=0,B=0,X=0,W=null,N=!1,ft=!1,Mt=0,Bt=0,Ut=!1,Xt=0,se=0,Ot=0,oe=0,ue={w:1,h:1},ge=Math.min(2,devicePixelRatio||1),en=ge,pe=0,Vt=0,si=0,fe=0,bn=!1,ci=new Set,Z={lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,puff:0,inS:null,outS:null,flameS:null,flame:0,flameGo:0,shown:!1,mouth:0,spit:0,off:ve(),offGo:ve(),tilt:0,spin:{x:0,y:0}},ye=()=>{!Mt&&!Ut&&(clearTimeout(Vt),Bt=0,Mt=requestAnimationFrame(of))},Yt=(C,U,Y,nt=0)=>new Promise(pt=>{ci.add({t:-nt,ms:t?Math.min(C,120):C,fn:U,done:()=>{Y?.(),pt()}}),ye()}),pn=C=>Yt(C,()=>{}),Ri=()=>{let C=Math.cos(Xe.pitch);return Te==="smoke"?Z.lit||Z.shown?{h:17.2,w:9.4,x:0,y:2.5}:{h:13.4,w:8.6,x:.3,y:2}:Te==="lighter"?ct.open?{h:11.2,w:9,x:-.7,y:(Yn+Wn/2)*C+1.1}:{h:8.6,w:6.4,x:0,y:(Yn+Wn/2)*C}:W?{h:11.4,w:6.7,x:0,y:.35}:{h:Et*(1.24+T*.2),w:7.2,x:0,y:T*.55+oe*.5}},Sn=new An,yi=ve(1,0,0),zn=ve(),Qr=()=>-qn/2+Lt.S.burnt-Lt.S.ash,Ys=C=>{let{reach:U=0,rim:Y=0}=Wt.visible?Wt.userData:{},nt=Qr()-.2,pt=qn/2,et=0;for(let bt=0;bt<=28;bt++){zn.set(0,nt+(pt-nt)*bt/28,0).applyQuaternion(C.quaternion).add(C.position);let Rt=Math.hypot(zn.x-Wt.position.x,zn.z-Wt.position.z),$t=ii((U+Bn+1.5-Rt)/1.5,0,1);et=Math.max(et,Yn+.06+Bn+(Y?(Y+.06)*$t*$t*(3-2*$t):0)-zn.y)}C.position.y+=et},rf=C=>{let U=9,Y=Qr();for(let nt=0;nt<12;nt++){let pt=nt*Math.PI/6;for(let[et,bt]of[[Bn,0],[Bn*.6,-.16],[0,-.2]])U=Math.min(U,zn.set(Math.cos(pt)*et,Y+bt,Math.sin(pt)*et).applyQuaternion(C.quaternion).y)}C.position.y=Wt.position.y+Wt.userData.floor-U},af=(C,U)=>{W.quaternion.premultiply(Sn.setFromAxisAngle(Sm,C)).premultiply(Sn.setFromAxisAngle(yi,U))};function of(C){if(Mt=0,Ut)return;let U=Math.min(40,Bt?C-Bt:16),Y=U/1e3;Bt=C;let nt=!1;for(let Rt of[...ci])Rt.t+=U,Rt.t>=0&&Rt.fn(Math.min(1,Rt.t/Rt.ms)),Rt.t>=Rt.ms&&(ci.delete(Rt),Rt.done()),nt=!0;if(W&&!N){let Rt=Z.spin;if(!ft&&Math.abs(Rt.x)+Math.abs(Rt.y)>2e-5){af(Rt.x*U,Rt.y*U);let $t=.9955**U;Rt.x*=$t,Rt.y*=$t,nt=!0}}else if(!ft&&Te!=="smoke"){ie.yaw+=Ve.yaw*U,ie.pitch+=Ve.pitch*U;let Rt=.994**U;Ve.yaw*=Rt,Ve.pitch*=Rt}ie.pitch=ii(ie.pitch,-1.25,1.42);let pt=1-Math.exp(-U/(ft?28:95));for(let Rt in Xe){let $t=ie[Rt]-Xe[Rt];Math.abs($t)>4e-4?(Xe[Rt]+=$t*pt,nt=!0):Xe[Rt]=ie[Rt]}if(Math.abs(B-T)+Math.abs(X)>.006){nt=!0;for(let Rt=Math.ceil(U/9),$t=Y/Rt;Rt--;){let te=T;X+=(B?(1-T)*190-X*17:-T*130-X*9)*$t,T+=X*$t,B&&te<1&&T>=1&&X>.8&&Ae.lidStop(X),T<0&&(T=0,X<-.8&&Ae.lidShut(-X),X*=-.16)}}else T=B,X=0;Gt.rotation.x=-T*2.15,ce.color.setScalar(.03+.93*Math.min(1,T*6)),$.visible=R.visible=T>.002||B>.5;{let Rt=W?1:0;Math.abs(Rt-fe)>.002?(fe+=(Rt-fe)*(1-Math.exp(-U/240)),nt=!0):fe=Rt}let et=Ri(),bt=Qe.h?1-Math.exp(-U/260):1;for(let Rt in Qe){let $t=et[Rt]-Qe[Rt];Math.abs($t)>.002?(Qe[Rt]+=$t*bt,nt=!0):Qe[Rt]=et[Rt]}Math.abs(se-Xt)>.002?(Xt+=(se-Xt)*(1-Math.exp(-U/320)),nt=!0):Xt=se,ct?.group.visible&&ct.step(U)&&(nt=!0),Cm(U,Y)&&(nt=!0),si++,Zs(Te!=="smoke"||N||si%3===0),(nt||ft)&&(Mt=requestAnimationFrame(of)),n.beat?.(C),pe=U>34?pe+1:Math.max(0,pe-2),pe>70&&en===ge&&ge>1.5&&(en=ge*.8,pe=0,to()),!Mt&&en<ge?Vt=setTimeout(()=>{Mt||Ut||(H.size(ue.w,ue.h,ge),Zs(),H.size_=!0)},160):Mt&&H.size_&&(H.size_=!1,H.size(ue.w,ue.h,en))}let mn=ve(),ta=ve(),Rm=new An,Ji=C=>F.worldToLocal(C);function Zs(C=!0){A.environmentIntensity=.92-Xt*.52,ct&&ct.lit(1-Xt*.3),ne.intensity=232*(1-Xt*.72),H.U.uDim.value=1-Xt*.62,H.back.material.uniforms.uDim.value=1-Xt*.5,O.visible=Ot<.995,O.position.set(-15*Ot-1.2*fe,oe,-2*Ot-9*fe),O.rotation.y=Xe.yaw,Te==="lighter"&&ct.group.rotation.set(0,Xe.yaw,0);let U=H.U.uFoot.value,Y=H.U.uTurn.value,nt=(te,Le,nn,an,gn,Oe,Je,Ks,tc)=>{U[te].set(nn,an,Le?gn:0,Oe),Y[te].set(Math.cos(Je),Math.sin(Je),Ks,tc)},pt=ct?.group;nt(0,O.visible,O.position.x,O.position.z,Ct/2,Qt/2,Xe.yaw,.09,oe),pt&&nt(1,pt.visible,pt.position.x,pt.position.z,Ws/2,Jr/2,pt.rotation.y,.24,Math.max(0,pt.position.y-Wn/2-Yn)),nt(2,Wt.visible,Wt.position.x,Wt.position.z,Wt.userData.r,Wt.userData.r,0,Wt.userData.r,Math.max(0,Wt.position.y-Yn)),H.U.uTall.value.set(Et,ct?.open?3.6:Wn,1.1);let et=Math.max(80,ue.h-Ai.t-Ai.b),bt=Math.max(Qe.h*ue.h/et,Qe.w*ue.h/ue.w)/(Te==="smoke"?1:Xe.zoom),Rt=bt/(2*Math.tan(P.fov*Math.PI/360)),$t=(Ai.t-Ai.b)/2*bt/ue.h;Z.cm=bt/ue.h,P.position.set(Qe.x,Qe.y+$t,Rt+1),P.lookAt(Qe.x,Qe.y+$t,0),P.updateMatrixWorld(),_t.visible&&_t.quaternion.copy(Rm.setFromRotationMatrix(F.matrixWorld).invert()).multiply(P.quaternion),H.last.uniforms.uT.value=c(),Ce.u.uGlow.value=Z.lit?Lt.S.heat:Z.flame*.5,H.U.uFire.value.set(K.position.x,K.position.y-Yn,K.position.z,Z.flame*5),H.U.uEmber.value.set(lt.position.x,lt.position.y-Yn,lt.position.z,Z.lit?Lt.S.heat*.5:0),H.render(P,Xe.pitch,Yn,{mirror:C,hide:[xt,Ce.line,Ce.cloud]})}let to=()=>{let C=e.clientWidth,U=e.clientHeight;if(!C||!U||Ut)return;ue={w:C,h:U};let Y=e.getBoundingClientRect();Ai.t=Math.max(0,n.top.getBoundingClientRect().bottom-Y.top),Ai.b=Math.max(0,Y.bottom-i.getBoundingClientRect().top)+6,H.size(C,U,en),P.aspect=C/U,P.updateProjectionMatrix(),ye()},lf=new ResizeObserver(to);lf.observe(e),lf.observe(i);let Ki=()=>Math.random()-.5,Xl=(C,U,Y=.5,nt=.22)=>{for(let pt=0;pt<U;pt++)Ce.puff(C.x+Ki()*.2,C.y+Ki()*.1,C.z+Ki()*.2,Ki()*.8,1.1+Math.random()*.9,0,Y*(.7+Math.random()*.6),Y*3.2,1.6+Math.random()*1.1,nt)},eo=(C,U,Y,nt)=>{(!Z[C]||Z[C].dead)&&(Z[C]?.stop(),Z[C]=Ju(U)),Z[C].set(Y,nt)},ea=(...C)=>{for(let U of C)Z[U]?.stop(),Z[U]=null};function Cm(C,U){let Y=!1,nt=c();if(Z.flameGo&&eo("flameS","flame",Z.flame),Z.flame+=(Z.flameGo-Z.flame)*(1-Math.exp(-C/(Z.flameGo?90:45))),Z.flameGo||Z.flame>.01){Y=!0,_t.visible=!0,Ji(ct.wick(mn)),_t.position.copy(mn),_t.position.y-=.42;let et=_t.material.uniforms;et.uT.value=nt,et.uOn.value=Z.flame,K.position.set(mn.x,mn.y+1.1,mn.z+.7),K.intensity=Z.flame*(15+2.6*Math.sin(nt*13)+1.9*Math.sin(nt*29))}else _t.visible=!1,K.intensity=0;Fe.step(C)&&(Y=!0);let pt=Lt.S;if(Lt.group.visible){let et=Z.lit&&Z.hold&&Z.breath<1&&!Z.out&&!Z.wait;if(Z.lit){Y=!0,pt.heat+=((et?1.15:.2+.05*Math.sin(nt*1.7))-pt.heat)*(1-Math.exp(-C/(et?330:700)));let bt=(.0075+.115*Math.max(0,pt.heat-.25))*U;pt.burnt+=bt,pt.ash+=bt*.96,pt.ash>2.5&&Yl(!1),et?(Z.breath+=U/3.6,eo("inS","in",.45+.55*Z.breath,.25+.75*Z.breath)):Z.inS&&ea("inS"),eo("emS","ember",ii(pt.heat*1.6,.25,.9)),!et&&Z.breath>.04&&!Z.out&&!Z.wait&&(Z.wait=.45),pt.burnt>=mm&&!N&&pf(!0)}if(Z.d+=((et?1:0)-Z.d)*(1-Math.exp(-C/(et?380:520))),Z.lit&&!N){let bt=Lt.group;bt.position.lerpVectors(Kr.p,ym.p,Z.d),bt.position.y+=Math.sin(nt*.9)*.05,bt.position.x+=Math.sin(nt*.53)*.04,bt.quaternion.slerpQuaternions(Kr.q,ym.q,Z.d);let Rt=1-Math.exp(-C/(ft?70:380)),$t=Z.off.x;Z.off.lerp(Z.offGo,Rt),bt.position.add(Z.off),Z.tilt+=(ii((Z.off.x-$t)/Math.max(U,.004)*-.028,-.5,.5)-Z.tilt)*(1-Math.exp(-C/140)),bt.quaternion.premultiply(Sn.setFromAxisAngle(zm,Z.tilt)),Ys(bt)}Lt.update(nt),Lt.group.updateMatrixWorld(!0),Ji(Lt.coal(ta)),lt.position.set(ta.x,ta.y+.2,ta.z+.6),lt.intensity=Z.lit?pt.heat*3.4:0,Z.shown&&(Ji(Lt.end(mn)),mn.lerp(ta,.55),Ce.trail(nt,mn,Z.lit?(1-Z.d*.7)*(.86+.14*Math.sin(nt*2.3)):0))}else lt.intensity=0;if(Z.wait&&(Y=!0,Z.wait-=U,Z.wait<=0&&(Z.wait=0,Z.out=Z.len=.7+Z.breath*2.1,Z.load=Z.breath,Z.mouth=Math.random()-.5)),Z.out){Y=!0,Z.out=Math.max(0,Z.out-U);let et=Z.out/Z.len,bt=.25+.75*Math.sin(Math.min(1,et*1.15)*Math.PI)**.6;for(eo("outS","out",bt*(.45+.55*Z.load),bt),Z.spit+=U*(6+5*Z.load);Z.spit>1;)Z.spit--,Ce.puff(.55+Z.mouth*.5+Ki()*.25,-3.1+Ki()*.2,5.4+Ki()*.5,(-.5+Z.mouth*1.6+Ki()*3.2)*bt,(5.2+Math.random()*3.4)*bt,(-5-Math.random()*3)*bt,1.5,5.6+Math.random()*3.6,4+Math.random()*2.2,(.24+.24*Z.load)*bt*(h.light||1));Z.out||(Z.breath=0,ea("outS"))}Ce.step(C,nt)&&(Y=!0);for(let et of Mn)et.visible&&!et.down&&(Y=!0,et.v.y-=26*U,et.position.addScaledVector(et.v,U),et.rotation.x+=U*5,et.rotation.z+=U*3,et.position.y<Yn+Wt.userData.floor+et.scale.x*.5&&et.v.y<0&&(et.down=!0,Z.fell&&(Z.fell=!1,Ae.ash()),et.v.set(0,0,0),et.position.y=Yn+Wt.userData.floor+et.scale.x*.5,et.rotation.x-=U*5,et.rotation.z-=U*3));return Y}function Yl(C){let U=Lt.S,Y=U.ash;if(!(Y<.06)){Z.fell=!0,Ji(Lt.end(mn));for(let[nt,pt]of Mn.entries()){pt.visible=!0,pt.down=!1,pt.scale.setScalar(ii(.08+Y*.08,.08,.26)*(.6+Math.random()*.6)),Ji(Lt.coal(pt.position)).lerp(mn,nt/Mn.length);let et=Math.sqrt(2*Math.max(1,pt.position.y-Yn)/26);pt.v.set((Xn.x+(Math.random()-.5)*1.6-pt.position.x)/et,C?1.2:0,(Xn.z+(Math.random()-.5)*1.4-pt.position.z)/et)}U.ash=.04}}let Ln=()=>{f[h.id]={cfg:Object.fromEntries([...Object.keys(h.LOOK),"code","lot","best"].map(C=>[C,m[C]])),stage:tn,gone:gt.filter(C=>C.gone).length},n.save({theme:h.id,packs:f})};function no(C){tn=C,ht.visible=At.visible=Kt.visible=C<1,Ft.visible=C<3,B=T=C>=2&&bn?1:0,X=0,Kt.geometry.setDrawRange(0,1/0),oe=0;for(let U of[ht,At,Ft])U.position.set(0,0,0),U.rotation.set(0,0,0),U.scale.set(1,1,1),U.material.uniforms?(U.material.uniforms.uCr.value=0,U.material.uniforms.uFade.value=1):U.material.opacity=1;Me(),ye()}async function Im(){N=!0,Me(),Ae.tape();let C=Ia(-.02,.09,!0),U=Kt.geometry.index.count,Y=Pt.geometry.attributes.position,nt=C[C.length-1].u,pt=C[0].u,et=ie.yaw;Pt.visible=!0,await Yt(1150,$t=>{let te=kn($t),Le=pt+(nt-pt)*te,nn=C.findIndex(Oe=>Oe.u>=Le);nn<1&&(nn=1);let an=C[nn];ie.yaw=et+Math.sin($t*Math.PI)*.7,Kt.geometry.setDrawRange(Math.floor(U/6*te)*6,1/0);let gn=.4+2*Math.min(1,$t*2);for(let Oe=0;Oe<=24;Oe++){let Je=Oe/24*gn,Ks=Je*.55,tc=an.x+an.nx*Je*.9+an.nz*Math.sin(Ks)*.45,Xm=an.z+an.nz*Je*.9-an.nx*Math.sin(Ks)*.45,Ym=It+Math.sin(Je*1.6+$t*9)*.09*Je;for(let vf of[0,1])Y.setXYZ(Oe+vf*25,tc,Ym+(vf?-.065:.065),Xm)}Y.needsUpdate=!0,Pt.geometry.computeVertexNormals()}),Pt.visible=Kt.visible=!1,Ae.film();let bt=ht.material.uniforms,Rt=At.material.uniforms;await Promise.all([Yt(520,$t=>{oe=kn($t)*2.4}),Yt(1e3,$t=>{let te=Ka($t);ht.position.set(te*1.4,te*3.6-$t*$t*1.2,te*1.5),ht.rotation.z=-te*.5,bt.uCr.value=Math.min(1,$t*1.5),bt.uFade.value=1-ii(($t-.55)/.45,0,1)}),Yt(1150,$t=>{let te=$t*$t*(3-2*$t);At.position.set(te*.5,-Math.min(te*5,2.4),te*3.4),At.rotation.x=te*.5,At.scale.y=1-te*.45,Rt.uCr.value=Math.min(1,$t*1.25),Rt.uFade.value=1-ii(($t-.6)/.4,0,1)},null,320),Yt(1,()=>{},()=>Ae.film(),320)]),ht.visible=At.visible=!1,tn=1,Yt(420,$t=>{oe=2.4*(1-kn($t))},()=>{oe=0,Ae.put()}),N=!1,Me(),Ln()}let cf=C=>{B=C?1:0,X=C?2.2:-2.2,C&&Ae.lidLift()};async function Zl(C){C&&!bn&&(N=!0,Me(),await $i(),N=!1),cf(C),C&&(tn=Math.max(2,tn),ie.pitch=ii(ie.pitch,.42,.7),ie.yaw=Math.round(ie.yaw/(2*Math.PI))*2*Math.PI-.42,Ve.yaw=Ve.pitch=0),Me(),Ln(),ye()}async function Pm(){N=!0,Me(),Ae.foil(),await Yt(640,C=>{let U=Ka(C);Ft.rotation.set(U*1.25,0,-U*.25),Ft.position.set(U*.8,U*.9+Math.sin(U*2.2)*1.5,U*3.2),Ft.material.opacity=1-Math.max(0,C-.45)/.55}),Ft.visible=!1,tn=3,N=!1,Me(),Ln()}let $l={p:ve(.1,.25,6),q:new An().setFromEuler(new Gn(.12,Math.PI/2,-.56,"ZXY"))},Lm=()=>J.getWorldQuaternion(new An),Dm=(C,U)=>{let Y=C.home.clone();return Y.y+=U,J.localToWorld(Y)};async function hf(C){N=!0,Me(),C.geometry=z,Ae.slide(),await Yt(420,pt=>{C.position.y=C.home.y+kn(pt)*8.5}),xt.attach(C);let U=C.position.clone(),Y=C.quaternion.clone(),nt=U.clone().lerp($l.p,.5);nt.y+=1.4,nt.z+=1.5,await Yt(480,pt=>{let et=kn(pt),bt=1-et;C.position.set(0,0,0).addScaledVector(U,bt*bt).addScaledVector(nt,2*bt*et).addScaledVector($l.p,et*et),C.quaternion.slerpQuaternions(Y,$l.q,et)}),W=C,Z.spin.x=.0016,Z.spin.y=0,ie.zoom=1,C.gone=!0,Ci(.4),N=!1,Me(),Ln()}async function uf(){let C=W;W=null,N=!0,ie.zoom=1,Ci(0),Me(),await Yt(200,()=>{});let U=C.position.clone(),Y=C.quaternion.clone();await Yt(460,nt=>{let pt=kn(nt);C.position.lerpVectors(U,Dm(C,8.5),pt),C.quaternion.slerpQuaternions(Y,Lm().multiply(C.homeQ),pt)}),$.attach(C),C.quaternion.copy(C.homeQ),Ae.slideIn(),await Yt(300,nt=>{C.position.copy(C.home),C.position.y+=(1-kn(nt))*8.5}),C.position.copy(C.home),C.geometry=j,C.gone=!1,N=!1,Me(),Ln()}function Jl(){W=null;for(let C of gt)$.attach(C),C.position.copy(C.home),C.quaternion.copy(C.homeQ),C.geometry=j,C.visible=!0,C.gone=!1;Object.assign(m,xm()),ie.pitch=.13,ie.yaw=-.42,ie.zoom=1,Ci(0),Ti(),no(0),Ln()}let Ci=C=>{se=C};function Um(C=1){Ae.flint();let U=ct.wheel.rotation.z;Yt(130,Y=>{ct.wheel.rotation.z=U+Y*1.9}),ct.group.updateMatrixWorld(!0),Fe.burst(Ji(ct.spark(mn)),24,C),Xl(mn,1,.3,.16)}let Kl=async()=>{Um(),await pn(150),!(Ut||!ct.open)&&(Ae.whoomp(),Z.flameGo=1,ye())},jl=()=>{Z.flameGo=0,ea("flameS")},$s=C=>{ct.set(C?1:0),C&&Ae.zipLift(),Me(),ye()},ff=(C,U,Y,nt=0,pt=0)=>Yt(Y,et=>{let bt=Ka(et);ct.group.position.lerpVectors(C,U,bt),ct.group.rotation.set(.05,-.12,nt+(pt-nt)*bt)});async function Nm(C){if(N)return;N=!0,Me(),await $i(),C?(W&&(N=!1,await uf(),N=!0),Te="lighter",ct.group.visible=!0,ct.snap(0),Ae.zipGlide(),ie.yaw=Xe.yaw=-.42,ie.pitch=Xe.pitch=.12,ie.zoom=1,Ve.yaw=Ve.pitch=0,Ci(.55)):(ct.open&&($s(!1),await pn(260)),Ae.packGlide(),ie.yaw=-.42,ie.pitch=.13,Ci(0)),Me();let U=Ot;await Yt(620,Y=>{let nt=kn(Y);Ot=C?U+(1-U)*nt:1-nt,ct.group.position.set(C?13*(1-nt):13*nt,Yn+Wn/2,0)}),C||(ct.group.visible=!1,Te="pack",B&&(ie.pitch=.42)),N=!1,Me()}let df=()=>h.emblem==="star"?"china":"glass";async function Fm(){N=!0,Te="smoke",Me("light"),Ci(.7);let C=W;W=null,C.visible=!1;let U=Lt.group;U.visible=!0,C.updateWorldMatrix(!0,!1),F.matrixWorld.clone().invert().multiply(C.matrixWorld).decompose(U.position,U.quaternion,mn),ie.pitch=db,Ve.yaw=Ve.pitch=0;for(let et of Mn)et.visible=!1;Object.assign(Lt.S,{burnt:0,ash:0,lit:!1,heat:0}),Object.assign(Z,{lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,shown:!1,tilt:0}),Z.off.set(0,0,0),Z.offGo.set(0,0,0),ie.zoom=1,Ce.clear();let Y=U.position.clone(),nt=U.quaternion.clone(),pt=ve(-1.02,-.2,-1.5);Yt(620,et=>{Ot=kn(et)}),Yt(760,et=>{let bt=kn(et);U.position.lerpVectors(Y,_m.p,bt),U.quaternion.slerpQuaternions(nt,_m.q,bt)}),ct.group.visible=!0,ct.snap(0),ct.group.position.set(9,-1.5,0),await ff(ve(9,-1.5,0),pt,820,-.35,0),!Ut&&($s(!0),await pn(330),N=!1,Me("strike"))}async function Om(){if(N=!0,Me("light"),await Kl(),await pn(420),Ut)return;let C=Lt.S,U=_t.material.uniforms;Ae.catchFire(),C.lit=!0;let Y=Ju("in");await Yt(1700,Rt=>{Y.set(.25+.65*Math.sin(Rt*Math.PI)**.7,.2+.5*Math.sin(Rt*Math.PI)),C.heat=.35+.95*Math.sin(Math.min(1,Rt*1.3)*Math.PI*.5)*(.85+.15*Math.sin(Rt*19)),C.burnt=.26*Ka(Rt),C.ash=C.burnt*.7,U.uLean.value=-.1+.32*Math.sin(Rt*Math.PI),Math.random()<.16&&(Ji(Lt.end(mn)),Xl(mn,1,.34,.2))}),Y.stop(),U.uLean.value=0,Z.shown=!0,Ci(1);let nt=Lt.group;if($s(!1),await pn(200),Ut)return;Wt.visible=!0,Ae.dish(df());let pt=ct.group.position.clone();ff(pt,ve(10,-2,1),700,0,-.4).then(()=>ct.group.visible=!1),Yt(900,Rt=>{Wt.position.lerpVectors(ve(Xn.x-11,Xn.y,Xn.z),Xn,Ka(Rt))});let et=nt.position.clone(),bt=nt.quaternion.clone();await Yt(900,Rt=>{let $t=kn(Rt);nt.position.lerpVectors(et,Kr.p,$t),nt.quaternion.slerpQuaternions(bt,Kr.q,$t),Ys(nt)}),Z.lit=!0,Z.breath=.55,N=!1,Me()}async function Bm(){if(N)return;N=!0,Z.hold=!1,Z.offGo.set(0,0,0),Z.off.set(0,0,0);let C=Lt.group,U=C.position.clone(),Y=C.quaternion.clone(),nt=ve(0,0,1),pt=new An,et=ja(ve(Xn.x+.15,Xn.y+2.15,Xn.z+.1),ve(-.62,-.42,-.42),1.2),bt=ve(0,1,0).applyQuaternion(et.q).multiplyScalar(-(Lt.S.burnt-Lt.S.ash));et.p.add(bt),await Yt(260,te=>{let Le=kn(te);C.position.lerpVectors(U,et.p,Le),C.quaternion.slerpQuaternions(Y,et.q,Le),Ys(C)});let Rt=!1;Ae.tap(),await Yt(330,te=>{let Le=Math.sin(te*Math.PI*4)*(1-te)*.075;C.quaternion.copy(et.q).premultiply(pt.setFromAxisAngle(nt,Le)),Ys(C),te>.2&&!Rt&&(Rt=!0,Yl(!0))});let $t=C.position.clone();await Yt(300,te=>{let Le=kn(te);C.position.lerpVectors($t,Kr.p,Le),C.quaternion.slerpQuaternions(et.q,Kr.q,Le),Ys(C)}),N=!1,Me()}async function pf(C){N=!0,Z.hold=!1,Z.breath=0,Me("stub");let U=Lt.group,Y=Lt.S,nt=U.position.clone(),pt=U.quaternion.clone(),et=ja(ve(Xn.x+.2,Xn.y+.42,Xn.z+.1),ve(-.45,-.82,-.34),1.2),bt=Y.ash,Rt=Math.min(bt,.04),$t=et.p.clone().addScaledVector(ve(0,1,0).applyQuaternion(et.q),-(Y.burnt-Rt));U.position.copy($t),U.quaternion.copy(et.q),Y.ash=Rt,rf(U),$t.copy(U.position),Y.ash=bt,U.position.copy(nt),U.quaternion.copy(pt);let te=$t.clone().add(ve(.5,1.6,0));await Yt(560,Oe=>{let Je=kn(Oe);U.position.lerpVectors(nt,te,Je),U.quaternion.slerpQuaternions(pt,et.q,Je),Ys(U)}),Y.ash>.1&&Yl(!0),te.copy(U.position),await Yt(200,Oe=>U.position.lerpVectors(te,$t,Oe*Oe)),Ae.stub(df()),Ji(Lt.end(mn));let Le=mn.clone();Xl(Le,5,.42,.3),Z.lit=!1,ea("emS","inS");let nn=Y.heat,an=Y.burnt;if(await Yt(620,Oe=>{Y.heat=nn*(1-Oe),Y.burnt=an+.14*Oe,U.position.copy($t),U.position.x+=Math.sin(Oe*17)*.09,rf(U)}),Y.heat=0,await pn(C?1300:900),Ut)return;Ci(0),Ae.packGlide();let gn=U.position.clone();await Yt(620,Oe=>{let Je=kn(Oe);Ot=1-Je,Wt.position.x=Xn.x-11*Je,U.position.x=gn.x-11*Je;for(let Ks of Mn)Ks.position.x-=.4*Je}),U.visible=Wt.visible=!1;for(let Oe of Mn)Oe.visible=!1;Z.shown=!1,Ce.clear(),Te="pack",ie.pitch=.42,N=!1,Me(),Ln()}let $n=(C,U,Y="")=>hi(C,null,Y,U);function km(){let C=$n("\u6309\u4F4F\u5438",null,"primary main");C.addEventListener("pointerdown",U=>{U.preventDefault();try{C.setPointerCapture(U.pointerId)}catch{}gs(!0)});for(let U of["pointerup","pointercancel","lostpointercapture"])C.addEventListener(U,()=>gs(!1));return C.addEventListener("keydown",U=>{(U.key===" "||U.key==="Enter")&&!U.repeat&&gs(!0)}),C.addEventListener("keyup",()=>gs(!1)),C.addEventListener("contextmenu",U=>U.preventDefault()),C}let gs=C=>{C&&(N||!Z.lit)||(Z.hold=C,ye())};function Ql(){if(N)return;if(tn===0)return Im();if(tn===1||B<.5)return Zl(!0);if(tn===2)return Pm();let C=gt.find(U=>!U.gone);C?hf(C):Jl()}function Me(C){let U=gt.filter(et=>!et.gone).length,Y="primary main",nt;Te==="lighter"?nt=ct.open?[$n("\u5408\u4E0A",()=>$s(!1)),$n(Z.flameGo?"\u7184\u706B":"\u6253\u706B",()=>{Z.flameGo?(jl(),Ae.snuff(),Me(),ye()):Kl().then(()=>Me())},Y)]:[$n("\u5F00\u76D6",()=>$s(!0),Y)]:Te==="smoke"?nt=C==="strike"?[$n("\u6253\u706B",()=>{N||Om()},Y)]:C==="light"||!Z.lit?[$n(C==="stub"?"\u6390\u706D":"\u70B9\u70DF",null,Y)]:[$n("\u5F39\u7070",Bm),km(),$n("\u6390\u706D",()=>{N||pf()})]:W?nt=[$n("\u653E\u56DE",()=>{N||uf()}),$n("\u70B9\u70DF",()=>{N||Fm()},Y)]:nt=[B>.5&&$n("\u5408\u4E0A",()=>{N||Zl(!1)}),$n(tn===0?"\u62C6\u5851\u5C01":B<.5?"\u5F00\u76D6":tn===2?"\u6495\u9521\u7EB8":U?"\u6765\u4E00\u6839":"\u6362\u4E00\u5305",Ql,Y),tn>0&&U>0&&$n("\u6362\u4E00\u5305",()=>{N||Jl()})],i.replaceChildren(...nt.filter(Boolean));let pt=N&&!(Te==="smoke"&&Z.lit);for(let et of i.children)et.disabled=pt;s.textContent=Te==="lighter"?"\u6253\u706B\u673A":Te==="smoke"||W?"\u9999\u70DF":"\u70DF\u76D2",r.textContent=tn===3&&Te==="pack"&&!W?U:"",a.hidden=o.hidden=Te==="smoke",a.disabled=o.disabled=l.disabled=N,o.hidden||=!!W;{let et=Te==="lighter";a.z!==et&&(a.z=et,a.replaceChildren(nc(et?"close":"lighter")),a.setAttribute("aria-label",et?"\u5173\u4E0A":"\u6253\u706B\u673A"))}o.hidden||=Te==="lighter",l.hidden=o.hidden}a.onclick=()=>Nm(Te!=="lighter");let zm=ve(0,0,1),mf=new fl,Ii=new Map,Ye=null,Js=null,gf=(C,U)=>{let Y=v.getBoundingClientRect();return mf.setFromCamera(new at((C.clientX-Y.left)/Y.width*2-1,1-(C.clientY-Y.top)/Y.height*2),P),mf.intersectObjects(U,!1)[0]};v.addEventListener("pointerdown",C=>{try{v.setPointerCapture(C.pointerId)}catch{}if(Ii.set(C.pointerId,C),Ii.size===2&&Te!=="smoke"){let[U,Y]=[...Ii.values()];Ye=null,Js={d:Math.hypot(U.clientX-Y.clientX,U.clientY-Y.clientY),zoom:ie.zoom};return}if(Ye={lx:C.clientX,ly:C.clientY,x:C.clientX,y:C.clientY,t:performance.now(),moved:0},ft=!0,Ve.yaw=Ve.pitch=Z.spin.x=Z.spin.y=0,Te==="smoke"){let U=Ye;U.o=Z.off.clone(),U.timer=setTimeout(()=>{Ye===U&&U.moved<10&&gs(!0)},170)}ye()}),v.addEventListener("pointermove",C=>{if(!Ii.has(C.pointerId))return;if(Ii.set(C.pointerId,C),Js&&Ii.size===2){let[et,bt]=[...Ii.values()];return ie.zoom=ii(Js.zoom*Math.hypot(et.clientX-bt.clientX,et.clientY-bt.clientY)/Js.d,.7,W?5:4),ye()}if(!Ye)return;let U=C.clientX-Ye.lx,Y=C.clientY-Ye.ly,nt=performance.now(),pt=Math.max(8,nt-(Ye.pt||Ye.t));if(Ye.moved+=Math.abs(U)+Math.abs(Y),Ye.lx=C.clientX,Ye.ly=C.clientY,Ye.pt=nt,Te==="smoke"){if(Z.hold||Ye.moved<10||N)return;Z.offGo.set(ii(Ye.o.x+(C.clientX-Ye.x)*Z.cm,-3.2,4.2),ii(Ye.o.y-(C.clientY-Ye.y)*Z.cm,-2.2,6.5),0);return}if(W){if(N)return;let et=.0115/Math.sqrt(Xe.zoom);af(U*et,Y*et),Z.spin.x=Z.spin.x*.6+U*et/pt*.4,Z.spin.y=Z.spin.y*.6+Y*et/pt*.4;return}ie.yaw+=U*.0095,ie.pitch+=Y*.0075,Ve.yaw=Ve.yaw*.6+U*.0095/pt*.4,Ve.pitch=Ve.pitch*.6+Y*.0075/pt*.4});let xf=C=>{if(Ii.delete(C.pointerId),Js){Ii.size<2&&(Js=Ye=null,ft=!1);return}if(!Ye)return;let U=Ye;if(Ye=null,ft=!1,Te==="smoke")return clearTimeout(U.timer),Z.offGo.set(0,0,0),gs(!1);performance.now()-(U.pt||0)>80&&(Ve.yaw=Ve.pitch=Z.spin.x=Z.spin.y=0),U.moved<8&&performance.now()-U.t<500&&C.type==="pointerup"&&Hm(C),ye()};v.addEventListener("pointerup",xf),v.addEventListener("pointercancel",xf),v.addEventListener("wheel",C=>{C.preventDefault(),ie.zoom=ii(ie.zoom*Math.exp(-C.deltaY*.0012),.7,W?5:4),ye()},{passive:!1});function Hm(C){if(N||W)return;if(Te==="lighter"){let Y=gf(C,ct.parts);return Y?Y.object===ct.wheel&&ct.open&&!Z.flameGo?Kl().then(()=>Me()):$s(!ct.open):void 0}let U=gf(C,[vt,w,...$.visible?gt.filter(Y=>!Y.gone):[]]);if(U){if(tn<3||B<.5)return Ql();gt.includes(U.object)?hf(U.object):Zl(!1)}}function Vm(){let C=te=>Le=>{m[te]=Le,li(),Ln()},U=(te,Le)=>_f(Le,()=>m[te],C(te)),Y=te=>{ie.yaw=te-.2,ie.pitch=0,Ve.yaw=Ve.pitch=0,ye()},nt=Ue("div","chips");for(let[te,Le]of bl){let nn=hi(Le,null,"chip"+(m.film===te?" on":""),()=>{m.film=te;for(let gn of nt.children)gn.classList.toggle("on",gn===nn);et(),Zt.uFilm.value=bl.findIndex(gn=>gn[0]===te);let an=ie.yaw;t||Yt(900,gn=>{ie.yaw=an+Math.sin(gn*Math.PI*2)*.3*(1-gn)},()=>{ie.yaw=an}),ye(),Ln()});nt.append(nn)}let pt=Object.assign(Ue("input","range no-drag"),{type:"range",min:0,max:1,step:.01,value:m.amt});pt.setAttribute("aria-label","\u8986\u819C\u5F3A\u5EA6");let et=()=>pt.hidden=m.film==="matte"||m.film==="gloss";et(),pt.oninput=()=>{m.amt=+pt.value,Zt.uAmt.value=m.amt*1.5,ye(),Ln()};let bt=Ue("div","cols");for(let[te,Le]of h.COLORS){let nn=Ue("button",m.base===te?"on":"");nn.type="button",nn.style.background=te,nn.setAttribute("aria-label",Le),nn.onclick=()=>{m.base=te;for(let an of bt.children)an.classList.toggle("on",an===nn);Ti(),li(),Ln()},bt.append(nn)}let Rt=(te,Le,nn,an)=>{let gn=hi("\u6362\u4E00\u53E5",null,"sm",Je=>{Je.preventDefault(),m[nn]=(m[nn]+1)%5,Ti(),Y(an),Ln()}),Oe=ic(te,()=>m[Le],Je=>{m[Le]=Je,gn.hidden=!Je,Ti(),Y(an),Ln()});return gn.hidden=!m[Le],Oe.insertBefore(gn,Oe.lastChild),Oe},$t=[ji("\u8986\u819C",[js(nt,pt)]),ji("\u76D2\u8272",[js(bt)]),ji("\u8B66\u793A\u6587",[Rt("\u6B63\u9762","warnF","nf",0),Rt("\u80CC\u9762","warnB","nb",Math.PI)]),ji("\u70DF\u5634",[js(U("tip",[["theme","\u4E3B\u9898"],["cork","\u8F6F\u6728"],["white","\u767D"],["black","\u9ED1"]]))]),ji("\u9521\u7EB8",[js(U("liner",[["silver","\u94F6"],["gold","\u91D1"]]))]),ji("\u62C6\u5C01\u5E26",[js(U("tape",[["silver","\u94F6"],["gold","\u91D1"],["red","\u7EA2"]]))]),ji(null,[ic("\u97F3\u6548",om,lm)])];yf((te,Le)=>{te.append(...$t),requestAnimationFrame(()=>{Ai.b=Le.offsetHeight+8,ye()})},()=>to())}o.onclick=()=>{N||Vm()},await Ti();let Gm=Math.min(20,d().gone||0);if(tn===3)for(let C of gt.slice(0,Gm))C.gone=!0,C.visible=!1;no(tn),T=B=0,$.visible=R.visible=!1,to(),Qe.h=0;{let C=Ri();Object.assign(Qe,C)}Zs(),v.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>$i().then(()=>{tn>=2&&!B&&!N&&(cf(!0),ie.pitch=.42,Me(),ye())}))),v.addEventListener("webglcontextlost",C=>{C.preventDefault(),Ut=!0,n.lost()});let Wm=()=>{gs(!1),document.hidden?(ea("inS","outS","emS"),Z.flameGo&&Te==="lighter"&&(jl(),Me())):ye()};document.addEventListener("visibilitychange",Wm),addEventListener("pageshow",ye);function qm(){if(g()&&m.film===h.LOOK.film)return null;let C=[{...Xe},{...Qe},Gt.rotation.x,$.visible,R.visible,O.position.y];Object.assign(Xe,{yaw:0,pitch:.02,zoom:1}),Gt.rotation.x=0,$.visible=R.visible=!1,Object.assign(Qe,{h:Et*1.24,w:7.2,x:0,y:0}),Zs(!1);let U=[[-Ct/2,Et/2],[Ct/2,-Et/2]].map(([nt,pt])=>{let et=ve(nt,pt,Qt/2).applyMatrix4(O.matrixWorld).project(P);return[(et.x+1)/2*v.width,(1-et.y)/2*v.height]}),Y=document.createElement("canvas");return Y.width=Math.round(U[1][0]-U[0][0]),Y.height=Math.round(U[1][1]-U[0][1]),Y.getContext("2d").drawImage(v,U[0][0],U[0][1],Y.width,Y.height,0,0,Y.width,Y.height),Object.assign(Xe,C[0]),Object.assign(Qe,C[1]),Gt.rotation.x=C[2],$.visible=C[3],R.visible=C[4],Zs(),Y.toDataURL("image/webp",.92)}return{change:Xs,look:qm,get theme(){return h.id},cfg:m,view:Xe,goal:ie,cg:Z,live:Lt,renderer:x,scene:A,set:H,cam:P,haze:Ce,runs:ci,rest:$i,draw:Zs,wake:ye,setStage:no,next:Ql,fresh:Jl,get zip(){return ct},get mode(){return Te},get stage(){return tn},get acting(){return N},get ready(){return bn},get held(){return W}}}var ef=new Map,Wl=n=>(ef.has(n)||ef.set(n,zs(Yr(n)).then(t=>URL.createObjectURL(t))),ef.get(n)),wm=n=>new Promise(t=>setTimeout(t,n)),pb=12.6/17,Gl={w:.3207,h:.6911,y:.2172},mb=[5.8/5.5,9.1/8.8],nf=()=>Promise.all(["shelf","shade",...Object.keys(vi).map(n=>"pack-"+n)].map(Wl)),Qa=null;addEventListener("popstate",()=>Qa?.());async function Em(n){if(Qa)return;let t=!0;Qa=()=>{},await nf();let e=Object.keys(vi),i=Ue("div","shelf"),s=Ue("div","wall"),r=Ue("div","wood"),a=hi(null,"close","icon glass"),o=Math.min(innerWidth,560),l=Math.round(o*pb),c=Math.ceil(e.length/2),u=Math.max(Math.round(l*.32),Math.round((innerHeight-c*l)*.46)),f={};a.setAttribute("aria-label","\u5173\u4E0A"),i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","\u9009\u70DF\u76D2"),s.style.width=o+"px",Object.assign(r.style,{height:Math.max(innerHeight,u*2+c*l)+"px",backgroundImage:`url(${await Wl("shelf")})`,backgroundSize:`${o}px ${l}px`,backgroundPositionY:u+"px"}),s.append(r);for(let[y,g]of e.entries()){let p=Ue("button","slot"),x=new Image,v=Ue("div","pack"),_=new Image,E=new Image,b=Ue("b"),A=g===n.theme&&n.look();p.type="button",p.setAttribute("aria-label",vi[g].label),x.className="shade",x.src=await Wl("shade"),_.src=E.src=A||await Wl("pack-"+g);for(let k of[x,_,E])k.alt="",k.draggable=!1;let P=o*Gl.w,S=l*Gl.h,M=A?[1,1]:mb,I=(y%2?.2478:.2522)*o,G=(Gl.y+Gl.h/2)*l;Object.assign(p.style,{left:y%2*50+"%",top:u+(y>>1)*l+"px",height:l+"px"}),Object.assign(v.style,{width:P*M[0]+"px",height:S*M[1]+"px",left:I-P*M[0]/2+"px",top:G-S*M[1]/2+"px"}),b.style.fontSize=P*.3+"px",v.append(_,E,b),p.append(x,v),p.onclick=()=>m(g),s.append(p),f[g]={s:p,p:v,n:b}}let h=y=>i.animate([{opacity:1-y},{opacity:y}],{duration:320,easing:"ease-in-out",fill:"forwards"}).finished,d=y=>y.key==="Escape"&&!t&&history.back();addEventListener("keydown",d),a.onclick=()=>!t&&history.back(),Qa=async()=>{if(t)return void history.pushState({shelf:1},"");t=!0,removeEventListener("keydown",d),i.style.pointerEvents="none",await h(0),i.remove(),Qa=null},i.append(s,a),document.body.append(i),history.pushState({shelf:1},""),await Promise.all([...i.querySelectorAll("img")].map(y=>y.decode().catch(()=>{}))),await h(1),t=!1;async function m(y){if(t)return;t=!0;let g=f[y],p=await El(y).catch(()=>[]);Ae.pick();try{if(p.length){let x=0,v=0,_=!0,E=()=>{v=x-v<.004?x:v+(x-v)*.16,g.p.style.setProperty("--p",v*100+"%"),g.n.textContent=Math.round(v*100)+"%",_&&requestAnimationFrame(E)};E(),g.s.classList.add("wait"),i.classList.add("pull");try{for(await Tl(p,b=>x=b);v<1;)await wm(16);await wm(160)}finally{_=!1}g.s.classList.remove("wait")}await n.change(y),t=!1,Ae.put(),history.back()}catch(x){console.error(x),g.s.classList.remove("wait"),g.p.animate([0,-7,6,-4,3,0].map(v=>({translate:v+"px 0"})),360),t=!1}finally{i.classList.remove("pull")}}}var Zi=n=>document.querySelector(n),gb=Zi("#top"),xb=Zi("#tools"),Tm="sager.pack",vb=matchMedia("(prefers-reduced-motion: reduce)").matches,sf=(n,t)=>{let e=hi(null,n,"icon");return e.setAttribute("aria-label",t),e.disabled=!0,xb.append(e),e},Am=sf("shelf","\u9009\u70DF\u76D2"),_b=sf("lighter","\u6253\u706B\u673A"),yb=sf("palette","\u5916\u89C2");Am.onclick=()=>window.sager&&Em(window.sager);var ql={calm:vb,host:Zi("#stage"),bar:Zi("#bar"),top:gb,title:Zi("#left h1"),count:Zi("#count"),lighterB:_b,setB:yb,packB:Am,load:()=>{try{return JSON.parse(localStorage.getItem(Tm))}catch{return null}},save:n=>{document.documentElement.dataset.theme=n.theme;try{localStorage.setItem(Tm,JSON.stringify(n))}catch{}},lost:()=>{document.hidden?document.addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload()}};if(/[?&]fps/.test(location.search)){let n=document.createElement("div");n.id="fps",document.body.append(n);let t=[];ql.beat=e=>{for(t.push(e);e-t[0]>1e3;)t.shift();t.length>2&&(n.textContent=Math.round((t.length-1)*1e3/(e-t[0]))+" fps")}}navigator.serviceWorker?.register("sw.js").catch(()=>{});async function Mb(){let n=ql.load()?.theme,t=await El(vi[n]?n:"queen");if(!t.length)return window.sager=await tf(ql),setTimeout(()=>nf().catch(()=>{}),1500),Iu().catch(()=>{});let e=document.createElement("div"),i=a=>{s=Math.max(s,a);let o=Math.floor(s*100)+"%";e.style.setProperty("--p",s*100+"%"),e.setAttribute("aria-valuenow",parseInt(o));for(let l of e.children)l.textContent=o},s=0;e.id="load",e.setAttribute("role","progressbar"),e.setAttribute("aria-label","\u4E0B\u8F7D"),e.append(document.createElement("b"),document.createElement("i")),i(0),Zi("#ui").append(e),document.body.classList.add("loading"),await Tl(t,a=>i(a*.94));let r=await tf(ql);i(.97),await Promise.all([r.rest().then(()=>{i(.99),window.sager=r}),Promise.race([Promise.all([Iu(),navigator.serviceWorker?.ready]).catch(()=>{}),new Promise(a=>setTimeout(a,4e3))])]),i(1),await new Promise(a=>setTimeout(a,260)),document.body.classList.remove("loading"),e.classList.add("off"),setTimeout(()=>e.remove(),500)}Mb().catch(n=>{console.error(n),Zi("#load")?.remove(),document.body.classList.remove("loading"),Zi("#bar").replaceChildren(hi("\u91CD\u8BD5",null,"primary main",()=>location.reload()))});
