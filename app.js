/* three.js (MIT) https://threejs.org */
var dm=Object.defineProperty;var Zu=(i,t)=>{for(var e in t)dm(i,e,{get:t[e],enumerable:!0})};var Oe={"assets/sheet-c.webp":["0ee08bde",518696],"assets/sheet-f.webp":["8171773d",90102],"assets/env.webp":["3b97f376",42238],"assets/cave.webp":["bbd079eb",17252],"assets/film-d.webp":["9006158a",85354],"assets/arch.webp":["1d7723a4",248422],"assets/bg.webp":["4c482a6e",180396],"assets/board-d.webp":["7e1ef830",182112],"assets/cig-c.webp":["14a1323a",98332],"assets/cig-f.webp":["1068d319",48682],"assets/crown-c.webp":["4e9b023a",24076],"assets/crown-d.webp":["be44c629",76006],"assets/env-m.webp":["96fe1196",41778],"assets/foil-d.webp":["27ca79a6",67374],"assets/inside-c.webp":["55adb3fb",73518],"assets/inside-f.webp":["6b1cc9ad",5628],"assets/kirby/cave.webp":["95d4ae35",8358],"assets/kirby/cig-c.webp":["75f4d13f",52476],"assets/kirby/cig-f.webp":["2a475b93",22144],"assets/kirby/crowd.webp":["d369be2c",130264],"assets/kirby/env-m.webp":["1ecfff7a",41488],"assets/kirby/env.webp":["c8a19389",42418],"assets/kirby/face.webp":["abddd755",34030],"assets/kirby/inside-c.webp":["e92d80c6",74590],"assets/kirby/inside-f.webp":["46b8cd90",5846],"assets/kirby/logo-c.webp":["05e44ef9",68188],"assets/kirby/logo-fx.webp":["f9055eeb",9476],"assets/kirby/logo.webp":["2b80e7ee",19556],"assets/kirby/round.woff2":["f3289481",12920],"assets/kirby/sheet-c.webp":["7a5d51df",348846],"assets/kirby/sheet-f.webp":["d4bc045d",29216],"assets/kirby/zip-c.webp":["ed6713f2",58046],"assets/kirby/zip-d.webp":["5662697e",222752],"assets/logo.webp":["f6f183f7",24312],"assets/pack-kirby.webp":["6fdf5c38",57822],"assets/pack-queen.webp":["e46bb191",102410],"assets/queen-fx.webp":["8e21f2a9",111380],"assets/queen.webp":["09a4387d",582276],"assets/shade.webp":["b9f1ba2b",32512],"assets/shelf.webp":["99c5fce7",23886],"assets/sign.webp":["a3ef3b89",33298],"assets/steel-d.webp":["43518a16",124154],"assets/zip-c.webp":["0153e853",240106],"assets/zip-d.webp":["754ecf6c",814556],"fonts/code.woff2":["f7ef3d51",7828],"fonts/gothic.woff2":["ccaed14b",98672],"fonts/num.woff2":["d855ed6d",5760],"fonts/title.woff2":["3ca4c58a",23588],"app.css":["7e38d025",16255]};var Pe=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},mm={shelf:'<path d="M2 10.6h20M2 21.6h20"/><g fill="currentColor" stroke="none"><rect x="3.2" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="9.7" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="16.2" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="3.2" y="13.2" width="4.6" height="6.4" rx=".9"/><rect x="9.7" y="13.2" width="4.6" height="6.4" rx=".9"/><rect x="16.2" y="13.2" width="4.6" height="6.4" rx=".9"/></g>',close:'<path d="M18 6 6 18M6 6l12 12"/>',lighter:'<path d="M5 11.5h11V20a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 20z"/><path d="M7.5 11.5v-3h6v3"/><path d="M10.5 2c2 1.9 1.6 4-.2 4S8.7 4 10.5 2z"/><path d="m16 11.5 4-4.5"/>',palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>'};function Fl(i){let t=document.createElement("template");return t.innerHTML=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${mm[i]}</svg>`,t.content.firstChild}function si(i,t,e,n){let s=Pe("button","btn"+(e?" "+e:""));return s.type="button",t&&s.append(Fl(t)),i&&s.append(Pe("span",null,i)),n&&s.addEventListener("click",n),s}document.addEventListener("pointerdown",i=>{let t=i.target.closest?.("button");if(!t||t.disabled)return;t.classList.add("is-pressed"),navigator.vibrate?.(6);let e=performance.now(),n=()=>{setTimeout(()=>t.classList.remove("is-pressed"),Math.max(0,120-(performance.now()-e))),removeEventListener("pointerup",n),removeEventListener("pointercancel",n)};addEventListener("pointerup",n),addEventListener("pointercancel",n)});var Xi=(i,t)=>{let e=Pe("div","set-sec"),n=Pe("div","set-group");return i&&e.append(Pe("h3","set-h",i)),n.append(...t.filter(Boolean)),e.append(n),e},Os=(...i)=>{let t=Pe("div","set-pad");return t.append(...i.filter(Boolean)),t},gm="switch"in HTMLInputElement.prototype,Ol=(i,t,e)=>{let n=Pe("label","set-row"),s=Object.assign(Pe("input","set-sw"+(gm?"":" fb")),{type:"checkbox",checked:!!t()});return s.setAttribute("switch",""),s.onchange=()=>e(s.checked),n.append(Pe("span","set-k",i),s),n},$u=(i,t,e)=>{let n=Pe("div","seg");n.style.setProperty("--n",i.length);let s=()=>[...n.children].forEach((r,a)=>{let o=r.dataset.v===String(t());r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),o&&n.style.setProperty("--i",a)});for(let[r,a]of i){let o=si(a,null,"",()=>(e(r),s()));o.dataset.v=String(r),n.append(o)}return s(),n},Oa=null;function Ju(i,t){if(Oa)return;let e=Pe("div","sheet-wrap"),n=Pe("div","sheet"),s=Pe("div","sheet-head"),r=Pe("button","grab"),a=Pe("div","sheet-body");n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),r.type="button",r.setAttribute("aria-label","\u6536\u8D77");let o=()=>history.back();r.onclick=o,s.append(r,si("\u5B8C\u6210",null,"sm done",o)),n.append(s,a),e.append(n),i(a,n),document.body.append(e),history.pushState({sheet:1},""),Oa=()=>{Oa=null,e.classList.remove("on"),e.style.pointerEvents="none",t?.(),setTimeout(()=>e.remove(),440)},e.addEventListener("click",d=>d.target===e&&o()),n.addEventListener("keydown",d=>d.key==="Escape"&&o()),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("on")));let l=0,c=0,u=0,f=!1,h=!1;n.addEventListener("touchstart",d=>{h=d.touches.length>1||!!d.target.closest(".no-drag")||!s.contains(d.target)&&a.scrollTop>0,l=d.touches[0].clientY,c=performance.now(),u=0,f=!1},{passive:!0}),n.addEventListener("touchmove",d=>{h||(u=d.touches[0].clientY-l,!f&&u>6&&(f=!0,n.style.transition="none"),f&&(d.cancelable&&d.preventDefault(),n.style.transform=`translate3d(0, ${Math.max(0,u)}px, 0)`))},{passive:!1}),n.addEventListener("touchend",()=>{f&&(n.style.transition=n.style.transform="",(u>90||u/(performance.now()-c)>.6)&&o())})}addEventListener("popstate",()=>Oa?.());var xm=0,Ku=1,vm=2;var hd=1,_m=2,Pi=3,ns=0,Nn=1,$e=2,ts=0,tr=1,xo=2,ju=3,Qu=4,ws=5,ps=100,ym=101,Mm=102,bm=103,Sm=104,wm=200,Es=201,Em=202,Tm=203,yc=204,Fi=205,Am=206,Cm=207,Rm=208,Im=209,Pm=210,Lm=211,Dm=212,Um=213,Nm=214,Mc=0,bc=1,Sc=2,sr=3,wc=4,Ec=5,Tc=6,Ac=7,ud=0,Fm=1,Om=2,es=0,Bm=1,km=2,zm=3,Hm=4,Vm=5,Gm=6,Wm=7;var fd=300,rr=301,ar=302,jr=303,Cc=304,Zo=306,_i=1e3,xs=1001,Qr=1002,Wn=1003,qm=1004;var Ba=1005;var hn=1006,Bl=1007;var li=1008;var qn=1009,dd=1010,pd=1011,ta=1012,Hh=1013,vs=1014,Di=1015,Bi=1016,Vh=1017,Gh=1018,or=1020,md=35902,gd=1021,xd=1022,Rn=1023,vd=1024,_d=1025,er=1026,lr=1027,yd=1028,Wh=1029,Md=1030,qh=1031;var Xh=1033,uo=33776,fo=33777,po=33778,mo=33779,Rc=35840,Ic=35841,Pc=35842,Lc=35843,Dc=36196,Uc=37492,Nc=37496,Fc=37808,Oc=37809,Bc=37810,kc=37811,zc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,qc=37817,Xc=37818,Yc=37819,Zc=37820,$c=37821,go=36492,Jc=36494,Kc=36495,bd=36283,jc=36284,Qc=36285,th=36286;var vo=2300,eh=2301,kl=2302,tf=2400,ef=2401,nf=2402;var Xm=3200,Ym=3201;var Sd=0,Zm=1,Qi="",Cn="srgb",xr="srgb-linear",$o="linear",Ae="srgb";var Bs=7680;var sf=519,$m=512,Jm=513,Km=514,wd=515,jm=516,Qm=517,t0=518,e0=519,rf=35044,vr=35048;var af="300 es",Ui=2e3,_o=2001,is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,nh=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function cn(i,t,e){return Math.max(t,Math.min(e,i))}function n0(i,t){return(i%t+t)%t}function Hl(i,t,e){return(1-e)*i+e*t}function kr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],T=s[2],E=s[5],A=s[8];return r[0]=a*x+o*y+l*T,r[3]=a*g+o*v+l*E,r[6]=a*p+o*_+l*A,r[1]=c*x+u*y+f*T,r[4]=c*g+u*v+f*E,r[7]=c*p+u*_+f*A,r[2]=h*x+d*y+m*T,r[5]=h*g+d*v+m*E,r[8]=h*p+d*_+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new se;function Ed(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){let i=yo("canvas");return i.style.display="block",i}var of={};function Xr(i){i in of||(of[i]=!0,console.warn(i))}function s0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function r0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function a0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pe={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ae&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ae&&(i.r=nr(i.r),i.g=nr(i.g),i.b=nr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?$o:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lf=[.64,.33,.3,.6,.15,.06],cf=[.2126,.7152,.0722],hf=[.3127,.329],uf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[xr]:{primaries:lf,whitePoint:hf,transfer:$o,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:cf,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:lf,whitePoint:hf,transfer:Ae,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:cf,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}});var ks,ih=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ks===void 0&&(ks=yo("canvas")),ks.width=t.width,ks.height=t.height;let n=ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o0=0,Mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gl(s[a].image)):r.push(Gl(s[a]))}else r=Gl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ih.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var l0=0,gn=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xs,s=xs,r=hn,a=li,o=Rn,l=qn,c=i.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=_r(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case Qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case Qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=fd;gn.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,T=(p+1)/2,E=(u+h)/4,A=(f+x)/4,I=(m+g)/4;return v>_&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=A/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=I/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=I/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sh=class extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends sh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rh=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=h,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==h||c!==d||u!==m){let g=1-o,p=l*h+c*d+u*m+f*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,p*y);g=Math.sin(g*E)/T,o=Math.sin(o*E)/T}let _=o*y;if(l=l*g+h*_,c=c*g+d*_,u=u*g+m*_,f=f*g+x*_,g===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-c*h,t[e+1]=l*m+u*h+c*f-o*d,t[e+2]=c*m+u*d+o*h-l*f,t[e+3]=u*m-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new N,df=new Sn,_s=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),za.subVectors(this.max,zr),zs.subVectors(t.a,zr),Hs.subVectors(t.b,zr),Vs.subVectors(t.c,zr),Yi.subVectors(Hs,zs),Zi.subVectors(Vs,Hs),os.subVectors(zs,Vs);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-os.z,os.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,os.z,0,-os.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-os.y,os.x,0];return!ql(e,zs,Hs,Vs,za)||(e=[1,0,0,0,1,0,0,0,1],!ql(e,zs,Hs,Vs,za))?!1:(Ha.crossVectors(Yi,Zi),e=[Ha.x,Ha.y,Ha.z],ql(e,zs,Hs,Vs,za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new N,new N,new N,new N,new N,new N,new N,new N],ri=new N,ka=new _s,zs=new N,Hs=new N,Vs=new N,Yi=new N,Zi=new N,os=new N,zr=new N,za=new N,Ha=new N,ls=new N;function ql(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ls.fromArray(i,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var c0=new _s,Hr=new N,Xl=new N,cr=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):c0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Xl)),this.expandByPoint(Hr.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new N,Yl=new N,Va=new N,$i=new N,Zl=new N,Ga=new N,$l=new N,ea=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yl.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(Yl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Va),o=$i.dot(this.direction),l=-$i.dot(Va),c=$i.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yl).addScaledVector(Va,h),d}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){Zl.subVectors(e,t),Ga.subVectors(n,t),$l.crossVectors(Zl,Ga);let a=this.direction.dot($l),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,t);let l=o*this.direction.dot(Ga.crossVectors($i,Ga));if(l<0)return null;let c=o*this.direction.dot(Zl.cross($i));if(c<0||l+c>a)return null;let u=-o*$i.dot($l);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class i{constructor(t,e,n,s,r,a,o,l,c,u,f,h,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,d,m,x,g)}set(t,e,n,s,r,a,o,l,c,u,f,h,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,m=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,m=c*u,x=c*f;e[0]=h+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,m=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,m=o*u,x=o*f;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+m,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h0,t,u0)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Ji.crossVectors(n,Vn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Ji.crossVectors(n,Vn)),Ji.normalize(),Wa.crossVectors(Vn,Ji),s[0]=Ji.x,s[4]=Wa.x,s[8]=Vn.x,s[1]=Ji.y,s[5]=Wa.y,s[9]=Vn.y,s[2]=Ji.z,s[6]=Wa.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],_=n[11],T=n[15],E=s[0],A=s[4],I=s[8],S=s[12],M=s[1],P=s[5],H=s[9],z=s[13],D=s[2],X=s[6],B=s[10],$=s[14],V=s[3],lt=s[7],nt=s[11],_t=s[15];return r[0]=a*E+o*M+l*D+c*V,r[4]=a*A+o*P+l*X+c*lt,r[8]=a*I+o*H+l*B+c*nt,r[12]=a*S+o*z+l*$+c*_t,r[1]=u*E+f*M+h*D+d*V,r[5]=u*A+f*P+h*X+d*lt,r[9]=u*I+f*H+h*B+d*nt,r[13]=u*S+f*z+h*$+d*_t,r[2]=m*E+x*M+g*D+p*V,r[6]=m*A+x*P+g*X+p*lt,r[10]=m*I+x*H+g*B+p*nt,r[14]=m*S+x*z+g*$+p*_t,r[3]=y*E+v*M+_*D+T*V,r[7]=y*A+v*P+_*X+T*lt,r[11]=y*I+v*H+_*B+T*nt,r[15]=y*S+v*z+_*$+T*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*o*h+n*c*h+s*o*d-n*l*d)+x*(+e*l*d-e*c*h+r*a*h-s*a*d+s*c*u-r*l*u)+g*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*u-n*c*u)+p*(-s*o*u-e*l*f+e*o*h+s*a*f-n*a*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=f*g*c-x*h*c+x*l*d-o*g*d-f*l*p+o*h*p,v=m*h*c-u*g*c-m*l*d+a*g*d+u*l*p-a*h*p,_=u*x*c-m*f*c+m*o*d-a*x*d-u*o*p+a*f*p,T=m*f*l-u*x*l-m*o*h+a*x*h+u*o*g-a*f*g,E=e*y+n*v+s*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=y*A,t[1]=(x*h*r-f*g*r-x*s*d+n*g*d+f*s*p-n*h*p)*A,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*A,t[3]=(f*l*r-o*h*r-f*s*c+n*h*c+o*s*d-n*l*d)*A,t[4]=v*A,t[5]=(u*g*r-m*h*r+m*s*d-e*g*d-u*s*p+e*h*p)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*A,t[7]=(a*h*r-u*l*r+u*s*c-e*h*c-a*s*d+e*l*d)*A,t[8]=_*A,t[9]=(m*f*r-u*x*r-m*n*d+e*x*d+u*n*p-e*f*p)*A,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*A,t[11]=(u*o*r-a*f*r-u*n*c+e*f*c+a*n*d-e*o*d)*A,t[12]=T*A,t[13]=(u*x*s-m*f*s+m*n*h-e*x*h-u*n*g+e*f*g)*A,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*A,t[15]=(a*f*s-u*o*s+u*n*l-e*f*l-a*n*h+e*o*h)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,x=a*u,g=a*f,p=o*f,y=l*c,v=l*u,_=l*f,T=n.x,E=n.y,A=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+_)*T,s[2]=(m-v)*T,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(h+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+v)*A,s[9]=(g-y)*A,s[10]=(1-(h+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),o=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);let c=1/r,u=1/a,f=1/o;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ui){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),d,m;if(o===Ui)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===_o)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ui){let l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(a-r),h=(e+t)*c,d=(n+s)*u,m,x;if(o===Ui)m=(a+r)*f,x=-2*f;else if(o===_o)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gs=new N,ai=new Ce,h0=new N(0,0,0),u0=new N(1,1,1),Ji=new N,Wa=new N,Vn=new N,pf=new Ce,mf=new Sn,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-cn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},f0=0,gf=new N,Ws=new Sn,Ci=new Ce,qa=new N,Vr=new N,d0=new N,p0=new Sn,xf=new N(1,0,0),vf=new N(0,1,0),_f=new N(0,0,1),yf={type:"added"},m0={type:"removed"},qs={type:"childadded",child:null},Jl={type:"childremoved",child:null},Yn=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Qn,n=new Sn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new se}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(vf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(vf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qa.copy(t):qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Vr,qa,this.up):Ci.lookAt(qa,Vr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yf),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(m0),Jl.child=t,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yf),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,p0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Yn.DEFAULT_UP=new N(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new N,Ri=new N,Kl=new N,Ii=new N,Xs=new N,Ys=new N,Mf=new N,jl=new N,Ql=new N,tc=new N,ec=new xe,nc=new xe,ic=new xe,ms=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Ri.subVectors(n,e),Kl.subVectors(t,e);let a=oi.dot(oi),o=oi.dot(Ri),l=oi.dot(Kl),c=Ri.dot(Ri),u=Ri.dot(Kl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(nc,r.y),a.addScaledVector(ic,r.z),a}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Ri.subVectors(t,e),oi.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),oi.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),Ys.subVectors(r,n),jl.subVectors(t,n);let l=Xs.dot(jl),c=Ys.dot(jl);if(l<=0&&c<=0)return e.copy(n);Ql.subVectors(t,s);let u=Xs.dot(Ql),f=Ys.dot(Ql);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Xs,a);tc.subVectors(t,r);let d=Xs.dot(tc),m=Ys.dot(tc);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ys,o);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return Mf.subVectors(r,s),o=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(Mf,o);let p=1/(g+x+h);return a=x*p,o=h*p,e.copy(n).addScaledVector(Xs,a).addScaledVector(Ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=n0(t,1),e=cn(e,0,1),n=cn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sc(a,r,t+1/3),this.g=sc(a,r,t),this.b=sc(a,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=Td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return pe.fromWorkingColorSpace(Mn.copy(this),t),Math.round(cn(Mn.r*255,0,255))*65536+Math.round(cn(Mn.g*255,0,255))*256+Math.round(cn(Mn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Cn){pe.fromWorkingColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Xa);let n=Hl(Ki.h,Xa.h,e),s=Hl(Ki.s,Xa.s,e),r=Hl(Ki.l,Xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ae;ae.NAMES=Td;var g0=0,ss=class extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=_r(),this.name="",this.blending=tr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Fi,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Fi&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},So=class extends ss{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=ud,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new N,Ya=new ot,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rf,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rf&&(t.usage=this.usage),t}};var wo=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Eo=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},x0=0,jn=new Ce,rc=new Yn,Zs=new N,Gn=new _s,Gr=new _s,ln=new N,Ue=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ed(t)?Eo:wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Gn.min,Gr.min),Gn.expandByPoint(ln),ln.addVectors(Gn.max,Gr.max),Gn.expandByPoint(ln)):(Gn.expandByPoint(Gr.min),Gn.expandByPoint(Gr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ln.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(t,c),ln.add(Zs)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let c=new N,u=new N,f=new N,h=new ot,d=new ot,m=new ot,x=new N,g=new N;function p(I,S,M){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),h.fromBufferAttribute(r,I),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),u.sub(c),f.sub(c),d.sub(h),m.sub(h);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(P),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(P),o[I].add(x),o[S].add(x),o[M].add(x),l[I].add(g),l[S].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,S=y.length;I<S;++I){let M=y[I],P=M.start,H=M.count;for(let z=P,D=P+H;z<D;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new N,_=new N,T=new N,E=new N;function A(I){T.fromBufferAttribute(s,I),E.copy(T);let S=o[I];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(E,S);let P=_.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,S=y.length;I<S;++I){let M=y[I],P=M.start,H=M.count;for(let z=P,D=P+H;z<D;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,f=new N;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new sn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bf=new Ce,cs=new ea,Za=new cr,Sf=new N,$a=new N,Ja=new N,Ka=new N,ac=new N,ja=new N,wf=new N,Qa=new N,me=class extends Yn{constructor(t=new Ue,e=new So){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(ac.fromBufferAttribute(f,t),a?ja.addScaledVector(ac,u):ja.addScaledVector(ac.sub(e),u))}e.add(ja)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(Za.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Za,Sf)===null||cs.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),cs.copy(t.ray).applyMatrix4(bf),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,T=v;_<T;_+=3){let E=o.getX(_),A=o.getX(_+1),I=o.getX(_+2);s=to(this,p,t,n,c,u,f,E,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=to(this,a,t,n,c,u,f,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,T=v;_<T;_+=3){let E=_,A=_+1,I=_+2;s=to(this,p,t,n,c,u,f,E,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=to(this,a,t,n,c,u,f,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function v0(i,t,e,n,s,r,a,o){let l;if(t.side===Nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ns,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:i}}function to(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,$a),i.getVertexPosition(l,Ja),i.getVertexPosition(c,Ka);let u=v0(i,t,e,n,$a,Ja,Ka,wf);if(u){let f=new N;ms.getBarycoord(wf,$a,Ja,Ka,f),s&&(u.uv=ms.getInterpolatedAttribute(s,o,l,c,f,new ot)),r&&(u.uv1=ms.getInterpolatedAttribute(r,o,l,c,f,new ot)),a&&(u.normal=ms.getInterpolatedAttribute(a,o,l,c,f,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new N,materialIndex:0};ms.getNormal($a,Ja,Ka,h.normal),u.face=h,u.barycoord=f}return u}var Oi=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function m(x,g,p,y,v,_,T,E,A,I,S){let M=_/A,P=T/I,H=_/2,z=T/2,D=E/2,X=A+1,B=I+1,$=0,V=0,lt=new N;for(let nt=0;nt<B;nt++){let _t=nt*P-z;for(let Gt=0;Gt<X;Gt++){let ce=Gt*M-H;lt[x]=ce*y,lt[g]=_t*v,lt[p]=D,c.push(lt.x,lt.y,lt.z),lt[x]=0,lt[g]=0,lt[p]=E>0?1:-1,u.push(lt.x,lt.y,lt.z),f.push(Gt/A),f.push(1-nt/I),$+=1}}for(let nt=0;nt<I;nt++)for(let _t=0;_t<A;_t++){let Gt=h+_t+X*nt,ce=h+_t+X*(nt+1),j=h+(_t+1)+X*(nt+1),ft=h+(_t+1)+X*nt;l.push(Gt,ce,ft),l.push(ce,j,ft),V+=6}o.addGroup(d,V,S),d+=V,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let s in n)t[s]=n[s]}return t}function _0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ad(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var y0={clone:hr,merge:An},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends ss{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=_0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},To=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new N,Ef=new ot,Tf=new ot,bn=class extends To{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nh*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Ef,Tf),e.subVectors(Tf,Ef)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$s=-90,Js=1,ah=class extends Yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn($s,Js,t,e);s.layers=this.layers,this.add(s);let r=new bn($s,Js,t,e);r.layers=this.layers,this.add(r);let a=new bn($s,Js,t,e);a.layers=this.layers,this.add(a);let o=new bn($s,Js,t,e);o.layers=this.layers,this.add(o);let l=new bn($s,Js,t,e);l.layers=this.layers,this.add(l);let c=new bn($s,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ao=class extends gn{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:rr,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oh=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oi(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:ts});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=hn),new ah(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},oc=new N,S0=new N,w0=new se,Li=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oc.subVectors(n,e).cross(S0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(oc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||w0.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new cr,eo=new N,ia=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ui){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,h-c,g-d,_-p).normalize(),n[1].setComponents(l+r,h+c,g+d,_+p).normalize(),n[2].setComponents(l+a,h+u,g+m,_+y).normalize(),n[3].setComponents(l-a,h-u,g-m,_-y).normalize(),n[4].setComponents(l-o,h-f,g-x,_-v).normalize(),e===Ui)n[5].setComponents(l+o,h+f,g+x,_+v).normalize();else if(e===_o)n[5].setComponents(o,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function E0(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var In=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*h-a;for(let v=0;v<c;v++){let _=v*f-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,_=y+c*(p+1),T=y+1+c*(p+1),E=y+1+c*p;d.push(v,_,E),d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,J0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,wg=`struct PhysicalMaterial {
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
}`,Eg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Gx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,Yx=`#define PHONG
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
}`,Zx=`#define PHONG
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
}`,$x=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,sv=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:C0,alphamap_pars_fragment:R0,alphatest_fragment:I0,alphatest_pars_fragment:P0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:U0,batching_vertex:N0,begin_vertex:F0,beginnormal_vertex:O0,bsdfs:B0,iridescence_fragment:k0,bumpmap_pars_fragment:z0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:W0,color_fragment:q0,color_pars_fragment:X0,color_pars_vertex:Y0,color_vertex:Z0,common:$0,cube_uv_reflection_fragment:J0,defaultnormal_vertex:K0,displacementmap_pars_vertex:j0,displacementmap_vertex:Q0,emissivemap_fragment:tg,emissivemap_pars_fragment:eg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:ag,envmap_pars_vertex:og,envmap_physical_pars_fragment:vg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:fg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:_g,lights_toon_pars_fragment:yg,lights_phong_fragment:Mg,lights_phong_pars_fragment:bg,lights_physical_fragment:Sg,lights_physical_pars_fragment:wg,lights_fragment_begin:Eg,lights_fragment_maps:Tg,lights_fragment_end:Ag,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Pg,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ug,map_particle_pars_fragment:Ng,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Bg,morphcolor_vertex:kg,morphnormal_vertex:zg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Vg,normal_fragment_begin:Gg,normal_fragment_maps:Wg,normal_pars_fragment:qg,normal_pars_vertex:Xg,normal_vertex:Yg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:jg,opaque_fragment:Qg,packing:tx,premultiplied_alpha_fragment:ex,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:sx,roughnessmap_fragment:rx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:hx,skinbase_vertex:ux,skinning_pars_vertex:fx,skinning_vertex:dx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:xx,tonemapping_pars_fragment:vx,transmission_fragment:_x,transmission_pars_fragment:yx,uv_pars_fragment:Mx,uv_pars_vertex:bx,uv_vertex:Sx,worldpos_vertex:wx,background_vert:Ex,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Cx,cube_vert:Rx,cube_frag:Ix,depth_vert:Px,depth_frag:Lx,distanceRGBA_vert:Dx,distanceRGBA_frag:Ux,equirect_vert:Nx,equirect_frag:Fx,linedashed_vert:Ox,linedashed_frag:Bx,meshbasic_vert:kx,meshbasic_frag:zx,meshlambert_vert:Hx,meshlambert_frag:Vx,meshmatcap_vert:Gx,meshmatcap_frag:Wx,meshnormal_vert:qx,meshnormal_frag:Xx,meshphong_vert:Yx,meshphong_frag:Zx,meshphysical_vert:$x,meshphysical_frag:Jx,meshtoon_vert:Kx,meshtoon_frag:jx,points_vert:Qx,points_frag:tv,shadow_vert:ev,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv},wt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},vi={basic:{uniforms:An([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:An([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:An([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:An([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:An([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:An([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:An([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:An([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:An([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:An([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:An([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:An([wt.common,wt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:An([wt.lights,wt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};vi.physical={uniforms:An([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var no={r:0,b:0,g:0},us=new Qn,rv=new Ce;function av(i,t,e,n,s,r,a){let o=new ae(0),l=r===!0?0:1,c,u,f=null,h=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=m(y);_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Zo)?(u===void 0&&(u=new me(new Oi(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:hr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),us.copy(v.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(us)),u.material.toneMapped=pe.getTransfer(_.colorSpace)!==Ae,(f!==_||h!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=_,h=_.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new me(new In(2,2),new Je({name:"BackgroundMaterial",uniforms:hr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=pe.getTransfer(_.colorSpace)!==Ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||h!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,h=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(no,Ad(i)),n.buffers.color.setClear(no.r,no.g,no.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:g}}function ov(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(M,P,H,z,D){let X=!1,B=f(z,H,P);r!==B&&(r=B,c(r.object)),X=d(M,z,H,D),X&&m(M,z,H,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(M,P,H,z),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,P,H){let z=H.wireframe===!0,D=n[M.id];D===void 0&&(D={},n[M.id]=D);let X=D[P.id];X===void 0&&(X={},D[P.id]=X);let B=X[z];return B===void 0&&(B=h(l()),X[z]=B),B}function h(M){let P=[],H=[],z=[];for(let D=0;D<e;D++)P[D]=0,H[D]=0,z[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,P,H,z){let D=r.attributes,X=P.attributes,B=0,$=H.getAttributes();for(let V in $)if($[V].location>=0){let nt=D[V],_t=X[V];if(_t===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),nt===void 0||nt.attribute!==_t||_t&&nt.data!==_t.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function m(M,P,H,z){let D={},X=P.attributes,B=0,$=H.getAttributes();for(let V in $)if($[V].location>=0){let nt=X[V];nt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));let _t={};_t.attribute=nt,nt&&nt.data&&(_t.data=nt.data),D[V]=_t,B++}r.attributes=D,r.attributesNum=B,r.index=z}function x(){let M=r.newAttributes;for(let P=0,H=M.length;P<H;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){let H=r.newAttributes,z=r.enabledAttributes,D=r.attributeDivisors;H[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),D[M]!==P&&(i.vertexAttribDivisor(M,P),D[M]=P)}function y(){let M=r.newAttributes,P=r.enabledAttributes;for(let H=0,z=P.length;H<z;H++)P[H]!==M[H]&&(i.disableVertexAttribArray(H),P[H]=0)}function v(M,P,H,z,D,X,B){B===!0?i.vertexAttribIPointer(M,P,H,D,X):i.vertexAttribPointer(M,P,H,z,D,X)}function _(M,P,H,z){x();let D=z.attributes,X=H.getAttributes(),B=P.defaultAttributeValues;for(let $ in X){let V=X[$];if(V.location>=0){let lt=D[$];if(lt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){let nt=lt.normalized,_t=lt.itemSize,Gt=t.get(lt);if(Gt===void 0)continue;let ce=Gt.buffer,j=Gt.type,ft=Gt.bytesPerElement,Mt=j===i.INT||j===i.UNSIGNED_INT||lt.gpuType===Hh;if(lt.isInterleavedBufferAttribute){let mt=lt.data,Dt=mt.stride,Yt=lt.offset;if(mt.isInstancedInterleavedBuffer){for(let kt=0;kt<V.locationSize;kt++)p(V.location+kt,mt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let kt=0;kt<V.locationSize;kt++)g(V.location+kt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let kt=0;kt<V.locationSize;kt++)v(V.location+kt,_t/V.locationSize,j,nt,Dt*ft,(Yt+_t/V.locationSize*kt)*ft,Mt)}else{if(lt.isInstancedBufferAttribute){for(let mt=0;mt<V.locationSize;mt++)p(V.location+mt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let mt=0;mt<V.locationSize;mt++)g(V.location+mt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let mt=0;mt<V.locationSize;mt++)v(V.location+mt,_t/V.locationSize,j,nt,_t*ft,_t/V.locationSize*mt*ft,Mt)}}else if(B!==void 0){let nt=B[$];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}y()}function T(){I();for(let M in n){let P=n[M];for(let H in P){let z=P[H];for(let D in z)u(z[D].object),delete z[D];delete P[H]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let H in P){let z=P[H];for(let D in z)u(z[D].object),delete z[D];delete P[H]}delete n[M.id]}function A(M){for(let P in n){let H=n[P];if(H[M.id]===void 0)continue;let z=H[M.id];for(let D in z)u(z[D].object),delete z[D];delete H[M.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function lv(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];e.update(d,n,1)}function l(c,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x]*h[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function cv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==qn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Di&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function hv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Li,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=u(m,h,v,d);for(let T=0;T!==v;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)a.copy(f[v]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function uv(i){let t=new WeakMap;function e(a,o){return o===jr?a.mapping=rr:o===Cc&&(a.mapping=ar),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===jr||o===Cc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new oh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var sa=class extends To{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},js=4,Af=[.125,.215,.35,.446,.526,.582],gs=20,lc=new sa,Cf=new ae,cc=null,hc=0,uc=0,fc=!1,ds=(1+Math.sqrt(5))/2,Ks=1/ds,Rf=[new N(-ds,Ks,0),new N(ds,Ks,0),new N(-Ks,0,ds),new N(Ks,0,ds),new N(0,ds,-Ks),new N(0,ds,Ks),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cc,hc,uc),this._renderer.xr.enabled=fc,t.scissorTest=!1,io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cc=this._renderer.getRenderTarget(),hc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Bi,format:Rn,colorSpace:xr,depthBuffer:!1},s=If(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=dv(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s){let o=new bn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Cf),u.toneMapping=es,u.autoClear=!1;let d=new So({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),m=new me(new Oi,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Cf),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;io(s,y*v,p>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rr||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;io(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Rf[(s-r-1)%Rf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new me(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gs-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):gs;g>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);let p=[],y=0;for(let A=0;A<gs;++A){let I=A/x,S=Math.exp(-I*I/2);p.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=m,h.mipInt.value=v-n;let _=this._sizeLods[s],T=3*_*(s>v-js?s-v+js:0),E=4*(this._cubeSize-_);io(e,T,E,3*_,2*_),l.setRenderTarget(e),l.render(f,lc)}};function fv(i){let t=[],e=[],n=[],s=i,r=i-js+1+Af.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-js?l=Af[a-i+js-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,I=E>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(S,x*m*E),v.set(h,g*m*E);let M=[E,E,E,E,E,E];_.set(M,p*m*E)}let T=new Ue;T.setAttribute("position",new sn(y,x)),T.setAttribute("uv",new sn(v,g)),T.setAttribute("faceIndex",new sn(_,p)),t.push(T),s>js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function If(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=Zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function io(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function dv(i,t,e){let n=new Float32Array(gs),s=new N(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Pf(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Lf(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function pv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===jr||l===Cc,u=l===rr||l===ar;if(c||u){let f=t.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new ur(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new ur(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function mv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,t,e,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);for(let m in h.morphAttributes){let x=h.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let m in h)t.update(h[m],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(f){let h=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let T=y[v+0],E=y[v+1],A=y[v+2];h.push(T,E,E,A,A,T)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let T=v+0,E=v+1,A=v+2;h.push(T,E,E,A,A,T)}}else return;let g=new(Ed(h)?Eo:wo)(h,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function xv(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*a,m),e.update(d,n,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function f(h,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function vv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*T*4*f),A=new bo(E,_,T,f);A.type=Di,A.needsUpdate=!0;let I=v*4;for(let M=0;M<f;M++){let P=g[M],H=p[M],z=y[M],D=_*T*4*M;for(let X=0;X<P.count;X++){let B=X*I;d===!0&&(s.fromBufferAttribute(P,X),E[D+B+0]=s.x,E[D+B+1]=s.y,E[D+B+2]=s.z,E[D+B+3]=0),m===!0&&(s.fromBufferAttribute(H,X),E[D+B+4]=s.x,E[D+B+5]=s.y,E[D+B+6]=s.z,E[D+B+7]=0),x===!0&&(s.fromBufferAttribute(z,X),E[D+B+8]=s.x,E[D+B+9]=s.y,E[D+B+10]=s.z,E[D+B+11]=z.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new ot(_,T)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function yv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Co=class extends gn{constructor(t,e,n,s,r,a,o,l,c,u=er){if(u!==er&&u!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===er&&(n=vs),n===void 0&&u===lr&&(n=or),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Wn,this.minFilter=l!==void 0?l:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rd=new gn,Df=new Co(1,1),Id=new bo,Pd=new rh,Ld=new Ao,Uf=[],Nf=[],Ff=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jo(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function Ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),on(e,n)}}function Tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),on(e,n)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),on(e,n)}}function Cv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function Lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Df.compareFunction=wd,r=Df):r=Rd,e.setTexture2D(t||r,s)}function Ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pd,s)}function Bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ld,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Id,s)}function zv(i){switch(i){case 5126:return Mv;case 35664:return bv;case 35665:return Sv;case 35666:return wv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return kv}}function Hv(i,t){i.uniform1fv(this.addr,t)}function Vv(i,t){let e=yr(t,this.size,2);i.uniform2fv(this.addr,e)}function Gv(i,t){let e=yr(t,this.size,3);i.uniform3fv(this.addr,e)}function Wv(i,t){let e=yr(t,this.size,4);i.uniform4fv(this.addr,e)}function qv(i,t){let e=yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xv(i,t){let e=yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yv(i,t){let e=yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zv(i,t){i.uniform1iv(this.addr,t)}function $v(i,t){i.uniform2iv(this.addr,t)}function Jv(i,t){i.uniform3iv(this.addr,t)}function Kv(i,t){i.uniform4iv(this.addr,t)}function jv(i,t){i.uniform1uiv(this.addr,t)}function Qv(i,t){i.uniform2uiv(this.addr,t)}function t_(i,t){i.uniform3uiv(this.addr,t)}function e_(i,t){i.uniform4uiv(this.addr,t)}function n_(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Rd,r[a])}function i_(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pd,r[a])}function s_(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ld,r[a])}function r_(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Id,r[a])}function a_(i){switch(i){case 5126:return Hv;case 35664:return Vv;case 35665:return Gv;case 35666:return Wv;case 35674:return qv;case 35675:return Xv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return $v;case 35668:case 35672:return Jv;case 35669:case 35673:return Kv;case 5125:return jv;case 36294:return Qv;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zv(e.type)}},ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a_(e.type)}},hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function kf(i,t){i.seq.push(t),i.map[t.id]=t}function o_(i,t,e){let n=i.name,s=n.length;for(dc.lastIndex=0;;){let r=dc.exec(n),a=dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kf(e,c===void 0?new lh(o,i,t):new ch(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new hh(o),kf(e,f)),e=f}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);o_(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var l_=37297,c_=0;function h_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hf=new se;function u_(i){pe._getMatrix(Hf,pe.workingColorSpace,i);let t=`mat3( ${Hf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case $o:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+h_(i.getShaderSource(t),a)}else return s}function f_(i,t){let e=u_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function d_(i,t){let e;switch(t){case Bm:e="Linear";break;case km:e="Reinhard";break;case zm:e="Cineon";break;case Hm:e="ACESFilmic";break;case Gm:e="AgX";break;case Wm:e="Neutral";break;case Vm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var so=new N;function p_(){pe.getLuminanceCoefficients(so);let i=so.x.toFixed(4),t=so.y.toFixed(4),e=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function g_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Yr(i){return i!==""}function Gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(v_,y_)}var __=new Map;function y_(i,t){let e=ne[t];if(e===void 0){let n=__.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uh(e)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(M_,b_)}function b_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function S_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_m?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function w_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rr:case ar:t="ENVMAP_TYPE_CUBE";break;case Zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function T_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ud:t="ENVMAP_BLENDING_MULTIPLY";break;case Fm:t="ENVMAP_BLENDING_MIX";break;case Om:t="ENVMAP_BLENDING_ADD";break}return t}function A_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function C_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=S_(e),c=w_(e),u=E_(e),f=T_(e),h=A_(e),d=m_(e),m=g_(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(g=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?ne.tonemapping_pars_fragment:"",e.toneMapping!==es?d_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,f_("linearToOutputTexel",e.outputColorSpace),p_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),a=uh(a),a=Gf(a,e),a=Wf(a,e),o=uh(o),o=Gf(o,e),o=Wf(o,e),a=qf(a),o=qf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+a,_=y+p+o,T=zf(s,s.VERTEX_SHADER,v),E=zf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(T).trim(),D=s.getShaderInfoLog(E).trim(),X=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,E);else{let $=Vf(s,T,"vertex"),V=Vf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+$+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||D==="")&&(B=!1);B&&(P.diagnostics={runnable:X,programLog:H,vertexShader:{log:z,prefix:g},fragmentShader:{log:D,prefix:p}})}s.deleteShader(T),s.deleteShader(E),I=new ir(s,x),S=x_(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,l_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var R_=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dh(t),e.set(t,n)),n}},dh=class{constructor(t){this.id=R_++,this.code=t,this.usedTimes=0}};function I_(i,t,e,n,s,r,a){let o=new na,l=new fh,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,P,H,z){let D=H.fog,X=z.geometry,B=S.isMeshStandardMaterial?H.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),V=$&&$.mapping===Zo?$.image.height:null,lt=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let nt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_t=nt!==void 0?nt.length:0,Gt=0;X.morphAttributes.position!==void 0&&(Gt=1),X.morphAttributes.normal!==void 0&&(Gt=2),X.morphAttributes.color!==void 0&&(Gt=3);let ce,j,ft,Mt;if(lt){let Vt=vi[lt];ce=Vt.vertexShader,j=Vt.fragmentShader}else ce=S.vertexShader,j=S.fragmentShader,l.update(S),ft=l.getVertexShaderID(S),Mt=l.getFragmentShaderID(S);let mt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Yt=z.isInstancedMesh===!0,kt=z.isBatchedMesh===!0,oe=!!S.map,it=!!S.matcap,dt=!!$,L=!!S.aoMap,Bt=!!S.lightMap,ht=!!S.bumpMap,Pt=!!S.normalMap,xt=!!S.displacementMap,Ht=!!S.emissiveMap,Et=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,W=S.clearcoat>0,et=S.dispersion>0,st=S.iridescence>0,K=S.sheen>0,Ut=S.transmission>0,St=b&&!!S.anisotropyMap,Ct=W&&!!S.clearcoatMap,le=W&&!!S.clearcoatNormalMap,ct=W&&!!S.clearcoatRoughnessMap,Tt=st&&!!S.iridescenceMap,Jt=st&&!!S.iridescenceThicknessMap,Kt=K&&!!S.sheenColorMap,Rt=K&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,Qt=!!S.specularColorMap,_e=!!S.specularIntensityMap,k=Ut&&!!S.transmissionMap,gt=Ut&&!!S.thicknessMap,J=!!S.gradientMap,rt=!!S.alphaMap,at=S.alphaTest>0,vt=!!S.alphaHash,It=!!S.extensions,Ne=es;S.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let Te={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:ce,fragmentShader:j,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:Mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:kt,batchingColor:kt&&z._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&z.instanceColor!==null,instancingMorph:Yt&&z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:xr,alphaToCoverage:!!S.alphaToCoverage,map:oe,matcap:it,envMap:dt,envMapMode:dt&&$.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:Bt,bumpMap:ht,normalMap:Pt,displacementMap:h&&xt,emissiveMap:Ht,normalMapObjectSpace:Pt&&S.normalMapType===Zm,normalMapTangentSpace:Pt&&S.normalMapType===Sd,metalnessMap:Et,roughnessMap:C,anisotropy:b,anisotropyMap:St,clearcoat:W,clearcoatMap:Ct,clearcoatNormalMap:le,clearcoatRoughnessMap:ct,dispersion:et,iridescence:st,iridescenceMap:Tt,iridescenceThicknessMap:Jt,sheen:K,sheenColorMap:Kt,sheenRoughnessMap:Rt,specularMap:Wt,specularColorMap:Qt,specularIntensityMap:_e,transmission:Ut,transmissionMap:k,thicknessMap:gt,gradientMap:J,opaque:S.transparent===!1&&S.blending===tr&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:at,alphaHash:vt,combine:S.combine,mapUv:oe&&x(S.map.channel),aoMapUv:L&&x(S.aoMap.channel),lightMapUv:Bt&&x(S.lightMap.channel),bumpMapUv:ht&&x(S.bumpMap.channel),normalMapUv:Pt&&x(S.normalMap.channel),displacementMapUv:xt&&x(S.displacementMap.channel),emissiveMapUv:Ht&&x(S.emissiveMap.channel),metalnessMapUv:Et&&x(S.metalnessMap.channel),roughnessMapUv:C&&x(S.roughnessMap.channel),anisotropyMapUv:St&&x(S.anisotropyMap.channel),clearcoatMapUv:Ct&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(S.sheenRoughnessMap.channel),specularMapUv:Wt&&x(S.specularMap.channel),specularColorMapUv:Qt&&x(S.specularColorMap.channel),specularIntensityMapUv:_e&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:gt&&x(S.thicknessMap.channel),alphaMapUv:rt&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Pt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(oe||rt),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Dt,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:oe&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ht&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===Ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===$e,flipSided:S.side===Nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let M=m[S.type],P;if(M){let H=vi[M];P=y0.clone(H.uniforms)}else P=S.uniforms;return P}function T(S,M){let P;for(let H=0,z=u.length;H<z;H++){let D=u[H];if(D.cacheKey===M){P=D,++P.usedTimes;break}}return P===void 0&&(P=new C_(i,M,S,r),u.push(P)),P}function E(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:I}}function P_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function L_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,h,d,m,x,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function o(f,h,d,m,x,g){let p=a(f,h,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,h,d,m,x,g){let p=a(f,h,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,h){e.length>1&&e.sort(f||L_),n.length>1&&n.sort(h||Yf),s.length>1&&s.sort(h||Yf)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function D_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Zf,i.set(n,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function U_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ae};break;case"SpotLight":e={position:new N,direction:new N,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function N_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F_=0;function O_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B_(i){let t=new U_,e=N_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Ce,a=new Ce;function o(c){let u=0,f=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,T=0,E=0,A=0;c.sort(O_);for(let S=0,M=c.length;S<M;S++){let P=c[S],H=P.color,z=P.intensity,D=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=H.r*z,f+=H.g*z,h+=H.b*z;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],z);A++}else if(P.isDirectionalLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,V=e.get(P);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=B,d++}else if(P.isSpotLight){let B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(H).multiplyScalar(z),B.distance=D,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[x]=B;let $=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,$.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=$.matrix,P.castShadow){let V=e.get(P);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=X,_++}x++}else if(P.isRectAreaLight){let B=t.get(P);B.color.copy(H).multiplyScalar(z),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=B,g++}else if(P.isPointLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let $=P.shadow,V=e.get(P);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=P.shadow.matrix,v++}n.point[m]=B,m++}else if(P.isHemisphereLight){let B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(z),B.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=d,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=A,n.version=F_++)}function l(c,u){let f=0,h=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function $f(i){let t=new B_(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function k_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $f(i),t.set(s,[o])):r>=a.length?(o=new $f(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ph=class extends ss{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mh=class extends ss{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`;function V_(i,t,e){let n=new ia,s=new ot,r=new ot,a=new xe,o=new ph({depthPacking:Ym}),l=new mh,c={},u=e.maxTextureSize,f={[ns]:Nn,[Nn]:ns,[$e]:$e},h=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:z_,fragmentShader:H_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ue;m.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hd;let p=this.type;this.render=function(E,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ts),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=p!==Pi&&this.type===Pi,D=p===Pi&&this.type!==Pi;for(let X=0,B=E.length;X<B;X++){let $=E[X],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let lt=V.getFrameExtents();if(s.multiply(lt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/lt.x),s.x=r.x*lt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/lt.y),s.y=r.y*lt.y,V.mapSize.y=r.y)),V.map===null||z===!0||D===!0){let _t=this.type!==Pi?{minFilter:Wn,magFilter:Wn}:{};V.map!==null&&V.map.dispose(),V.map=new Xn(s.x,s.y,_t),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let nt=V.getViewportCount();for(let _t=0;_t<nt;_t++){let Gt=V.getViewport(_t);a.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),H.viewport(a),V.updateMatrices($,_t),n=V.getFrustum(),_(A,I,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Pi&&y(V,I),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,P)};function y(E,A){let I=t.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xn(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,I,h,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,I,d,x,null)}function v(E,A,I,S){let M=null,P=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=M.uuid,z=A.uuid,D=c[H];D===void 0&&(D={},c[H]=D);let X=D[z];X===void 0&&(X=M.clone(),D[z]=X,A.addEventListener("dispose",T)),M=X}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Pi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=i.properties.get(M);H.light=I}return M}function _(E,A,I,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Pi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let z=t.update(E),D=E.material;if(Array.isArray(D)){let X=z.groups;for(let B=0,$=X.length;B<$;B++){let V=X[B],lt=D[V.materialIndex];if(lt&&lt.visible){let nt=v(E,lt,S,M);E.onBeforeShadow(i,E,A,I,z,nt,V),i.renderBufferDirect(I,null,z,nt,E,V),E.onAfterShadow(i,E,A,I,z,nt,V)}}}else if(D.visible){let X=v(E,D,S,M);E.onBeforeShadow(i,E,A,I,z,X,null),i.renderBufferDirect(I,null,z,X,E,null),E.onAfterShadow(i,E,A,I,z,X,null)}}let H=E.children;for(let z=0,D=H.length;z<D;z++)_(H[z],A,I,S,M)}function T(E){E.target.removeEventListener("dispose",T);for(let I in c){let S=c[I],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var G_={[Mc]:bc,[Sc]:Tc,[wc]:Ac,[sr]:Ec,[bc]:Mc,[Tc]:Sc,[Ac]:wc,[Ec]:sr};function W_(i,t){function e(){let k=!1,gt=new xe,J=null,rt=new xe(0,0,0,0);return{setMask:function(at){J!==at&&!k&&(i.colorMask(at,at,at,at),J=at)},setLocked:function(at){k=at},setClear:function(at,vt,It,Ne,Te){Te===!0&&(at*=Ne,vt*=Ne,It*=Ne),gt.set(at,vt,It,Ne),rt.equals(gt)===!1&&(i.clearColor(at,vt,It,Ne),rt.copy(gt))},reset:function(){k=!1,J=null,rt.set(-1,0,0,0)}}}function n(){let k=!1,gt=!1,J=null,rt=null,at=null;return{setReversed:function(vt){if(gt!==vt){let It=t.get("EXT_clip_control");gt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);let Ne=at;at=null,this.setClear(Ne)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?mt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(vt){J!==vt&&!k&&(i.depthMask(vt),J=vt)},setFunc:function(vt){if(gt&&(vt=G_[vt]),rt!==vt){switch(vt){case Mc:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case wc:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=vt}},setLocked:function(vt){k=vt},setClear:function(vt){at!==vt&&(gt&&(vt=1-vt),i.clearDepth(vt),at=vt)},reset:function(){k=!1,J=null,rt=null,at=null,gt=!1}}}function s(){let k=!1,gt=null,J=null,rt=null,at=null,vt=null,It=null,Ne=null,Te=null;return{setTest:function(Vt){k||(Vt?mt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Vt){gt!==Vt&&!k&&(i.stencilMask(Vt),gt=Vt)},setFunc:function(Vt,zn,xn){(J!==Vt||rt!==zn||at!==xn)&&(i.stencilFunc(Vt,zn,xn),J=Vt,rt=zn,at=xn)},setOp:function(Vt,zn,xn){(vt!==Vt||It!==zn||Ne!==xn)&&(i.stencilOp(Vt,zn,xn),vt=Vt,It=zn,Ne=xn)},setLocked:function(Vt){k=Vt},setClear:function(Vt){Te!==Vt&&(i.clearStencil(Vt),Te=Vt)},reset:function(){k=!1,gt=null,J=null,rt=null,at=null,vt=null,It=null,Ne=null,Te=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,T=null,E=null,A=new ae(0,0,0),I=0,S=!1,M=null,P=null,H=null,z=null,D=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=$>=2);let lt=null,nt={},_t=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),ce=new xe().fromArray(_t),j=new xe().fromArray(Gt);function ft(k,gt,J,rt){let at=new Uint8Array(4),vt=i.createTexture();i.bindTexture(k,vt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<J;It++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(gt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return vt}let Mt={};Mt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(sr),ht(!1),Pt(Ku),mt(i.CULL_FACE),L(ts);function mt(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Dt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Yt(k,gt){return f[k]!==gt?(i.bindFramebuffer(k,gt),f[k]=gt,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function kt(k,gt){let J=d,rt=!1;if(k){J=h.get(gt),J===void 0&&(J=[],h.set(gt,J));let at=k.textures;if(J.length!==at.length||J[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,It=at.length;vt<It;vt++)J[vt]=i.COLOR_ATTACHMENT0+vt;J.length=at.length,rt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,rt=!0);rt&&i.drawBuffers(J)}function oe(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let it={[ps]:i.FUNC_ADD,[ym]:i.FUNC_SUBTRACT,[Mm]:i.FUNC_REVERSE_SUBTRACT};it[bm]=i.MIN,it[Sm]=i.MAX;let dt={[wm]:i.ZERO,[Es]:i.ONE,[Em]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Pm]:i.SRC_ALPHA_SATURATE,[Rm]:i.DST_COLOR,[Am]:i.DST_ALPHA,[Tm]:i.ONE_MINUS_SRC_COLOR,[Fi]:i.ONE_MINUS_SRC_ALPHA,[Im]:i.ONE_MINUS_DST_COLOR,[Cm]:i.ONE_MINUS_DST_ALPHA,[Lm]:i.CONSTANT_COLOR,[Dm]:i.ONE_MINUS_CONSTANT_COLOR,[Um]:i.CONSTANT_ALPHA,[Nm]:i.ONE_MINUS_CONSTANT_ALPHA};function L(k,gt,J,rt,at,vt,It,Ne,Te,Vt){if(k===ts){x===!0&&(Dt(i.BLEND),x=!1);return}if(x===!1&&(mt(i.BLEND),x=!0),k!==ws){if(k!==g||Vt!==S){if((p!==ps||_!==ps)&&(i.blendEquation(i.FUNC_ADD),p=ps,_=ps),Vt)switch(k){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xo:i.blendFunc(i.ONE,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,v=null,T=null,E=null,A.set(0,0,0),I=0,g=k,S=Vt}return}at=at||gt,vt=vt||J,It=It||rt,(gt!==p||at!==_)&&(i.blendEquationSeparate(it[gt],it[at]),p=gt,_=at),(J!==y||rt!==v||vt!==T||It!==E)&&(i.blendFuncSeparate(dt[J],dt[rt],dt[vt],dt[It]),y=J,v=rt,T=vt,E=It),(Ne.equals(A)===!1||Te!==I)&&(i.blendColor(Ne.r,Ne.g,Ne.b,Te),A.copy(Ne),I=Te),g=k,S=!1}function Bt(k,gt){k.side===$e?Dt(i.CULL_FACE):mt(i.CULL_FACE);let J=k.side===Nn;gt&&(J=!J),ht(J),k.blending===tr&&k.transparent===!1?L(ts):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let rt=k.stencilWrite;o.setTest(rt),rt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ht(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function Pt(k){k!==xm?(mt(i.CULL_FACE),k!==P&&(k===Ku?i.cullFace(i.BACK):k===vm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),P=k}function xt(k){k!==H&&(B&&i.lineWidth(k),H=k)}function Ht(k,gt,J){k?(mt(i.POLYGON_OFFSET_FILL),(z!==gt||D!==J)&&(i.polygonOffset(gt,J),z=gt,D=J)):Dt(i.POLYGON_OFFSET_FILL)}function Et(k){k?mt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function C(k){k===void 0&&(k=i.TEXTURE0+X-1),lt!==k&&(i.activeTexture(k),lt=k)}function b(k,gt,J){J===void 0&&(lt===null?J=i.TEXTURE0+X-1:J=lt);let rt=nt[J];rt===void 0&&(rt={type:void 0,texture:void 0},nt[J]=rt),(rt.type!==k||rt.texture!==gt)&&(lt!==J&&(i.activeTexture(J),lt=J),i.bindTexture(k,gt||Mt[k]),rt.type=k,rt.texture=gt)}function W(){let k=nt[lt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(k){ce.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ce.copy(k))}function Rt(k){j.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function Wt(k,gt){let J=c.get(gt);J===void 0&&(J=new WeakMap,c.set(gt,J));let rt=J.get(k);rt===void 0&&(rt=i.getUniformBlockIndex(gt,k.name),J.set(k,rt))}function Qt(k,gt){let rt=c.get(gt).get(k);l.get(gt)!==rt&&(i.uniformBlockBinding(gt,rt,k.__bindingPointIndex),l.set(gt,rt))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},lt=null,nt={},f={},h=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,T=null,E=null,A=new ae(0,0,0),I=0,S=!1,M=null,P=null,H=null,z=null,D=null,ce.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Dt,bindFramebuffer:Yt,drawBuffers:kt,useProgram:oe,setBlending:L,setMaterial:Bt,setFlipSided:ht,setCullFace:Pt,setLineWidth:xt,setPolygonOffset:Ht,setScissorTest:Et,activeTexture:C,bindTexture:b,unbindTexture:W,compressedTexImage2D:et,compressedTexImage3D:st,texImage2D:Tt,texImage3D:Jt,updateUBOMapping:Wt,uniformBlockBinding:Qt,texStorage2D:le,texStorage3D:ct,texSubImage2D:K,texSubImage3D:Ut,compressedTexSubImage2D:St,compressedTexSubImage3D:Ct,scissor:Kt,viewport:Rt,reset:_e}}function Jf(i,t,e,n){let s=q_(n);switch(e){case gd:return i*t;case vd:return i*t;case _d:return i*t*2;case yd:return i*t/s.components*s.byteLength;case Wh:return i*t/s.components*s.byteLength;case Md:return i*t*2/s.components*s.byteLength;case qh:return i*t*2/s.components*s.byteLength;case xd:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case Xh:return i*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Rc:case Pc:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case go:case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bd:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qc:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function q_(i){switch(i){case qn:case dd:return{byteLength:1,components:1};case ta:case pd:case Bi:return{byteLength:2,components:1};case Vh:case Gh:return{byteLength:2,components:4};case vs:case Hh:case Di:return{byteLength:4,components:1};case md:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function X_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return d?new OffscreenCanvas(C,b):yo("canvas")}function x(C,b,W){let et=1,st=Et(C);if((st.width>W||st.height>W)&&(et=W/Math.max(st.width,st.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(et*st.width),Ut=Math.floor(et*st.height);f===void 0&&(f=m(K,Ut));let St=b?m(K,Ut):f;return St.width=K,St.height=Ut,St.getContext("2d").drawImage(C,0,0,K,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+K+"x"+Ut+")."),St}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,W,et,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=b;if(b===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),b===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),b===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){let Ut=st?$o:pe.getTransfer(et);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=Ut===Ae?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(C,b){let W;return C?b===null||b===vs||b===or?W=i.DEPTH24_STENCIL8:b===Di?W=i.DEPTH32F_STENCIL8:b===ta&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vs||b===or?W=i.DEPTH_COMPONENT24:b===Di?W=i.DEPTH_COMPONENT32F:b===ta&&(W=i.DEPTH_COMPONENT16),W}function T(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Wn&&C.minFilter!==hn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){let b=C.target;b.removeEventListener("dispose",E),I(b),b.isVideoTexture&&u.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),M(b)}function I(C){let b=n.get(C);if(b.__webglInit===void 0)return;let W=C.source,et=h.get(W);if(et){let st=et[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(C),Object.keys(et).length===0&&h.delete(W)}n.remove(C)}function S(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let W=C.source,et=h.get(W);delete et[b.__cacheKey],a.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let st=0;st<b.__webglFramebuffer[et].length;st++)i.deleteFramebuffer(b.__webglFramebuffer[et][st]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=C.textures;for(let et=0,st=W.length;et<st;et++){let K=n.get(W[et]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(W[et])}n.remove(C)}let P=0;function H(){P=0}function z(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function D(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function X(C,b){let W=n.get(C);if(C.isVideoTexture&&xt(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,C,b);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function B(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){j(W,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function $(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){j(W,C,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function V(C,b){let W=n.get(C);if(C.version>0&&W.__version!==C.version){ft(W,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let lt={[_i]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},nt={[Wn]:i.NEAREST,[qm]:i.NEAREST_MIPMAP_NEAREST,[Ba]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Bl]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},_t={[$m]:i.NEVER,[e0]:i.ALWAYS,[Jm]:i.LESS,[wd]:i.LEQUAL,[Km]:i.EQUAL,[t0]:i.GEQUAL,[jm]:i.GREATER,[Qm]:i.NOTEQUAL};function Gt(C,b){if(b.type===Di&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===hn||b.magFilter===Bl||b.magFilter===Ba||b.magFilter===li||b.minFilter===hn||b.minFilter===Bl||b.minFilter===Ba||b.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,lt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,nt[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,nt[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wn||b.minFilter!==Ba&&b.minFilter!==li||b.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ce(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E));let et=b.source,st=h.get(et);st===void 0&&(st={},h.set(et,st));let K=D(b);if(K!==C.__cacheKey){st[K]===void 0&&(st[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),st[K].usedTimes++;let Ut=st[C.__cacheKey];Ut!==void 0&&(st[C.__cacheKey].usedTimes--,Ut.usedTimes===0&&S(b)),C.__cacheKey=K,C.__webglTexture=st[K].texture}return W}function j(C,b,W){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);let st=ce(C,b),K=b.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+W);let Ut=n.get(K);if(K.version!==Ut.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let St=pe.getPrimaries(pe.workingColorSpace),Ct=b.colorSpace===Qi?null:pe.getPrimaries(b.colorSpace),le=b.colorSpace===Qi||St===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ct=x(b.image,!1,s.maxTextureSize);ct=Ht(b,ct);let Tt=r.convert(b.format,b.colorSpace),Jt=r.convert(b.type),Kt=v(b.internalFormat,Tt,Jt,b.colorSpace,b.isVideoTexture);Gt(et,b);let Rt,Wt=b.mipmaps,Qt=b.isVideoTexture!==!0,_e=Ut.__version===void 0||st===!0,k=K.dataReady,gt=T(b,ct);if(b.isDepthTexture)Kt=_(b.format===lr,b.type),_e&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Kt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Kt,ct.width,ct.height,0,Tt,Jt,null));else if(b.isDataTexture)if(Wt.length>0){Qt&&_e&&e.texStorage2D(i.TEXTURE_2D,gt,Kt,Wt[0].width,Wt[0].height);for(let J=0,rt=Wt.length;J<rt;J++)Rt=Wt[J],Qt?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Tt,Jt,Rt.data):e.texImage2D(i.TEXTURE_2D,J,Kt,Rt.width,Rt.height,0,Tt,Jt,Rt.data);b.generateMipmaps=!1}else Qt?(_e&&e.texStorage2D(i.TEXTURE_2D,gt,Kt,ct.width,ct.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Tt,Jt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,ct.width,ct.height,0,Tt,Jt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Qt&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Kt,Wt[0].width,Wt[0].height,ct.depth);for(let J=0,rt=Wt.length;J<rt;J++)if(Rt=Wt[J],b.format!==Rn)if(Tt!==null)if(Qt){if(k)if(b.layerUpdates.size>0){let at=Jf(Rt.width,Rt.height,b.format,b.type);for(let vt of b.layerUpdates){let It=Rt.data.subarray(vt*at/Rt.data.BYTES_PER_ELEMENT,(vt+1)*at/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,vt,Rt.width,Rt.height,1,Tt,It)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,ct.depth,Tt,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Kt,Rt.width,Rt.height,ct.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,ct.depth,Tt,Jt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Kt,Rt.width,Rt.height,ct.depth,0,Tt,Jt,Rt.data)}else{Qt&&_e&&e.texStorage2D(i.TEXTURE_2D,gt,Kt,Wt[0].width,Wt[0].height);for(let J=0,rt=Wt.length;J<rt;J++)Rt=Wt[J],b.format!==Rn?Tt!==null?Qt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Tt,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Kt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Tt,Jt,Rt.data):e.texImage2D(i.TEXTURE_2D,J,Kt,Rt.width,Rt.height,0,Tt,Jt,Rt.data)}else if(b.isDataArrayTexture)if(Qt){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Kt,ct.width,ct.height,ct.depth),k)if(b.layerUpdates.size>0){let J=Jf(ct.width,ct.height,b.format,b.type);for(let rt of b.layerUpdates){let at=ct.data.subarray(rt*J/ct.data.BYTES_PER_ELEMENT,(rt+1)*J/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ct.width,ct.height,1,Tt,Jt,at)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Jt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,ct.width,ct.height,ct.depth,0,Tt,Jt,ct.data);else if(b.isData3DTexture)Qt?(_e&&e.texStorage3D(i.TEXTURE_3D,gt,Kt,ct.width,ct.height,ct.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Jt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,ct.width,ct.height,ct.depth,0,Tt,Jt,ct.data);else if(b.isFramebufferTexture){if(_e)if(Qt)e.texStorage2D(i.TEXTURE_2D,gt,Kt,ct.width,ct.height);else{let J=ct.width,rt=ct.height;for(let at=0;at<gt;at++)e.texImage2D(i.TEXTURE_2D,at,Kt,J,rt,0,Tt,Jt,null),J>>=1,rt>>=1}}else if(Wt.length>0){if(Qt&&_e){let J=Et(Wt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Kt,J.width,J.height)}for(let J=0,rt=Wt.length;J<rt;J++)Rt=Wt[J],Qt?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Tt,Jt,Rt):e.texImage2D(i.TEXTURE_2D,J,Kt,Tt,Jt,Rt);b.generateMipmaps=!1}else if(Qt){if(_e){let J=Et(ct);e.texStorage2D(i.TEXTURE_2D,gt,Kt,J.width,J.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Jt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Tt,Jt,ct);g(b)&&p(et),Ut.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ft(C,b,W){if(b.image.length!==6)return;let et=ce(C,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let K=n.get(st);if(st.version!==K.__version||et===!0){e.activeTexture(i.TEXTURE0+W);let Ut=pe.getPrimaries(pe.workingColorSpace),St=b.colorSpace===Qi?null:pe.getPrimaries(b.colorSpace),Ct=b.colorSpace===Qi||Ut===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let le=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let rt=0;rt<6;rt++)!le&&!ct?Tt[rt]=x(b.image[rt],!0,s.maxCubemapSize):Tt[rt]=ct?b.image[rt].image:b.image[rt],Tt[rt]=Ht(b,Tt[rt]);let Jt=Tt[0],Kt=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),Wt=v(b.internalFormat,Kt,Rt,b.colorSpace),Qt=b.isVideoTexture!==!0,_e=K.__version===void 0||et===!0,k=st.dataReady,gt=T(b,Jt);Gt(i.TEXTURE_CUBE_MAP,b);let J;if(le){Qt&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Wt,Jt.width,Jt.height);for(let rt=0;rt<6;rt++){J=Tt[rt].mipmaps;for(let at=0;at<J.length;at++){let vt=J[at];b.format!==Rn?Kt!==null?Qt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at,0,0,vt.width,vt.height,Kt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at,Wt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at,0,0,vt.width,vt.height,Kt,Rt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at,Wt,vt.width,vt.height,0,Kt,Rt,vt.data)}}}else{if(J=b.mipmaps,Qt&&_e){J.length>0&&gt++;let rt=Et(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Wt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ct){Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Tt[rt].width,Tt[rt].height,Kt,Rt,Tt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Wt,Tt[rt].width,Tt[rt].height,0,Kt,Rt,Tt[rt].data);for(let at=0;at<J.length;at++){let It=J[at].image[rt].image;Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at+1,0,0,It.width,It.height,Kt,Rt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at+1,Wt,It.width,It.height,0,Kt,Rt,It.data)}}else{Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Kt,Rt,Tt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Wt,Kt,Rt,Tt[rt]);for(let at=0;at<J.length;at++){let vt=J[at];Qt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at+1,0,0,Kt,Rt,vt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at+1,Wt,Kt,Rt,vt.image[rt])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=st.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Mt(C,b,W,et,st,K){let Ut=r.convert(W.format,W.colorSpace),St=r.convert(W.type),Ct=v(W.internalFormat,Ut,St,W.colorSpace),le=n.get(b),ct=n.get(W);if(ct.__renderTarget=b,!le.__hasExternalTextures){let Tt=Math.max(1,b.width>>K),Jt=Math.max(1,b.height>>K);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,K,Ct,Tt,Jt,b.depth,0,Ut,St,null):e.texImage2D(st,K,Ct,Tt,Jt,0,Ut,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,st,ct.__webglTexture,0,ht(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,st,ct.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let et=b.depthTexture,st=et&&et.isDepthTexture?et.type:null,K=_(b.stencilBuffer,st),Ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=ht(b);Pt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,K,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,C)}else{let et=b.textures;for(let st=0;st<et.length;st++){let K=et[st],Ut=r.convert(K.format,K.colorSpace),St=r.convert(K.type),Ct=v(K.internalFormat,Ut,St,K.colorSpace),le=ht(b);W&&Pt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Ct,b.width,b.height):Pt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(b.depthTexture);et.__renderTarget=b,(!et.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let st=et.__webglTexture,K=ht(b);if(b.depthTexture.format===er)Pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(b.depthTexture.format===lr)Pt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Yt(C){let b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){let st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",st)};et.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=et}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,C)}else if(W){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),mt(b.__webglDepthbuffer[et],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),mt(b.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(C,b,W){let et=n.get(C);b!==void 0&&Mt(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Yt(C)}function oe(C){let b=C.texture,W=n.get(C),et=n.get(b);C.addEventListener("dispose",A);let st=C.textures,K=C.isWebGLCubeRenderTarget===!0,Ut=st.length>1;if(Ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,a.memory.textures++),K){W.__webglFramebuffer=[];for(let St=0;St<6;St++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[St]=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)W.__webglFramebuffer[St][Ct]=i.createFramebuffer()}else W.__webglFramebuffer[St]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let St=0;St<b.mipmaps.length;St++)W.__webglFramebuffer[St]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let St=0,Ct=st.length;St<Ct;St++){let le=n.get(st[St]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Pt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let St=0;St<st.length;St++){let Ct=st[St];W.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[St]);let le=r.convert(Ct.format,Ct.colorSpace),ct=r.convert(Ct.type),Tt=v(Ct.internalFormat,le,ct,Ct.colorSpace,C.isXRRenderTarget===!0),Jt=ht(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,W.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,b);for(let St=0;St<6;St++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)Mt(W.__webglFramebuffer[St][Ct],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ct);else Mt(W.__webglFramebuffer[St],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let St=0,Ct=st.length;St<Ct;St++){let le=st[St],ct=n.get(le);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),Gt(i.TEXTURE_2D,le),Mt(W.__webglFramebuffer,C,le,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),g(le)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,et.__webglTexture),Gt(St,b),b.mipmaps&&b.mipmaps.length>0)for(let Ct=0;Ct<b.mipmaps.length;Ct++)Mt(W.__webglFramebuffer[Ct],C,b,i.COLOR_ATTACHMENT0,St,Ct);else Mt(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,St,0);g(b)&&p(St),e.unbindTexture()}C.depthBuffer&&Yt(C)}function it(C){let b=C.textures;for(let W=0,et=b.length;W<et;W++){let st=b[W];if(g(st)){let K=y(C),Ut=n.get(st).__webglTexture;e.bindTexture(K,Ut),p(K),e.unbindTexture()}}}let dt=[],L=[];function Bt(C){if(C.samples>0){if(Pt(C)===!1){let b=C.textures,W=C.width,et=C.height,st=i.COLOR_BUFFER_BIT,K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(C),St=b.length>1;if(St)for(let Ct=0;Ct<b.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ct=0;Ct<b.length;Ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let le=n.get(b[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,W,et,0,0,W,et,st,i.NEAREST),l===!0&&(dt.length=0,L.length=0,dt.push(i.COLOR_ATTACHMENT0+Ct),C.depthBuffer&&C.resolveDepthBuffer===!1&&(dt.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Ct=0;Ct<b.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let le=n.get(b[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ht(C){return Math.min(s.maxSamples,C.samples)}function Pt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(C){let b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function Ht(C,b){let W=C.colorSpace,et=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==xr&&W!==Qi&&(pe.getTransfer(W)===Ae?(et!==Rn||st!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function Et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=kt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Pt}function Y_(i,t){function e(n,s=Qi){let r,a=pe.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Vh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return i.BYTE;if(n===pd)return i.SHORT;if(n===ta)return i.UNSIGNED_SHORT;if(n===Hh)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===Bi)return i.HALF_FLOAT;if(n===gd)return i.ALPHA;if(n===xd)return i.RGB;if(n===Rn)return i.RGBA;if(n===vd)return i.LUMINANCE;if(n===_d)return i.LUMINANCE_ALPHA;if(n===er)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===yd)return i.RED;if(n===Wh)return i.RED_INTEGER;if(n===Md)return i.RG;if(n===qh)return i.RG_INTEGER;if(n===Xh)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Ic||n===Pc||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Uc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fc||n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===Zc||n===$c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===Jc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bd||n===jc||n===Qc||n===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gh=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},De=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z_={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Z_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:$_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends is{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,x=new xh,g=e.getContextAttributes(),p=null,y=null,v=[],_=[],T=new ot,E=null,A=new bn;A.viewport=new xe;let I=new bn;I.viewport=new xe;let S=[A,I],M=new gh,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ft=v[j];return ft===void 0&&(ft=new Zr,v[j]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(j){let ft=v[j];return ft===void 0&&(ft=new Zr,v[j]=ft),ft.getGripSpace()},this.getHand=function(j){let ft=v[j];return ft===void 0&&(ft=new Zr,v[j]=ft),ft.getHandSpace()};function z(j){let ft=_.indexOf(j.inputSource);if(ft===-1)return;let Mt=v[ft];Mt!==void 0&&(Mt.update(j.inputSource,j.frame,c||a),Mt.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",X);for(let j=0;j<v.length;j++){let ft=_[j];ft!==null&&(_[j]=null,v[j].disconnect(ft))}P=null,H=null,x.reset(),t.setRenderTarget(p),d=null,h=null,f=null,s=null,y=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let ft={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ft=null,Mt=null,mt=null;g.depth&&(mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=g.stencil?lr:er,Mt=g.stencil?or:vs);let Dt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(Dt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Xn(h.textureWidth,h.textureHeight,{format:Rn,type:qn,depthTexture:new Co(h.textureWidth,h.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(j){for(let ft=0;ft<j.removed.length;ft++){let Mt=j.removed[ft],mt=_.indexOf(Mt);mt>=0&&(_[mt]=null,v[mt].disconnect(Mt))}for(let ft=0;ft<j.added.length;ft++){let Mt=j.added[ft],mt=_.indexOf(Mt);if(mt===-1){for(let Yt=0;Yt<v.length;Yt++)if(Yt>=_.length){_.push(Mt),mt=Yt;break}else if(_[Yt]===null){_[Yt]=Mt,mt=Yt;break}if(mt===-1)break}let Dt=v[mt];Dt&&Dt.connect(Mt)}}let B=new N,$=new N;function V(j,ft,Mt){B.setFromMatrixPosition(ft.matrixWorld),$.setFromMatrixPosition(Mt.matrixWorld);let mt=B.distanceTo($),Dt=ft.projectionMatrix.elements,Yt=Mt.projectionMatrix.elements,kt=Dt[14]/(Dt[10]-1),oe=Dt[14]/(Dt[10]+1),it=(Dt[9]+1)/Dt[5],dt=(Dt[9]-1)/Dt[5],L=(Dt[8]-1)/Dt[0],Bt=(Yt[8]+1)/Yt[0],ht=kt*L,Pt=kt*Bt,xt=mt/(-L+Bt),Ht=xt*-L;if(ft.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ht),j.translateZ(xt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Dt[10]===-1)j.projectionMatrix.copy(ft.projectionMatrix),j.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{let Et=kt+xt,C=oe+xt,b=ht-Ht,W=Pt+(mt-Ht),et=it*oe/C*Et,st=dt*oe/C*Et;j.projectionMatrix.makePerspective(b,W,et,st,Et,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function lt(j,ft){ft===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ft.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ft=j.near,Mt=j.far;x.texture!==null&&(x.depthNear>0&&(ft=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),M.near=I.near=A.near=ft,M.far=I.far=A.far=Mt,(P!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,H=M.far),A.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,M.layers.mask=A.layers.mask|I.layers.mask;let mt=j.parent,Dt=M.cameras;lt(M,mt);for(let Yt=0;Yt<Dt.length;Yt++)lt(Dt[Yt],mt);Dt.length===2?V(M,A,I):M.projectionMatrix.copy(A.projectionMatrix),nt(j,M,mt)};function nt(j,ft,Mt){Mt===null?j.matrix.copy(ft.matrixWorld):(j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ft.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ft.projectionMatrix),j.projectionMatrixInverse.copy(ft.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=nh*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let _t=null;function Gt(j,ft){if(u=ft.getViewerPose(c||a),m=ft,u!==null){let Mt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let mt=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,mt=!0);for(let Yt=0;Yt<Mt.length;Yt++){let kt=Mt[Yt],oe=null;if(d!==null)oe=d.getViewport(kt);else{let dt=f.getViewSubImage(h,kt);oe=dt.viewport,Yt===0&&(t.setRenderTargetTextures(y,dt.colorTexture,h.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(y))}let it=S[Yt];it===void 0&&(it=new bn,it.layers.enable(Yt),it.viewport=new xe,S[Yt]=it),it.matrix.fromArray(kt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(kt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(oe.x,oe.y,oe.width,oe.height),Yt===0&&(M.matrix.copy(it.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),mt===!0&&M.cameras.push(it)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Yt=f.getDepthInformation(Mt[0]);Yt&&Yt.isValid&&Yt.texture&&x.init(t,Yt,s.renderState)}}for(let Mt=0;Mt<v.length;Mt++){let mt=_[Mt],Dt=v[Mt];mt!==null&&Dt!==void 0&&Dt.update(mt,ft,c||a)}_t&&_t(j,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),m=null}let ce=new Cd;ce.setAnimationLoop(Gt),this.setAnimationLoop=function(j){_t=j},this.dispose=function(){}}},fs=new Qn,K_=new Ce;function j_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ad(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,fs.copy(_),fs.x*=-1,fs.y*=-1,fs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),g.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(fs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(m(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",g));let T=v.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(h(y),r[y.id]=E)}function u(y){let v=f();y.__bindingPointIndex=v;let _=i.createBuffer(),T=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let v=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=_.length;E<A;E++){let I=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,M=I.length;S<M;S++){let P=I[S];if(d(P,E,S,T)===!0){let H=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],D=0;for(let X=0;X<z.length;X++){let B=z[X],$=x(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,H+D,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,_,T){let E=y.value,A=v+"_"+_;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let I=T[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(y){let v=y.uniforms,_=0,T=16;for(let A=0,I=v.length;A<I;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,P=S.length;M<P;M++){let H=S[M],z=Array.isArray(H.value)?H.value:[H.value];for(let D=0,X=z.length;D<X;D++){let B=z[D],$=x(B),V=_%T,lt=V%$.boundary,nt=V+lt;_+=lt,nt!==0&&T-nt<$.storage&&(_+=T-nt),H.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=$.storage}}}let E=_%T;return E>0&&(_+=T-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ro=class{constructor(t={}){let{canvas:e=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=es,this.toneMappingExposure=1;let _=this,T=!1,E=0,A=0,I=null,S=-1,M=null,P=new xe,H=new xe,z=null,D=new ae(0),X=0,B=e.width,$=e.height,V=1,lt=null,nt=null,_t=new xe(0,0,B,$),Gt=new xe(0,0,B,$),ce=!1,j=new ia,ft=!1,Mt=!1,mt=new Ce,Dt=new Ce,Yt=new N,kt=new xe,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function dt(){return I===null?V:1}let L=n;function Bt(w,O){return e.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){let O="webgl2";if(L=Bt(O,w),L===null)throw Bt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ht,Pt,xt,Ht,Et,C,b,W,et,st,K,Ut,St,Ct,le,ct,Tt,Jt,Kt,Rt,Wt,Qt,_e,k;function gt(){ht=new mv(L),ht.init(),Qt=new Y_(L,ht),Pt=new cv(L,ht,t,Qt),xt=new W_(L,ht),Pt.reverseDepthBuffer&&h&&xt.buffers.depth.setReversed(!0),Ht=new vv(L),Et=new P_,C=new X_(L,ht,xt,Et,Pt,Qt,Ht),b=new uv(_),W=new pv(_),et=new E0(L),_e=new ov(L,et),st=new gv(L,et,Ht,_e),K=new yv(L,st,et,Ht),Kt=new _v(L,Pt,C),ct=new hv(Et),Ut=new I_(_,b,W,ht,Pt,_e,ct),St=new j_(_,Et),Ct=new D_,le=new k_(ht),Jt=new av(_,b,W,xt,K,d,l),Tt=new V_(_,K,Pt),k=new Q_(L,Ht,Pt,xt),Rt=new lv(L,ht,Ht),Wt=new xv(L,ht,Ht),Ht.programs=Ut.programs,_.capabilities=Pt,_.extensions=ht,_.properties=Et,_.renderLists=Ct,_.shadowMap=Tt,_.state=xt,_.info=Ht}gt();let J=new vh(_,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(B,$,!1))},this.getSize=function(w){return w.set(B,$)},this.setSize=function(w,O,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,$=O,e.width=Math.floor(w*V),e.height=Math.floor(O*V),q===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(B*V,$*V).floor()},this.setDrawingBufferSize=function(w,O,q){B=w,$=O,V=q,e.width=Math.floor(w*q),e.height=Math.floor(O*q),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,O,q,G){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,O,q,G),xt.viewport(P.copy(_t).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,O,q,G){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,O,q,G),xt.scissor(H.copy(Gt).multiplyScalar(V).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){xt.setScissorTest(ce=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){nt=w},this.getClearColor=function(w){return w.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(w=!0,O=!0,q=!0){let G=0;if(w){let F=!1;if(I!==null){let ut=I.texture.format;F=ut===Xh||ut===qh||ut===Wh}if(F){let ut=I.texture.type,yt=ut===qn||ut===vs||ut===ta||ut===or||ut===Vh||ut===Gh,Ot=Jt.getClearColor(),Lt=Jt.getClearAlpha(),qt=Ot.r,ee=Ot.g,Nt=Ot.b;yt?(m[0]=qt,m[1]=ee,m[2]=Nt,m[3]=Lt,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=qt,x[1]=ee,x[2]=Nt,x[3]=Lt,L.clearBufferiv(L.COLOR,0,x))}else G|=L.COLOR_BUFFER_BIT}O&&(G|=L.DEPTH_BUFFER_BIT),q&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ct.dispose(),le.dispose(),Et.dispose(),b.dispose(),W.dispose(),K.dispose(),_e.dispose(),k.dispose(),Ut.dispose(),J.dispose(),J.removeEventListener("sessionstart",En),J.removeEventListener("sessionend",Mi),ni.stop()};function rt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function at(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Ht.autoReset,O=Tt.enabled,q=Tt.autoUpdate,G=Tt.needsUpdate,F=Tt.type;gt(),Ht.autoReset=w,Tt.enabled=O,Tt.autoUpdate=q,Tt.needsUpdate=G,Tt.type=F}function vt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){let O=w.target;O.removeEventListener("dispose",It),Ne(O)}function Ne(w){Te(w),Et.remove(w)}function Te(w){let O=Et.get(w).programs;O!==void 0&&(O.forEach(function(q){Ut.releaseProgram(q)}),w.isShaderMaterial&&Ut.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,q,G,F,ut){O===null&&(O=oe);let yt=F.isMesh&&F.matrixWorld.determinant()<0,Ot=bi(w,O,q,G,F);xt.setMaterial(G,yt);let Lt=q.index,qt=1;if(G.wireframe===!0){if(Lt=st.getWireframeAttribute(q),Lt===void 0)return;qt=2}let ee=q.drawRange,Nt=q.attributes.position,re=ee.start*qt,he=(ee.start+ee.count)*qt;ut!==null&&(re=Math.max(re,ut.start*qt),he=Math.min(he,(ut.start+ut.count)*qt)),Lt!==null?(re=Math.max(re,0),he=Math.min(he,Lt.count)):Nt!=null&&(re=Math.max(re,0),he=Math.min(he,Nt.count));let ge=he-re;if(ge<0||ge===1/0)return;_e.setup(F,G,Ot,q,Lt);let tn,de=Rt;if(Lt!==null&&(tn=et.get(Lt),de=Wt,de.setIndex(tn)),F.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*dt()),de.setMode(L.LINES)):de.setMode(L.TRIANGLES);else if(F.isLine){let zt=G.linewidth;zt===void 0&&(zt=1),xt.setLineWidth(zt*dt()),F.isLineSegments?de.setMode(L.LINES):F.isLineLoop?de.setMode(L.LINE_LOOP):de.setMode(L.LINE_STRIP)}else F.isPoints?de.setMode(L.POINTS):F.isSprite&&de.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)de.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))de.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let zt=F._multiDrawStarts,Kn=F._multiDrawCounts,ue=F._multiDrawCount,vn=Lt?et.get(Lt).bytesPerElement:1,ii=Et.get(G).currentProgram.getUniforms();for(let Z=0;Z<ue;Z++)ii.setValue(L,"_gl_DrawID",Z),de.render(zt[Z]/vn,Kn[Z])}else if(F.isInstancedMesh)de.renderInstances(re,ge,F.count);else if(q.isInstancedBufferGeometry){let zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Kn=Math.min(q.instanceCount,zt);de.renderInstances(re,ge,Kn)}else de.render(re,ge)};function Vt(w,O,q){w.transparent===!0&&w.side===$e&&w.forceSinglePass===!1?(w.side=Nn,w.needsUpdate=!0,te(w,O,q),w.side=ns,w.needsUpdate=!0,te(w,O,q),w.side=$e):te(w,O,q)}this.compile=function(w,O,q=null){q===null&&(q=w),p=le.get(q),p.init(O),v.push(p),q.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==q&&w.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let G=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ut=F.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){let Ot=ut[yt];Vt(Ot,q,F),G.add(Ot)}else Vt(ut,q,F),G.add(ut)}),v.pop(),p=null,G},this.compileAsync=function(w,O,q=null){let G=this.compile(w,O,q);return new Promise(F=>{function ut(){if(G.forEach(function(yt){Et.get(yt).currentProgram.isReady()&&G.delete(yt)}),G.size===0){F(w);return}setTimeout(ut,10)}ht.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let zn=null;function xn(w){zn&&zn(w)}function En(){ni.stop()}function Mi(){ni.start()}let ni=new Cd;ni.setAnimationLoop(xn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(w){zn=w,J.setAnimationLoop(w),w===null?ni.stop():ni.start()},J.addEventListener("sessionstart",En),J.addEventListener("sessionend",Mi),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,O,I),p=le.get(w,v.length),p.init(O),v.push(p),Dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(Dt),Mt=this.localClippingEnabled,ft=ct.init(this.clippingPlanes,Mt),g=Ct.get(w,y.length),g.init(),y.push(g),J.enabled===!0&&J.isPresenting===!0){let ut=_.xr.getDepthSensingMesh();ut!==null&&Is(ut,O,-1/0,_.sortObjects)}Is(w,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(lt,nt),it=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,it&&Jt.addToRenderList(g,w),this.info.render.frame++,ft===!0&&ct.beginShadows();let q=p.state.shadowsArray;Tt.render(q,w,O),ft===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,F=g.transmissive;if(p.setupLights(),O.isArrayCamera){let ut=O.cameras;if(F.length>0)for(let yt=0,Ot=ut.length;yt<Ot;yt++){let Lt=ut[yt];Nr(G,F,w,Lt)}it&&Jt.render(w);for(let yt=0,Ot=ut.length;yt<Ot;yt++){let Lt=ut[yt];Gi(g,w,Lt,Lt.viewport)}}else F.length>0&&Nr(G,F,w,O),it&&Jt.render(w),Gi(g,w,O);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(_,w,O),_e.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ft===!0&&ct.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Is(w,O,q,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){G&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);let yt=K.update(w),Ot=w.material;Ot.visible&&g.push(w,yt,Ot,q,kt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){let yt=K.update(w),Ot=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),kt.copy(yt.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ot)){let Lt=yt.groups;for(let qt=0,ee=Lt.length;qt<ee;qt++){let Nt=Lt[qt],re=Ot[Nt.materialIndex];re&&re.visible&&g.push(w,yt,re,q,kt.z,Nt)}}else Ot.visible&&g.push(w,yt,Ot,q,kt.z,null)}}let ut=w.children;for(let yt=0,Ot=ut.length;yt<Ot;yt++)Is(ut[yt],O,q,G)}function Gi(w,O,q,G){let F=w.opaque,ut=w.transmissive,yt=w.transparent;p.setupLightsView(q),ft===!0&&ct.setGlobalState(_.clippingPlanes,q),G&&xt.viewport(P.copy(G)),F.length>0&&Ps(F,O,q),ut.length>0&&Ps(ut,O,q),yt.length>0&&Ps(yt,O,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Nr(w,O,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Xn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Bi:qn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let ut=p.state.transmissionRenderTarget[G.id],yt=G.viewport||P;ut.setSize(yt.z,yt.w);let Ot=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(D),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),it&&Jt.render(q);let Lt=_.toneMapping;_.toneMapping=es;let qt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ft===!0&&ct.setGlobalState(_.clippingPlanes,G),Ps(w,q,G),C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut),ht.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Nt=0,re=O.length;Nt<re;Nt++){let he=O[Nt],ge=he.object,tn=he.geometry,de=he.material,zt=he.group;if(de.side===$e&&ge.layers.test(G.layers)){let Kn=de.side;de.side=Nn,de.needsUpdate=!0,qe(ge,q,G,tn,de,zt),de.side=Kn,de.needsUpdate=!0,ee=!0}}ee===!0&&(C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut))}_.setRenderTarget(Ot),_.setClearColor(D,X),qt!==void 0&&(G.viewport=qt),_.toneMapping=Lt}function Ps(w,O,q){let G=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ut=w.length;F<ut;F++){let yt=w[F],Ot=yt.object,Lt=yt.geometry,qt=G===null?yt.material:G,ee=yt.group;Ot.layers.test(q.layers)&&qe(Ot,O,q,Lt,qt,ee)}}function qe(w,O,q,G,F,ut){w.onBeforeRender(_,O,q,G,F,ut),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,O,q,G,w,ut),F.transparent===!0&&F.side===$e&&F.forceSinglePass===!1?(F.side=Nn,F.needsUpdate=!0,_.renderBufferDirect(q,O,G,F,w,ut),F.side=ns,F.needsUpdate=!0,_.renderBufferDirect(q,O,G,F,w,ut),F.side=$e):_.renderBufferDirect(q,O,G,F,w,ut),w.onAfterRender(_,O,q,G,F,ut)}function te(w,O,q){O.isScene!==!0&&(O=oe);let G=Et.get(w),F=p.state.lights,ut=p.state.shadowsArray,yt=F.state.version,Ot=Ut.getParameters(w,F.state,ut,O,q),Lt=Ut.getProgramCacheKey(Ot),qt=G.programs;G.environment=w.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(w.isMeshStandardMaterial?W:b).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",It),qt=new Map,G.programs=qt);let ee=qt.get(Lt);if(ee!==void 0){if(G.currentProgram===ee&&G.lightsStateVersion===yt)return je(w,Ot),ee}else Ot.uniforms=Ut.getUniforms(w),w.onBeforeCompile(Ot,_),ee=Ut.acquireProgram(Ot,Lt),qt.set(Lt,ee),G.uniforms=Ot.uniforms;let Nt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=ct.uniform),je(w,Ot),G.needsLights=Qe(w),G.lightsStateVersion=yt,G.needsLights&&(Nt.ambientLightColor.value=F.state.ambient,Nt.lightProbe.value=F.state.probe,Nt.directionalLights.value=F.state.directional,Nt.directionalLightShadows.value=F.state.directionalShadow,Nt.spotLights.value=F.state.spot,Nt.spotLightShadows.value=F.state.spotShadow,Nt.rectAreaLights.value=F.state.rectArea,Nt.ltc_1.value=F.state.rectAreaLTC1,Nt.ltc_2.value=F.state.rectAreaLTC2,Nt.pointLights.value=F.state.point,Nt.pointLightShadows.value=F.state.pointShadow,Nt.hemisphereLights.value=F.state.hemi,Nt.directionalShadowMap.value=F.state.directionalShadowMap,Nt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Nt.spotShadowMap.value=F.state.spotShadowMap,Nt.spotLightMatrix.value=F.state.spotLightMatrix,Nt.spotLightMap.value=F.state.spotLightMap,Nt.pointShadowMap.value=F.state.pointShadowMap,Nt.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=ee,G.uniformsList=null,ee}function ze(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=ir.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function je(w,O){let q=Et.get(w);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function bi(w,O,q,G,F){O.isScene!==!0&&(O=oe),C.resetTextureUnits();let ut=O.fog,yt=G.isMeshStandardMaterial?O.environment:null,Ot=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:xr,Lt=(G.isMeshStandardMaterial?W:b).get(G.envMap||yt),qt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ee=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Nt=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,he=!!q.morphAttributes.color,ge=es;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ge=_.toneMapping);let tn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,de=tn!==void 0?tn.length:0,zt=Et.get(G),Kn=p.state.lights;if(ft===!0&&(Mt===!0||w!==M)){let _n=w===M&&G.id===S;ct.setState(G,w,_n)}let ue=!1;G.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Kn.state.version||zt.outputColorSpace!==Ot||F.isBatchedMesh&&zt.batching===!1||!F.isBatchedMesh&&zt.batching===!0||F.isBatchedMesh&&zt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&zt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&zt.instancing===!1||!F.isInstancedMesh&&zt.instancing===!0||F.isSkinnedMesh&&zt.skinning===!1||!F.isSkinnedMesh&&zt.skinning===!0||F.isInstancedMesh&&zt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&zt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&zt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&zt.instancingMorph===!1&&F.morphTexture!==null||zt.envMap!==Lt||G.fog===!0&&zt.fog!==ut||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ct.numPlanes||zt.numIntersection!==ct.numIntersection)||zt.vertexAlphas!==qt||zt.vertexTangents!==ee||zt.morphTargets!==Nt||zt.morphNormals!==re||zt.morphColors!==he||zt.toneMapping!==ge||zt.morphTargetsCount!==de)&&(ue=!0):(ue=!0,zt.__version=G.version);let vn=zt.currentProgram;ue===!0&&(vn=te(G,O,F));let ii=!1,Z=!1,ye=!1,Xt=vn.getUniforms(),dn=zt.uniforms;if(xt.useProgram(vn.program)&&(ii=!0,Z=!0,ye=!0),G.id!==S&&(S=G.id,Z=!0),ii||M!==w){xt.buffers.depth.getReversed()?(mt.copy(w.projectionMatrix),r0(mt),a0(mt),Xt.setValue(L,"projectionMatrix",mt)):Xt.setValue(L,"projectionMatrix",w.projectionMatrix),Xt.setValue(L,"viewMatrix",w.matrixWorldInverse);let xi=Xt.map.cameraPosition;xi!==void 0&&xi.setValue(L,Yt.setFromMatrixPosition(w.matrixWorld)),Pt.logarithmicDepthBuffer&&Xt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Xt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Z=!0,ye=!0)}if(F.isSkinnedMesh){Xt.setOptional(L,F,"bindMatrix"),Xt.setOptional(L,F,"bindMatrixInverse");let _n=F.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Xt.setValue(L,"boneTexture",_n.boneTexture,C))}F.isBatchedMesh&&(Xt.setOptional(L,F,"batchingTexture"),Xt.setValue(L,"batchingTexture",F._matricesTexture,C),Xt.setOptional(L,F,"batchingIdTexture"),Xt.setValue(L,"batchingIdTexture",F._indirectTexture,C),Xt.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&Xt.setValue(L,"batchingColorTexture",F._colorsTexture,C));let Si=q.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&Kt.update(F,q,vn),(Z||zt.receiveShadow!==F.receiveShadow)&&(zt.receiveShadow=F.receiveShadow,Xt.setValue(L,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(dn.envMap.value=Lt,dn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(dn.envMapIntensity.value=O.environmentIntensity),Z&&(Xt.setValue(L,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&Se(dn,ye),ut&&G.fog===!0&&St.refreshFogUniforms(dn,ut),St.refreshMaterialUniforms(dn,G,V,$,p.state.transmissionRenderTarget[w.id]),ir.upload(L,ze(zt),dn,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ir.upload(L,ze(zt),dn,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Xt.setValue(L,"center",F.center),Xt.setValue(L,"modelViewMatrix",F.modelViewMatrix),Xt.setValue(L,"normalMatrix",F.normalMatrix),Xt.setValue(L,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let _n=G.uniformsGroups;for(let xi=0,Dn=_n.length;xi<Dn;xi++){let Fr=_n[xi];k.update(Fr,vn),k.bind(Fr,vn)}}return vn}function Se(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Qe(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,O,q){Et.get(w.texture).__webglTexture=O,Et.get(w.depthTexture).__webglTexture=q;let G=Et.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=q===void 0,G.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){let q=Et.get(w);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,q=0){I=w,E=O,A=q;let G=!0,F=null,ut=!1,yt=!1;if(w){let Lt=Et.get(w);if(Lt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Lt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Lt.__hasExternalTextures)C.rebindTextures(w,Et.get(w.texture).__webglTexture,Et.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Nt=w.depthTexture;if(Lt.__boundDepthTexture!==Nt){if(Nt!==null&&Et.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(yt=!0);let ee=Et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ee[O])?F=ee[O][q]:F=ee[O],ut=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?F=Et.get(w).__webglMultisampledFramebuffer:Array.isArray(ee)?F=ee[q]:F=ee,P.copy(w.viewport),H.copy(w.scissor),z=w.scissorTest}else P.copy(_t).multiplyScalar(V).floor(),H.copy(Gt).multiplyScalar(V).floor(),z=ce;if(xt.bindFramebuffer(L.FRAMEBUFFER,F)&&G&&xt.drawBuffers(w,F),xt.viewport(P),xt.scissor(H),xt.setScissorTest(z),ut){let Lt=Et.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Lt.__webglTexture,q)}else if(yt){let Lt=Et.get(w.texture),qt=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.__webglTexture,q||0,qt)}S=-1},this.readRenderTargetPixels=function(w,O,q,G,F,ut,yt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(Ot=Ot[yt]),Ot){xt.bindFramebuffer(L.FRAMEBUFFER,Ot);try{let Lt=w.texture,qt=Lt.format,ee=Lt.type;if(!Pt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&q>=0&&q<=w.height-F&&L.readPixels(O,q,G,F,Qt.convert(qt),Qt.convert(ee),ut)}finally{let Lt=I!==null?Et.get(I).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,O,q,G,F,ut,yt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(Ot=Ot[yt]),Ot){let Lt=w.texture,qt=Lt.format,ee=Lt.type;if(!Pt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-G&&q>=0&&q<=w.height-F){xt.bindFramebuffer(L.FRAMEBUFFER,Ot);let Nt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.bufferData(L.PIXEL_PACK_BUFFER,ut.byteLength,L.STREAM_READ),L.readPixels(O,q,G,F,Qt.convert(qt),Qt.convert(ee),0);let re=I!==null?Et.get(I).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,re);let he=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await s0(L,he,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ut),L.deleteBuffer(Nt),L.deleteSync(he),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,q=0){w.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);let G=Math.pow(2,-q),F=Math.floor(w.image.width*G),ut=Math.floor(w.image.height*G),yt=O!==null?O.x:0,Ot=O!==null?O.y:0;C.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,yt,Ot,F,ut),xt.unbindTexture()},this.copyTextureToTexture=function(w,O,q=null,G=null,F=0){w.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],O=arguments[2],F=arguments[3]||0,q=null);let ut,yt,Ot,Lt,qt,ee,Nt,re,he,ge=w.isCompressedTexture?w.mipmaps[F]:w.image;q!==null?(ut=q.max.x-q.min.x,yt=q.max.y-q.min.y,Ot=q.isBox3?q.max.z-q.min.z:1,Lt=q.min.x,qt=q.min.y,ee=q.isBox3?q.min.z:0):(ut=ge.width,yt=ge.height,Ot=ge.depth||1,Lt=0,qt=0,ee=0),G!==null?(Nt=G.x,re=G.y,he=G.z):(Nt=0,re=0,he=0);let tn=Qt.convert(O.format),de=Qt.convert(O.type),zt;O.isData3DTexture?(C.setTexture3D(O,0),zt=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),zt=L.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),zt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let Kn=L.getParameter(L.UNPACK_ROW_LENGTH),ue=L.getParameter(L.UNPACK_IMAGE_HEIGHT),vn=L.getParameter(L.UNPACK_SKIP_PIXELS),ii=L.getParameter(L.UNPACK_SKIP_ROWS),Z=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ee);let ye=w.isDataArrayTexture||w.isData3DTexture,Xt=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let dn=Et.get(w),Si=Et.get(O),_n=Et.get(dn.__renderTarget),xi=Et.get(Si.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,_n.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let Dn=0;Dn<Ot;Dn++)ye&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(w).__webglTexture,F,ee+Dn),w.isDepthTexture?(Xt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Et.get(O).__webglTexture,F,he+Dn),L.blitFramebuffer(Lt,qt,ut,yt,Nt,re,ut,yt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Xt?L.copyTexSubImage3D(zt,F,Nt,re,he+Dn,Lt,qt,ut,yt):L.copyTexSubImage2D(zt,F,Nt,re,he+Dn,Lt,qt,ut,yt);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Xt?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(zt,F,Nt,re,he,ut,yt,Ot,tn,de,ge.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(zt,F,Nt,re,he,ut,yt,Ot,tn,ge.data):L.texSubImage3D(zt,F,Nt,re,he,ut,yt,Ot,tn,de,ge):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,Nt,re,ut,yt,tn,de,ge.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,Nt,re,ge.width,ge.height,tn,ge.data):L.texSubImage2D(L.TEXTURE_2D,F,Nt,re,ut,yt,tn,de,ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,Kn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue),L.pixelStorei(L.UNPACK_SKIP_PIXELS,vn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ii),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Z),F===0&&O.generateMipmaps&&L.generateMipmap(zt),xt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,q=null,G=null,F=0){return w.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,G=arguments[1]||null,w=arguments[2],O=arguments[3],F=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,q,G,F)},this.initRenderTarget=function(w){Et.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),xt.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,xt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var fr=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Io=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Wn,u=Wn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var aa=class extends ss{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Po=new N,Lo=new N,Kf=new Ce,Wr=new ea,ro=new cr,pc=new N,jf=new N,_h=class extends Yn{constructor(t=new Ue,e=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Po.fromBufferAttribute(e,s-1),Lo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Po.distanceTo(Lo);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;Kf.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(Kf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=c){let p=u.getX(x),y=u.getX(x+1),v=ao(this,t,Wr,l,p,y);v&&e.push(v)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=ao(this,t,Wr,l,x,g);p&&e.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=c){let p=ao(this,t,Wr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=ao(this,t,Wr,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ao(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Po.fromBufferAttribute(a,s),Lo.fromBufferAttribute(a,r),e.distanceSqToSegment(Po,Lo,pc,jf)>n)return;pc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pc);if(!(l<t.near||l>t.far))return{distance:l,point:jf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Qf=new N,td=new N,Do=class extends _h{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Qf.fromBufferAttribute(e,s),td.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qf.distanceTo(td);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Uo=class extends gn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],a=[],o=new N,l=new Ce;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(cn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(cn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oa=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yh=class extends oa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var oo=new N,mc=new Zh,gc=new Zh,xc=new Zh,la=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),c=oo);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),mc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,x,g),gc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,x,g),xc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),gc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),xc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(mc.calc(l),gc.calc(l),xc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ed(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ty(i,t){let e=1-i;return e*e*t}function ey(i,t){return 2*(1-i)*i*t}function ny(i,t){return i*i*t}function $r(i,t,e,n){return ty(i,t)+ey(i,e)+ny(i,n)}function iy(i,t){let e=1-i;return e*e*e*t}function sy(i,t){let e=1-i;return 3*e*e*i*t}function ry(i,t){return 3*(1-i)*i*i*t}function ay(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return iy(i,t)+sy(i,e)+ry(i,n)+ay(i,s)}var No=class extends ti{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(t,s.x,r.x,a.x,o.x),Jr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mh=class extends ti{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(t,s.x,r.x,a.x,o.x),Jr(t,s.y,r.y,a.y,o.y),Jr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends ti{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends ti{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends ti{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends ti{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y),$r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ed(o,l.x,c.x,u.x,f.x),ed(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},zo=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:la,CubicBezierCurve:No,CubicBezierCurve3:Mh,EllipseCurve:oa,LineCurve:Fo,LineCurve3:bh,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:Bo,SplineCurve:ko}),Sh=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new zo[s.type]().fromJSON(s))}return this}},dr=class extends Sh{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fo(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Oo(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new No(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ko(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new oa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ho=class i extends Ue{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=cn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new N,h=new ot,d=new N,m=new N,x=new N,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=e;y++){let v=n+y*u*s,_=Math.sin(v),T=Math.cos(v);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*_,f.y=t[E].y,f.z=t[E].x*T,a.push(f.x,f.y,f.z),h.x=y/e,h.y=E/(t.length-1),o.push(h.x,h.y);let A=l[3*E+0]*_,I=l[3*E+1],S=l[3*E+0]*T;c.push(A,I,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,T=_,E=_+t.length,A=_+t.length+1,I=_+1;r.push(T,E,I),r.push(A,I,E)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ys=class i extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,u=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ci=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,x=[],g=n/2,p=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function y(){let _=new N,T=new N,E=0,A=(e-t)/n;for(let I=0;I<=r;I++){let S=[],M=I/r,P=M*(e-t)+t;for(let H=0;H<=s;H++){let z=H/s,D=z*l+o,X=Math.sin(D),B=Math.cos(D);T.x=P*X,T.y=-M*n+g,T.z=P*B,f.push(T.x,T.y,T.z),_.set(X,A,B).normalize(),h.push(_.x,_.y,_.z),d.push(z,1-M),S.push(m++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let M=x[S][I],P=x[S+1][I],H=x[S+1][I+1],z=x[S][I+1];(t>0||S!==0)&&(u.push(M,P,z),E+=3),(e>0||S!==r-1)&&(u.push(P,H,z),E+=3)}c.addGroup(p,E,0),p+=E}function v(_){let T=m,E=new ot,A=new N,I=0,S=_===!0?t:e,M=_===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,g*M,0),h.push(0,M,0),d.push(.5,.5),m++;let P=m;for(let H=0;H<=s;H++){let D=H/s*l+o,X=Math.cos(D),B=Math.sin(D);A.x=S*B,A.y=g*M,A.z=S*X,f.push(A.x,A.y,A.z),h.push(0,M,0),E.x=X*.5+.5,E.y=B*.5*M+.5,d.push(E.x,E.y),m++}for(let H=0;H<s;H++){let z=T+H,D=P+H;_===!0?u.push(D,D+1,z):u.push(D+1,D,z),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wh=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new N,_=new N,T=new N;for(let E=0;E<e.length;E+=3)d(e[E+0],v),d(e[E+1],_),d(e[E+2],T),l(v,_,T,y)}function l(y,v,_,T){let E=T+1,A=[];for(let I=0;I<=E;I++){A[I]=[];let S=y.clone().lerp(_,I/E),M=v.clone().lerp(_,I/E),P=E-I;for(let H=0;H<=P;H++)H===0&&I===E?A[I][H]=S:A[I][H]=S.clone().lerp(M,H/P)}for(let I=0;I<E;I++)for(let S=0;S<2*(E-I)-1;S++){let M=Math.floor(S/2);S%2===0?(h(A[I][M+1]),h(A[I+1][M]),h(A[I][M])):(h(A[I][M+1]),h(A[I+1][M+1]),h(A[I+1][M]))}}function c(y){let v=new N;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new N;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;a.push(_,1-T)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let v=a[y+0],_=a[y+2],T=a[y+4],E=Math.max(v,_,T),A=Math.min(v,_,T);E>.9&&A<.1&&(v<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let y=new N,v=new N,_=new N,T=new N,E=new ot,A=new ot,I=new ot;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),T.copy(y).add(v).add(_).divideScalar(3);let P=g(T);x(E,M+0,y,P),x(A,M+2,v,P),x(I,M+4,_,P)}}function x(y,v,_,T){T<0&&y.x===1&&(a[v]=y.x-1),_.x===0&&_.z===0&&(a[v]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var pr=class extends dr{constructor(t){super(t),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new dr().fromJSON(s))}return this}},oy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Dd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,f,h,d;if(n&&(r=fy(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let m=e;m<s;m+=e)f=i[m],h=i[m+1],f<o&&(o=f),h<l&&(l=h),f>c&&(c=f),h>u&&(u=h);d=Math.max(c-o,u-l),d=d!==0?32767/d:0}return ca(r,a,e,o,l,d,0),a}};function Dd(i,t,e,n,s){let r,a;if(s===Sy(i,t,e,n)>0)for(r=t;r<e;r+=n)a=nd(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=nd(r,i[r],i[r+1],a);return a&&Ko(a,a.next)&&(ua(a),a=a.next),a}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ko(e,e.next)||Ge(e.prev,e,e.next)===0)){if(ua(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ca(i,t,e,n,s,r,a){if(!i)return;!a&&r&&xy(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?cy(i,n,s,r):ly(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ua(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=hy(Ms(i),t,e),ca(i,t,e,n,s,r,2)):a===2&&uy(i,t,e,n,s,r):ca(Ms(i),t,e,n,s,r,1);break}}}function ly(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,h=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&Qs(s,o,r,l,a,c,m.x,m.y)&&Ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cy(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ge(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=o<l?o<c?o:c:l<c?l:c,m=u<f?u<h?u:h:f<h?f:h,x=o>l?o>c?o:c:l>c?l:c,g=u>f?u>h?u:h:f>h?f:h,p=Eh(d,m,t,e,n),y=Eh(x,g,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Qs(o,u,l,f,c,h,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Qs(o,u,l,f,c,h,_.x,_.y)&&Ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Qs(o,u,l,f,c,h,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Qs(o,u,l,f,c,h,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function hy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ko(s,r)&&Ud(s,n,n.next,r)&&ha(s,r)&&ha(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ua(n),ua(n.next),n=i=r),n=n.next}while(n!==i);return Ms(n)}function uy(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yy(a,o)){let l=Nd(a,o);a=Ms(a,a.next),l=Ms(l,l.next),ca(a,t,e,n,s,r,0),ca(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function fy(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Dd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(_y(c));for(s.sort(dy),r=0;r<s.length;r++)e=py(s[r],e);return e}function dy(i,t){return i.x-t.x}function py(i,t){let e=my(i,t);if(!e)return t;let n=Nd(e,i);return Ms(n,n.next),Ms(e,e.next)}function my(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Qs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),ha(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&gy(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function gy(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function xy(i,t,e,n){let s=i;do s.z===0&&(s.z=Eh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vy(s)}function vy(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Eh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _y(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function yy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!My(i,t)&&(ha(i,t)&&ha(t,i)&&by(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Ko(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ko(i,t){return i.x===t.x&&i.y===t.y}function Ud(i,t,e,n){let s=co(Ge(i,t,e)),r=co(Ge(i,t,n)),a=co(Ge(e,n,i)),o=co(Ge(e,n,t));return!!(s!==r&&a!==o||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||a===0&&lo(e,i,n)||o===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function co(i){return i>0?1:i<0?-1:0}function My(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ud(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ha(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function by(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nd(i,t){let e=new Th(i.i,i.x,i.y),n=new Th(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nd(i,t,e,n){let s=new Th(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Th(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Kr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];id(t),sd(n,t);let a=t.length;e.forEach(id);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,sd(n,e[l]);let o=oy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function id(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var fa=class i extends Ue{constructor(t=new pr([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:wy,v,_=!1,T,E,A,I;p&&(v=p.getSpacedPoints(u),_=!0,h=!1,T=p.computeFrenetFrames(u,!1),E=new N,A=new N,I=new N),h||(g=0,d=0,m=0,x=0);let S=o.extractPoints(c),M=S.shape,P=S.holes;if(!Kr.isClockWise(M)){M=M.reverse();for(let it=0,dt=P.length;it<dt;it++){let L=P[it];Kr.isClockWise(L)&&(P[it]=L.reverse())}}let z=Kr.triangulateShape(M,P),D=M;for(let it=0,dt=P.length;it<dt;it++){let L=P[it];M=M.concat(L)}function X(it,dt,L){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(dt,L)}let B=M.length,$=z.length;function V(it,dt,L){let Bt,ht,Pt,xt=it.x-dt.x,Ht=it.y-dt.y,Et=L.x-it.x,C=L.y-it.y,b=xt*xt+Ht*Ht,W=xt*C-Ht*Et;if(Math.abs(W)>Number.EPSILON){let et=Math.sqrt(b),st=Math.sqrt(Et*Et+C*C),K=dt.x-Ht/et,Ut=dt.y+xt/et,St=L.x-C/st,Ct=L.y+Et/st,le=((St-K)*C-(Ct-Ut)*Et)/(xt*C-Ht*Et);Bt=K+xt*le-it.x,ht=Ut+Ht*le-it.y;let ct=Bt*Bt+ht*ht;if(ct<=2)return new ot(Bt,ht);Pt=Math.sqrt(ct/2)}else{let et=!1;xt>Number.EPSILON?Et>Number.EPSILON&&(et=!0):xt<-Number.EPSILON?Et<-Number.EPSILON&&(et=!0):Math.sign(Ht)===Math.sign(C)&&(et=!0),et?(Bt=-Ht,ht=xt,Pt=Math.sqrt(b)):(Bt=xt,ht=Ht,Pt=Math.sqrt(b/2))}return new ot(Bt/Pt,ht/Pt)}let lt=[];for(let it=0,dt=D.length,L=dt-1,Bt=it+1;it<dt;it++,L++,Bt++)L===dt&&(L=0),Bt===dt&&(Bt=0),lt[it]=V(D[it],D[L],D[Bt]);let nt=[],_t,Gt=lt.concat();for(let it=0,dt=P.length;it<dt;it++){let L=P[it];_t=[];for(let Bt=0,ht=L.length,Pt=ht-1,xt=Bt+1;Bt<ht;Bt++,Pt++,xt++)Pt===ht&&(Pt=0),xt===ht&&(xt=0),_t[Bt]=V(L[Bt],L[Pt],L[xt]);nt.push(_t),Gt=Gt.concat(_t)}for(let it=0;it<g;it++){let dt=it/g,L=d*Math.cos(dt*Math.PI/2),Bt=m*Math.sin(dt*Math.PI/2)+x;for(let ht=0,Pt=D.length;ht<Pt;ht++){let xt=X(D[ht],lt[ht],Bt);mt(xt.x,xt.y,-L)}for(let ht=0,Pt=P.length;ht<Pt;ht++){let xt=P[ht];_t=nt[ht];for(let Ht=0,Et=xt.length;Ht<Et;Ht++){let C=X(xt[Ht],_t[Ht],Bt);mt(C.x,C.y,-L)}}}let ce=m+x;for(let it=0;it<B;it++){let dt=h?X(M[it],Gt[it],ce):M[it];_?(A.copy(T.normals[0]).multiplyScalar(dt.x),E.copy(T.binormals[0]).multiplyScalar(dt.y),I.copy(v[0]).add(A).add(E),mt(I.x,I.y,I.z)):mt(dt.x,dt.y,0)}for(let it=1;it<=u;it++)for(let dt=0;dt<B;dt++){let L=h?X(M[dt],Gt[dt],ce):M[dt];_?(A.copy(T.normals[it]).multiplyScalar(L.x),E.copy(T.binormals[it]).multiplyScalar(L.y),I.copy(v[it]).add(A).add(E),mt(I.x,I.y,I.z)):mt(L.x,L.y,f/u*it)}for(let it=g-1;it>=0;it--){let dt=it/g,L=d*Math.cos(dt*Math.PI/2),Bt=m*Math.sin(dt*Math.PI/2)+x;for(let ht=0,Pt=D.length;ht<Pt;ht++){let xt=X(D[ht],lt[ht],Bt);mt(xt.x,xt.y,f+L)}for(let ht=0,Pt=P.length;ht<Pt;ht++){let xt=P[ht];_t=nt[ht];for(let Ht=0,Et=xt.length;Ht<Et;Ht++){let C=X(xt[Ht],_t[Ht],Bt);_?mt(C.x,C.y+v[u-1].y,v[u-1].x+L):mt(C.x,C.y,f+L)}}}j(),ft();function j(){let it=s.length/3;if(h){let dt=0,L=B*dt;for(let Bt=0;Bt<$;Bt++){let ht=z[Bt];Dt(ht[2]+L,ht[1]+L,ht[0]+L)}dt=u+g*2,L=B*dt;for(let Bt=0;Bt<$;Bt++){let ht=z[Bt];Dt(ht[0]+L,ht[1]+L,ht[2]+L)}}else{for(let dt=0;dt<$;dt++){let L=z[dt];Dt(L[2],L[1],L[0])}for(let dt=0;dt<$;dt++){let L=z[dt];Dt(L[0]+B*u,L[1]+B*u,L[2]+B*u)}}n.addGroup(it,s.length/3-it,0)}function ft(){let it=s.length/3,dt=0;Mt(D,dt),dt+=D.length;for(let L=0,Bt=P.length;L<Bt;L++){let ht=P[L];Mt(ht,dt),dt+=ht.length}n.addGroup(it,s.length/3-it,1)}function Mt(it,dt){let L=it.length;for(;--L>=0;){let Bt=L,ht=L-1;ht<0&&(ht=it.length-1);for(let Pt=0,xt=u+g*2;Pt<xt;Pt++){let Ht=B*Pt,Et=B*(Pt+1),C=dt+Bt+Ht,b=dt+ht+Ht,W=dt+ht+Et,et=dt+Bt+Et;Yt(C,b,W,et)}}}function mt(it,dt,L){l.push(it),l.push(dt),l.push(L)}function Dt(it,dt,L){kt(it),kt(dt),kt(L);let Bt=s.length/3,ht=y.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);oe(ht[0]),oe(ht[1]),oe(ht[2])}function Yt(it,dt,L,Bt){kt(it),kt(dt),kt(Bt),kt(dt),kt(L),kt(Bt);let ht=s.length/3,Pt=y.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);oe(Pt[0]),oe(Pt[1]),oe(Pt[3]),oe(Pt[1]),oe(Pt[2]),oe(Pt[3])}function kt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function oe(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ey(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zo[s.type]().fromJSON(s)),new i(n,t.options)}},wy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-f),new ot(h,1-m),new ot(x,1-p)]:[new ot(o,1-l),new ot(u,1-f),new ot(d,1-m),new ot(g,1-p)]}};function Ey(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vo=class i extends wh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Go=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new N,h=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let E=T/e;f.x=-t*Math.cos(s+E*r)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(s+E*r)*Math.sin(a+v*o),m.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(E+_,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=u[p][y+1],_=u[p][y],T=u[p+1][y],E=u[p+1][y+1];(p!==0||a>0)&&d.push(v,_,E),(p!==n-1||l<Math.PI)&&d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wo=class i extends Ue{constructor(t=new Bo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new ot,u=new N,f=[],h=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),p()}function g(v){u=t.getPointAt(v/e,u);let _=a.normals[v],T=a.binormals[v];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,I=Math.sin(A),S=-Math.cos(A);l.x=S*_.x+I*T.x,l.y=S*_.y+I*T.y,l.z=S*_.z+I*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let T=(s+1)*(v-1)+(_-1),E=(s+1)*v+(_-1),A=(s+1)*v+_,I=(s+1)*(v-1)+_;m.push(T,E,I),m.push(E,A,I)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new zo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var We=class extends ss{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sd,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hi=class extends We{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ho(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ty(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ah=class extends mr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tf,endingEnd:tf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ef:r=t,o=2*e-n;break;case nf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ef:a=t,l=2*n-e;break;case nf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,y=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+y*a[c+T]+v*a[l+T]+_*a[f+T];return r}},Ch=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Rh=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ah(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case eh:e=this.InterpolantFactoryMethodLinear;break;case kl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return eh;case this.InterpolantFactoryMethodSmooth:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ty(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[h+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=eh;var bs=class extends ui{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=vo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends ui{};Ih.prototype.ValueTypeName="color";var Ph=class extends ui{};Ph.prototype.ValueTypeName="number";var Lh=class extends mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},qo=class extends ui{InterpolantFactoryMethodLinear(t){return new Lh(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ui{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=vo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends ui{};Dh.prototype.ValueTypeName="vector";var Uh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},Ay=new Uh,Nh=class{constructor(t){this.manager=t!==void 0?t:Ay,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fh=class extends Yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var vc=new Ce,rd=new N,ad=new N,Oh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(rd),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var od=new Ce,qr=new N,_c=new N,Bh=class extends Oh{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qr.setFromMatrixPosition(t.matrixWorld),n.position.copy(qr),_c.copy(n.position),_c.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(_c),n.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(od)}},gr=class extends Fh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Xo=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $h="\\[\\]\\.:\\/",Cy=new RegExp("["+$h+"]","g"),Jh="[^"+$h+"]",Ry="[^"+$h.replace("\\.","")+"]",Iy=/((?:WC+[\/:])*)/.source.replace("WC",Jh),Py=/(WCOD+)?/.source.replace("WCOD",Ry),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),Dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),Uy=new RegExp("^"+Iy+Py+Ly+Dy+"$"),Ny=["material","materials","bones","map"],kh=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(t){let e=Uy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ny.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=kh;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pM=new Float32Array(1);var ld=new Ce,Yo=class{constructor(t,e,n=0,s=1/0){this.ray=new ea(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(t,e=!0,n=[]){return zh(t,this,n,e),n.sort(cd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)zh(t[s],this,n,e);return n.sort(cd),n}};function cd(i,t){return i.distance-t.distance}function zh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)zh(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var $t=5.5,Ft=8.8,fe=2.3,Fd=Ft-2.35,Fy=Ft-1.05,Oy=2*($t+fe),br=Oy,Sr=Ft+fe,zi={left:{x:0,y:0,w:fe,h:Ft},front:{x:fe,y:0,w:$t,h:Ft},right:{x:fe+$t,y:0,w:fe,h:Ft},back:{x:2*fe+$t,y:0,w:$t,h:Ft},top:{x:fe,y:Ft,w:$t,h:fe},bottom:{x:2*fe+$t,y:Ft,w:$t,h:fe}},pa=i=>Fd+(Fy-Fd)*Math.min(1,Math.max(0,(fe/2-i)/fe)),Kh=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},da=(i=0,t=.09,e=!1)=>jh($t,fe,i,t,e);function jh(i,t,e,n,s){let r=2*(i+t),a=i/2-e,o=t/2-e,l=Math.max(.02,n-e),c=[],u=5,f=(g,p,y,v,_,T,E,A,I)=>{for(let S=0;S<=I;S++){let M=S/I;c.push({x:g+(y-g)*M,z:p+(v-p)*M,nx:_,nz:T,u:E+(A-E)*M})}},h=(g,p,y,v)=>{for(let _=1;_<u;_++){let T=y+Math.PI/2*(_/u),E=Math.cos(T),A=Math.sin(T);c.push({x:g+E*l,z:p+A*l,nx:E,nz:A,u:v-n+2*n*(_/u)})}},d=s?60:1,m=s?24:1;f(-a,-o+l,-a,o-l,-1,0,n,t-n,m);let x=(g,p,y,v,_)=>{let T=Math.atan2(y[1],y[0]),E=Math.atan2(v[1],v[0]);for(;E-T>Math.PI;)E-=2*Math.PI;for(;E-T<-Math.PI;)E+=2*Math.PI;for(let A=1;A<u;A++){let I=A/u,S=T+(E-T)*I,M=Math.cos(S),P=Math.sin(S);c.push({x:g+M*l,z:p+P*l,nx:M,nz:P,u:_-n+2*n*I})}};return x(-a+l,o-l,[-1,0],[0,1],t),f(-a+l,o,a-l,o,0,1,t+n,t+i-n,d),x(a-l,o-l,[0,1],[1,0],t+i),f(a,o-l,a,-o+l,1,0,t+i+n,2*t+i-n,m),x(a-l,-o+l,[1,0],[0,-1],2*t+i),f(a-l,-o,-a+l,-o,0,-1,2*t+i+n,r-n,d),x(-a+l,-o+l,[0,-1],[-1,0],r),c.push({x:-a,z:-o+l,nx:-1,nz:0,u:r+n}),c}var Mr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.t=[],this.c=[],this.i=[]}v(t,e,n,s,r,a,o,l,c,u,f,h=1){return this.p.push(t,e,n),this.n.push(s,r,a),this.uv.push(o,l),this.t.push(c,u,f),this.c.push(h,h,h),this.p.length/3-1}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}tri(t,e,n){this.i.push(t,e,n)}build(){let t=new Ue;return t.setAttribute("position",new ie(this.p,3)),t.setAttribute("normal",new ie(this.n,3)),t.setAttribute("uv",new ie(this.uv,2)),t.setAttribute("aT",new ie(this.t,3)),t.setAttribute("color",new ie(this.c,3)),t.setIndex(this.i),t}},jo=(i,t)=>[i/br,1-t/Sr];function fi({inset:i=0,y0:t,y1:e,capTop:n=!1,capBottom:s=!1,inside:r=!1,fine:a=!1,shade:o=null,skip:l=null,bevel:c=.07,rows:u=0}){let f=new Mr,h=da(i,.09,a),d=r?-1:1,m=[],x=T=>s?t(T)+c:t(T),g=T=>n?e(T)-c:e(T),p=T=>h.map(E=>{let A=T(E),[I,S]=jo(E.u,Ft-A),M=o?o(E,A):1;return f.v(E.x,A,E.z,E.nx*d,0,E.nz*d,I,S,E.nz,0,-E.nx,M)}),y=u||(o?6:1);for(let T=0;T<=y;T++)m.push(p(E=>x(E)+(g(E)-x(E))*(T/y)));let v=(T,E)=>{for(let A=0;A+1<h.length;A++)l&&l(h[A],h[A+1])||(r?f.quad(T[A],E[A],E[A+1],T[A+1]):f.quad(T[A],T[A+1],E[A+1],E[A]))};for(let T=0;T<m.length-1;T++)v(m[T],m[T+1]);let _=T=>{let E=T?1:-1,A=T?Ft-0:0,I=T?e(h[0]):t(h[0]),S=null,M=4;for(let B=0;B<=M;B++){let $=Math.PI/2*(B/M),V=c*(1-Math.cos($)),lt=I-E*c*(1-Math.sin($)),nt=h.map(_t=>{let[Gt,ce]=jo(_t.u,Ft-lt),j=[_t.nx*Math.cos($),E*Math.sin($),_t.nz*Math.cos($)];return f.v(_t.x-_t.nx*V,lt,_t.z-_t.nz*V,j[0]*d,j[1]*d,j[2]*d,Gt,ce,_t.nz,0,-_t.nx)});S&&(T?v(S,nt):v(nt,S)),S=nt}let P=T?zi.top:zi.bottom,H=h.map(B=>{let $=B.x-B.nx*c,V=B.z-B.nz*c,[lt,nt]=jo(P.x+$+$t/2,P.y+(T?V+fe/2:fe/2-V));return f.v($,I,V,0,E*d,0,lt,nt,1,0,0)}),[z,D]=jo(P.x+$t/2,P.y+fe/2),X=f.v(0,I,0,0,E*d,0,z,D,1,0,0);for(let B=0;B+1<H.length;B++)T!==r?f.tri(X,H[B],H[B+1]):f.tri(X,H[B+1],H[B])};return n&&_(!0),s&&_(!1),f.build()}function Qo({a:i,b:t,y:e,up:n=!0,fine:s=!1,skip:r=null}){let a=new Mr,o=da(i,.09,s),l=da(t,.09,s),c=n?1:-1,u=o.map(h=>a.v(h.x,e(h),h.z,0,c,0,0,0,1,0,0)),f=l.map((h,d)=>a.v(h.x,e(o[d]),h.z,0,c,0,0,0,1,0,0));for(let h=0;h+1<o.length;h++)r&&r(o[h],o[h+1])||(n?a.quad(u[h],u[h+1],f[h+1],f[h]):a.quad(u[h],f[h],f[h+1],u[h+1]));return a.build()}var Od=(i,t)=>i.nz<-.5&&t.nz<-.5,tl=i=>i.nz>.5?Ft-.78-1.02*(1-Kh(1.72,2.3,Math.abs(i.x))):Math.abs(i.nx)>.5?Ft-.78-.5*Kh(.2,-1.1,i.z):Ft-.78,By=i=>.035*Math.sin(i*23.1)+.025*Math.sin(i*61.7+1.3)+.018*Math.sin(i*139.3),Qh=i=>{let t=i.nz>.5?Ft-2:i.nz<-.5?Ft-.42:Ft-2+1.5*Kh(.95,-.1,i.z);return Math.min(Ft-.32,t+(i.nz<-.5?0:By(i.u)))};function Bd(i,t,e){return fi({inset:e,y0:()=>i-t/2,y1:()=>i+t/2,fine:!0})}function kd(i){let t=String(i).padStart(7,"0").slice(0,7).split("").map(Number),e=t.reduce((r,a,o)=>r+a*(o%2?1:3),0);t.push((10-e%10)%10);let n=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],s=n.map(r=>r.replace(/./g,a=>a==="0"?"1":"0"));return{digits:t.join(""),bits:"101"+t.slice(0,4).map(r=>n[r]).join("")+"01010"+t.slice(4).map(r=>s[r]).join("")+"101"}}var ky=[{n:16,data:12,ecc:12},{n:18,data:18,ecc:14},{n:20,data:22,ecc:18}];function zd(i){let t=[];for(let y=0;y<i.length;y++)/\d/.test(i[y])&&/\d/.test(i[y+1]||"")?(t.push(130+ +i.substr(y,2)),y++):t.push(i.charCodeAt(y)+1);let e=ky.find(y=>y.data>=t.length);if(!e)return null;for(t.length<e.data&&t.push(129);t.length<e.data;){let y=t.length+1,v=149*y%253+1,_=129+v;t.push(_<=254?_:_-254)}let n=[],s=[];for(let y=0,v=1;y<255;y++)n[y]=v,s[v]=y,v<<=1,v&256&&(v^=301);let r=(y,v)=>y&&v?n[(s[y]+s[v])%255]:0,a=[1];for(let y=1;y<=e.ecc;y++){let v=Array(a.length+1).fill(0);a.forEach((_,T)=>{v[T]^=_,v[T+1]^=r(_,n[y])}),a=v}let o=Array(e.ecc).fill(0);for(let y of t){let v=y^o.shift();o.push(0);for(let _=0;_<e.ecc;_++)o[_]^=r(a[_+1],v)}let l=t.concat(o),c=e.n-2,u=Array.from({length:c},()=>Array(c).fill(null)),f=(y,v,_,T)=>{y<0&&(y+=c,v+=4-(c+4)%8),v<0&&(v+=c,y+=4-(c+4)%8),u[y][v]=l[_]>>7-T&1},h=(y,v,_)=>[[-2,-2],[-2,-1],[-1,-2],[-1,-1],[-1,0],[0,-2],[0,-1],[0,0]].forEach(([T,E],A)=>f(y+T,v+E,_,A)),d=(y,v)=>y.forEach(([_,T],E)=>f(_,T,v,E)),m=4,x=0,g=0;do{m===c&&x===0&&d([[c-1,0],[c-1,1],[c-1,2],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),m===c-2&&x===0&&c%4&&d([[c-3,0],[c-2,0],[c-1,0],[0,c-4],[0,c-3],[0,c-2],[0,c-1],[1,c-1]],g++),m===c-2&&x===0&&c%8===4&&d([[c-3,0],[c-2,0],[c-1,0],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),m===c+4&&x===2&&!(c%8)&&d([[c-1,0],[c-1,c-1],[0,c-3],[0,c-2],[0,c-1],[1,c-3],[1,c-2],[1,c-1]],g++);do m<c&&x>=0&&u[m][x]===null&&h(m,x,g++),m-=2,x+=2;while(m>=0&&x<c);m+=1,x+=3;do m>=0&&x<c&&u[m][x]===null&&h(m,x,g++),m+=2,x-=2;while(m<c&&x>=0);m+=3,x+=1}while(m<c||x<c);u[c-1][c-1]===null&&(u[c-1][c-1]=u[c-2][c-2]=1,u[c-1][c-2]=u[c-2][c-1]=0);let p=e.n;return Array.from({length:p},(y,v)=>Array.from({length:p},(_,T)=>T===0||v===p-1?1:v===0?T%2?0:1:T===p-1?v%2?1:0:u[v-1][T-1]))}var el=4.4,bM=Math.sqrt($t*Ft*100/4831.75),wr=.03528,ma='"Gothic","Hiragino Kaku Gothic ProN",sans-serif',nl='"Title","Times New Roman",serif',tu='"Code",monospace',Hd='"Num","Futura",sans-serif',il=["\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5468\u308A\u306E|\u4EBA\u306E|\u5065\u5EB7\u306B|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u5065\u5EB7\u5897\u9032\u6CD5\u3067|\u7981\u3058\u3089\u308C\u3066\u3044\u308B|\u5834\u6240\u3067\u306F|\u55AB\u7159\u3067\u304D\u307E\u305B\u3093\u3002","\u671B\u307E\u306A\u3044|\u53D7\u52D5\u55AB\u7159\u304C|\u751F\u3058\u306A\u3044\u3088\u3046\u3001|\u5C4B\u5916\u3084|\u5BB6\u5EAD\u3067\u3082|\u5468\u56F2\u306E|\u72B6\u6CC1\u306B|\u914D\u616E\u3059\u308B\u3053\u3068\u304C\u3001|\u5065\u5EB7\u5897\u9032\u6CD5\u4E0A\u3001|\u7FA9\u52D9\u4ED8\u3051\u3089\u308C\u3066|\u3044\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u3042\u306A\u305F\u3060\u3051\u3067\u306A\u304F\u3001|\u5468\u308A\u306E\u4EBA\u304C|\u80BA\u304C\u3093\u3001|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3001|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3082|\u9AD8\u3081\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5B50\u4F9B\u306E|\u5065\u5EB7\u306B\u3082|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u305F\u3070\u3053\u306E|\u8AA4\u98F2\u3092|\u9632\u3050\u305F\u3081\u3001|\u4E73\u5E7C\u5150\u306E|\u624B\u304C|\u5C4A\u304B\u306A\u3044|\u6240\u306B|\u4FDD\u7BA1\u30FB\u5EC3\u68C4\u3092\u3002","\u598A\u5A20\u4E2D\u306E|\u55AB\u7159\u306F\u3001|\u80CE\u5150\u306E|\u767A\u80B2\u4E0D\u5168\u306E|\u307B\u304B\u3001|\u65E9\u7523\u3084|\u51FA\u751F\u4F53\u91CD\u306E|\u6E1B\u5C11\u3001|\u4E73\u5E7C\u5150|\u7A81\u7136\u6B7B|\u75C7\u5019\u7FA4\u306E|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],sl=["\u55AB\u7159\u306F\u3001|\u69D8\u3005\u306A|\u75BE\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u3001|\u3042\u306A\u305F\u306E|\u5065\u5EB7\u5BFF\u547D\u3092|\u77ED\u304F\u3059\u308B|\u304A\u305D\u308C\u304C|\u3042\u308A\u307E\u3059\u3002|\u30CB\u30B3\u30C1\u30F3\u306B\u306F|\u4F9D\u5B58\u6027\u304C|\u3042\u308A\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u80BA\u304C\u3093\u3092|\u306F\u3058\u3081\u3001|\u3042\u306A\u305F\u304C|\u69D8\u3005\u306A|\u304C\u3093\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u52D5\u8108\u786C\u5316\u3084|\u8840\u6813\u5F62\u6210\u50BE\u5411\u3092|\u5F37\u3081\u3001|\u3042\u306A\u305F\u304C|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3084|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u80BA\u6C17\u816B\u306A\u3069|\u6162\u6027\u9589\u585E\u6027|\u80BA\u75BE\u60A3|\uFF08\uFF23\uFF2F\uFF30\uFF24\uFF09\u306B|\u306A\u308A\u3001|\u547C\u5438\u56F0\u96E3\u3068\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u6B6F\u5468\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],rl="20\u6B73\u672A\u6E80\u306E|\u8005\u306E|\u55AB\u7159\u306F\u3001|\u6CD5\u5F8B\u3067|\u7981\u3058\u3089\u308C\u3066|\u3044\u307E\u3059\u3002",zy=["\u30CB\u30B3\u30C1\u30F3\u30FB\u30BF\u30FC\u30EB\u306E","\u6442\u53D6\u91CF\u306F\u3001\u5438\u3044\u65B9\u306B\u3088\u308A","\u88FD\u54C1\u306B\u8868\u793A\u3055\u308C\u305F","\u5024\u3068\u306F\u7570\u306A\u308A\u307E\u3059\u3002"],un=(i,t)=>{let e=document.createElement("canvas");return e.width=Math.round(i),e.height=Math.round(t),e},Hy=i=>{let t=parseInt(i.slice(1),16),e=n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return .2126*e(t>>16)+.7152*e(t>>8&255)+.0722*e(t&255)},iu=i=>Hy(i)>.2?"#0b0b0d":"#ffffff",eu={gold:"#ff0000",silver:"#00ff00",holo:"#0000ff",none:"#000000",emboss:"#000000"},ga=class{constructor(t,e=null){this.S=t,this.only=e;let n=(e?zi[e].w:br)*t,s=(e?zi[e].h:Sr)*t;this.color=un(n,s),this.foil=un(n,s),this.relief=un(n/2,s/2)}close(){for(let t of[this.color,this.foil,this.relief])t.width=t.height=0}panel(t,e){if(this.only&&this.only!==t)return;let n=zi[t],s=this.S,r=this.only?n.x:0,a=this.only?n.y:0;for(let[o,l,c]of[["color",this.color,s],["foil",this.foil,s],["relief",this.relief,s/2]]){let u=l.getContext("2d");u.save(),u.setTransform(c,0,0,c,(n.x-r)*c,(n.y-a)*c),u.beginPath(),u.rect(0,0,n.w,n.h),u.clip(),u.imageSmoothingQuality="high",e(u,o,n),u.restore()}}stamp(t,e,n){let s=n.img.width*n.k*(n.kx||1),r=n.img.height*n.k,a=n.x-s/2,o=n.y-r/2;if(e==="color"){n.fx!=="emboss"&&t.drawImage(n.img,a,o,s,r);return}if(e==="relief"){if(n.fx!=="emboss")return;t.drawImage(this.tint(n,"#ff0000"),a,o,s,r);return}n.fx!=="emboss"&&t.drawImage(n.plate&&n.fx==="auto"?n.plate:n.edgePlate&&n.fx!=="none"?n.edgePlate:this.tint(n,eu[n.fx]||"#000"),a,o,s,r)}tint(t,e){let n=e;if(t.cache||={},t.cache[n])return t.cache[n];let s=Math.min(1,1e3/t.img.width),r=un(t.img.width*s,t.img.height*s),a=r.getContext("2d");return a.drawImage(t.img,0,0,r.width,r.height),a.globalCompositeOperation="source-in",a.fillStyle=e,a.fillRect(0,0,r.width,r.height),t.cache={[n]:r},r}draw(t,e,n){let s=t.base,r=e.ink?.(t)||iu(s),a=e.title||nl,o=(h,d,m)=>{h.fillStyle=d==="color"?s:"#000",h.fillRect(0,0,m.w,m.h)},l=(h,d,m,x,g,p,y={})=>{let v=y.fx||"none";h.font=`${y.weight||500} ${p}px ${y.font||ma}`,h.textAlign=y.align||"left",h.textBaseline=y.baseline||"alphabetic","letterSpacing"in h&&(h.letterSpacing=(y.track||0)*p+"px");let _=y.max,T=1,E=h.measureText(m).width;return _&&E>_&&(T=_/E),h.save(),h.translate(x,g),h.scale(T,y.keep?1:T),h.fillStyle=d==="color"?v==="none"?y.color||r:v==="gold"?"#e9c877":"#dfe6ee":d==="foil"?eu[v]:v==="none"?"#000":"#b00000",(d!=="relief"||v!=="none")&&h.fillText(m,0,0),h.restore(),"letterSpacing"in h&&(h.letterSpacing="0px"),Math.min(E,_||E)},c=(h,d,m,x,g,p,y={})=>l(h,d,t.brand,m,x,g,{font:a,weight:700,fx:t.brandFx,align:"center",track:.04,max:p,...y}),u=(h,d,m)=>{h.fillStyle=h.strokeStyle=d==="color"?t.brandFx==="gold"?"#e9c877":"#e6edf5":d==="foil"?eu[t.brandFx]:"#b00000",m(h)},f=(h,d,m)=>({g:h,plate:d,p:m,sheet:this,S:this.S,cfg:t,base:s,ink:r,art:n,put:x=>this.stamp(h,d,x),text:(...x)=>l(h,d,...x),brand:(...x)=>c(h,d,...x),logo:(...x)=>Zn(h,...x),plated:x=>u(h,d,x),notice:(x,g,p,y)=>this.block(h,d,x,g,p,y)});this.panel("front",(h,d,m)=>{o(h,d,m),e.front(f(h,d,m))}),this.panel("back",(h,d,m)=>{o(h,d,m),e.back(f(h,d,m))}),this.panel("left",(h,d,m)=>{o(h,d,m),e.side(f(h,d,m),"left"),h.translate(fe,0),h.rotate(Math.PI/2),zy.forEach((x,g)=>l(h,d,x,2.5,.665+g*.35,7.7*wr,{track:.02})),l(h,d,"\u30BF\u30FC\u30EB",6.3,.98,7.7*wr),l(h,d,t.tar+"mg",8.52,.98,7.7*wr,{align:"right"}),l(h,d,"\u30CB\u30B3\u30C1\u30F3",6.3,1.36,7.7*wr),l(h,d,t.nic.toFixed(1)+"mg",8.52,1.36,7.7*wr,{align:"right"})}),this.panel("right",(h,d,m)=>{if(o(h,d,m),e.side(f(h,d,m),"right"),d==="color"&&(Vd(h,.52,.56,r,"\u7D19","\u7BB1"),Vd(h,1.42,.56,r,"\u30D7\u30E9","\u30D5\u30A3\u30EB\u30E0")),h.translate(0,Ft),h.rotate(-Math.PI/2),d==="color"){let x=kd(t.jan),g=.0264,p=x.bits.length*g,y=.52,v=.42;h.fillStyle="#fff",h.fillRect(y-.17,v-.07,p+.34,1.12),h.fillStyle="#0b0b0d",[...x.bits].forEach((_,T)=>{_==="1"&&h.fillRect(y+T*g,v,g*1.02,T<3||T>63||T>30&&T<36?.86:.76)});for(let[_,T]of[[0,x.digits.slice(0,4)],[1,x.digits.slice(4)]])[...T].forEach((E,A)=>l(h,d,E,y+(_?36:3)*g+(A+.5)*7*g,v+.97,.235,{font:Hd,align:"center",color:"#0b0b0d"}))}l(h,d,"\u304A\u554F\u3044\u5408\u308F\u305B\u5148  0120-000-000",.36,1.86,.19,{max:2.15}),e.mark(f(h,d,m),"side"),l(h,d,(t.kana?t.kana+"\u30FB":"")+"\u30DC\u30C3\u30AF\u30B9  "+t.count+"\u672C\u5165",2.92,1.3,.22,{max:3.4}),l(h,d,t.maker,2.92,1.66,.2,{font:a,weight:700,track:.08,max:3.4})}),this.panel("top",(h,d,m)=>{o(h,d,m),e.top(f(h,d,m))}),this.panel("bottom",(h,d,m)=>{if(o(h,d,m),d==="color"){let x=t.code?zd(t.code):[],g=.92/x.length;h.fillStyle=r,x.forEach((p,y)=>p.forEach((v,_)=>{v&&(h.beginPath(),h.arc(.42+(_+.5)*g,.42+(y+.5)*g,g*.46,0,7),h.fill())}))}l(h,d,t.code.replace(/(...)(?=.)/g,"$1 "),.4,1.68,.24,{font:tu,max:1.6,keep:!0}),e.mark(f(h,d,m),"bottom"),l(h,d,"BOX",2.78,1.5,.2,{font:Hd,align:"center",track:.2}),l(h,d,"\u8CDE\u5473\u671F\u9650",4.45,.72,.25,{align:"center",fx:t.brandFx}),l(h,d,t.best,4.45,1.13,.33,{font:tu,align:"center"}),l(h,d,t.lot,4.45,1.5,.33,{font:tu,align:"center"})})}block(t,e,n,s,r,{ink:a,glow:o,edge:l=.055,edgeInk:c=o,blur:u=1}){if(e!=="color")return;let f=.34,h=$t-.46,d=r-s,m=null;for(let g=0;g<=1.5;g+=.125){let p=n.flatMap(([v,_],T)=>{let E=(_-g)*wr;return t.font=`400 ${E}px ${ma}`,Vy(t,v,h,E).map((A,I)=>({ln:A,s:E,gap:T&&!I?E*.34:0}))}),y=p.reduce((v,_)=>v+_.s*1.2+_.gap,0);(!m||m.h>d&&y<m.h||y<=d&&p.length<m.lines.length)&&(m={lines:p,h:y,pt:n[0][1]-g})}this.typePt=m.pt;let x=Math.min(1,d/m.h);t.textAlign="left",t.textBaseline="alphabetic",t.lineJoin="round";for(let g of[0,1,2]){let p=r-m.h*x;t.shadowColor=o,t.shadowBlur=[.34,.1,0][g]*this.S*u,t.fillStyle=a,t.globalAlpha=1;for(let y of m.lines)p+=(y.s*1.2+y.gap)*x,t.font=`400 ${y.s}px ${ma}`,g===2&&(t.strokeStyle=c,t.lineWidth=y.s*l,t.strokeText(y.ln,f,p-y.s*.24)),t.fillText(y.ln,f,p-y.s*.24)}t.shadowBlur=0,t.shadowColor="transparent"}},Ts=null,nu=new Map,su=i=>{Ts=i,nu.clear()};function Zn(i,t,e,n){if(!Ts)return 0;let s=String(i.fillStyle),r=s[0]==="#"?nu.get(s):null;if(!r){r=un(Ts.width,Ts.height);let o=r.getContext("2d");o.drawImage(Ts,0,0),o.globalCompositeOperation="source-in",o.fillStyle=s[0]==="#"?s:"#e9c877",o.fillRect(0,0,r.width,r.height),s[0]==="#"&&nu.set(s,r)}let a=n*Ts.height/Ts.width;return i.drawImage(r,t-n/2,e-a*.46,n,a),a}function Vy(i,t,e,n){let s=t.split("|"),r=o=>i.measureText(o).width-(/[、。]$/.test(o)?n*.3:0),a=Array(s.length+1).fill(null);a[s.length]=[0,0,[]];for(let o=s.length-1;o>=0;o--)for(let l=o+1,c="";l<=s.length;l++){c+=s[l-1];let u=r(c);if(u>e&&l>o+1)break;let f=a[l];if(!f)continue;let h=[f[0]+1,f[1]+(l===s.length?0:((e-u)/n)**2),[c,...f[2]]];(!a[o]||h[0]<a[o][0]||h[0]===a[o][0]&&h[1]<a[o][1])&&(a[o]=h)}return a[0][2]}var Er=i=>{let t=parseInt(i.slice(1),16);return e=>`rgba(${t>>16},${t>>8&255},${t&255},${e})`};function Vd(i,t,e,n,s,r){let o=s==="\u30D7\u30E9";i.save(),i.translate(t,e),i.rotate(-Math.PI/2),i.strokeStyle=i.fillStyle=n,i.lineWidth=.05,i.lineJoin="round";for(let l of[0,Math.PI])i.save(),i.rotate(l),i.beginPath(),o?(i.moveTo(-.26,.06),i.lineTo(-.26,-.26),i.lineTo(.26-.1,-.26)):i.arc(0,0,.26,Math.PI*.98,Math.PI*1.78),i.stroke(),i.beginPath(),o?(i.moveTo(.26+.03,-.26),i.lineTo(.26-.12,-.26-.09),i.lineTo(.26-.12,-.26+.09)):(i.translate(.26*Math.cos(Math.PI*1.78),.26*Math.sin(Math.PI*1.78)),i.rotate(Math.PI*.28),i.moveTo(.12,0),i.lineTo(-.03,-.09),i.lineTo(-.03,.09)),i.closePath(),i.fill(),i.restore();i.textAlign="center",i.textBaseline="middle",i.font=`700 ${o?.2:.25}px ${ma}`,i.fillText(s,0,.015),i.font=`500 0.12px ${ma}`,i.fillText(r,0,.26+.12),i.restore()}function Tr(i,t,e,n){i.beginPath(),i.lineWidth=n*.13,i.lineCap="round";for(let s=0;s<6;s++){let r=s*Math.PI/3,a=Math.cos(r),o=Math.sin(r);i.moveTo(t,e),i.lineTo(t+a*n,e+o*n);for(let[l,c]of[[.5,.34],[.76,.22]])for(let u of[-1,1]){let f=r+u*.95;i.moveTo(t+a*n*l,e+o*n*l),i.lineTo(t+a*n*l+Math.cos(f)*n*c,e+o*n*l+Math.sin(f)*n*c)}}i.stroke()}var xa=(i,t=0,e=12)=>{let n=Array.from({length:10},(r,a)=>{let o=a*Math.PI/5-Math.PI/2+t,l=i*(a%2?.545:1.14);return[Math.cos(o)*l,Math.sin(o)*l]}),s=[];return n.forEach((r,a)=>{let o=n[(a+9)%10],l=n[(a+1)%10],c=a%2?.22:.4,u=[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c],f=[r[0]+(l[0]-r[0])*c,r[1]+(l[1]-r[1])*c];for(let h=0;h<=e;h++){let d=h/e,m=1-d;s.push([m*m*u[0]+2*m*d*r[0]+d*d*f[0],m*m*u[1]+2*m*d*r[1]+d*d*f[1]])}}),s};function Hi(i,t,e,n,s=0){i.beginPath(),xa(n,s,5).forEach(([r,a],o)=>i[o?"lineTo":"moveTo"](t+r,e+a)),i.closePath(),i.fill()}function Gd(i,t,e,n){let s=un(256,256),r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.fillStyle=r.strokeStyle=e,r.globalAlpha=n;for(let[a,o,l]of[[64,64,40],[192,192,40],[192,64,9],[64,192,9]])i(r,a,o,l);return s}function Wd(i,t,e){let r=Math.round(2284.8),a=3.15*272,o=un(640,r),l=un(640,r),c=o.getContext("2d"),u=l.getContext("2d"),f=i.tip==="theme",h=(T,E,A)=>{let I=P=>[1,3,5].map(H=>parseInt(P.slice(H,H+2),16)),S=I(T),M=I(E);return"#"+S.map((P,H)=>Math.round(P+(M[H]-P)*A).toString(16).padStart(2,"0")).join("")},d={gold:["#c08a35","#ffe9ac","#e2b458"],silver:["#aeb9c6","#ffffff","#cfd8e2"],none:null}[i.ring],m=t.paper||h(i.base,"#ffffff",.9),x=(T,E=!0)=>{T(c,"c"),E&&T(u,"f")},g=(T,E,A)=>{if(!d)return h(i.base,"#ffffff",.5);let I=T.createLinearGradient(0,0,640,0);for(let S=0;S<=8;S++)I.addColorStop(S/8,d[[0,1,2,1][S%4]]);return I},p=(T,E)=>E==="c"?g(T):d?"#0044bb":"#00c800";c.fillStyle=f?m:"#fbfaf6",c.fillRect(0,0,640,r),u.fillStyle="#00c800",u.fillRect(0,0,640,r);for(let T=a;T<r;T+=7)c.fillStyle=`rgba(110,112,120,${T%14<7?.045:.085})`,c.fillRect(0,T,640,3);c.fillStyle={theme:i.base,cork:"#d98f45",white:"#fdfcf8",black:"#16161a"}[i.tip],c.fillRect(0,0,640,a);let y=7,v=()=>(y=y*16807%2147483647)/2147483647;if(i.tip==="cork")for(let T=0;T<620;T++)c.fillStyle=v()<.68?"rgba(255,214,150,.42)":"rgba(142,78,28,.3)",c.beginPath(),c.ellipse(v()*640,v()*a,4+v()*14,4+v()*10,v()*3,0,7),c.fill();if(f){let T={g:c,f:u,both:x,foil:p,metal:d,light:m,cw:640,tip:a,art:e,cfg:i};t.cigTip(T),t.cigBand(T);for(let E=0;E<9;E++)for(let A=0;A<4;A++)c.globalAlpha=.1,c.fillStyle=c.strokeStyle=i.base,t.motif(c,(A+E%2/2)*640/4+60,a+210+E*142,30),c.globalAlpha=1}else d&&x((T,E)=>{T.fillStyle=p(T,E),T.fillRect(0,a-40,640,20),T.fillRect(0,a-12,640,6)});c.fillStyle="rgba(0,0,0,.09)",c.fillRect(640/2,0,2,r),c.fillStyle=f||i.tip==="black"?"rgba(255,255,255,.4)":"rgba(60,36,14,.5)";for(let[T,E]of(t.holes||[1.22,1.32]).entries())for(let A=6;A<640;A+=20)c.beginPath(),c.arc(A+(T%2?10:0),E*272,2.1,0,7),c.fill();let _=f?i.base:"#27406e";return c.textAlign="center",c.fillStyle=_,t.cigName({g:c,both:x,foil:p,metal:d,name:_,cw:640,tip:a,theme:f,art:e,cfg:i}),{color:o,foil:l}}function ru(i,t){let e=un(256,256),n=e.getContext("2d"),s=11,r=()=>(s=s*16807%2147483647)/2147483647;n.fillStyle=i==="filter"?"#e4e0d6":"#5a3517",n.fillRect(0,0,256,256);for(let a=0;a<(i==="filter"?2600:420);a++){let o=r()*256,l=r()*256,c=r()*7,u=i==="filter"?4:14+r()*26;n.strokeStyle=i==="filter"?r()<.5?"rgba(255,255,255,.75)":"rgba(120,112,96,.42)":["#9c6631","#7a4a20","#3a210d","#b98445"][r()*4|0],n.lineWidth=i==="filter"?1:3+r()*4,n.beginPath(),n.moveTo(o,l),n.lineTo(o+Math.cos(c)*u,l+Math.sin(c)*u),n.stroke()}if(t){let a=n.createRadialGradient(128,122,6,128,128,62);a.addColorStop(0,"#5a4a44"),a.addColorStop(.7,"#8d7c70"),a.addColorStop(1,"#b9aa9b"),n.save(),n.shadowColor="rgba(255,255,255,.9)",n.shadowOffsetY=3,n.shadowBlur=2,n.fillStyle=a,Hi(n,128,128,54,0),n.restore()}return n.strokeStyle="#fbfaf6",n.lineWidth=9,n.beginPath(),n.arc(128,128,125,0,7),n.stroke(),e}var al=[["matte","\u54D1\u5149"],["gloss","\u4EAE\u819C"],["pearl","\u73E0\u5149"],["rainbow","\u6781\u5149"],["ice","\u788E\u51B0"],["wave","\u6C34\u6CE2"],["star","\u661F\u5C18"],["prism","\u68F1\u955C"]];function qd(){let i={uPlate:{value:null},uFilm:{value:4},uAmt:{value:.6}},t=new hi({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.06});return t.userData.u=i,t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aT; varying vec3 vT;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vT = normalMatrix * aT;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT; uniform sampler2D uPlate; /* \u7EA2\uFF1A\u70EB\u94F6\uFF0C\u7EFF\uFF1A\u956D\u5C04\uFF0C\u84DD\uFF1A\u538B\u51F8\u7684\u5B57\uFF0C\u900F\u660E\uFF1A\u8B66\u793A\u6587\u5360\u7684\u5730\u65B9 */ uniform float uFilm, uAmt;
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
 material.clearcoat = max(uFilm < .5 ? 0. : uFilm < 1.5 ? 1. : .55, up); material.clearcoatRoughness = mix(uFilm < 1.5 ? .05 : .12, .04, up);`).replace("#include <opaque_fragment>",`
 { vec3 V = normalize(vViewPosition), T = normalize(vT), B = normalize(cross(normal, T)); vec3 Hv = normalize(V + normalize(vec3(-.35, .55, .8)));
   float a = dot(Hv, T), b = dot(Hv, B), lit = pow(max(dot(normal, Hv), 0.), 3.); vec2 q = vMapUv * vec2(15.6, 11.1);
   vec4 lam = laminate(q, a, b); lam.a *= 1. - .72 * pk.a; float plain = 1. - clamp(metalK + fk.b, 0., 1.);
   outgoingLight += lam.rgb * lam.a * uAmt * (.1 + .9 * lit) * (.42 * plain + .3 * metalK) * (.45 + .55 * smoothstep(.0, .35, inkL));
   vec2 s = h22(floor(q * 74.)); float gl = pow(.5 + .5 * cos((a * cos(s.x * 6.28) + b * sin(s.x * 6.28)) * 34. + s.y * 44.), 22.);
   outgoingLight += mix(rainbow(a * 2.4 + b * 1.2 + q.x * .12 + q.y * .1), vec3(.42, .72, 1.08), .74) * fk.b * (.07 + .27 * lit) + gl * (fk.b * .42 + metalK * .1) * (.25 + lit); }
outgoingLight = min(outgoingLight, vec3(1.9));
#include <opaque_fragment>`)},t}function Xd(i){return()=>new Je({transparent:!0,depthWrite:!1,side:$e,toneMapped:!1,blending:ws,blendSrc:Es,blendDst:Fi,uniforms:{uS:{value:i},uCr:{value:0},uFade:{value:1}},vertexShader:`attribute vec3 aT; varying vec2 vUv; varying vec3 vN, vT, vP; uniform float uCr;
vec3 n3(vec3 p){ return vec3(sin(p.y * 2.3 + p.z * 1.7) + sin(p.x * 4.1 - p.y * 3.3), sin(p.z * 2.9 + p.x * 1.9) + sin(p.y * 5.1 + p.x * 2.7), sin(p.x * 2.1 + p.y * 2.6) + sin(p.z * 4.4 - p.x * 3.7)); }
void main(){ vUv = uv; vec3 p = position; p += n3(p) * .17 * uCr; p.xz *= 1. - .28 * uCr; p.y += (sin(p.x * 3.1) + sin(p.z * 4.7 + p.x)) * .22 * uCr; vec3 nn = normalize(normal + n3(p * 1.6) * .34 * uCr); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * nn; vT = normalMatrix * aT; vP = mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; varying vec3 vN, vT, vP; uniform sampler2D uS; uniform float uCr, uFade;
float band(float x, float c, float w, float soft){ return smoothstep(w + soft, w - soft, abs(x - c)); }
float lamps(vec3 R){ float az = atan(R.x, R.z), el = asin(clamp(R.y, -1., 1.)), s = az + el * .55; float up = smoothstep(-.75, .15, el) * smoothstep(1.35, .8, el);
 float v = band(s, -1.13, .062, .012) + band(s, -.985, .012, .006) * .7 + band(s, -.30, .05, .012) * .85 + band(s, -.20, .010, .005) * .5 + band(s, .36, .035, .01) * .7 + band(s, .92, .07, .014) + band(s, 1.09, .012, .006) * .6 + band(s, 1.9, .10, .02) * .9 + band(s, 2.16, .02, .01) * .6 + band(s, -1.95, .09, .02) * .8 + band(s, -2.7, .06, .02) * .7 + band(s, 2.85, .05, .02) * .6;
 return v * up + smoothstep(.98, 1.12, el) * smoothstep(1.45, 1.3, el) * 1.1 + band(el, .66, .05, .02) * smoothstep(.6, 0., abs(R.x)) * .5; }
void main(){
 vec3 N = normalize(vN), T = normalize(vT), V = normalize(-vP); float flipN = dot(N, V) < 0. ? -1. : 1.; vec4 pl = texture2D(uS, vec2(vUv.x, 1. - vUv.y)); vec2 g = pl.rg * vec2(1., -1.) * (1. + uCr * 1.5); vec3 B = cross(N, T); N = normalize(N - T * g.x - B * g.y) * flipN;
 vec3 R = reflect(-V, N); float nv = clamp(dot(N, V), 0., 1.), F = .05 + .95 * pow(1. - nv, 5.); vec2 fo = pl.ba; float two = 1. + fo.r * 1.3;
 float key = lamps(R), sky = .35 + .65 * smoothstep(-.5, .9, R.y);
 float spec = key * (.085 + F * 1.9) * two + sky * (F * .30 + .0008) * two + fo.g * (.022 + key * .22) + uCr * key * .30;
 float veil = .0012 * two + uCr * .03 + fo.g * .008; spec = min(spec, 1.7); gl_FragColor = vec4((vec3(.95, .975, 1.) * spec + vec3(.82, .88, .96) * veil) * uFade, clamp(veil * 2. + spec * .55, 0., .92) * uFade); }`})}var Gy="smokesager",Cr=typeof Oe>"u"?{}:Oe,Yd="queen",au=i=>Yd=i,Rr=i=>i+(Cr[i]?"?v="+Cr[i][0]:""),ou=(i,t=Yd)=>{let e="assets/"+t+"/"+i;return Rr(Cr[e]?e:"assets/"+i)},Ir=i=>ou(i+".webp"),Ar=i=>new URL(i,location.href).href,Wy=i=>new Promise(t=>setTimeout(t,i)),va=new Map,Zd=new Set,ol=import.meta.url,ll=globalThis.caches?caches.open(Gy).catch(()=>null):Promise.resolve(null);async function cl(i){let t=await ll,e=new Set(t?(await t.keys()).map(n=>n.url):[]);return Object.keys(Cr).filter(n=>(!/^assets\/[^/]+\//.test(n)||n.startsWith("assets/"+i+"/"))&&!e.has(Ar(Rr(n))))}async function $d(i,t){for(let e=0;;e++){let n=0,s,r=new AbortController,a=()=>{clearTimeout(s),s=setTimeout(()=>r.abort(),15e3)};try{a();let o=await fetch(i,{signal:r.signal}),l=o.headers.get("content-type")||"";if(!o.ok||l.includes("text/html"))throw Error(i+" "+o.status);let c=[];if(o.body)for(let h=o.body.getReader();;){let{done:d,value:m}=await h.read();if(d)break;a(),c.push(m),n+=m.length,t(m.length)}else c.push(await o.arrayBuffer());let u=new Blob(c,{type:l}),f=await ll;if(!u.size)throw Error(i+" \u7A7A\u7684");return f&&await f.put(Ar(i),new Response(u,{headers:{"content-type":l}})).then(()=>Zd.add(i),()=>{}),u}catch(o){if(t(-n),e>=3)throw o;await Wy(500*2**e)}finally{clearTimeout(s)}}}function hl(i,t){let e=i.reduce((a,o)=>a+Cr[o][1],0)||1,n=[],s=0,r=a=>{s+=a,t(Math.min(1,s/e))};for(let a of i){let o=Rr(a);va.set(o,new Promise((l,c)=>n.push(()=>$d(o,r).then(l,c)))),va.get(o).catch(()=>{})}for(let a=0;a<6;a++)(async()=>{for(;n.length;)await n.shift()()})();return Promise.all(va.values()).then(()=>{for(let a of Zd)va.delete(a)})}async function As(i){let t=va.get(i);if(t)return t;let e=await(await ll)?.match(Ar(i));return e?e.blob():$d(i,()=>{})}async function lu(){let i=await ll;if(!i)return;let t=await fetch("./",{cache:"no-cache"});if(!t.ok||!(await t.clone().text()).includes(new URL(ol).search.slice(1)))return;await i.match(ol)||await i.add(ol),await i.put(Ar("./"),t);let e=new Set([ol,...Object.keys(Cr).map(n=>Ar(Rr(n)))]);for(let n of await i.keys())n.url!==Ar("./")&&!e.has(n.url)&&await i.delete(n);navigator.storage?.persist?.().catch(()=>{})}async function Jd(i){let t=await As(Ir(i));try{return await createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let e=new Image,n=URL.createObjectURL(t);return e.src=n,await e.decode(),URL.revokeObjectURL(n),e}}var ul=i=>(i.wrapS=i.wrapT=_i,i.repeat.set(1,-1),i.offset.set(0,1),i);async function di(i,{mips:t=!0,srgb:e=!0,aniso:n=4}={}){let s=await Jd(i),r=new gn(s);return r.flipY=!1,e&&(r.colorSpace=Cn),r.generateMipmaps=t,t||(r.minFilter=hn),r.anisotropy=n,r.aspect=s.height/s.width,r.needsUpdate=!0,r.onUpdate=()=>{s.close?.(),r.onUpdate=null},ul(r)}function ei(i,{srgb:t=!0,up:e=!0}={}){let n=new Uo(i);return t&&(n.colorSpace=Cn),n.anisotropy=4,n.wrapS=n.wrapT=_i,e&&(n.flipY=!1,ul(n)),n}var Pr=i=>{i&&(i.userData.rt?.dispose(),i.dispose())};function Kd(i,t){let e=`uniform sampler2D t; uniform vec2 px; float q(vec2 o){ vec2 p = vec2(v.x, V) * .5; p = clamp(p, px * .5, .5 - px * .5); return texture2D(t, p + o * .5).r; }
`,n=l=>e.replace("V)",l?"1. - v.y)":"v.y)"),s={normal:t.mat(n(!0)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(vec2(-d(q(vec2(0.))), d(q(vec2(1., 0.)))) * .5 + .5, 1., 1.); }",{t:{value:null},px:{value:new ot}}),orm:t.mat(n(!0)+"void main(){ gl_FragColor = vec4(q(vec2(1.)), q(vec2(0., 1.)), 1., 1.); }",{t:{value:null},px:{value:new ot}}),planes:t.mat(n(!1)+"void main(){ gl_FragColor = vec4(q(vec2(0.)), q(vec2(1., 0.)), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new ot}}),slopes:t.mat(n(!1)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(d(q(vec2(0.))), d(q(vec2(1., 0.))), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new ot}}),mask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ float m = texture2D(t, vec2(v.x, v.y)).r; gl_FragColor = vec4(m, mix(.80, .24, m), m, 1.); }",{t:{value:null},px:{value:new ot}}),merge:t.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 a = texture2D(t, v).rgb, b = texture2D(u, v).rgb; gl_FragColor = vec4(a.g, a.b, b.r, b.g); }",{t:{value:null},u:{value:null},px:{value:new ot}}),cigmask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb; gl_FragColor = vec4(c.b / .733, c.g, c.b / .733, 1.); }",{t:{value:null},px:{value:new ot}})},r=(l,c,u,f=!0)=>new Xn(l,c,{type:u?Bi:qn,format:Rn,depthBuffer:!1,generateMipmaps:f,minFilter:f?li:hn,magFilter:hn,wrapS:_i,wrapT:_i,anisotropy:4}),a=(l,c,u,f)=>{let h=s[l];h.uniforms.t.value=c;let d=c.image;return h.uniforms.px.value.set(1/d.width,1/d.height),f&&(h.uniforms.u.value=f),t.run(h,u),i.setRenderTarget(null),u.texture.userData.rt=u,u.texture},o=async l=>{let c=await Jd(l),u=new gn(c);return u.flipY=!1,u.generateMipmaps=!1,u.minFilter=u.magFilter=hn,u.needsUpdate=!0,{t:u,w:c.width,h:c.height,done:()=>{u.dispose(),c.close?.()}}};return{raw:o,out:r,pass:a,async relief(l){let c=await o(l),u=a("normal",c.t,r(c.w/2,c.h/2,!0)),f=a("orm",c.t,r(c.w/2,c.h/2,!1));return c.done(),[u,f]},async planes(l){let c=await o(l),u=a("planes",c.t,r(c.w/2,c.h/2,!1));return c.done(),u},async slopes(l){let c=await o(l),u=a("slopes",c.t,r(c.w/2,c.h/2,!0,!1));return c.done(),u},async mask(l){let c=await o(l),u=a("mask",c.t,r(c.w,c.h,!1));return c.done(),ul(u)},merge(l,c){let u=ei(l,{srgb:!1}),f=ei(c,{srgb:!1}),h=a("merge",u,r(l.width,l.height,!1),f);return u.dispose(),f.dispose(),h},cigmask(l){let c=ei(l,{srgb:!1}),u=a("cigmask",c,r(l.width,l.height,!1));return c.dispose(),ul(u)}}}var qy="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",Cs=(i,t,e={})=>new Xn(Math.max(1,i|0),Math.max(1,t|0),{type:Bi,format:Rn,depthBuffer:!1,minFilter:hn,magFilter:hn,generateMipmaps:!1,...e});function jd(i){let t=new me(new In(2,2)),e=new fr,n=new sa(-1,1,1,-1,0,1);return t.frustumCulled=!1,e.add(t),{mat:(s,r)=>new Je({vertexShader:qy,fragmentShader:`precision highp float; varying vec2 v;
`+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1}),run(s,r){t.material=s,i.setRenderTarget(r),i.render(e,n)},geo:t.geometry}}var cu="float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }";function Qd(i,t){let e=(o,l)=>Cs(o,o,{type:qn,generateMipmaps:!0,minFilter:li,wrapS:l,wrapT:l,anisotropy:4}),n=e(1024,Qr),s=e(256,_i),r=t.mat(cu+`float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.5 + sn(p*2.03+3.7)*.27 + sn(p*4.1+7.1)*.15 + sn(p*8.3+1.9)*.08; }
void main(){ vec2 q = (v - .5) * 40.; float grain = sf(q * .55 + 3.), vein = pow(1. - abs(sf(q * .32 + sf(q * .8) * 1.4) * 2. - 1.), 9.) * smoothstep(.35, .75, sf(q * .21 + 9.)); gl_FragColor = vec4(grain, vein, sn(q * 11.) * .6 + h(floor(q * 25.6)) * .4, 1.); }`,{}),a=t.mat(cu+`float pn(vec2 p, float w, float s){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 a = mod(i, w) + s, c = mod(i + 1., w) + s; return mix(mix(h(a), h(vec2(c.x, a.y)), f.x), mix(h(vec2(a.x, c.y)), h(c), f.x), f.y); } float pf(float w, float s){ float r = 0., k = .5; for (int i = 0; i < 5; i++) { r += pn(v * w, w, s) * k; w *= 2.; k *= .5; s += 17.3; } return r / .97; }
void main(){ gl_FragColor = vec4(pf(4., 1.), pf(5., 41.), pf(8., 83.), pf(3., 127.)); }`,{});return t.run(r,n),t.run(a,s),r.dispose(),a.dispose(),i.setRenderTarget(null),{stone:n,cloud:s}}async function fl(i,t,e,n="env"){let s=await e.raw(n),r=Cs(s.w,s.h),a=t.mat("uniform sampler2D t; void main(){ vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); gl_FragColor = vec4(c / (1. - c * .985), 1.); }",{t:{value:s.t}});t.run(a,r),r.texture.mapping=jr;let o=new ur(i),l=o.fromEquirectangular(r.texture);return o.dispose(),r.dispose(),a.dispose(),s.done(),i.setRenderTarget(null),l}var dl=new N(-6.2,8.2,9);async function tp(i,t,e,n){let s=await di("cave",{mips:!1}),r=new De;r.matrixAutoUpdate=!1,t.add(r);let a=new me(new In(150,120),new Je({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:s},uDim:{value:1},uBeam:{value:new N}},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 p; uniform sampler2D t; uniform float uDim; uniform vec3 uBeam; void main(){ float y = abs(p.y) + .2, x = p.x / 34. + .5; vec3 c = texture2D(t, vec2(1. - abs(mod(x, 2.) - 1.), .545 - min(y / 48., .53))).rgb; c *= mix(1.15, .16, smoothstep(0., 30., y)) * mix(.34, 1., smoothstep(1.25, .25, abs(x - .5) * 1.6)); vec2 d = normalize(vec2(.62, -.78)), o = p - vec2(-17., 30.); float al = dot(o, d), ac = dot(o, vec2(-d.y, d.x)); float beam = exp(-ac * ac / (3. + al * al * .035)) * smoothstep(0., 9., al) * smoothstep(46., 10., al); gl_FragColor = vec4((c * .60 + uBeam * beam * .75) * uDim, 1.); }"}));a.position.z=-30,a.renderOrder=-3,r.add(a);let o=()=>Array.from({length:3},()=>new xe(0,0,0,0)),l={tR:{value:null},tA:{value:null},tB:{value:null},tC:{value:null},tS:{value:n.texture},uRes:{value:new ot(1,1)},uA:{value:1},uDim:{value:1},uFoot:{value:o()},uTurn:{value:o()},uTall:{value:new N},uKey:{value:dl.clone()},uAmb:{value:new N},uDark:{value:new N},uPale:{value:new N},uVein:{value:new N},uFire:{value:new xe(0,0,0,0)},uEmber:{value:new xe(0,0,0,0)}},c=new me(new In(130,110).rotateX(-Math.PI/2),new Je({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:l,vertexShader:"varying vec3 p; varying vec3 w; varying vec3 n; void main(){ p = position; n = normalMatrix * vec3(0., 1., 0.); vec4 m = modelViewMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 p; varying vec3 w; varying vec3 n; uniform sampler2D tR, tA, tB, tC, tS; uniform vec2 uRes; uniform float uA, uDim; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber; uniform vec3 uKey, uTall, uAmb, uDark, uPale, uVein;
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
 float far = length(q * vec2(.62, 1.)); gl_FragColor = vec4(c, uA * smoothstep(27., 9., far)); }`}));c.renderOrder=-2,r.add(c);let u=i.getContext(),f=u.getInternalformatParameter(u.RENDERBUFFER,u.RGBA16F,u.SAMPLES)||[],h=Math.min(4,f.length?Math.max(...f):0),d,m,x=[],g=[],p={w:0,h:0},y=()=>({value:new ot}),v=()=>({value:null}),_=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = vec3(0.); float n = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 c = min(texture2D(t, v + (vec2(x, y) * 2. - 1.) * px).rgb, 24.); float l = max(c.r, max(c.g, c.b)), k = 1. / (1. + l * .4); s += c * (smoothstep(.85, 2.2, l) + .012) * k; n += k; } gl_FragColor = vec4(s / n, 1.); }",{t:v(),px:y()}),T=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = texture2D(t, v).rgb * 4.; s += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(s / 8., 1.); }",{t:v(),px:y()}),E=e.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 s = 2. * (texture2D(u, v + px).rgb + texture2D(u, v - px).rgb + texture2D(u, v + vec2(px.x, -px.y)).rgb + texture2D(u, v - vec2(px.x, -px.y)).rgb) + texture2D(u, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(0., px.y) * 2.).rgb + texture2D(u, v - vec2(0., px.y) * 2.).rgb; gl_FragColor = vec4(texture2D(t, v).rgb + s / 12., 1.); }",{t:v(),u:v(),px:y()}),A=e.mat(cu+`uniform sampler2D t, b; uniform float uT;
vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)), s = .8 - .04; if (p < s) return c; float d = 1. - s, n = 1. - d * d / (p + d - s); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
void main(){ vec3 c = texture2D(t, v).rgb + texture2D(b, v).rgb * .16; vec2 e = v - .5; c *= 1. - .58 * smoothstep(.25, .95, length(e * vec2(.9, 1.05)) * 1.25); c = neutral(max(c * 1.16, 0.));
 c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c = mix(c, c * c * (3. - 2. * c), .16); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c += (h(v * 911. + fract(uT)) - .5) * .012; gl_FragColor = vec4(c, 1.); }`,{t:v(),b:v(),uT:{value:0}}),I=()=>{d?.dispose(),m?.dispose(),[...x,...g.flat()].forEach(z=>z.dispose()),x=[],g=[]},S=new Ce,M=new Ce,P=(z,D,X)=>{z.uniforms.t.value=D.texture,z.uniforms.px.value.set(1/D.width,1/D.height),e.run(z,X)};return{world:r,U:l,back:a,table:c,last:A,res:p,dress:({beam:z=[.075,.115,.15],amb:D=[.2,.3,.4],stone:X=[.01,.0125,.017,.036,.046,.06,.03,.046,.062]},B)=>{a.material.uniforms.uBeam.value.fromArray(z),l.uAmb.value.fromArray(D),l.uDark.value.fromArray(X),l.uPale.value.fromArray(X,3),l.uVein.value.fromArray(X,6),B&&(a.material.uniforms.t.value.dispose(),a.material.uniforms.t.value=B)},get full(){return d},size(z,D,X){let B=Math.round(z*X),$=Math.round(D*X);if(!(B===p.w&&$===p.h)){i.setPixelRatio(1),i.setSize(B,$,!1),p.w=B,p.h=$,I(),d=Cs(B,$,{depthBuffer:!0,samples:h}),m=Cs(B/2,$/2,{depthBuffer:!0}),x=[4,8,16].map(V=>Cs(B/V,$/V));for(let V=0,lt=B/2,nt=$/2;V<5;V++,lt/=2,nt/=2)g.push([Cs(lt,nt),Cs(lt,nt)]);l.uRes.value.set(B,$),[l.tR.value,l.tA.value,l.tB.value,l.tC.value]=[m,...x].map(V=>V.texture)}},render(z,D,X,{mirror:B=!0,hide:$=[]}={}){S.makeRotationX(D),r.matrix.copy(S),c.position.y=a.position.y=X;let V=Math.max(0,Math.min(1,(D+.1)/.13));if(l.uA.value=V,c.visible=V>.01,i.setClearColor(0,1),B&&V>.01&&D>.005){M.makeScale(1,-1,1),M.elements[13]=2*X,r.matrix.multiply(M),c.visible=!1;let nt=$.map(Gt=>Gt.visible);$.forEach(Gt=>Gt.visible=!1),t.updateMatrixWorld(!0),i.setRenderTarget(m),i.render(t,z),$.forEach((Gt,ce)=>Gt.visible=nt[ce]),c.visible=!0,r.matrix.copy(S);let _t=m;for(let Gt of x)P(T,_t,Gt),_t=Gt}t.updateMatrixWorld(!0),i.setRenderTarget(d),i.render(t,z),P(_,d,g[0][0]);for(let nt=1;nt<5;nt++)P(T,g[nt-1][0],g[nt][0]);let lt=g[4][0];for(let nt=3;nt>=0;nt--)E.uniforms.t.value=g[nt][0].texture,E.uniforms.u.value=lt.texture,E.uniforms.px.value.set(1/lt.width,1/lt.height),e.run(E,g[nt][1]),lt=g[nt][1];A.uniforms.t.value=d.texture,A.uniforms.b.value=lt.texture,e.run(A,null)}}}var $n=56,hu=5.6,pl=30,ml=class{constructor(t,e){let n=this.g=new Ue,s=[];this.pos=new sn(new Float32Array($n*6),3).setUsage(vr),this.k=new sn(new Float32Array($n*8),4).setUsage(vr),n.setAttribute("position",this.pos),n.setAttribute("k",this.k),this.m=new sn(new Float32Array($n*2),1).setUsage(vr),n.setAttribute("m",this.m);for(let l=0;l<$n-1;l++)s.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);n.setIndex(s);let r={transparent:!0,depthWrite:!1,toneMapped:!1,side:$e,blending:ws,blendSrc:Es,blendDst:Fi};this.u={t:{value:e.texture},uT:{value:0},uGlow:{value:0},uTint:{value:new N(1,1,1)}},this.line=new me(n,new Je({...r,uniforms:this.u,vertexShader:"attribute vec4 k; attribute float m; varying vec4 q; varying float far; void main(){ q = k; far = m; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec4 q; varying float far; uniform sampler2D t; uniform float uT, uGlow; uniform vec3 uTint;
void main(){ float w = q.w, x = q.x / w, a = q.y, e = uT - a, old = smoothstep(.25, 1.7, a); // e\uFF1A\u8FD9\u4E00\u6BB5\u662F\u54EA\u4E00\u523B\u5192\u51FA\u6765\u7684\uFF0C\u7EB9\u8DEF\u8DDF\u7740\u5B83\u8D70
 vec4 n = textureLod(t, vec2(x * .10 + .3, e * .115), 2.4); float bend = (n.r - .5) * 1.5 + (textureLod(t, vec2(x * .22 + .7, e * .27 + a * .03), 2.4).g - .5) * .8; float y = x + bend * old;
 float line = exp(-pow(x * w / (.030 + a * .022), 2.)) * (1. - smoothstep(.5, 1.6, a) * .75);
 float r = textureLod(t, vec2(y * .30 + .1, e * .085 + .4), 2.4).b, r2 = textureLod(t, vec2(y * .52 - a * .02, e * .16), 2.4).a; float silk = pow(1. - abs(r * 2. - 1.), 7.) + .55 * pow(1. - abs(r2 * 2. - 1.), 9.);
 float body = exp(-y * y * 3.4) * smoothstep(1., .55, abs(x)); float d = line * .62 + old * body * (.13 + silk * .62); d *= q.z * smoothstep(.05, .7, far) * smoothstep(0., .95, far - y * y * .45 + (n.a - .5) * 1.3 * old) * /* \u65AD\u53E3\uFF1A\u79BB\u65AD\u5F00\u5904\u8D8A\u8FD1\u8D8A\u6DE1\uFF0C\u4E24\u8FB9\u5148\u6CA1\u3001\u4E2D\u95F4\u540E\u6CA1\uFF0C\u518D\u88AB\u4E91\u7EB9\u54AC\u788E\uFF0C\u4E0D\u4F1A\u662F\u4E00\u5200\u5207\u5E73 */ smoothstep(${hu.toFixed(1)}, 1.8, a) * smoothstep(0., .05, a);
 vec3 c = mix(vec3(.34, .42, .54), vec3(.55, .62, .72), clamp(silk * .6 + line, 0., 1.)) * uTint + vec3(1., .30, .07) * uGlow * exp(-a * 7.); d = min(d, .8); gl_FragColor = vec4(c * d, d); }`})),this.line.frustumCulled=!1,this.line.renderOrder=6,this.line.visible=!1,t.add(this.line);let a=this.pg=new Xo,o=new In(1,1);a.index=o.index,a.setAttribute("position",o.attributes.position),a.setAttribute("uv",o.attributes.uv),this.a=new ra(new Float32Array(pl*4),4).setUsage(vr),this.b=new ra(new Float32Array(pl*4),4).setUsage(vr),a.setAttribute("A",this.a),a.setAttribute("B",this.b),this.cloud=new me(a,new Je({...r,uniforms:{t:{value:e.texture},uTint:this.u.uTint},vertexShader:"attribute vec4 A, B; varying vec2 v; varying vec3 q; void main(){ v = uv; q = B.yzw; vec4 m = modelViewMatrix * vec4(A.xyz, 1.); float c = cos(B.x), s = sin(B.x); m.xy += mat2(c, s, -s, c) * position.xy * A.w; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying vec3 q; uniform sampler2D t; uniform vec3 uTint; // q\uFF1A\u6D53\u5EA6\u3001\u6D3B\u4E86\u591A\u5C11\u3001\u968F\u673A\u6570
void main(){ vec2 p = v - .5; float r = length(p) * 2.; if (r >= 1. || q.x < .002) discard; vec2 s = vec2(q.z, q.z * 1.7); vec4 a = textureLod(t, p * vec2(.30, .24) + s + q.y * .06, 1.6); vec4 b = textureLod(t, p * vec2(.62, .46) + s * 2.3 - q.y * .12 + (a.rg - .5) * .34, 1.);
 float n = a.r * .55 + b.g * .45, m = 1. - r; float e = mix(.34, .60, q.y), silk = pow(1. - abs(b.b * 2. - 1.), 3.); float d = smoothstep(e, e + .62, n * .70 + m * .42) * smoothstep(0., .75, m) * (.55 + .75 * silk); d *= q.x; float lit = clamp(.45 + (textureLod(t, p * vec2(.30, .24) + s + q.y * .06 + vec2(-.030, .040), 1.6).r - a.r) * -2.4 + p.y * .3, 0., 1.); vec3 c = mix(vec3(.17, .24, .34), vec3(.52, .60, .70), lit) * uTint; gl_FragColor = vec4(c * d, d); }`})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=7,this.cloud.visible=!1,t.add(this.cloud),this.path=[],this.p=[],this.row=Array.from({length:$n},()=>({a:0,x:0,y:0,z:0,w:0,s:0}))}trail(t,e,n){let s=this.path;for(s.length||(this.born=t),n*=Math.min(1,(t-this.born)/1.1),!s.length||t-s[0].t>.05?s.unshift({t,x:e.x,y:e.y,z:e.z,s:n}):Object.assign(s[0],{x:e.x,y:e.y,z:e.z,s:n});s.length>2&&t-s[s.length-1].t>hu+.2;)s.pop()}puff(t,e,n,s,r,a,o,l,c,u){this.p.length>=pl&&this.p.shift(),this.p.push({x:t,y:e,z:n,vx:s,vy:r,vz:a,size:o,grow:l,life:c,dens:u,age:0,r:Math.random()*6.3,w:(Math.random()-.5)*.35,k:Math.random()})}step(t,e){let n=t/1e3,s=this.path,r=!1;if(this.u.uT.value=e,s.length>1&&s.some(a=>a.s>.01)){r=!0;for(let l=0,c=0;l<$n;l++){let u=(l/($n-1))**1.25*hu,f=e-u;for(;c<s.length-2&&s[c+1].t>f;)c++;let h=s[c],d=s[c+1],m=Math.max(0,Math.min(1,(h.t-f)/Math.max(1e-4,h.t-d.t))),x=Math.min(1,u/2.2),g=f,p=h.x+(d.x-h.x)*m+x*x*(Math.sin(g*.9+u*.7)*.75+Math.sin(g*1.9+1.3)*.42+Math.sin(g*3.7+u)*.16*x),y=h.y+(d.y-h.y)*m+u*(2.7-.15*u)+.03,v=h.z+(d.z-h.z)*m,_=.16+1.75*x**1.7+u*.1,T=f<s[s.length-1].t?0:h.s+(d.s-h.s)*m;Object.assign(this.row[l],{a:u,x:p,y,z:v,w:_,s:T})}let a=this.row,o=(l,c,u)=>{let f=Math.max(0,Math.min(1,(l-c)/(u-c)));return f*f*(3-2*f)};for(let l=0;l<5;l++)for(let c=1;c<$n-1;c++){let u=a[c],f=a[c-1],h=a[c+1],d=Math.min(.5,u.a*.45),m=(u.a-f.a)/(h.a-f.a);u.x+=(f.x+(h.x-f.x)*m-u.x)*d,u.y+=(f.y+(h.y-f.y)*m-u.y)*d}for(let l=0;l<$n;l++){let c=a[l],u=a[Math.max(0,l-1)],f=a[Math.min($n-1,l+1)],h=(f.y-u.y)/(f.a-u.a),d=1-o(c.w,.22,.6)*(1-o(h,.5,2));c.k=c.s*Math.min(1,Math.sqrt(3.4/Math.max(Math.hypot(h,(f.x-u.x)/(f.a-u.a)),.1))),c.m=3*Math.min(d,Math.min(1,c.s*4)),c.l=l?Math.hypot(c.x-u.x,c.y-u.y)/(c.w*.8+.12):0}for(let l=1;l<$n;l++)a[l].m=Math.min(a[l].m,a[l-1].m+a[l].l);for(let l=$n-2;l>=0;l--)a[l].m=Math.min(a[l].m,a[l+1].m+a[l+1].l);for(let l=0;l<$n;l++){let c=a[l];for(let u of[0,1])this.pos.setXYZ(l*2+u,c.x+(u?c.w:-c.w),c.y,c.z),this.k.setXYZW(l*2+u,u?c.w:-c.w,c.a,c.k,c.w),this.m.setX(l*2+u,c.m)}this.m.needsUpdate=!0,this.pos.needsUpdate=this.k.needsUpdate=!0}if(this.line.visible=r,this.p=this.p.filter(a=>(a.age+=n)<a.life),this.cloud.visible=this.p.length>0,this.p.length){r=!0;for(let a=0;a<pl;a++){let o=this.p[a];if(!o){this.b.setXYZW(a,0,0,1,0),this.a.setXYZW(a,0,0,0,0);continue}let l=Math.exp(-n*1.05),c=o.age/o.life;o.vx=o.vx*l+Math.sin(e*.8+o.k*9+o.y*.4)*n*.55,o.vy=o.vy*l+.62*n,o.vz*=l,o.x+=o.vx*n,o.y+=o.vy*n,o.z+=o.vz*n,o.r+=o.w*n,this.a.setXYZW(a,o.x,o.y,o.z,o.size+o.grow*(1-Math.exp(-o.age*.9))),this.b.setXYZW(a,o.r,o.dens*Math.min(1,c*9)*(1-c)**1.15,c,o.k)}this.a.needsUpdate=this.b.needsUpdate=!0}return r}clear(){this.path.length=0,this.p.length=0,this.line.visible=this.cloud.visible=!1}};var ep=async i=>{let t=new Image;t.src=await i,await t.decode();let e=un(t.naturalWidth,t.naturalHeight);return e.getContext("2d").drawImage(t,0,0),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),e};function Xy(i){let e=Math.round(100*i.height/i.width),n=un(100,e),s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,100,e);let r=s.getImageData(0,0,100,e).data,a=100,o=0,l=e,c=0;for(let u=3;u<r.length;u+=4)if(r[u]>24){let f=(u-3)/4%100,h=(u-3)/4/100|0;a=Math.min(a,f),o=Math.max(o,f),l=Math.min(l,h),c=Math.max(c,h)}return[a/100,l/e,(o+1)/100,(c+1)/e]}var uu=async i=>su(await ep(i("logo")));async function np(i,t){let e=await Promise.all(i.sources.map(async s=>{let r=await ep(t(s));return[s,{img:r,box:Xy(r)}]})),n=Object.fromEntries(e);return su(n.logo.img),n}var fu={};Zu(fu,{COLORS:()=>$y,FIXED:()=>Zy,LOOK:()=>Yy,back:()=>s1,cigBand:()=>f1,cigName:()=>d1,cigTip:()=>u1,frame:()=>jy,front:()=>i1,label:()=>Qy,mark:()=>o1,motif:()=>Ky,set:()=>t1,side:()=>r1,sources:()=>Jy,top:()=>a1});var Yy={film:"gloss",amt:.42,base:"#0c2247",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"silver",liner:"silver",tape:"silver"},Zy={brand:"FROZEN QUEEN",kana:"\u30D5\u30ED\u30FC\u30BA\u30F3\u30FB\u30AF\u30A4\u30FC\u30F3",from:"BROWN DUST II",maker:"BROWN DUST II TOBACCO",tar:8,nic:.7,count:20,jan:"2000213",brandFx:"silver"},$y=[["#0c2247","\u591C\u84DD"],["#1d4f8f","\u51B0\u84DD"],["#2b1f55","\u7D2B"],["#0d0d11","\u9ED1"],["#a9cdec","\u6D45\u84DD"],["#f2f4f7","\u767D"]],Jy=["bg","arch","queen","queen-fx","sign","logo"],Ky=Tr,jy="#e6eef8",Qy="\u51B0\u96EA\u5973\u738B",t1={tray:3107764,trayInk:"#e8eef6"},ip=i=>({...i,fx:"none",k:Math.max(Ft/i.img.height,$t/i.img.width),x:$t/2,y:Ft/2}),e1=i=>({...i.arch,fx:"silver",k:.00465,x:2.75,y:5.59}),sp=i=>({...i.queen,fx:"auto",plate:i["queen-fx"].img,k:.0033,x:2.96,y:5.945});function n1(i,t){let e=i.sign,n=e.img.width,s=e.img.height,[r,a,o,l]=e.box,c=t.warnB?[4.3,2.7,2.05]:[4.8,4,4],u=Math.min(c[0]/((o-r)*n),c[1]/((l-a)*s));return{...e,fx:"silver",k:u,x:$t/2-((r+o)/2-.5)*n*u,y:c[2]-((a+l)/2-.5)*s*u}}var rp=(i,t)=>{if(i.plate!=="color")return;let{g:e}=i,n=i.art.bg.img,s=Math.max(Ft/n.height,$t/n.width),r=n.width*s,a=n.height*s;e.save(),e.globalAlpha=.32,e.translate(t,0),e.scale(-1,1),e.drawImage(n,$t/2-r/2,Ft/2-a/2,r,a),e.restore()};function i1(i){let{g:t,plate:e,base:n,cfg:s,art:r}=i;if(i.put(ip(r.bg)),i.put(e1(r)),i.put(sp(r)),e==="color"){let o=Er(n),l=t.createLinearGradient(0,0,0,2.7);l.addColorStop(0,o(.94)),l.addColorStop(.5,o(.62)),l.addColorStop(1,o(0)),t.fillStyle=l,t.fillRect(0,0,$t,2.7)}i.plated(o=>c1(o,s,$t/2,.56,1));let a=Ft-3.1;if(e==="relief"&&s.warnF){let o=c=>`rgba(0,255,0,${c})`,l=t.createLinearGradient(0,a-.5,0,Ft);l.addColorStop(0,o(0)),l.addColorStop(.2,o(.9)),l.addColorStop(1,o(1)),t.fillStyle=l,t.fillRect(0,a-.5,$t,4)}s.warnF&&i.notice([[il[s.nf],14]],a-.9,Ft-.27,{ink:"#ffffff",glow:n})}function s1(i){let{cfg:t,art:e,base:n}=i,s=ip(e.bg);i.put(s),i.put(n1(e,t)),l1(i,s,t.warnB?el:Ft-.6,t.warnB?1:.8);let r=t.warnB?el-.12:Ft-.45;i.plated(a=>Zn(a,$t/2,r-.2,1.5)),t.warnB&&i.notice([[sl[t.nb],14],[rl,13]],el+.1,Ft-.27,{ink:"#ffffff",glow:n})}function r1(i,t){rp(i,fe),!i.cfg.warnF&&(i.g.save(),i.g.translate(t==="left"?fe:-$t,0),i.put(sp(i.art)),i.g.restore())}function a1(i){let{g:t,plate:e,cfg:n}=i;rp(i,fe*2+1),i.brand($t/2,fe/2-.02,.6,$t-1),i.plated(s=>Zn(s,$t/2,fe/2+.36,1.3)),e!=="relief"&&(t.fillStyle=e==="color"?"#dfe6ee":"#00ff00",t.fillRect(.45,.42,$t-.9,.025),t.fillRect(.45,fe-.445,$t-.9,.025))}var o1=(i,t)=>t==="side"?i.brand(2.9,.92,.47,3.4,{align:"left"}):i.brand(2.78,1.12,.36,1.75);function l1(i,t,e,n){let{g:s,plate:r,S:a,base:o,sheet:l}=i,c=l.tmp||=un($t*a,Ft*a),u=c.getContext("2d"),f=(h,d,m)=>{let x=h.createLinearGradient(0,e-n,0,Ft);for(let[g,p]of d)x.addColorStop(Math.min(1,Math.max(0,(g-(e-n))/(Ft-e+n))),m(p));return x};if(r!=="color"){s.fillStyle=f(s,[[e-n,0],[e,.66],[Ft,1]],h=>r==="relief"?`rgba(0,255,0,${h})`:`rgba(0,0,0,${h})`),s.fillRect(0,e-n,$t,Ft);return}u.setTransform(a,0,0,a,0,0),u.globalCompositeOperation="source-over",u.clearRect(0,0,$t,Ft),u.imageSmoothingQuality="high",l.stamp(u,r,t),u.globalCompositeOperation="destination-in",u.fillStyle=f(u,[[e-n,0],[e-n*.3,.05],[e+.6,.16],[Ft-.9,.3],[Ft,.72]],h=>`rgba(0,0,0,${h})`),u.fillRect(0,0,$t,Ft),u.globalCompositeOperation="source-over",s.drawImage(c,0,0,$t,Ft),s.fillStyle=f(s,[[e-n,0],[e-n*.35,.16],[e+.25,.36],[Ft-.8,.46],[Ft,.76]],Er(o)),s.fillRect(0,e-n,$t,Ft)}function c1(i,t,e,n,s){let r="letterSpacing"in i,a=.69*s,o=.018*a;i.font=`${a}px ${nl}`,i.textAlign="left",i.textBaseline="alphabetic",r&&(i.letterSpacing=o+"px");let l=i.measureText(t.brand).width-(r?o:0),c=4.82*s/l;i.save(),i.translate(e-2.41*s,n+.46*s),i.scale(c,c),i.fillText(t.brand,0,0),i.restore(),r&&(i.letterSpacing="0px");let u=1.62*s,f=n+.98*s;Zn(i,e,f,u);for(let h of[-1,1]){let d=e+h*1.08*s,m=e+h*2.41*s;i.fillRect(Math.min(d,m),f-.0065*s,Math.abs(m-d),.013*s),h1(i,e+h*.98*s,f,.06*s)}}function h1(i,t,e,n){i.beginPath(),i.moveTo(t,e-n),i.quadraticCurveTo(t+n*.1,e-n*.1,t+n,e),i.quadraticCurveTo(t+n*.1,e+n*.1,t,e+n),i.quadraticCurveTo(t-n*.1,e+n*.1,t-n,e),i.quadraticCurveTo(t-n*.1,e-n*.1,t,e-n),i.fill()}function u1({both:i,foil:t,cw:e}){i((n,s)=>{n.fillStyle=t(n,s),n.fillRect(0,20,e,12),n.fillRect(0,40,e,3)});for(let n=0;n<4;n++)for(let s=0;s<6;s++)i((r,a)=>{r.globalAlpha=a==="c"?.5:.6,r.fillStyle=r.strokeStyle=t(r,a),Tr(r,(s+n%2/2)*e/6+26,96+n*62,13),r.globalAlpha=1});for(let n of[e*.25,e*.75])i((s,r)=>{s.fillStyle=s.strokeStyle=t(s,r),Tr(s,n,480,62)})}function f1({both:i,foil:t,metal:e,light:n,cw:s,tip:r,art:a}){i((c,u)=>{c.fillStyle=t(c,u),c.fillRect(0,622,s,5),c.fillRect(0,765,s,5),e&&c.fillRect(0,r-40,s,40)}),i((c,u)=>{let f=un(480,82),h=f.getContext("2d");h.translate(0,82),h.rotate(-Math.PI/2),h.drawImage(a.arch.img,102,460,84,480,0,0,82,480),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-in",h.fillStyle=u==="c"?e?"#f2f6fb":n:t(c,u),h.fillRect(0,0,480,82);for(let d=0;d<2;d++)c.drawImage(f,0,640,s,112)})}function d1({g:i,both:t,foil:e,metal:n,name:s,cw:r,tip:a,theme:o,art:l,cfg:c}){i.textAlign="center",i.fillStyle=s;for(let u of[r*.25,r*.75])i.font=`700 44px ${nl}`,i.fillText(c.brand,u,a+66,286),Zn(i,u,a+112,140),i.textAlign="center",o&&t((f,h)=>{let d=l.sign,m=d.box,x=(m[2]-m[0])*d.img.width,g=(m[3]-m[1])*d.img.height,p=470,y=Math.min(180,p*g/x),v=un(p,y),_=v.getContext("2d");_.drawImage(d.img,m[0]*d.img.width,m[1]*d.img.height,x,g,0,0,p,y),_.globalCompositeOperation="source-in",_.fillStyle=h==="c"?n?n[2]:s:e(f,h),_.fillRect(0,0,p,y),f.save(),f.translate(u+y/2,a+190),f.rotate(Math.PI/2),f.drawImage(v,0,0),f.restore()})}var gu={};Zu(gu,{COLORS:()=>g1,FIXED:()=>m1,LOOK:()=>p1,back:()=>L1,cigBand:()=>k1,cigName:()=>z1,cigTip:()=>B1,emblem:()=>C1,faceOut:()=>w1,frame:()=>y1,front:()=>P1,holes:()=>F1,hollow:()=>S1,ink:()=>ap,inside:()=>b1,label:()=>T1,light:()=>E1,liner:()=>M1,mark:()=>N1,motif:()=>_1,paper:()=>O1,set:()=>A1,side:()=>D1,sources:()=>x1,title:()=>mu,titleFile:()=>v1,top:()=>U1});var p1={film:"gloss",amt:.42,base:"#f7a8bf",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"silver",tape:"gold"},m1={brand:"KIRBY",kana:"\u661F\u306E\u30AB\u30FC\u30D3\u30A3\u30FB\u30AF\u30EA\u30FC\u30E0\u30FB1",maker:"DREAM LAND TOBACCO",tar:1,nic:.1,count:20,jan:"2000220",brandFx:"gold"},g1=[["#f7a8bf","\u7C89"],["#fbf0df","\u5976\u6CB9"],["#e2506f","\u8349\u8393"],["#9fd3f2","\u5929\u84DD"],["#c3b1ee","\u6DE1\u7D2B"],["#1b1557","\u591C\u84DD"]],x1=["logo","logo-c","logo-fx","face","crowd"],mu='"Round","Hiragino Maru Gothic ProN",sans-serif',v1="round.woff2",_1=(i,t,e,n)=>Hi(i,t,e,n,.15),y1="#f0c458",M1="#eab8c6",b1="#e9bb55",S1=!0,w1=!0,E1=.72,T1="\u661F\u4E4B\u5361\u6BD4",A1={smoke:[1.16,1.03,.98],tray:16292532,trayInk:"#ffe2a8",beam:[.16,.085,.115],amb:[.36,.22,.34],stone:[.014,.0105,.016,.052,.04,.058,.058,.038,.056]},C1="star",pu="#241a6e",ap=i=>iu(i.base)==="#ffffff"?"#ffffff":pu,du=(i,t,e,n,s={})=>({...i,fx:"none",k:t/i.img.width,x:e,y:n+t*i.img.height/i.img.width/2,...s}),gl=(i,t)=>{i.plate==="color"&&(i.g.save(),t(i.g),i.g.restore())},op=(i,t,e)=>i.notice(t,e,Ft-.27,ap(i.cfg)===pu?{ink:pu,glow:"#ffe9ef",edge:.03,blur:.7}:{ink:"#ffffff",glow:i.base,edge:.05}),lp=(i,t)=>i.plated(e=>{for(let[n,s,r,a]of t)Hi(e,n,s,r,a||0)}),R1=(i,t,e,n,s)=>{let r=i.createRadialGradient(t,e,0,t,e,n),a=Er("#ffe9ee");r.addColorStop(0,a(s)),r.addColorStop(.45,a(s*.55)),r.addColorStop(1,a(0)),i.fillStyle=r,i.fillRect(t-n,e-n,2*n,2*n)};function I1(i,t,e,n){let s=i,r=()=>(s=s*16807%2147483647)/2147483647,a=[];for(let o=0;o<t*30&&a.length<t;o++){let l=.05+.08*r()**2.2,c=.1+(e-.2)*r(),u=.1+(n-.2)*r();a.some(f=>Math.hypot(f[0]-c,f[1]-u)<f[2]+l+.28)||a.push([c,u,l,(r()-.5)*.9])}return a}var cp=(i,t,e,n)=>gl(i,s=>{s.fillStyle="rgba(255,255,255,.30)";for(let[r,a,o,l]of I1(n,26,t,e))Hi(s,r,a,o,l)});function P1(i){let{cfg:t,art:e,plate:n}=i;gl(i,l=>R1(l,2.2,3.4,6,.7));let s=du(e.face,4.15,$t/2,2.86);i.put(s),n==="relief"&&i.put({...s,fx:"emboss"});let r=3.7,a=r*e["logo-c"].img.height/e["logo-c"].img.width,o=1.02;i.put({...du(e["logo-c"],r,$t/2,o-a/2),fx:"auto",plate:e["logo-fx"].img}),n==="relief"&&i.put({...du(e.logo,r,$t/2,o-a/2),fx:"emboss"}),i.text("CREAM 1",$t/2+.02,2.72,.2,{font:mu,weight:800,align:"center",track:.14,fx:"gold"}),lp(i,[[$t/2-.78,2.655,.065,.2],[$t/2+.78,2.655,.065,-.2]]),t.warnF&&op(i,[[il[t.nf],14]],5.72)}function L1(i){let{cfg:t,art:e,base:n,plate:s}=i,r=e.crowd.img;if(gl(i,a=>{let o=$t/r.width;a.drawImage(r,0,-.35,$t,r.height*o)}),!!t.warnB){if(gl(i,a=>{let o=Er(n),l=a.createLinearGradient(0,3.45,0,4.8);l.addColorStop(0,o(0)),l.addColorStop(.55,o(.82)),l.addColorStop(1,o(1)),a.fillStyle=l,a.fillRect(0,3.45,$t,Ft)}),s==="relief"){let a=i.g,o=c=>`rgba(0,255,0,${c})`,l=a.createLinearGradient(0,4.1,0,4.8);l.addColorStop(0,o(0)),l.addColorStop(1,o(1)),a.fillStyle=l,a.fillRect(0,4.1,$t,Ft)}op(i,[[sl[t.nb],14],[rl,13]],4.5)}}function D1(i,t){cp(i,fe,Ft,t==="left"?5:77)}function U1(i){cp(i,$t,fe,31),i.plated(t=>Zn(t,$t/2,fe/2,2.6)),lp(i,[[.75,fe/2,.13,.2],[$t-.75,fe/2,.13,-.2]])}function N1(i,t){i.plated(e=>t==="side"?Zn(e,3.8,.68,1.75):Zn(e,2.78,.98,1.2))}var F1=[1.18,1.27,1.36,1.45],O1="#fff5e4";function B1({g:i,both:t,foil:e,cw:n,art:s}){let r=s.face.img,a=250,o=a*r.height/r.width;t((l,c)=>{l.fillStyle=e(l,c),l.fillRect(0,20,n,12)});for(let l of[n*.25,n*.75])i.drawImage(r,l-a/2,104,a,o);t((l,c)=>{l.globalAlpha=c==="c"?.9:1,l.fillStyle=e(l,c);for(let u=0;u<3;u++)for(let f=0;f<6;f++)Hi(l,(f+u%2/2)*n/6+30,436+u*72,14,.2);l.globalAlpha=1})}function k1({g:i,f:t,both:e,foil:n,cw:s,tip:r,cfg:a}){let o=[96,172,70,132,206,84,150,110],l=o.length,c=s/l,u=r+26,f=h=>{h.beginPath(),h.moveTo(-4,r-40),h.lineTo(-4,u);for(let d=0;d<l;d++){let m=d*c,x=c*.36,g=r+o[d];h.lineTo(m+c*.14,g-x),h.arc(m+c/2,g-x,x,Math.PI,0,!0),h.lineTo(m+c*.86,u),h.arc(m+c,u,c*.14,Math.PI,0)}h.lineTo(s+4,r-40),h.closePath()};e((h,d)=>{f(h),h.strokeStyle=n(h,d),h.lineWidth=9,h.stroke()}),f(i),i.fillStyle=a.base,i.fill(),f(t),t.fillStyle="#00c800",t.fill(),i.fillRect(0,r-48,s,16),t.fillRect(0,r-48,s,16)}function z1({both:i,foil:t,cw:e,tip:n}){i((s,r)=>{s.fillStyle=t(s,r),s.textAlign="center",s.font=`800 25px ${mu}`;for(let a of[e*.25,e*.75])Zn(s,a,n+290,190),s.fillText("CREAM 1",a,n+380),[[0,430,20],[30,486,14],[-20,536,11],[11,582,8],[-7,620,6]].forEach(([o,l,c],u)=>Hi(s,a+o,n+l,c,u*.5))})}var pi={queen:{id:"queen",...fu},kirby:{id:"kirby",...gu}};var hp=(i,t,e,n)=>{let s=un(384,384),r=s.getContext("2d");r.scale(384/(2*t),384/(2*t)),n(r,t);let a=new me(new ys(t,48).rotateX(-Math.PI/2),new We({map:ei(s,{up:!1}),transparent:!0,metalness:.9,roughness:.25,depthWrite:!1}));a.position.y=e,i.add(a)};function up(i){let t=new De,{tray:e,trayInk:n}=i.set;if(Object.assign(t.userData,{r:1.95,reach:2.64,rim:1.1,floor:.225}),i.emblem!=="star")return t.add(new me(new Ho([[0,0],[1.9,0],[2.05,.08],[2.55,.95],[2.62,1],[2.62,1.06],[2.56,1.1],[2.3,1.1],[2.22,1.04],[1.86,.34],[1.7,.22],[0,.22]].map(([g,p])=>new ot(g,p)),20).toNonIndexed(),new hi({color:e,roughness:.06,metalness:.55,clearcoat:1,clearcoatRoughness:.03,side:$e,flatShading:!0}))),hp(t,1.7,.235,(g,p)=>{g.strokeStyle=n,Tr(g,p,p,.85)}),t;let s=3.05,r=.2,a=xa(1,r,8),o=a.length,l=[[.62,0,.55],[.74,.05,.32],[.86,.34,.14],[.95,.78,.04],[.99,.98,0],[1,1.06,0],[.985,1.13,0],[.95,1.16,0],[.915,1.13,0],[.89,1.04,0],[.83,.72,.05],[.75,.42,.18],[.66,.28,.4],[.52,.24,.7],[.02,.235,1]],c=[],u=[],f=[],h=new ae(e),d=new ae(16773341);l.forEach(([g,p,y],v)=>{for(let[_,T]of a){let E=Math.hypot(_,T),A=s*g*(E*(1-y)+.76*y)/E;c.push(_*A,p,T*A);let I=v>8?d:h;u.push(I.r,I.g,I.b)}});for(let g=0;g+1<l.length;g++)for(let p=0;p<o;p++){let y=g*o+p,v=g*o+(p+1)%o;f.push(y,y+o,v,v,y+o,v+o)}let m=new Ue;m.setAttribute("position",new ie(c,3)),m.setAttribute("color",new ie(u,3)),m.setIndex(f),m.computeVertexNormals(),t.add(new me(m,new hi({vertexColors:!0,roughness:.3,clearcoat:1,clearcoatRoughness:.04,side:$e})));let x=new la(a.filter((g,p)=>p%3===0).map(([g,p])=>new N(g*s*.952,1.155,p*s*.952)),!0);return t.add(new me(new Wo(x,160,.045,8,!0),new We({color:15908181,metalness:1,roughness:.2}))),hp(t,1.45,.25,(g,p)=>{g.fillStyle="#e0a83e",Zn(g,p,p,1.75);for(let[y,v,_,T]of[[.62,.72,.13,.2],[2.3,.62,.1,-.3],[2.24,2.18,.14,.3],[.7,2.24,.09,0],[1.45,2.42,.08,.4]])Hi(g,y,v,_,T)}),Object.assign(t.userData,{r:2.1,reach:3.35,rim:1.2,floor:.255}),t}var Mu=Math.PI*2,Ma=(i,t,e)=>Math.max(t,Math.min(e,i)),pp=(i,t,e)=>i+(t-i)*e,wn=(i,t,e)=>{let n=Ma((e-i)/(t-i),0,1);return n*n*(3-2*n)},yu=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Be=(i,t)=>new Float32Array(Math.ceil(i*t));function ba(i,t,e,n,s,r,a=0){if(n>e*.45)return;let o=Math.exp(-6.91/(s*e)),l=Mu*n/e,c=2*o*Math.cos(l),u=-o*o,f=r*Math.sin(l),h=t.length,d=Math.min(i.length,a+h+Math.ceil(s*e*1.15)),m=0,x=0;for(let g=a;g<d;g++){let p=g-a,y=c*m+u*x+(p<h?f*t[p]:0);i[g]+=y,x=m,m=y}}function Re(i,t,e,n=.3){let s=Math.max(3,Math.round(i*t/1e3)),r=new Float32Array(s),a=0;for(let o=0;o<s;o++)r[o]=Math.sin(Math.PI*(o+.5)/s)**2*(1+n*(e()*2-1)*2),a+=r[o];for(let o=0;o<s;o++)r[o]/=a;return r}var be=(i,t,e,n,s,r)=>{let a=Math.round(e*t);for(let[o,l,c]of n)ba(i,s,t,o,c,l*r,a)},ya=(i,t,e,n)=>Le(Ye(i,t),e,n,.7,"low"),Ye=(i,t)=>{let e=new Float32Array(i);for(let n=0;n<i;n++)e[n]=t()*2-1;return e};function Le(i,t,e,n,s="band"){let r=new Float32Array(i.length),a=typeof e=="function"?e:()=>e,o=0,l=0,c=0,u=1/n,f=0,h=0,d=0;for(let m=0;m<i.length;m++){m%32===0&&(c=Math.tan(Math.PI*Ma(a(m/t),20,t*.45)/t),f=1/(1+c*(c+u)),h=c*f,d=c*h);let x=i[m]-o,g=f*l+h*x,p=o+h*l+d*x;l=2*g-l,o=2*p-o,r[m]=s==="band"?g*u:s==="low"?p:i[m]-u*g-p}return r}var ke=(i,t,e,n,s=0)=>{let r=Math.round(s*n),a=Math.min(t.length,i.length-r);for(let o=0;o<a;o++)i[r+o]+=t[o]*(typeof e=="function"?e(o/n):e)};function Ke(i,t,e){let n=Math.ceil(e*t)+3,s=Array.from({length:n},i);return r=>{let a=Ma(r*t,0,n-2.001),o=a|0,l=a-o;return pp(s[o],s[o+1],l*l*(3-2*l))}}function Lr(i,t,e,n,s,r,a){let o=Ye(2+a()*t/5e3|0,a);ba(i,o,t,n,s,r,Math.round(e*t)),ba(i,o,t,n*(1.5+a()*.9),s*.55,r*.6,Math.round(e*t))}function mi(i,t,e,{from:n=0,to:s,rate:r,amp:a=()=>1,lo:o,hi:l,t0:c=.0015,t1:u=.007,heavy:f=.75}){let h=n;for(;h<s;){let d=Math.max(.5,r(h));if(h+=-Math.log(1-e()*.9999)/d,h>=s)break;let m=Math.min(1,.035*(1-e())**-f);Lr(i,t,h,o*(l/o)**e(),pp(c,u,e()**2)*(.7+m),m*a(h),e)}}function xl(i,{f0:t,n:e,step:n,t:s,slope:r=.6,tilt:a=.5,split:o=.004,jitter:l=.06}){let c=[];for(let u=0;u<e;u++){let f=t*(1+n*u**1.08)*(1+(i()-.5)*l),h=(.45+.55*i())*(t/f)**a,d=s*(t/f)**r*(.75+.5*i());c.push([f,h,d],[f*(1+o*(.5+i())),h*(.4+.4*i()),d*.9])}return c}function H1(i,t,e,{hp:n=150,crest:s=0,tail:r=.01}={}){for(let c=0;c<2;c++){let u=Math.exp(-Mu*n/t),f=0,h=0;for(let d=0;d<i.length;d++){let m=i[d];h=u*(h+m-f),f=m,i[d]=h}}if(s){let c=0;for(let f of i)c+=f*f;let u=Math.sqrt(c/i.length)*s;for(let f=0;f<i.length;f++)i[f]=u*Math.tanh(i[f]/u)}let a=0;for(let c of i)a=Math.max(a,Math.abs(c));let o=Math.min(i.length,Math.round(r*t)),l=e/(a||1);for(let c=0;c<i.length;c++)i[c]*=l*Math.min(1,(i.length-c)/o);return i}function xu(i,t,e,n=.4){let s=Math.round(n*t),r=i.slice(s);for(let l=0;l<s;l++){let c=l/s;r[r.length-s+l]=r[r.length-s+l]*Math.cos(c*Math.PI/2)+i[l]*Math.sin(c*Math.PI/2)}let a=0;for(let l of r)a+=l*l;let o=e/Math.sqrt(a/r.length);for(let l=0;l<r.length;l++)r[l]*=o;return r}var fp=i=>xl(i,{f0:2380,n:15,step:.235,t:.34,slope:.75,tilt:.28}),_a=i=>xl(i,{f0:1120,n:9,step:.38,t:.07,slope:.6,tilt:.45}),vu=[[720,.9,.032],[1060,.55,.024],[330,.7,.05],[205,.5,.06]],yi=(i,t=.045)=>[[196,.22,t*1.4],[335,.42,t*1.2],[520,.8,t],[790,1,t*.85],[1180,.95,t*.66],[1760,.75,t*.5],[2650,.55,t*.36],[3900,.32,t*.26]].map(([e,n,s])=>[e*(.94+i()*.12),n*(.7+i()*.6),s]),dp=[[410,.6,.03],[930,.4,.02],[1900,.22,.012]],_u={glass:i=>xl(i,{f0:1860,n:8,step:.62,t:.42,slope:.7,tilt:.7,split:.003}),china:i=>xl(i,{f0:1240,n:8,step:.55,t:.17,slope:.8,tilt:.75,split:.005})},Sa={tape:{n:2,crest:7,peak:.42,make(i,t){let n=Be(i,1.27),s=a=>{let o=Ma(a/1.15,0,1);return o<.5?12*o*o/3:3*(-2*o+2)**2/3},r=Ke(t,24,1.15);mi(n,i,t,{to:1.15,rate:a=>60+1500*s(a),amp:a=>.35+.5*s(a),lo:2200,hi:7600,t0:8e-4,t1:.004,heavy:.42}),ke(n,Le(Ye(Math.round(i*1.15),t),i,a=>2400+2200*s(a),1.4),a=>.17*Math.min(1,s(a))*(.3+r(a)),i);for(let a of[.27,.43,.57,.71]){let o=1.15*(a+(t()-.5)*.02);for(let l=0;l<9;l++)Lr(n,i,o+t()*.012,1900+t()*5200,.004+t()*.006,.12+t()*.2,t);be(n,i,o,yi(t,.02),Re(i,1.2,t),.22)}for(let a=0;a<14;a++)Lr(n,i,1.15-.03+t()*.03,2400+t()*6e3,.005,.16+t()*.26,t);return n}},film:{n:3,crest:8,peak:.36,make(i,t){let n=Be(i,1.05),s=Ke(t,13,.95),r=a=>wn(0,.05,a)*(1-wn(.35,.95,a)*.93);return mi(n,i,t,{to:.95,rate:a=>50+1300*r(a)*s(a)**1.4,amp:a=>.25+r(a),lo:1500,hi:8200,t0:.001,t1:.01,heavy:.58}),ke(n,Le(Ye(Math.round(i*.95),t),i,a=>3900-1400*a,.9),a=>.085*r(a)*s(a),i),n}},lidLift:{n:3,peak:.42,make(i,t){let e=Be(i,.26),n=Ke(t,90,.26);return ke(e,Le(Ye(Math.round(i*.2),t),i,s=>1200+1200*wn(0,.12,s),.9),s=>.55*wn(0,.012,s)*(1-wn(.03,.17,s))*(.25+n(s)),i),be(e,i,.006,yi(t,.032),Re(i,.9,t,.6),.8),mi(e,i,t,{from:.03,to:.2,rate:()=>90,lo:700,hi:2600,t0:.003,t1:.008,amp:()=>.2}),e}},lidStop:{n:2,peak:.34,make(i,t){let e=Be(i,.16);return be(e,i,0,yi(t,.03),Re(i,1.1,t,.3),1),mi(e,i,t,{to:.09,rate:()=>120,lo:600,hi:2400,t0:.002,t1:.007,amp:()=>.22}),e}},lidShut:{n:3,peak:.62,make(i,t){let e=Be(i,.3);be(e,i,0,yi(t,.05),Re(i,.8,t,.5),1),be(e,i,.011+t()*.006,yi(t,.03),Re(i,.6,t,.6),.45),ke(e,Le(Ye(Math.round(i*.09),t),i,n=>1300-7e3*n,.7),n=>.42*Math.exp(-n*62),i);for(let n=0;n<3;n++)Lr(e,i,t()*.006,2600+t()*2600,.004,.3,t);return e}},foil:{n:2,crest:7,peak:.4,make(i,t){let n=Be(i,.84),s=Ke(t,30,.62+.2),r=a=>wn(0,.03,a)*(1-wn(.36,.62,a));return mi(n,i,t,{to:.62,rate:a=>30+2600*r(a)*(.35+s(a)),amp:a=>.3+.7*r(a),lo:1300,hi:6200,t0:7e-4,t1:.003,heavy:.42}),ke(n,Le(Ye(Math.round(i*.62),t),i,a=>1700+2600*a,1),a=>.24*r(a)*(.3+s(a)),i),mi(n,i,t,{to:.62+.18,rate:a=>70*(.4+r(a)),amp:a=>a<.62?.8:.35,lo:2800,hi:8800,t0:.006,t1:.024,heavy:.55}),n}},slide:{n:3,peak:.3,make(i,t){let n=Be(i,.52),s=o=>{let l=o/.42;return l<.5?4*l*l:(2-2*l)**2},r=Ke(t,70,.42),a=Ke(t,11,.42);return ke(n,Le(ya(Math.round(i*.42),t,i,4200),i,o=>1300+1500*s(o),.8),o=>.5*s(o)*(.45+.6*r(o))*(.5+a(o)),i),ke(n,Le(Ye(Math.round(i*.42),t),i,520,1.1),o=>.36*s(o)*(.4+r(o)),i),be(n,i,.42*.93,[[430,1,.022],[980,.6,.014],[2100,.3,.008]],Re(i,1.6,t),.5),n}},slideIn:{n:2,peak:.36,make(i,t){let n=Be(i,.44),s=a=>{let o=a/.3;return o<.5?4*o*o:(2-2*o)**2},r=Ke(t,70,.3);return ke(n,Le(ya(Math.round(i*.3),t,i,4200),i,a=>1200+1300*s(a),.8),a=>.5*s(a)*(.4+r(a)),i),be(n,i,.3*.97,yi(t,.026),Re(i,.9,t),.7),n}},put:{n:3,peak:.42,make(i,t){let e=Be(i,.32),n=.02+t()*.012;for(let[s,r]of[[0,1],[n,.55]])be(e,i,s,yi(t,.042),Re(i,.75,t,.4),r),be(e,i,s,dp,Re(i,.7,t,.5),r*.7);return mi(e,i,t,{from:.01,to:.12,rate:()=>160,lo:500,hi:1700,t0:.004,t1:.012,amp:s=>.22*(1-s/.12)}),e}},pick:{n:2,peak:.3,make(i,t){let e=Be(i,.3),n=Ke(t,60,.3);return be(e,i,0,yi(t,.035),Re(i,1,t),.8),ke(e,Le(Ye(Math.round(i*.2),t),i,s=>1100+2600*s,.9),s=>.42*wn(0,.03,s)*(1-wn(.06,.2,s))*(.35+n(s)),i,.03),e}},zipLift:{n:3,peak:.34,make(i,t){let e=Be(i,.16);return be(e,i,0,_a(t),Re(i,.18,t,.6),1),be(e,i,0,vu,Re(i,.5,t),.5),be(e,i,.007+t()*.003,[[1480,.6,.05],[3260,.5,.035],[5150,.4,.02]],Re(i,.15,t),.7),e}},zipStop:{n:4,peak:.6,make(i,t){let e=Be(i,.62),n=fp(t);be(e,i,0,n,Re(i,.13,t,.5),1),be(e,i,.0032+t()*.0016,n,Re(i,.1,t,.5),.35),be(e,i,0,_a(t),Re(i,.22,t,.4),.7),be(e,i,0,vu,Re(i,.6,t),.35);for(let s=0;s<4;s++)Lr(e,i,t()*.001,6e3+t()*6e3,.003,.35,t);return e}},zipShut:{n:4,peak:.68,make(i,t){let e=Be(i,.4),n=fp(t).map(([s,r,a])=>[s*.93,r,a*.2+.008]);return be(e,i,0,n,Re(i,.16,t,.6),.85),be(e,i,0,_a(t).map(([s,r,a])=>[s*.86,r,a*1.1]),Re(i,.3,t,.5),1.1),be(e,i,0,vu,Re(i,.9,t),1.3),be(e,i,.009+t()*.005,_a(t),Re(i,.16,t,.6),.42),be(e,i,.026+t()*.01,n,Re(i,.12,t),.12),e}},flint:{n:4,peak:.44,make(i,t){let e=Be(i,.3),n=[[2980,.9,.008],[4350,1,.007],[6100,.7,.005],[8600,.35,.004]],s=[[1580,.8,.014],[2260,.6,.012]],r=.002,a=0;for(;r<.12;){let l=r/.12,c=Math.sin(Math.PI*Math.min(1,l*.9+.12))**.7,u=c*(.55+.45*t()),f=Ye(Math.round(i*7e-4),t);for(let h=0;h<f.length;h++)f[h]/=6;be(e,i,r,n,f,u),a++%2===0&&be(e,i,r,s,f,u*.8),r+=.0044/Math.max(.3,c)*(.85+t()*.3)}let o=Ke(t,260,.13);ke(e,Le(Le(Ye(Math.round(i*.125),t),i,l=>3e3+16e3*l,.8),i,1500,.7,"high"),l=>.26*Math.sin(Math.PI*Ma(l/.122,0,1))**.8*(.25+.9*o(l)),i);for(let l=0,c=.132;l<4;l++)be(e,i,c,[...n.slice(0,2),s[0]],Re(i,.15,t),.16*.68**l),c+=.013*1.4**l;return e}},whoomp:{n:3,hp:45,peak:.42,make(i,t){let n=Math.round(i*.5),s=Be(i,.5),r=Ke(t,26,.5),a=l=>wn(0,.022,l)*Math.exp(-Math.max(0,l-.03)*9.5);ke(s,Le(Ye(n,t),i,l=>170+900*Math.exp(-Math.abs(l-.035)*14),.8,"low"),l=>1.5*a(l)*(.6+.6*r(l)),i),ke(s,Le(Ye(n,t),i,l=>1250-1200*l,.8),l=>.62*a(l)*(.4+r(l)),i);let o=0;for(let l=0;l<n;l++){let c=l/i;o+=Mu*(62+58*Math.exp(-c*16))/i,s[l]+=.16*Math.sin(o)*a(c)}return s}},snuff:{n:2,peak:.16,make(i,t){let e=Be(i,.16);return ke(e,Le(Ye(Math.round(i*.15),t),i,n=>700-3e3*n,.7),n=>wn(0,.006,n)*Math.exp(-n*34),i),e}},catchFire:{n:2,crest:9,peak:.34,make(i,t){let n=Be(i,1.1),s=Ke(t,9,1.1),r=a=>wn(0,.16,a)*(1-wn(.5,1.1,a)*.9);return mi(n,i,t,{to:1.1-.02,rate:a=>20+300*r(a)*(.3+s(a)),lo:1100,hi:6200,t0:8e-4,t1:.006,heavy:.6}),ke(n,Le(Ye(Math.round(i*1.1),t),i,a=>1700+700*s(a),.8),a=>.05*r(a)*(.4+s(a)),i),n}},tap:{n:3,peak:.46,make(i,t){let e=Be(i,.3);for(let[n,s]of[[0,1],[.158,.82]])be(e,i,n+t()*.004,[[390,.55,.02],[720,1,.017],[1340,.9,.012],[2350,.5,.008]].map(([r,a,o])=>[r*(.95+t()*.1),a,o]),Re(i,.9,t,.25),s),ke(e,Le(Ye(Math.round(i*.012),t),i,2300,.8),r=>.1*s*Math.exp(-r*420),i,n);return e}},ash:{n:3,crest:8,peak:.12,make(i,t){let e=Be(i,.34);return mi(e,i,t,{to:.2,rate:n=>330*Math.exp(-n*11),lo:700,hi:3300,t0:.002,t1:.006,heavy:.5}),e}},...Object.fromEntries(Object.entries(_u).map(([i,t])=>["stub_"+i,{n:2,crest:8,peak:.4,make(e,n){let r=Be(e,1.25),a=t(n),o=h=>Math.abs(Math.cos(h*27.4))*(1-wn(.52,.72,h)),l=Ke(n,55,1),c=h=>Math.exp(-h*3.4);be(r,e,0,a,Re(e,2.2,n,.2),.16),be(r,e,0,yi(n,.018),Re(e,1.8,n),.42);let u=Le(Ye(Math.round(e*.74),n),e,h=>1500+1100*o(h),.8);for(let h=0;h<u.length;h++)u[h]*=o(h/e)*(.3+.8*l(h/e));ke(r,u,.36,e);let f=u.map(h=>h*.004);for(let[h,d,m]of a.slice(0,8))ba(r,f,e,h,m*.4,d*.5);return mi(r,e,n,{to:.7,rate:h=>230*o(h),lo:900,hi:4200,t0:.002,t1:.006,amp:()=>.55}),mi(r,e,n,{to:1,rate:h=>190*c(h),lo:2300,hi:9e3,t0:8e-4,t1:.005,heavy:.95,amp:h=>.9*c(h)}),ke(r,Le(Ye(Math.round(e*1),n),e,h=>5200-2600*h,.7),h=>.075*wn(0,.03,h)*c(h)*(.5+l(h)),e),r}}])),...Object.fromEntries([["zipGlide",i=>_a(i),.62,.24,2300],["packGlide",i=>yi(i,.02),.62,.22,1250],["dish_glass",_u.glass,.9,.15,1700],["dish_china",_u.china,.9,.15,1450]].map(([i,t,e,n,s])=>[i,{n:2,peak:n,make(r,a){let o=Be(r,e+.34),l=t(a),c=m=>(1-m/e)**1.6*wn(0,.05,m),u=Ke(a,48,e),f=Ke(a,9,e),h=Le(ya(Math.round(r*e),a,r,3600),r,m=>s*(.45+.6*c(m)),.7);for(let m=0;m<h.length;m++){let x=m/r;h[m]*=c(x)*(.3+.8*u(x))*(.5+f(x))}ke(o,h,.4,r);let d=h.map(m=>m*.006);for(let[m,x,g]of l.slice(0,10))ba(o,d,r,m,g*.6,x*.7);return be(o,r,e*.94,l,Re(r,1,a),.05),be(o,r,e*.94,dp,Re(r,1.2,a),.16),o}}])),ember:{n:22,peak:.5,make(i,t){let e=Be(i,.03);for(let n=0,s=0;n<1+(t()*3|0);n++)Lr(e,i,s,1300*6**t(),.0012+t()**2*.009,.4+t()*.6,t),s+=t()*.006;return e}}},mp={flame:(i,t)=>{let n=Math.round(i*5.4),s=Be(i,5.4),r=Ke(t,11,5.4),a=Ke(t,4.2,5.4),o=Ke(t,23,5.4),l=c=>.25+.75*r(c)*(.4+.8*a(c))+.2*o(c);return ke(s,Le(Ye(n,t),i,c=>260+420*r(c),.75,"low"),c=>l(c)**1.4,i),ke(s,Le(Ye(n,t),i,c=>760+620*o(c),.8),c=>.42*l(c)**2,i),xu(s,i,.16)},inhale:(i,t)=>{let n=Math.round(i*4.4),s=Be(i,4.4),r=Ke(t,7,4.4),a=Ke(t,38,4.4),o=ya(n,t,i,3e3);return ke(s,Le(o,i,l=>980+150*r(l),1.5),l=>.8+.3*a(l),i),ke(s,Le(o,i,l=>2150+240*r(l),2),l=>.55+.25*a(l),i),ke(s,Le(Ye(n,t),i,420,.8),l=>.22*(.6+.5*r(l)),i),xu(s,i,.16)},exhale:(i,t)=>{let n=Math.round(i*4.4),s=Be(i,4.4),r=Ke(t,5,4.4),a=Ke(t,30,4.4),o=ya(n,t,i,1900);return ke(s,Le(o,i,l=>580+130*r(l),1.1),l=>.9+.35*a(l),i),ke(s,Le(o,i,l=>1350+200*r(l),1.5),l=>.62+.3*a(l),i),xu(s,i,.16)}};function V1(i,t){let n=Math.round(i*.5);return[0,1].map(s=>{let r=Ye(n,t),a=0;for(let l=0;l<n;l++){let c=l/i,u=.18+.72*Math.min(1,c/.28);a+=(r[l]-a)*(1-u),r[l]=l<i*.011?0:a*Math.exp(-c*13.8)*.5}for(let[l,c]of[[7.3,.5],[11.9,.38],[17.2,.3],[23.8,.22],[31.1,.16]])r[Math.round((l+s*1.7)/1e3*i)]+=c*(s?.9:1);let o=0;for(let l of r)o+=l*l;return o=1/Math.sqrt(o),r.map(l=>l*o)})}var G1=(i,t,e)=>{let n=Sa[i],s=yu(i.length*7919+i.charCodeAt(0)*131+t*977+5);return H1(n.make(e,s),e,n.peak,n)},gp=(i,t)=>i==="~room"?V1(t,yu(9)):[i[0]==="~"?mp[i.slice(1)](t,yu(41)):G1(i.replace(/\d+$/,""),+i.match(/\d+$/)[0],t)],xp=["~room",...Object.keys(mp).map(i=>"~"+i),...Object.keys(Sa).flatMap(i=>Array.from({length:Sa[i].n},(t,e)=>i+e))];var vp=`(()=>{var G=Math.PI*2,j=(t,n,o)=>Math.max(n,Math.min(o,t)),N=(t,n,o)=>t+(n-t)*o,v=(t,n,o)=>{let e=j((o-t)/(n-t),0,1);return e*e*(3-2*e)},z=t=>()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},g=(t,n)=>new Float32Array(Math.ceil(t*n));function F(t,n,o,e,h,l,a=0){if(e>o*.45)return;let i=Math.exp(-6.91/(h*o)),c=G*e/o,p=2*i*Math.cos(c),T=-i*i,M=l*Math.sin(c),u=n.length,x=Math.min(t.length,a+u+Math.ceil(h*o*1.15)),f=0,A=0;for(let I=a;I<x;I++){let O=I-a,Y=p*f+T*A+(O<u?M*n[O]:0);t[I]+=Y,A=f,f=Y}}function k(t,n,o,e=.3){let h=Math.max(3,Math.round(t*n/1e3)),l=new Float32Array(h),a=0;for(let i=0;i<h;i++)l[i]=Math.sin(Math.PI*(i+.5)/h)**2*(1+e*(o()*2-1)*2),a+=l[i];for(let i=0;i<h;i++)l[i]/=a;return l}var m=(t,n,o,e,h,l)=>{let a=Math.round(o*n);for(let[i,c,p]of e)F(t,h,n,i,p,c*l,a)},_=(t,n,o,e)=>d(b(t,n),o,e,.7,"low"),b=(t,n)=>{let o=new Float32Array(t);for(let e=0;e<t;e++)o[e]=n()*2-1;return o};function d(t,n,o,e,h="band"){let l=new Float32Array(t.length),a=typeof o=="function"?o:()=>o,i=0,c=0,p=0,T=1/e,M=0,u=0,x=0;for(let f=0;f<t.length;f++){f%32===0&&(p=Math.tan(Math.PI*j(a(f/n),20,n*.45)/n),M=1/(1+p*(p+T)),u=p*M,x=p*u);let A=t[f]-i,I=M*c+u*A,O=i+u*c+x*A;c=2*I-c,i=2*O-i,l[f]=h==="band"?I*T:h==="low"?O:t[f]-T*I-O}return l}var r=(t,n,o,e,h=0)=>{let l=Math.round(h*e),a=Math.min(n.length,t.length-l);for(let i=0;i<a;i++)t[l+i]+=n[i]*(typeof o=="function"?o(i/e):o)};function y(t,n,o){let e=Math.ceil(o*n)+3,h=Array.from({length:e},t);return l=>{let a=j(l*n,0,e-2.001),i=a|0,c=a-i;return N(h[i],h[i+1],c*c*(3-2*c))}}function L(t,n,o,e,h,l,a){let i=b(2+a()*n/5e3|0,a);F(t,i,n,e,h,l,Math.round(o*n)),F(t,i,n,e*(1.5+a()*.9),h*.55,l*.6,Math.round(o*n))}function w(t,n,o,{from:e=0,to:h,rate:l,amp:a=()=>1,lo:i,hi:c,t0:p=.0015,t1:T=.007,heavy:M=.75}){let u=e;for(;u<h;){let x=Math.max(.5,l(u));if(u+=-Math.log(1-o()*.9999)/x,u>=h)break;let f=Math.min(1,.035*(1-o())**-M);L(t,n,u,i*(c/i)**o(),N(p,T,o()**2)*(.7+f),f*a(u),o)}}function E(t,{f0:n,n:o,step:e,t:h,slope:l=.6,tilt:a=.5,split:i=.004,jitter:c=.06}){let p=[];for(let T=0;T<o;T++){let M=n*(1+e*T**1.08)*(1+(t()-.5)*c),u=(.45+.55*t())*(n/M)**a,x=h*(n/M)**l*(.75+.5*t());p.push([M,u,x],[M*(1+i*(.5+t())),u*(.4+.4*t()),x*.9])}return p}function J(t,n,o,{hp:e=150,crest:h=0,tail:l=.01}={}){for(let p=0;p<2;p++){let T=Math.exp(-G*e/n),M=0,u=0;for(let x=0;x<t.length;x++){let f=t[x];u=T*(u+f-M),M=f,t[x]=u}}if(h){let p=0;for(let M of t)p+=M*M;let T=Math.sqrt(p/t.length)*h;for(let M=0;M<t.length;M++)t[M]=T*Math.tanh(t[M]/T)}let a=0;for(let p of t)a=Math.max(a,Math.abs(p));let i=Math.min(t.length,Math.round(l*n)),c=o/(a||1);for(let p=0;p<t.length;p++)t[p]*=c*Math.min(1,(t.length-p)/i);return t}function B(t,n,o,e=.4){let h=Math.round(e*n),l=t.slice(h);for(let c=0;c<h;c++){let p=c/h;l[l.length-h+c]=l[l.length-h+c]*Math.cos(p*Math.PI/2)+t[c]*Math.sin(p*Math.PI/2)}let a=0;for(let c of l)a+=c*c;let i=o/Math.sqrt(a/l.length);for(let c=0;c<l.length;c++)l[c]*=i;return l}var $=t=>E(t,{f0:2380,n:15,step:.235,t:.34,slope:.75,tilt:.28}),P=t=>E(t,{f0:1120,n:9,step:.38,t:.07,slope:.6,tilt:.45}),D=[[720,.9,.032],[1060,.55,.024],[330,.7,.05],[205,.5,.06]],S=(t,n=.045)=>[[196,.22,n*1.4],[335,.42,n*1.2],[520,.8,n],[790,1,n*.85],[1180,.95,n*.66],[1760,.75,n*.5],[2650,.55,n*.36],[3900,.32,n*.26]].map(([o,e,h])=>[o*(.94+t()*.12),e*(.7+t()*.6),h]),H=[[410,.6,.03],[930,.4,.02],[1900,.22,.012]],q={glass:t=>E(t,{f0:1860,n:8,step:.62,t:.42,slope:.7,tilt:.7,split:.003}),china:t=>E(t,{f0:1240,n:8,step:.55,t:.17,slope:.8,tilt:.75,split:.005})},C={tape:{n:2,crest:7,peak:.42,make(t,n){let e=g(t,1.27),h=a=>{let i=j(a/1.15,0,1);return i<.5?12*i*i/3:3*(-2*i+2)**2/3},l=y(n,24,1.15);w(e,t,n,{to:1.15,rate:a=>60+1500*h(a),amp:a=>.35+.5*h(a),lo:2200,hi:7600,t0:8e-4,t1:.004,heavy:.42}),r(e,d(b(Math.round(t*1.15),n),t,a=>2400+2200*h(a),1.4),a=>.17*Math.min(1,h(a))*(.3+l(a)),t);for(let a of[.27,.43,.57,.71]){let i=1.15*(a+(n()-.5)*.02);for(let c=0;c<9;c++)L(e,t,i+n()*.012,1900+n()*5200,.004+n()*.006,.12+n()*.2,n);m(e,t,i,S(n,.02),k(t,1.2,n),.22)}for(let a=0;a<14;a++)L(e,t,1.15-.03+n()*.03,2400+n()*6e3,.005,.16+n()*.26,n);return e}},film:{n:3,crest:8,peak:.36,make(t,n){let e=g(t,1.05),h=y(n,13,.95),l=a=>v(0,.05,a)*(1-v(.35,.95,a)*.93);return w(e,t,n,{to:.95,rate:a=>50+1300*l(a)*h(a)**1.4,amp:a=>.25+l(a),lo:1500,hi:8200,t0:.001,t1:.01,heavy:.58}),r(e,d(b(Math.round(t*.95),n),t,a=>3900-1400*a,.9),a=>.085*l(a)*h(a),t),e}},lidLift:{n:3,peak:.42,make(t,n){let o=g(t,.26),e=y(n,90,.26);return r(o,d(b(Math.round(t*.2),n),t,h=>1200+1200*v(0,.12,h),.9),h=>.55*v(0,.012,h)*(1-v(.03,.17,h))*(.25+e(h)),t),m(o,t,.006,S(n,.032),k(t,.9,n,.6),.8),w(o,t,n,{from:.03,to:.2,rate:()=>90,lo:700,hi:2600,t0:.003,t1:.008,amp:()=>.2}),o}},lidStop:{n:2,peak:.34,make(t,n){let o=g(t,.16);return m(o,t,0,S(n,.03),k(t,1.1,n,.3),1),w(o,t,n,{to:.09,rate:()=>120,lo:600,hi:2400,t0:.002,t1:.007,amp:()=>.22}),o}},lidShut:{n:3,peak:.62,make(t,n){let o=g(t,.3);m(o,t,0,S(n,.05),k(t,.8,n,.5),1),m(o,t,.011+n()*.006,S(n,.03),k(t,.6,n,.6),.45),r(o,d(b(Math.round(t*.09),n),t,e=>1300-7e3*e,.7),e=>.42*Math.exp(-e*62),t);for(let e=0;e<3;e++)L(o,t,n()*.006,2600+n()*2600,.004,.3,n);return o}},foil:{n:2,crest:7,peak:.4,make(t,n){let e=g(t,.84),h=y(n,30,.62+.2),l=a=>v(0,.03,a)*(1-v(.36,.62,a));return w(e,t,n,{to:.62,rate:a=>30+2600*l(a)*(.35+h(a)),amp:a=>.3+.7*l(a),lo:1300,hi:6200,t0:7e-4,t1:.003,heavy:.42}),r(e,d(b(Math.round(t*.62),n),t,a=>1700+2600*a,1),a=>.24*l(a)*(.3+h(a)),t),w(e,t,n,{to:.62+.18,rate:a=>70*(.4+l(a)),amp:a=>a<.62?.8:.35,lo:2800,hi:8800,t0:.006,t1:.024,heavy:.55}),e}},slide:{n:3,peak:.3,make(t,n){let e=g(t,.52),h=i=>{let c=i/.42;return c<.5?4*c*c:(2-2*c)**2},l=y(n,70,.42),a=y(n,11,.42);return r(e,d(_(Math.round(t*.42),n,t,4200),t,i=>1300+1500*h(i),.8),i=>.5*h(i)*(.45+.6*l(i))*(.5+a(i)),t),r(e,d(b(Math.round(t*.42),n),t,520,1.1),i=>.36*h(i)*(.4+l(i)),t),m(e,t,.42*.93,[[430,1,.022],[980,.6,.014],[2100,.3,.008]],k(t,1.6,n),.5),e}},slideIn:{n:2,peak:.36,make(t,n){let e=g(t,.44),h=a=>{let i=a/.3;return i<.5?4*i*i:(2-2*i)**2},l=y(n,70,.3);return r(e,d(_(Math.round(t*.3),n,t,4200),t,a=>1200+1300*h(a),.8),a=>.5*h(a)*(.4+l(a)),t),m(e,t,.3*.97,S(n,.026),k(t,.9,n),.7),e}},put:{n:3,peak:.42,make(t,n){let o=g(t,.32),e=.02+n()*.012;for(let[h,l]of[[0,1],[e,.55]])m(o,t,h,S(n,.042),k(t,.75,n,.4),l),m(o,t,h,H,k(t,.7,n,.5),l*.7);return w(o,t,n,{from:.01,to:.12,rate:()=>160,lo:500,hi:1700,t0:.004,t1:.012,amp:h=>.22*(1-h/.12)}),o}},pick:{n:2,peak:.3,make(t,n){let o=g(t,.3),e=y(n,60,.3);return m(o,t,0,S(n,.035),k(t,1,n),.8),r(o,d(b(Math.round(t*.2),n),t,h=>1100+2600*h,.9),h=>.42*v(0,.03,h)*(1-v(.06,.2,h))*(.35+e(h)),t,.03),o}},zipLift:{n:3,peak:.34,make(t,n){let o=g(t,.16);return m(o,t,0,P(n),k(t,.18,n,.6),1),m(o,t,0,D,k(t,.5,n),.5),m(o,t,.007+n()*.003,[[1480,.6,.05],[3260,.5,.035],[5150,.4,.02]],k(t,.15,n),.7),o}},zipStop:{n:4,peak:.6,make(t,n){let o=g(t,.62),e=$(n);m(o,t,0,e,k(t,.13,n,.5),1),m(o,t,.0032+n()*.0016,e,k(t,.1,n,.5),.35),m(o,t,0,P(n),k(t,.22,n,.4),.7),m(o,t,0,D,k(t,.6,n),.35);for(let h=0;h<4;h++)L(o,t,n()*.001,6e3+n()*6e3,.003,.35,n);return o}},zipShut:{n:4,peak:.68,make(t,n){let o=g(t,.4),e=$(n).map(([h,l,a])=>[h*.93,l,a*.2+.008]);return m(o,t,0,e,k(t,.16,n,.6),.85),m(o,t,0,P(n).map(([h,l,a])=>[h*.86,l,a*1.1]),k(t,.3,n,.5),1.1),m(o,t,0,D,k(t,.9,n),1.3),m(o,t,.009+n()*.005,P(n),k(t,.16,n,.6),.42),m(o,t,.026+n()*.01,e,k(t,.12,n),.12),o}},flint:{n:4,peak:.44,make(t,n){let o=g(t,.3),e=[[2980,.9,.008],[4350,1,.007],[6100,.7,.005],[8600,.35,.004]],h=[[1580,.8,.014],[2260,.6,.012]],l=.002,a=0;for(;l<.12;){let c=l/.12,p=Math.sin(Math.PI*Math.min(1,c*.9+.12))**.7,T=p*(.55+.45*n()),M=b(Math.round(t*7e-4),n);for(let u=0;u<M.length;u++)M[u]/=6;m(o,t,l,e,M,T),a++%2===0&&m(o,t,l,h,M,T*.8),l+=.0044/Math.max(.3,p)*(.85+n()*.3)}let i=y(n,260,.13);r(o,d(d(b(Math.round(t*.125),n),t,c=>3e3+16e3*c,.8),t,1500,.7,"high"),c=>.26*Math.sin(Math.PI*j(c/.122,0,1))**.8*(.25+.9*i(c)),t);for(let c=0,p=.132;c<4;c++)m(o,t,p,[...e.slice(0,2),h[0]],k(t,.15,n),.16*.68**c),p+=.013*1.4**c;return o}},whoomp:{n:3,hp:45,peak:.42,make(t,n){let e=Math.round(t*.5),h=g(t,.5),l=y(n,26,.5),a=c=>v(0,.022,c)*Math.exp(-Math.max(0,c-.03)*9.5);r(h,d(b(e,n),t,c=>170+900*Math.exp(-Math.abs(c-.035)*14),.8,"low"),c=>1.5*a(c)*(.6+.6*l(c)),t),r(h,d(b(e,n),t,c=>1250-1200*c,.8),c=>.62*a(c)*(.4+l(c)),t);let i=0;for(let c=0;c<e;c++){let p=c/t;i+=G*(62+58*Math.exp(-p*16))/t,h[c]+=.16*Math.sin(i)*a(p)}return h}},snuff:{n:2,peak:.16,make(t,n){let o=g(t,.16);return r(o,d(b(Math.round(t*.15),n),t,e=>700-3e3*e,.7),e=>v(0,.006,e)*Math.exp(-e*34),t),o}},catchFire:{n:2,crest:9,peak:.34,make(t,n){let e=g(t,1.1),h=y(n,9,1.1),l=a=>v(0,.16,a)*(1-v(.5,1.1,a)*.9);return w(e,t,n,{to:1.1-.02,rate:a=>20+300*l(a)*(.3+h(a)),lo:1100,hi:6200,t0:8e-4,t1:.006,heavy:.6}),r(e,d(b(Math.round(t*1.1),n),t,a=>1700+700*h(a),.8),a=>.05*l(a)*(.4+h(a)),t),e}},tap:{n:3,peak:.46,make(t,n){let o=g(t,.3);for(let[e,h]of[[0,1],[.158,.82]])m(o,t,e+n()*.004,[[390,.55,.02],[720,1,.017],[1340,.9,.012],[2350,.5,.008]].map(([l,a,i])=>[l*(.95+n()*.1),a,i]),k(t,.9,n,.25),h),r(o,d(b(Math.round(t*.012),n),t,2300,.8),l=>.1*h*Math.exp(-l*420),t,e);return o}},ash:{n:3,crest:8,peak:.12,make(t,n){let o=g(t,.34);return w(o,t,n,{to:.2,rate:e=>330*Math.exp(-e*11),lo:700,hi:3300,t0:.002,t1:.006,heavy:.5}),o}},...Object.fromEntries(Object.entries(q).map(([t,n])=>["stub_"+t,{n:2,crest:8,peak:.4,make(o,e){let l=g(o,1.25),a=n(e),i=u=>Math.abs(Math.cos(u*27.4))*(1-v(.52,.72,u)),c=y(e,55,1),p=u=>Math.exp(-u*3.4);m(l,o,0,a,k(o,2.2,e,.2),.16),m(l,o,0,S(e,.018),k(o,1.8,e),.42);let T=d(b(Math.round(o*.74),e),o,u=>1500+1100*i(u),.8);for(let u=0;u<T.length;u++)T[u]*=i(u/o)*(.3+.8*c(u/o));r(l,T,.36,o);let M=T.map(u=>u*.004);for(let[u,x,f]of a.slice(0,8))F(l,M,o,u,f*.4,x*.5);return w(l,o,e,{to:.7,rate:u=>230*i(u),lo:900,hi:4200,t0:.002,t1:.006,amp:()=>.55}),w(l,o,e,{to:1,rate:u=>190*p(u),lo:2300,hi:9e3,t0:8e-4,t1:.005,heavy:.95,amp:u=>.9*p(u)}),r(l,d(b(Math.round(o*1),e),o,u=>5200-2600*u,.7),u=>.075*v(0,.03,u)*p(u)*(.5+c(u)),o),l}}])),...Object.fromEntries([["zipGlide",t=>P(t),.62,.24,2300],["packGlide",t=>S(t,.02),.62,.22,1250],["dish_glass",q.glass,.9,.15,1700],["dish_china",q.china,.9,.15,1450]].map(([t,n,o,e,h])=>[t,{n:2,peak:e,make(l,a){let i=g(l,o+.34),c=n(a),p=f=>(1-f/o)**1.6*v(0,.05,f),T=y(a,48,o),M=y(a,9,o),u=d(_(Math.round(l*o),a,l,3600),l,f=>h*(.45+.6*p(f)),.7);for(let f=0;f<u.length;f++){let A=f/l;u[f]*=p(A)*(.3+.8*T(A))*(.5+M(A))}r(i,u,.4,l);let x=u.map(f=>f*.006);for(let[f,A,I]of c.slice(0,10))F(i,x,l,f,I*.6,A*.7);return m(i,l,o*.94,c,k(l,1,a),.05),m(i,l,o*.94,H,k(l,1.2,a),.16),i}}])),ember:{n:22,peak:.5,make(t,n){let o=g(t,.03);for(let e=0,h=0;e<1+(n()*3|0);e++)L(o,t,h,1300*6**n(),.0012+n()**2*.009,.4+n()*.6,n),h+=n()*.006;return o}}},U={flame:(t,n)=>{let e=Math.round(t*5.4),h=g(t,5.4),l=y(n,11,5.4),a=y(n,4.2,5.4),i=y(n,23,5.4),c=p=>.25+.75*l(p)*(.4+.8*a(p))+.2*i(p);return r(h,d(b(e,n),t,p=>260+420*l(p),.75,"low"),p=>c(p)**1.4,t),r(h,d(b(e,n),t,p=>760+620*i(p),.8),p=>.42*c(p)**2,t),B(h,t,.16)},inhale:(t,n)=>{let e=Math.round(t*4.4),h=g(t,4.4),l=y(n,7,4.4),a=y(n,38,4.4),i=_(e,n,t,3e3);return r(h,d(i,t,c=>980+150*l(c),1.5),c=>.8+.3*a(c),t),r(h,d(i,t,c=>2150+240*l(c),2),c=>.55+.25*a(c),t),r(h,d(b(e,n),t,420,.8),c=>.22*(.6+.5*l(c)),t),B(h,t,.16)},exhale:(t,n)=>{let e=Math.round(t*4.4),h=g(t,4.4),l=y(n,5,4.4),a=y(n,30,4.4),i=_(e,n,t,1900);return r(h,d(i,t,c=>580+130*l(c),1.1),c=>.9+.35*a(c),t),r(h,d(i,t,c=>1350+200*l(c),1.5),c=>.62+.3*a(c),t),B(h,t,.16)}};function K(t,n){let e=Math.round(t*.5);return[0,1].map(h=>{let l=b(e,n),a=0;for(let c=0;c<e;c++){let p=c/t,T=.18+.72*Math.min(1,p/.28);a+=(l[c]-a)*(1-T),l[c]=c<t*.011?0:a*Math.exp(-p*13.8)*.5}for(let[c,p]of[[7.3,.5],[11.9,.38],[17.2,.3],[23.8,.22],[31.1,.16]])l[Math.round((c+h*1.7)/1e3*t)]+=p*(h?.9:1);let i=0;for(let c of l)i+=c*c;return i=1/Math.sqrt(i),l.map(c=>c*i)})}var Q=(t,n,o)=>{let e=C[t],h=z(t.length*7919+t.charCodeAt(0)*131+n*977+5);return J(e.make(o,h),o,e.peak,e)},W=(t,n)=>t==="~room"?K(n,z(9)):[t[0]==="~"?U[t.slice(1)](n,z(41)):Q(t.replace(/\\d+$/,""),+t.match(/\\d+$/)[0],n)],V=["~room",...Object.keys(U).map(t=>"~"+t),...Object.keys(C).flatMap(t=>Array.from({length:C[t].n},(n,o)=>t+o))];onmessage=({data:[t,n]})=>{for(let o of t){let e=W(o,n);postMessage([o,e],e.map(h=>h.buffer))}close()};})();
`;var q1=.32,wa=48e3,Ea=new Map,_p=new Map,bu=()=>null,fn=null,Ta=null,yl=null,Su=null,_l=null,Mp=i=>bu=i,X1=(i,t=wa)=>{let e=i+"@"+t;return Ea.has(e)||Ea.set(e,gp(i,t)),Ea.get(e)};function bp(){try{let i=URL.createObjectURL(new Blob([vp],{type:"text/javascript"})),t=new Worker(i);t.onmessage=({data:[e,n]})=>Ea.has(e+"@"+wa)||Ea.set(e+"@"+wa,n),t.onerror=()=>t.terminate(),t.postMessage([xp,wa]),setTimeout(()=>URL.revokeObjectURL(i),5e3)}catch{}}var wu=(i,t=wa)=>{let e=fn.bufs||=new Map;if(!e.has(i)){let n=X1(i,t),s=fn.createBuffer(n.length,n[0].length,t);n.forEach((r,a)=>s.copyToChannel(r,a)),e.set(i,s)}return e.get(i)};function Sp(){let i=bu();if(fn=i?.ctx||null,!fn)return!1;if(Ta?.context!==fn){Ta=fn.createGain(),Ta.connect(i.out),_l=fn.createGain();let t=fn.createConvolver();t.normalize=!1,t.buffer=wu("~room",fn.sampleRate),_l.connect(t).connect(i.out);let e=n=>{let s=fn.createBiquadFilter(),r=fn.createGain();return s.type="lowpass",s.frequency.value=2700,s.Q.value=.5,r.gain.value=q1,s.connect(r).connect(n),s};yl=e(i.out),Su=e(_l)}return!0}var yp=i=>1+(Math.random()-.5)*2*i;function Ve(i,{at:t=0,vol:e=1,rate:n=1,pan:s=0,air:r=.16,loose:a=.025,crisp:o=!1}={}){if(!Sp())return;let l=Sa[i],c=Math.random()*l.n|0;l.n>1&&c===_p.get(i)&&(c=(c+1)%l.n),_p.set(i,c);let u=fn.createBufferSource(),f=fn.createGain(),h=fn.createGain(),d=fn.createStereoPanner?.(),m=fn.currentTime+t;u.buffer=wu(i+c),u.playbackRate.value=n*yp(a),f.gain.value=e*yp(.1),h.gain.value=r,u.connect(f),d?(d.pan.value=s,f.connect(d).connect(o?Ta:yl)):f.connect(o?Ta:yl),f.connect(h).connect(o?_l:Su),u.start(m),u.onended=()=>{f.disconnect(),h.disconnect(),d?.disconnect()}}var Y1={flame:{src:"flame",vol:.13,lo:700,hi:1700},in:{src:"inhale",vol:.24,lo:1300,hi:3400,spark:40},out:{src:"exhale",vol:.36,lo:600,hi:2600},ember:{spark:3}};function Eu(i){if(!Sp())return{set(){},stop(){},dead:!0};let t=Y1[i],e=fn,n=0,s=0,r=null,a=null,o=null,l=0,c=e.currentTime;if(t.src){r=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createGain(),r.buffer=wu("~"+t.src),r.loop=!0,a.type="lowpass",a.Q.value=.5,a.frequency.value=t.lo,o.gain.value=0,r.connect(a).connect(o).connect(yl);let u=e.createGain();u.gain.value=.12,o.connect(u).connect(Su),r.start(0,Math.random()*r.buffer.duration)}return t.spark&&(l=setInterval(()=>{if(e!==fn||e.state!=="running")return;let u=e.currentTime;for(c=Math.max(c,u);c<u+.16;){let f=t.spark*n**1.5;if(f<.05){c=u+.16;break}c+=-Math.log(1-Math.random()*.999)/f,c<u+.4&&Ve("ember",{at:c-u,vol:Math.min(.8,.12*(1-Math.random())**-.6)*(.4+.6*n),loose:.35,air:.1,pan:-.1+Math.random()*.2})}},80)),{get dead(){return bu()?.ctx!==e},set(u,f=u){if(Math.abs(u-n)+Math.abs(f-s)<.02||(n=u,s=f,!r))return;let h=e.currentTime;o.gain.setTargetAtTime(u*t.vol,h,u>.02?.11:.09),a.frequency.setTargetAtTime(t.lo+(t.hi-t.lo)*f,h,.14)},stop(){if(clearInterval(l),!r)return;let u=e.currentTime;o.gain.setTargetAtTime(0,u,.07),r.stop(u+.6),r=null}}}var vl=(i,t)=>Math.min(1,Math.max(0,i/t))**.8,we={tape:()=>Ve("tape",{loose:.01,vol:.75}),film:()=>Ve("film",{vol:.75,pan:Math.random()*.5-.25}),foil:()=>Ve("foil",{vol:.78}),lidLift:()=>Ve("lidLift"),lidStop:i=>Ve("lidStop",{vol:vl(i,2.4)}),lidShut:i=>Ve("lidShut",{vol:vl(i,6),air:.2}),slide:()=>Ve("slide",{vol:.8}),slideIn:()=>Ve("slideIn"),put:()=>Ve("put",{air:.2}),pick:()=>Ve("pick",{air:.22}),zipLift:()=>Ve("zipLift",{air:.2,crisp:!0}),zipStop:i=>Ve("zipStop",{vol:vl(i,6),air:.3,loose:.012,crisp:!0}),zipShut:i=>Ve("zipShut",{vol:vl(i,5.5),air:.26,loose:.012,crisp:!0}),zipGlide:()=>Ve("zipGlide",{pan:.2}),packGlide:()=>Ve("packGlide",{pan:-.2}),flint:()=>Ve("flint",{vol:.85,air:.14,loose:.05}),whoomp:()=>Ve("whoomp"),snuff:()=>Ve("snuff"),catchFire:()=>Ve("catchFire"),tap:()=>Ve("tap"),ash:()=>Ve("ash",{pan:-.35,at:.01}),stub:i=>Ve("stub_"+i,{pan:-.3,vol:.8}),dish:i=>Ve("dish_"+i,{pan:-.3})};var Z1=(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},Ee=null,Aa=null,Ca=null,wp=0,Ra=Z1("sager.sound",!0);try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}var Ml=()=>Ca=Ee?{t:Ee.currentTime,w:performance.now()}:null,Ep=()=>!!(Ee&&Ca&&performance.now()-Ca.w>400&&Ee.currentTime-Ca.t<.02);function Tp(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;try{Ee=new i({latencyHint:"interactive"})}catch{Ee=new i}let t=Ee.createDynamicsCompressor();return t.threshold.value=-7,t.knee.value=6,t.ratio.value=8,t.attack.value=.003,t.release.value=.12,Aa=Ee.createGain(),Aa.gain.value=1.2,Aa.connect(t).connect(Ee.destination),Ml(),Ee}function Ap(){let i=Ee;return Ee=Aa=null,i?.close?.().catch(()=>{}),Tp()}function Cp(){if(Ra){if(Ee?.state==="running"){if(!Ep())return void Ml();Ap()}if((!Ee||Ee.state==="closed")&&Tp(),!!Ee){wp=performance.now(),Ee.resume().catch(()=>{});try{let i=Ee.createBufferSource();i.buffer=Ee.createBuffer(1,1,22050),i.connect(Ee.destination),i.start(0)}catch{}Ml()}}}for(let i of["touchend","pointerup","click","keydown"])addEventListener(i,Cp,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{Ee&&(document.hidden?(Ee.suspend().catch(()=>{}),Ca=null):Ra&&(Ee.resume().catch(()=>{}),Ml(),setTimeout(()=>{!document.hidden&&Ee&&(Ee.state!=="running"||Ep())&&Ap()},700)))});var Rp=()=>Ra&&Ee&&(Ee.state==="running"||performance.now()-wp<600)?{ctx:Ee,out:Aa}:null,Ip=()=>Ra;function Pp(i){Ra=i;try{localStorage.setItem("sager.sound",JSON.stringify(i))}catch{}i?Cp():Ee?.suspend().catch(()=>{})}var Rs=3.8,Fn=5.7,Dr=1.3,gi=3.52,Tu=2*(Rs+Dr),Au=Fn+.5,$1=.24;function Ia(i,{inside:t=!1,capTop:e=!1,capBottom:n=!1,inset:s=0}={}){let r=new Mr,a=t?-1:1,o=jh(Rs,Dr,s,$1,!1),l=null,c,u=(h,d)=>[(h+Rs)/(Tu*1.2),.25/Au];for(let[h,d,m]of i){let x=Math.sqrt(1-m*m),g=o.map(p=>r.v(p.x-p.nx*d,h,p.z-p.nz*d,p.nx*x*a,m*a,p.nz*x*a,p.u/Tu,1-(Fn-h)/Au,p.nz,0,-p.nx));if(l)for(let p=0;p+1<g.length;p++)t?r.quad(l[p],g[p],g[p+1],l[p+1]):r.quad(l[p],l[p+1],g[p+1],g[p]);l=g,c=[h,d]}let f=(h,d)=>{let[m,x]=h,g=(d?1:-1)*a,p=o.map(T=>{let E=T.x-T.nx*x,A=T.z-T.nz*x,[I,S]=u(E,A);return r.v(E,m,A,0,g,0,I,S,1,0,0)}),[y,v]=u(0,0),_=r.v(0,m+(d?.03:0),0,0,g,0,y,v,1,0,0);for(let T=0;T+1<p.length;T++)g>0?r.tri(_,p[T],p[T+1]):r.tri(_,p[T+1],p[T])};return e&&f(c,!0),n&&f(i[0],!1),r.build()}async function Lp(i,t){let e=t.emblem==="star",[n,[s,r],a,[o,l],[c,u]]=await Promise.all([di("zip-c"),i.relief("zip-d"),e?null:di("crown-c"),e?[]:i.relief("crown-d"),i.relief("steel-d")]);return{star:e,map:n,normal:s,orm:r,crown:a,crownN:o,crownO:l,steelN:c,steelO:u}}function J1(i,t,e=.16){let n=xa(i,e,9),s=n.length,r=14,a=[],o=[];for(let c=0;c<=r;c++){let u=Math.cos(c/r*Math.PI*.5)**.72,f=t*Math.sin(c/r*Math.PI*.5)**.92;for(let[h,d]of n)a.push(h*u,-d*u,f)}for(let c=0;c<r;c++)for(let u=0;u<s;u++){let f=c*s+u,h=c*s+(u+1)%s;o.push(f,f+s,h,h,f+s,h+s)}let l=new Ue;return l.setAttribute("position",new ie(a,3)),l.setIndex(o),l.computeVertexNormals(),l}function Dp(i,t){let e=new De,n=new De;n.position.y=-Fn/2,e.add(n);let s=new hi({map:i.map,normalMap:i.normal,normalScale:new ot(1,1),roughness:1,metalness:1,roughnessMap:i.orm,clearcoat:1,clearcoatMap:i.orm,clearcoatRoughness:.03,envMap:t,envMapIntensity:.62}),r={normalMap:i.steelN,normalScale:new ot(.07,.07),roughnessMap:i.steelO,metalness:1,envMap:t,envMapIntensity:.62},a=new We({...r,color:15133424,roughness:.95}),o=new We({...r,color:12173514,roughness:1.3}),l=new We({color:2827554,roughness:1}),c=4.8,u=D=>{let X=D.attributes.uv,B=D.type,$=B==="ExtrudeGeometry"?[1,1]:B==="BoxGeometry"?[1.2,1.2]:B==="CylinderGeometry"?[.6,.5]:[Tu,Au];if(!D.userData.cm){D.userData.cm=!0;for(let V=0;V<X.count;V++)X.setXY(V,X.getX(V)*$[0]/c,X.getY(V)*$[1]/c)}return D},f=(D,X,B=n,$=0,V=0,lt=0)=>{(X===a||X===o)&&u(D);let nt=new me(D,X);return nt.position.set($,V,lt),B.add(nt),nt},h=f(Ia([[0,.05,-.7],[.05,0,0],[gi-.02,0,0],[gi,.02,.7]],{capBottom:!0}),s);f(Ia([[1.5,0,0],[gi,0,0]],{inset:.06,inside:!0}),o);let d=new De,m=new De;d.position.set(-Rs/2-.02,gi+.01,0),m.position.copy(d.position).negate(),d.add(m),n.add(d);let x=[0,1,2,3,4,5].map(D=>{let X=Math.PI/2*(D/5),B=.17;return[Fn-B+Math.sin(X)*B,B*(1-Math.cos(X)),Math.sin(X)]}),g=f(Ia([[gi+.02,.02,-.7],[gi+.04,0,0],...x],{capTop:!0}),s,m);f(Ia([[gi+.02,0,0],[Fn-.2,0,0],[Fn-.08,.1,.8]],{inset:.07,inside:!0,capTop:!0}),o,m);for(let D=0;D<5;D++){let X=f(new ci(.075,.075,.19,14),a,D%2?d:n,D%2?0:-Rs/2-.02,D%2?0:gi+.01,(D-2)*.2);X.rotation.x=Math.PI/2}f(Ia([[1.4,0,0],[gi+.1,0,0],[gi+.13,.04,.8]],{inset:.075,capTop:!0}),a);let p=gi+.13,y=new pr;y.moveTo(-1.08,0),y.lineTo(-1.08,1.24),y.quadraticCurveTo(-1.08,1.38,-.94,1.38),y.lineTo(.62,1.38),y.quadraticCurveTo(.76,1.38,.76,1.24),y.lineTo(.76,.86),y.quadraticCurveTo(.8,.74,1,.74),y.lineTo(1.42,.74),y.quadraticCurveTo(1.56,.74,1.56,.58),y.lineTo(1.56,0);for(let[D,X]of[[.32,[-.68,-.16,.36]],[.7,[-.42,.1]],[1.08,[-.68,-.16,.36]]])for(let B of X){let $=new dr;$.absarc(B,D,.145,0,Math.PI*2),y.holes.push($)}let v=new fa(y,{depth:.04,bevelEnabled:!1,curveSegments:14});for(let D of[.42,-.46])f(v,a,n,0,p,D);f(new Oi(.04,1.24,.86),a,n,-1.06,p+.62,0),f(new Oi(.04,.6,.86),a,n,.74,p+1.06,0);let _=new pr;for(let D=0;D<=72;D++){let X=D/72*Math.PI*2,B=D%2?.35:.315;_[D?"lineTo":"moveTo"](Math.cos(X)*B,Math.sin(X)*B)}let T=f(new fa(_,{depth:.46,bevelEnabled:!1}).translate(0,0,-.23),new We({color:8226191,metalness:.9,roughness:.42,flatShading:!0}),n,1.13,p+.62,0),E=f(new ci(.07,.07,.98,12),a,n,1.13,p+.62,0);E.rotation.x=Math.PI/2;let A=f(new Oi(.5,.09,.5),o,n,-1.4,p+.2,0);A.rotation.z=-.5;let I=f(new ci(.11,.13,.95,12),l,n,-.16,p+.47,0);if(i.star)f(J1(.8,.27),new hi({color:16762442,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.03,envMap:t,envMapIntensity:.8}),m,0,Fn-1.18,Dr/2-.03);else{let D=new In(2.72,2.72*i.crown.aspect),X=$=>new hi({map:i.crown,alphaTest:.5,metalness:1,roughness:.3,side:$e,...$}),B=X({color:5923954});for(let $=0;$<5;$++)f(D,$<4?B:X({normalMap:i.crownN,normalScale:new ot(.6,.6),roughness:1,roughnessMap:i.crownO,clearcoat:1,clearcoatMap:i.crownO,envMap:t,envMapIntensity:.66}),m,0,Fn-1.18,Dr/2+.012+$*.016)}let S=new Map;e.traverse(D=>{D.material?.envMap&&S.set(D.material,D.material.envMapIntensity)});let M=0,P=0,H=0,z={hit:null,group:e,body:h,lidOut:g,wheel:T,parts:[h,g,T],get open(){return P>.5},drop(){e.removeFromParent(),e.traverse(D=>{D.geometry?.dispose(),D.material?.dispose()});for(let D of Object.values(i))D?.isTexture&&Pr(D)},lit(D){for(let[X,B]of S)X.envMapIntensity=B*D},set(D){P=D,H=D?6:-5},snap(D){P=M=D,H=0,d.rotation.z=M*2.2},wick(D){return n.localToWorld(D.set(-.16,p+.95,0))},spark(D){return n.localToWorld(D.set(.72,p+.75,0))},step(D){let X=D/1e3;return Math.abs(P-M)+Math.abs(H)<.002?(M=P,!1):(H+=((P-M)*260-H*15)*X,M+=H*X,M<0&&(M=0,H<-.35&&z.hit?.(!1,-H),H*=-.22),M>1&&(M=1,H>.35&&z.hit?.(!0,H),H*=-.35),d.rotation.z=M*2.2,!0)}};return z}function Up(){let i=new Je({transparent:!0,depthWrite:!1,toneMapped:!1,blending:ws,blendSrc:Es,blendDst:Fi,uniforms:{uT:{value:0},uOn:{value:0},uLean:{value:0},uPull:{value:0}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; uniform float uT, uOn, uLean, uPull;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float y = v.y, x = (v.x - .5) * 2.; float t = uT; float H = (.66 + .12 * n(vec2(t * 2.3, 1.)) + .04 * sin(t * 11.)) * uOn;
 float sway = (n(vec2(t * 1.1, y * 1.3)) - .5) * .55 * y + (n(vec2(t * 3.4 , y * 3. - t * 3.)) - .5) * .28 * y + uLean * y * y; x -= sway; x += (n(vec2(x * 3., y * 5. - t * 4.5)) - .5) * .16 * smoothstep(.1, .7, y);
 float q = clamp(y / max(H, .01), 0., 1.2); float w = .30 * pow(q + .02, .38) * pow(max(1. - q, 0.), .72) * 1.35 + .012; float d = abs(x) / max(w, .001); float body = smoothstep(1.08, .30, d) * step(q, 1.);
 vec3 col = mix(vec3(1., .36, .05), vec3(1., .74, .26), smoothstep(1., .35, d)); col = mix(col, vec3(1., .95, .74), smoothstep(.62, .0, d) * smoothstep(.12, .42, q) * smoothstep(1., .55, q));
 float a = body * (.30 + .70 * smoothstep(.06, .34, q)); vec3 blue = vec3(.10, .32, 1.) * exp(-q * 11.) * smoothstep(1.5, .3, abs(x) / .19) * 1.2; float halo = exp(-pow(length(vec2(x * 1.15, (y - H * .5) * 1.25)), 2.) * 7.) * .16;
 vec3 hue = mix(vec3(1., .20, .015), vec3(1., .47, .07), smoothstep(1., .45, d)); hue = mix(hue, vec3(1., .72, .28), smoothstep(.6, .05, d) * smoothstep(.10, .40, q)); float dark = smoothstep(.55, .0, d) * smoothstep(.30, .05, q); vec3 c = hue * a * a * (1.5 + 1.6 * smoothstep(.75, .1, d)) * (1. - dark * .7) + (vec3(.02, .10, .75) * exp(-q * 9.) * smoothstep(1.4, .4, abs(x) / .19) * .9 + vec3(1., .34, .08) * halo * .22) * uOn; gl_FragColor = vec4(c, clamp(a * a * .55 * (1. - dark * .6), 0., 1.)); }`}),t=new me(new In(3.4,4.6).translate(0,2.3,0),i);return t.renderOrder=8,t.visible=!1,t}var Np="float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }",On=8.4,Pn=.374,Fp=5;function Op(i,t){let e={uB:{value:-On/2},uE:{value:-On/2-1},uG:{value:0},uL:{value:0},uT:{value:0}},n=new De,s=(h,d)=>(h.onBeforeCompile=m=>{Object.assign(m.uniforms,e),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL; varying float vY, vA; ${Np}`).replace("#include <begin_vertex>",d?`#include <begin_vertex>
 vA = atan(position.z, position.x); vY = uE + .12; transformed.xz *= .84 + .14 * sn(vec2(cos(vA) * 2. + 3., sin(vA) * 2. + 5.)); transformed.y *= .55 + .9 * sn(position.xz * 6.);`:`#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); float past = smoothstep(uB + .03, uB - .16, position.y) * uL; transformed.xz *= 1. - past * (.05 + .11 * sn(vec2(cos(vA) * 2.2 + sin(vA) * 1.7, position.y * 4.6))); transformed.x += past * pow(max(uB - position.y, 0.), 2.) * .05;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uG, uL, uT; varying float vY, vA; ${Np}`).replace("#include <map_fragment>",`#include <map_fragment>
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
 totalEmissiveRadiance += glow * hot * (.55 + uG * 3.6);`)},h.customProgramCacheKey=()=>d?"tip":"rod",h),r=s(new We({roughness:1,metalness:1})),a=s(new We({roughness:1,color:16777215}),!0);a.map=new Io(new Uint8Array([255,255,255,255]),1,1),a.map.needsUpdate=!0;let o=new me(new ci(Pn,Pn,On,36,150,!0),r),l=new me(new Go(Pn*.95,28,12),a),c=new me(new ys(Pn,28).rotateX(-Math.PI/2),t),u=new me(new ys(Pn,28).rotateX(Math.PI/2),null);c.position.y=On/2,u.position.y=-On/2,n.add(o,l,c,u),n.visible=!1;let f={burnt:0,ash:0,lit:!1,heat:0};return{group:n,rod:o,S:f,dress(h){r.map=i.map,r.metalnessMap=r.roughnessMap=r.bumpMap=i.metalnessMap,r.bumpScale=i.bumpScale,r.needsUpdate=!0,u.material=h},update(h){e.uT.value=h,e.uL.value=f.lit||f.burnt>0?1:0,e.uB.value=-On/2+f.burnt,e.uE.value=e.uB.value-f.ash,e.uG.value=f.heat,l.visible=f.burnt>0,l.position.y=e.uE.value+.06,l.scale.y=.62,u.visible=!l.visible},end(h){return n.localToWorld(h.set(0,e.uE.value-.05,0))},coal(h){return n.localToWorld(h.set(0,e.uB.value-.1,0))},tipM:a}}var bl=class{constructor(t){this.p=[];let e=this.N=60,n=new Ue;this.a=new sn(new Float32Array(e*6),3),this.c=new sn(new Float32Array(e*6),3),n.setAttribute("position",this.a),n.setAttribute("color",this.c),this.o=new Do(n,new aa({vertexColors:!0,transparent:!0,blending:xo,depthWrite:!1,toneMapped:!1})),this.o.frustumCulled=!1,this.o.renderOrder=9,t.add(this.o)}burst(t,e,n=1,s=-1){for(let r=0;r<e;r++)this.p.push({x:t.x,y:t.y,z:t.z,vx:(s*(2+Math.random()*7)+(Math.random()-.5)*5)*n,vy:(1.5+Math.random()*7)*n,vz:(Math.random()-.3)*7*n,age:0,life:.12+Math.random()*.34});for(;this.p.length>this.N;)this.p.shift()}step(t){let e=t/1e3;this.p=this.p.filter(n=>(n.age+=e)<n.life);for(let n=0;n<this.N;n++){let s=this.p[n],r=n*2;if(!s){this.a.setXYZ(r,0,0,-99),this.a.setXYZ(r+1,0,0,-99);continue}s.vy-=22*e;let a=s.x,o=s.y,l=s.z;s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let c=1-s.age/s.life;this.a.setXYZ(r,a-s.vx*.012,o-s.vy*.012,l),this.a.setXYZ(r+1,s.x,s.y,s.z),this.c.setXYZ(r,3*c,c,.05),this.c.setXYZ(r+1,9*c,5.5*c,2*c)}return this.a.needsUpdate=this.c.needsUpdate=!0,this.o.visible=this.p.length>0,this.o.visible}};var rs=i=>i[Math.random()*i.length|0],Cu="ABCDEFGHJKLMNPQRSTUVWXYZ",Sl="0123456789",Bp=()=>{let i=new Date;return i.setMonth(i.getMonth()+10,1),{code:Array.from({length:12},()=>rs("23456789"+Cu)).join(""),lot:rs(Cu)+rs("123456789")+rs(Sl)+rs(Cu)+rs(Sl)+rs(Sl)+rs(Sl),best:i.getFullYear()+"."+String(i.getMonth()+1).padStart(2,"0")}},Ru=i=>{let t;return()=>t||=i()},Hp=async(i,t)=>{try{let e=new FontFace(i,await(await As(t)).arrayBuffer(),{weight:"100 900"});await e.load(),document.fonts.add(e)}catch{}},K1=Ru(()=>Promise.all([["Gothic","gothic"],["Title","title"],["Num","num"],["Code","code"]].map(([i,t])=>Hp(i,Rr("fonts/"+t+".woff2"))))),j1=Ru(()=>Hp("Round",ou("round.woff2","kirby"))),Q1=()=>new Promise(requestAnimationFrame),Ln=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,Pa=i=>1-(1-i)**3,Jn=(i,t,e)=>Math.max(t,Math.min(e,i)),ve=(i=0,t=0,e=0)=>new N(i,t,e),tM=ve(0,-1,0),Vp=ve(0,1,0),La=(i,t,e=0)=>{t.normalize();let n=new Sn().setFromUnitVectors(tM,t).multiply(new Sn().setFromAxisAngle(Vp,e));return{p:i.clone().addScaledVector(t,-On/2),q:n}},kn=-Ft/2,Bn=ve(-2.15,kn,-1.1),kp=La(ve(-1.2,3.75,-.2),ve(-.86,.34,-.36),1.5),Ur=La(ve(-1.75,2.62,-1),ve(-.57,.75,-.28),1.2),zp=La(ve(1.55,1,-2.4),ve(-.13,.3,-.95),1.2),eM=.24;async function Iu(i){let{calm:t,host:e,bar:n,title:s,count:r,lighterB:a,setB:o,packB:l}=i,c=()=>performance.now()/1e3;Mp(Rp),bp();let u=i.load()||{},f=u.packs||(u.cfg?{queen:{cfg:u.cfg,stage:u.stage,gone:u.gone}}:{}),h=pi[u.theme]||pi.queen;au(h.id);let d=()=>f[h.id]||{},m={},x=()=>{for(let R in m)delete m[R];Object.assign(m,h.LOOK,Bp(),d().cfg,h.FIXED)};x();let g=()=>["base","warnF","warnB","nf","nb"].every(R=>m[R]===h.LOOK[R]),p=()=>m.tip===h.LOOK.tip&&m.ring===h.LOOK.ring&&m.base===h.LOOK.base,y=new Ro({antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),v=y.domElement,_=jd(y),T=Kd(y,_),E=Qd(y,_),A=new fr,I=new bn(26,1,4,140),S=async R=>URL.createObjectURL(await As(Ir(R))),M=()=>Promise.all([K1(),h.titleFile&&j1()]),P=null,H=()=>P||=Promise.all([np(h,S),M()]).then(([R])=>R),[z,D,X,B]=await Promise.all([fl(y,_,T),tp(y,A,_,E.stone),T.slopes("film-d"),g()?Promise.all([di("sheet-c",{aniso:8}),T.planes("sheet-f")]):H().then(()=>null)]);e.append(v);let $=D.world,V=new De,lt=new De,nt=new De,_t=new De,Gt=dl.y-kn;A.environment=z.texture,D.dress(h.set),A.add(_t),$.add(V),V.add(lt),lt.add(nt),lt.position.y=-Ft/2,D.U.uKey.value.y=Gt;let ce=new gr(16774116,0,0,2),j=new gr(16751170,0,0,1.6),ft=new gr(16734752,0,2.6,1.8);ce.position.copy(dl),$.add(ce,j,ft);let Mt=(R,U,Y=lt)=>{let tt=new me(R,U);return Y.add(tt),tt},mt=(R,U={})=>new We({color:R,roughness:.82,vertexColors:!0,...U}),Dt=qd(),Yt=Dt.userData.u,kt=mt(16777215),oe=new We({color:2763306,roughness:.9}),it=mt(16777215),dt=.035,L=.006,Bt=R=>(U,Y)=>Jn(1-(Ft-Y-R)*.16,.28,1),ht=R=>pa(R.z)-L,Pt=R=>pa(R.z)+L,xt=Mt(fi({y0:()=>0,y1:ht,capBottom:!0}),Dt);Mt(fi({inset:dt,y0:()=>dt,y1:ht,inside:!0,shade:Bt(.8)}),kt,nt),Mt(Qo({a:0,b:dt,y:ht}),oe);let Ht=new De,Et=new De;Ht.position.set(0,pa(-fe/2),-fe/2),Et.position.copy(Ht.position).negate(),Ht.add(Et),lt.add(Ht);let C=new De;Et.add(C);let b=Mt(fi({y0:Pt,y1:()=>Ft,capTop:!0}),Dt,Et);Mt(fi({inset:dt,y0:Pt,y1:()=>Ft-dt,inside:!0,capTop:!0,shade:(R,U)=>1-.12*(U-pa(R.z))}),kt,C),Mt(Qo({a:0,b:dt,y:Pt,up:!1}),oe,Et);let W={fine:!0,skip:Od};Mt(fi({inset:.045,y0:()=>3,y1:tl,...W}),it,nt),Mt(fi({inset:.075,y0:()=>3,y1:tl,inside:!0,shade:Bt(.4),...W}),kt,nt),Mt(Qo({a:.045,b:.075,y:tl,...W}),oe,nt);let et=R=>{R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_maps>",ne.normal_fragment_maps.replace("mapN.xy *= normalScale;",`mapN.xy *= normalScale; { vec2 q = vNormalMapUv * vec2(${br.toFixed(2)}, ${Sr.toFixed(2)}) / .085; vec2 a = vec2(q.x + q.y, q.x - q.y) * 3.14159, g = cos(a) * pow(abs(sin(a)), vec2(5.)) * sign(sin(a)); float far = clamp(1.3 - length(fwidth(a)) * .45, 0., 1.); mapN.xy += vec2(g.x + g.y, g.x - g.y) * .34 * far; }`))},st=new We({color:16185595,metalness:1,roughness:1,normalScale:new ot(1.25,1.25),envMapIntensity:2,side:$e,vertexColors:!0}),K=st.clone();K.transparent=K.forceSinglePass=!0,st.onBeforeCompile=K.onBeforeCompile=et,Mt(fi({inset:.085,y0:()=>.05,y1:Qh,fine:!0,shade:Bt(.5)}),st,nt);let Ut=Mt(fi({inset:.085,y0:Qh,y1:()=>Ft-.3,fine:!0,capTop:!0}),K,nt),St=Xd(X),Ct=Ft-2.03,le=(R,U)=>Mt(fi({inset:-.014,fine:!0,rows:U,...R}),St()),ct=le({y0:()=>Ct-.05,y1:()=>Ft+.014,capTop:!0},12),Tt=le({y0:()=>-.014,y1:()=>Ct-.05,capBottom:!0},26),Jt=new We({color:15330802,metalness:.7,roughness:.18,transparent:!0,opacity:.88,side:$e,forceSinglePass:!0}),Kt=Mt(Bd(Ct,.13,-.02),Jt),Rt=Mt(new In(2.4,.13,24,1),Jt);Rt.visible=!1,ct.renderOrder=Tt.renderOrder=3,Kt.renderOrder=Rt.renderOrder=4;let Wt=new We({roughness:1,metalness:1,bumpScale:1.4}),Qt=new We({roughness:1,color:14605526,normalScale:new ot(.32,.32)}),_e=new We({roughness:1}),k=new ci(Pn,Pn,On,40,1),gt=[],J=new ci(Pn,Pn,5,40,1).translate(0,(On-5)/2,0);{let R=J.attributes.uv;for(let U=0;U<82;U++)R.setY(U,1-(1-R.getY(U))*(5/On))}[7,6,7].forEach((R,U)=>{for(let Y=0;Y<R;Y++){let tt=Mt(J,[Wt,Qt,_e],nt);tt.home=ve((Y-(R-1)/2)*Pn*2.006,.06+On/2,(1-U)*.652),tt.position.copy(tt.home),tt.row=U,tt.col=Y,gt.push(tt)}});let rt=()=>{for(let R of gt)R.rotation.set(0,h.faceOut?-Math.PI/2+Math.sin(R.row*5.1+R.col*2.3)*.14:R.row*1.7+R.col*2.1,0),R.homeQ=R.quaternion.clone()};rt(),xt.renderOrder=b.renderOrder=-1;let at=null,vt=Up(),It=Op(Wt,Qt),Ne=new bl($),Te=new ml($,E.cloud);$.add(vt,It.group);let Vt=new De;Vt.visible=!1,Vt.position.copy(Bn),$.add(Vt);let zn=new We({color:10197142,roughness:1}),xn=Array.from({length:7},(R,U)=>{let Y=new Vo(1,1),tt=Y.attributes.position;for(let Q=0;Q<tt.count;Q++){let bt=.75+.5*Math.abs(Math.sin(tt.getX(Q)*7+tt.getY(Q)*5+tt.getZ(Q)*9+U));tt.setXYZ(Q,tt.getX(Q)*bt,tt.getY(Q)*bt,tt.getZ(Q)*bt)}Y.computeVertexNormals();let pt=Mt(Y,zn,$);return pt.visible=!1,pt.v=ve(),pt}),En=(R,U)=>{Pr(R[U]),R[U]=null};async function Mi(){if(g()){if(!Yt.uPlate.value||Dt.custom){let[U,Y]=B||await Promise.all([di("sheet-c",{aniso:8}),T.planes("sheet-f")]);B=null,En(Dt,"map"),Pr(Yt.uPlate.value),Dt.map=U,Yt.uPlate.value=Y,Dt.custom=!1,y.initTexture(U)}let R=h.id;Promise.all([M(),P||uu(S)]).then(()=>{if(Dt.custom||h.id!==R)return;let U=new ga(160,"bottom");U.draw(m,h);let Y=ei(U.color);y.copyTextureToTexture(Y,Dt.map,null,new ot(zi.bottom.x*160,zi.bottom.y*160)),Y.dispose(),U.close(),ye()})}else{let R=await H(),U=new ga(160);U.draw(m,h,R);let Y=ei(U.color),tt=T.merge(U.foil,U.relief);y.initTexture(Y),U.close(),B=null,En(Dt,"map"),Pr(Yt.uPlate.value),Dt.map=Y,Yt.uPlate.value=tt,Dt.custom=!0}Dt.needsUpdate=!0,Yt.uFilm.value=al.findIndex(R=>R[0]===m.film),Yt.uAmt.value=m.amt*1.5,ye()}async function ni(){if(p()){if(!Wt.map||Wt.custom){let[Y,tt]=await Promise.all([di("cig-c"),T.mask("cig-f")]);En(Wt,"map"),En(Wt,"metalnessMap"),Wt.map=Y,Wt.metalnessMap=tt,Wt.custom=!1}}else{let Y=await H(),tt=Wd(m,h,Y);En(Wt,"map"),En(Wt,"metalnessMap"),Wt.map=ei(tt.color),Wt.metalnessMap=T.cigmask(tt.foil),Wt.custom=!0}Wt.roughnessMap=Wt.bumpMap=Wt.metalnessMap,Wt.needsUpdate=!0,It.dress(_e);let R=m.liner==="gold",U=(Y,tt,pt,Q,bt=!0)=>{let At=ei(Gd(h.motif,tt,pt,Q),{srgb:bt,up:!1});return At.repeat.set(Y*1.4,Y),At};En(st,"map"),En(it,"map"),En(it,"metalnessMap"),st.map=K.map=U(9,R?"#f0c878":"#f3f6fa",R?"#c99a45":h.liner||"#b4bfcd",.5),it.map=U(11,m.base,h.frame,.9),it.metalnessMap=it.roughnessMap=U(11,"#00c800","#0038ff",1,!1),st.needsUpdate=K.needsUpdate=it.needsUpdate=!0,Jt.color.set({gold:15781240,silver:15330802,red:13115436}[m.tape]),ye()}let Is=null,Gi=Ru(async()=>{let[[R,U],[Y],[tt]]=await Promise.all([T.relief("foil-d"),T.relief("board-d"),T.relief("board-d"),Nr()]);Y.repeat.set(br/3.41,Sr/3.41),tt.repeat.set(.26,.26);for(let Q of[st,K])Object.assign(Q,{normalMap:R,roughnessMap:U,envMapIntensity:.75});Object.assign(kt,{roughness:1,metalness:1,normalMap:Y,normalScale:new ot(.5,.5)}),Object.assign(it,{roughness:1,metalness:1,normalMap:Y,normalScale:new ot(.3,.3)}),Qt.normalMap=tt,_e.map=ei(ru("leaf"),{up:!1});for(let Q of[kt,it,st,K,Qt,_e])Q.needsUpdate=!0;y.setRenderTarget(D.full);let pt=y.compileAsync(A,I);y.setRenderTarget(null),await pt,vn=!0,Me(),ye()});async function Nr(){let[R,U,Y,tt]=await Promise.all([fl(y,_,T,"env-m"),Lp(T,h),di("inside-c"),T.mask("inside-f"),ni(),uu(S)]);at?.drop(),Is?.dispose(),Is=R,st.envMap=K.envMap=R.texture,En(kt,"map"),En(kt,"metalnessMap"),kt.map=Y,kt.metalnessMap=kt.roughnessMap=tt,En(Qt,"map"),Qt.map=ei(ru("filter",h.hollow),{up:!1});for(let Q of[kt,st,K,Qt])Q.needsUpdate=!0;at=Dp(U,R.texture),at.hit=(Q,bt)=>{if(Q)return we.zipStop(bt);Z.flameGo&&(Dl(),we.snuff()),we.zipShut(bt)},at.group.visible=!1,$.add(at.group),Vt.traverse(Q=>{Q.geometry?.dispose(),Q.material?.map?.dispose(),Q.material?.dispose()});let pt=up(h);Vt.clear(),Vt.add(pt),Object.assign(Vt.userData,pt.userData),Te.u.uTint.value.fromArray(h.set.smoke||[1,1,1]);for(let Q of[U.map,U.crown,Y,Wt.map])Q&&(await Q1(),y.initTexture(Q))}async function Ps(R){if(R===h.id||!pi[R])return;await Gi(),F=!0,Me(),Tn(),G&&(nt.attach(G),G=null),h=pi[R],au(R),P=null,x(),Dt.custom=Wt.custom=!0;let[U,Y]=await Promise.all([fl(y,_,T),di("cave",{mips:!1}),Mi(),Nr()]);z.dispose(),z=U,A.environment=U.texture,D.dress(h.set,Y),rt();for(let bt of gt)nt.attach(bt),bt.position.copy(bt.home),bt.quaternion.copy(bt.homeQ),bt.scale.set(1,1,1),bt.geometry=J;let tt=d(),pt=tt.stage||0;gt.forEach((bt,At)=>{bt.gone=pt===3&&At<(tt.gone||0),bt.visible=!bt.gone}),Fa(pt),wi(0),qt=0,Object.assign(ze,{yaw:0,pitch:0}),Object.assign(te,{yaw:-.42,pitch:pt>=2?.42:.13,zoom:1}),Object.assign(qe,te),Ht.rotation.x=-w*2.15,oe.color.setScalar(.16+.8*w),nt.visible=C.visible=w>0,Object.assign(je,Si()),y.setRenderTarget(D.full);let Q=y.compileAsync(A,I);y.setRenderTarget(null),await Q,F=!1,Tn(),Me(),ye()}let qe={yaw:-.42,pitch:.13,zoom:1},te={...qe},ze={yaw:0,pitch:0},je={h:0,w:0,x:0,y:0},bi={t:0,b:0},Se="pack",Qe=d().stage||0,w=0,O=0,q=0,G=null,F=!1,ut=!1,yt=0,Ot=0,Lt=!1,qt=0,ee=0,Nt=0,re=0,he={w:1,h:1},ge=Math.min(2,devicePixelRatio||1),tn=ge,de=0,zt=0,Kn=0,ue=0,vn=!1,ii=new Set,Z={lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,puff:0,inS:null,outS:null,flameS:null,flame:0,flameGo:0,shown:!1,mouth:0,spit:0,off:ve(),offGo:ve(),tilt:0,spin:{x:0,y:0}},ye=()=>{!yt&&!Lt&&(clearTimeout(zt),Ot=0,yt=requestAnimationFrame(Fu))},Xt=(R,U,Y,tt=0)=>new Promise(pt=>{ii.add({t:-tt,ms:t?Math.min(R,120):R,fn:U,done:()=>{Y?.(),pt()}}),ye()}),dn=R=>Xt(R,()=>{}),Si=()=>{let R=Math.cos(qe.pitch);return Se==="smoke"?Z.lit||Z.shown?{h:17.2,w:9.4,x:0,y:2.5}:{h:13.4,w:8.6,x:.3,y:2}:Se==="lighter"?at.open?{h:11.2,w:9,x:-.7,y:(kn+Fn/2)*R+1.1}:{h:8.6,w:6.4,x:0,y:(kn+Fn/2)*R}:G?{h:11.4,w:6.7,x:0,y:.35}:{h:Ft*(1.24+w*.2),w:7.2,x:0,y:w*.55+re*.5}},_n=new Sn,xi=ve(1,0,0),Dn=ve(),Fr=()=>-On/2+It.S.burnt-It.S.ash,Ls=R=>{let{reach:U=0,rim:Y=0}=Vt.visible?Vt.userData:{},tt=Fr()-.2,pt=On/2,Q=0;for(let bt=0;bt<=28;bt++){Dn.set(0,tt+(pt-tt)*bt/28,0).applyQuaternion(R.quaternion).add(R.position);let At=Math.hypot(Dn.x-Vt.position.x,Dn.z-Vt.position.z),Zt=Jn((U+Pn+1.5-At)/1.5,0,1);Q=Math.max(Q,kn+.06+Pn+(Y?(Y+.06)*Zt*Zt*(3-2*Zt):0)-Dn.y)}R.position.y+=Q},Uu=R=>{let U=9,Y=Fr();for(let tt=0;tt<12;tt++){let pt=tt*Math.PI/6;for(let[Q,bt]of[[Pn,0],[Pn*.6,-.16],[0,-.2]])U=Math.min(U,Dn.set(Math.cos(pt)*Q,Y+bt,Math.sin(pt)*Q).applyQuaternion(R.quaternion).y)}R.position.y=Vt.position.y+Vt.userData.floor-U},Nu=(R,U)=>{G.quaternion.premultiply(_n.setFromAxisAngle(Vp,R)).premultiply(_n.setFromAxisAngle(xi,U))};function Fu(R){if(yt=0,Lt)return;let U=Math.min(40,Ot?R-Ot:16),Y=U/1e3;Ot=R;let tt=!1;for(let At of[...ii])At.t+=U,At.t>=0&&At.fn(Math.min(1,At.t/At.ms)),At.t>=At.ms&&(ii.delete(At),At.done()),tt=!0;if(G&&!F){let At=Z.spin;if(!ut&&Math.abs(At.x)+Math.abs(At.y)>2e-5){Nu(At.x*U,At.y*U);let Zt=.9955**U;At.x*=Zt,At.y*=Zt,tt=!0}}else if(!ut&&Se!=="smoke"){te.yaw+=ze.yaw*U,te.pitch+=ze.pitch*U;let At=.994**U;ze.yaw*=At,ze.pitch*=At}te.pitch=Jn(te.pitch,-1.25,1.42);let pt=1-Math.exp(-U/(ut?28:95));for(let At in qe){let Zt=te[At]-qe[At];Math.abs(Zt)>4e-4?(qe[At]+=Zt*pt,tt=!0):qe[At]=te[At]}if(Math.abs(O-w)+Math.abs(q)>.006){tt=!0;for(let At=Math.ceil(U/9),Zt=Y/At;At--;){let jt=w;q+=(O?(1-w)*190-q*17:-w*130-q*9)*Zt,w+=q*Zt,O&&jt<1&&w>=1&&q>.8&&we.lidStop(q),w<0&&(w=0,q<-.8&&we.lidShut(-q),q*=-.16)}}else w=O,q=0;Ht.rotation.x=-w*2.15,oe.color.setScalar(.16+.8*Math.min(1,w*6)),nt.visible=C.visible=w>.002||O>.5;{let At=G?1:0;Math.abs(At-ue)>.002?(ue+=(At-ue)*(1-Math.exp(-U/240)),tt=!0):ue=At}let Q=Si(),bt=je.h?1-Math.exp(-U/260):1;for(let At in je){let Zt=Q[At]-je[At];Math.abs(Zt)>.002?(je[At]+=Zt*bt,tt=!0):je[At]=Q[At]}Math.abs(ee-qt)>.002?(qt+=(ee-qt)*(1-Math.exp(-U/320)),tt=!0):qt=ee,at?.group.visible&&at.step(U)&&(tt=!0),Zp(U,Y)&&(tt=!0),Kn++,Ds(Se!=="smoke"||F||Kn%3===0),(tt||ut)&&(yt=requestAnimationFrame(Fu)),i.beat?.(R),de=U>34?de+1:Math.max(0,de-2),de>70&&tn===ge&&ge>1.5&&(tn=ge*.8,de=0,Ua()),!yt&&tn<ge?zt=setTimeout(()=>{yt||Lt||(D.size(he.w,he.h,ge),Ds(),D.size_=!0)},160):yt&&D.size_&&(D.size_=!1,D.size(he.w,he.h,tn))}let pn=ve(),Or=ve(),Yp=new Sn,Wi=R=>$.worldToLocal(R);function Ds(R=!0){A.environmentIntensity=.92-qt*.52,at&&at.lit(1-qt*.3),ce.intensity=232*(1-qt*.72),D.U.uDim.value=1-qt*.62,D.back.material.uniforms.uDim.value=1-qt*.5,V.visible=Nt<.995,V.position.set(-15*Nt-1.2*ue,re,-2*Nt-9*ue),V.rotation.y=qe.yaw,Se==="lighter"&&at.group.rotation.set(0,qe.yaw,0);let U=D.U.uFoot.value,Y=D.U.uTurn.value,tt=(jt,Ie,en,rn,mn,Fe,Ze,Fs,Nl)=>{U[jt].set(en,rn,Ie?mn:0,Fe),Y[jt].set(Math.cos(Ze),Math.sin(Ze),Fs,Nl)},pt=at?.group;tt(0,V.visible,V.position.x,V.position.z,$t/2,fe/2,qe.yaw,.09,re),pt&&tt(1,pt.visible,pt.position.x,pt.position.z,Rs/2,Dr/2,pt.rotation.y,.24,Math.max(0,pt.position.y-Fn/2-kn)),tt(2,Vt.visible,Vt.position.x,Vt.position.z,Vt.userData.r,Vt.userData.r,0,Vt.userData.r,Math.max(0,Vt.position.y-kn)),D.U.uTall.value.set(Ft,at?.open?3.6:Fn,1.1);let Q=Math.max(80,he.h-bi.t-bi.b),bt=Math.max(je.h*he.h/Q,je.w*he.h/he.w)/(Se==="smoke"?1:qe.zoom),At=bt/(2*Math.tan(I.fov*Math.PI/360)),Zt=(bi.t-bi.b)/2*bt/he.h;Z.cm=bt/he.h,I.position.set(je.x,je.y+Zt,At+1),I.lookAt(je.x,je.y+Zt,0),I.updateMatrixWorld(),vt.visible&&vt.quaternion.copy(Yp.setFromRotationMatrix($.matrixWorld).invert()).multiply(I.quaternion),D.last.uniforms.uT.value=c(),Te.u.uGlow.value=Z.lit?It.S.heat:Z.flame*.5,D.U.uFire.value.set(j.position.x,j.position.y-kn,j.position.z,Z.flame*5),D.U.uEmber.value.set(ft.position.x,ft.position.y-kn,ft.position.z,Z.lit?It.S.heat*.5:0),D.render(I,qe.pitch,kn,{mirror:R,hide:[_t,Te.line,Te.cloud]})}let Ua=()=>{let R=e.clientWidth,U=e.clientHeight;if(!R||!U||Lt)return;he={w:R,h:U};let Y=e.getBoundingClientRect();bi.t=Math.max(0,i.top.getBoundingClientRect().bottom-Y.top),bi.b=Math.max(0,Y.bottom-n.getBoundingClientRect().top)+6,D.size(R,U,tn),I.aspect=R/U,I.updateProjectionMatrix(),ye()},Ou=new ResizeObserver(Ua);Ou.observe(e),Ou.observe(n);let qi=()=>Math.random()-.5,Al=(R,U,Y=.5,tt=.22)=>{for(let pt=0;pt<U;pt++)Te.puff(R.x+qi()*.2,R.y+qi()*.1,R.z+qi()*.2,qi()*.8,1.1+Math.random()*.9,0,Y*(.7+Math.random()*.6),Y*3.2,1.6+Math.random()*1.1,tt)},Na=(R,U,Y,tt)=>{(!Z[R]||Z[R].dead)&&(Z[R]?.stop(),Z[R]=Eu(U)),Z[R].set(Y,tt)},Br=(...R)=>{for(let U of R)Z[U]?.stop(),Z[U]=null};function Zp(R,U){let Y=!1,tt=c();if(Z.flameGo&&Na("flameS","flame",Z.flame),Z.flame+=(Z.flameGo-Z.flame)*(1-Math.exp(-R/(Z.flameGo?90:45))),Z.flameGo||Z.flame>.01){Y=!0,vt.visible=!0,Wi(at.wick(pn)),vt.position.copy(pn),vt.position.y-=.42;let Q=vt.material.uniforms;Q.uT.value=tt,Q.uOn.value=Z.flame,j.position.set(pn.x,pn.y+1.1,pn.z+.7),j.intensity=Z.flame*(15+2.6*Math.sin(tt*13)+1.9*Math.sin(tt*29))}else vt.visible=!1,j.intensity=0;Ne.step(R)&&(Y=!0);let pt=It.S;if(It.group.visible){let Q=Z.lit&&Z.hold&&Z.breath<1&&!Z.out&&!Z.wait;if(Z.lit){Y=!0,pt.heat+=((Q?1.15:.2+.05*Math.sin(tt*1.7))-pt.heat)*(1-Math.exp(-R/(Q?330:700)));let bt=(.0075+.115*Math.max(0,pt.heat-.25))*U;pt.burnt+=bt,pt.ash+=bt*.96,pt.ash>2.5&&Cl(!1),Q?(Z.breath+=U/3.6,Na("inS","in",.45+.55*Z.breath,.25+.75*Z.breath)):Z.inS&&Br("inS"),Na("emS","ember",Jn(pt.heat*1.6,.25,.9)),!Q&&Z.breath>.04&&!Z.out&&!Z.wait&&(Z.wait=.45),pt.burnt>=Fp&&!F&&Gu(!0)}if(Z.d+=((Q?1:0)-Z.d)*(1-Math.exp(-R/(Q?380:520))),Z.lit&&!F){let bt=It.group;bt.position.lerpVectors(Ur.p,zp.p,Z.d),bt.position.y+=Math.sin(tt*.9)*.05,bt.position.x+=Math.sin(tt*.53)*.04,bt.quaternion.slerpQuaternions(Ur.q,zp.q,Z.d);let At=1-Math.exp(-R/(ut?70:380)),Zt=Z.off.x;Z.off.lerp(Z.offGo,At),bt.position.add(Z.off),Z.tilt+=(Jn((Z.off.x-Zt)/Math.max(U,.004)*-.028,-.5,.5)-Z.tilt)*(1-Math.exp(-R/140)),bt.quaternion.premultiply(_n.setFromAxisAngle(rm,Z.tilt)),Ls(bt)}It.update(tt),It.group.updateMatrixWorld(!0),Wi(It.coal(Or)),ft.position.set(Or.x,Or.y+.2,Or.z+.6),ft.intensity=Z.lit?pt.heat*3.4:0,Z.shown&&(Wi(It.end(pn)),pn.lerp(Or,.55),Te.trail(tt,pn,Z.lit?(1-Z.d*.7)*(.86+.14*Math.sin(tt*2.3)):0))}else ft.intensity=0;if(Z.wait&&(Y=!0,Z.wait-=U,Z.wait<=0&&(Z.wait=0,Z.out=Z.len=.7+Z.breath*2.1,Z.load=Z.breath,Z.mouth=Math.random()-.5)),Z.out){Y=!0,Z.out=Math.max(0,Z.out-U);let Q=Z.out/Z.len,bt=.25+.75*Math.sin(Math.min(1,Q*1.15)*Math.PI)**.6;for(Na("outS","out",bt*(.45+.55*Z.load),bt),Z.spit+=U*(6+5*Z.load);Z.spit>1;)Z.spit--,Te.puff(.55+Z.mouth*.5+qi()*.25,-3.1+qi()*.2,5.4+qi()*.5,(-.5+Z.mouth*1.6+qi()*3.2)*bt,(5.2+Math.random()*3.4)*bt,(-5-Math.random()*3)*bt,1.5,5.6+Math.random()*3.6,4+Math.random()*2.2,(.24+.24*Z.load)*bt*(h.light||1));Z.out||(Z.breath=0,Br("outS"))}Te.step(R,tt)&&(Y=!0);for(let Q of xn)Q.visible&&!Q.down&&(Y=!0,Q.v.y-=26*U,Q.position.addScaledVector(Q.v,U),Q.rotation.x+=U*5,Q.rotation.z+=U*3,Q.position.y<kn+Vt.userData.floor+Q.scale.x*.5&&Q.v.y<0&&(Q.down=!0,Z.fell&&(Z.fell=!1,we.ash()),Q.v.set(0,0,0),Q.position.y=kn+Vt.userData.floor+Q.scale.x*.5,Q.rotation.x-=U*5,Q.rotation.z-=U*3));return Y}function Cl(R){let U=It.S,Y=U.ash;if(!(Y<.06)){Z.fell=!0,Wi(It.end(pn));for(let[tt,pt]of xn.entries()){pt.visible=!0,pt.down=!1,pt.scale.setScalar(Jn(.08+Y*.08,.08,.26)*(.6+Math.random()*.6)),Wi(It.coal(pt.position)).lerp(pn,tt/xn.length);let Q=Math.sqrt(2*Math.max(1,pt.position.y-kn)/26);pt.v.set((Bn.x+(Math.random()-.5)*1.6-pt.position.x)/Q,R?1.2:0,(Bn.z+(Math.random()-.5)*1.4-pt.position.z)/Q)}U.ash=.04}}let Tn=()=>{f[h.id]={cfg:Object.fromEntries([...Object.keys(h.LOOK),"code","lot","best"].map(R=>[R,m[R]])),stage:Qe,gone:gt.filter(R=>R.gone).length},i.save({theme:h.id,packs:f})};function Fa(R){Qe=R,ct.visible=Tt.visible=Kt.visible=R<1,Ut.visible=R<3,O=w=R>=2&&vn?1:0,q=0,Kt.geometry.setDrawRange(0,1/0),re=0;for(let U of[ct,Tt,Ut])U.position.set(0,0,0),U.rotation.set(0,0,0),U.scale.set(1,1,1),U.material.uniforms?(U.material.uniforms.uCr.value=0,U.material.uniforms.uFade.value=1):U.material.opacity=1;Me(),ye()}async function $p(){F=!0,Me(),we.tape();let R=da(-.02,.09,!0),U=Kt.geometry.index.count,Y=Rt.geometry.attributes.position,tt=R[R.length-1].u,pt=R[0].u,Q=te.yaw;Rt.visible=!0,await Xt(1150,Zt=>{let jt=Ln(Zt),Ie=pt+(tt-pt)*jt,en=R.findIndex(Fe=>Fe.u>=Ie);en<1&&(en=1);let rn=R[en];te.yaw=Q+Math.sin(Zt*Math.PI)*.7,Kt.geometry.setDrawRange(Math.floor(U/6*jt)*6,1/0);let mn=.4+2*Math.min(1,Zt*2);for(let Fe=0;Fe<=24;Fe++){let Ze=Fe/24*mn,Fs=Ze*.55,Nl=rn.x+rn.nx*Ze*.9+rn.nz*Math.sin(Fs)*.45,um=rn.z+rn.nz*Ze*.9-rn.nx*Math.sin(Fs)*.45,fm=Ct+Math.sin(Ze*1.6+Zt*9)*.09*Ze;for(let Yu of[0,1])Y.setXYZ(Fe+Yu*25,Nl,fm+(Yu?-.065:.065),um)}Y.needsUpdate=!0,Rt.geometry.computeVertexNormals()}),Rt.visible=Kt.visible=!1,we.film();let bt=ct.material.uniforms,At=Tt.material.uniforms;await Promise.all([Xt(520,Zt=>{re=Ln(Zt)*2.4}),Xt(1e3,Zt=>{let jt=Pa(Zt);ct.position.set(jt*1.4,jt*3.6-Zt*Zt*1.2,jt*1.5),ct.rotation.z=-jt*.5,bt.uCr.value=Math.min(1,Zt*1.5),bt.uFade.value=1-Jn((Zt-.55)/.45,0,1)}),Xt(1150,Zt=>{let jt=Zt*Zt*(3-2*Zt);Tt.position.set(jt*.5,-Math.min(jt*5,2.4),jt*3.4),Tt.rotation.x=jt*.5,Tt.scale.y=1-jt*.45,At.uCr.value=Math.min(1,Zt*1.25),At.uFade.value=1-Jn((Zt-.6)/.4,0,1)},null,320),Xt(1,()=>{},()=>we.film(),320)]),ct.visible=Tt.visible=!1,Qe=1,Xt(420,Zt=>{re=2.4*(1-Ln(Zt))},()=>{re=0,we.put()}),F=!1,Me(),Tn()}let Bu=R=>{O=R?1:0,q=R?2.2:-2.2,R&&we.lidLift()};async function Rl(R){R&&!vn&&(F=!0,Me(),await Gi(),F=!1),Bu(R),R&&(Qe=Math.max(2,Qe),te.pitch=Jn(te.pitch,.42,.7),te.yaw=Math.round(te.yaw/(2*Math.PI))*2*Math.PI-.42,ze.yaw=ze.pitch=0),Me(),Tn(),ye()}async function Jp(){F=!0,Me(),we.foil(),await Xt(640,R=>{let U=Pa(R);Ut.rotation.set(U*1.25,0,-U*.25),Ut.position.set(U*.8,U*.9+Math.sin(U*2.2)*1.5,U*3.2),Ut.material.opacity=1-Math.max(0,R-.45)/.55}),Ut.visible=!1,Qe=3,F=!1,Me(),Tn()}let Il={p:ve(.1,.25,6),q:new Sn().setFromEuler(new Qn(.12,Math.PI/2,-.56,"ZXY"))},Kp=()=>lt.getWorldQuaternion(new Sn),jp=(R,U)=>{let Y=R.home.clone();return Y.y+=U,lt.localToWorld(Y)};async function ku(R){F=!0,Me(),R.geometry=k,we.slide(),await Xt(420,pt=>{R.position.y=R.home.y+Ln(pt)*8.5}),_t.attach(R);let U=R.position.clone(),Y=R.quaternion.clone(),tt=U.clone().lerp(Il.p,.5);tt.y+=1.4,tt.z+=1.5,await Xt(480,pt=>{let Q=Ln(pt),bt=1-Q;R.position.set(0,0,0).addScaledVector(U,bt*bt).addScaledVector(tt,2*bt*Q).addScaledVector(Il.p,Q*Q),R.quaternion.slerpQuaternions(Y,Il.q,Q)}),G=R,Z.spin.x=.0016,Z.spin.y=0,te.zoom=1,R.gone=!0,wi(.4),F=!1,Me(),Tn()}async function zu(){let R=G;G=null,F=!0,te.zoom=1,wi(0),Me(),await Xt(200,()=>{});let U=R.position.clone(),Y=R.quaternion.clone();await Xt(460,tt=>{let pt=Ln(tt);R.position.lerpVectors(U,jp(R,8.5),pt),R.quaternion.slerpQuaternions(Y,Kp().multiply(R.homeQ),pt)}),nt.attach(R),R.quaternion.copy(R.homeQ),we.slideIn(),await Xt(300,tt=>{R.position.copy(R.home),R.position.y+=(1-Ln(tt))*8.5}),R.position.copy(R.home),R.geometry=J,R.gone=!1,F=!1,Me(),Tn()}function Pl(){G=null;for(let R of gt)nt.attach(R),R.position.copy(R.home),R.quaternion.copy(R.homeQ),R.geometry=J,R.visible=!0,R.gone=!1;Object.assign(m,Bp()),te.pitch=.13,te.yaw=-.42,te.zoom=1,wi(0),Mi(),Fa(0),Tn()}let wi=R=>{ee=R};function Qp(R=1){we.flint();let U=at.wheel.rotation.z;Xt(130,Y=>{at.wheel.rotation.z=U+Y*1.9}),at.group.updateMatrixWorld(!0),Ne.burst(Wi(at.spark(pn)),24,R),Al(pn,1,.3,.16)}let Ll=async()=>{Qp(),await dn(150),!(Lt||!at.open)&&(we.whoomp(),Z.flameGo=1,ye())},Dl=()=>{Z.flameGo=0,Br("flameS")},Us=R=>{at.set(R?1:0),R&&we.zipLift(),Me(),ye()},Hu=(R,U,Y,tt=0,pt=0)=>Xt(Y,Q=>{let bt=Pa(Q);at.group.position.lerpVectors(R,U,bt),at.group.rotation.set(.05,-.12,tt+(pt-tt)*bt)});async function tm(R){if(F)return;F=!0,Me(),await Gi(),R?(G&&(F=!1,await zu(),F=!0),Se="lighter",at.group.visible=!0,at.snap(0),we.zipGlide(),te.yaw=qe.yaw=-.42,te.pitch=qe.pitch=.12,te.zoom=1,ze.yaw=ze.pitch=0,wi(.55)):(at.open&&(Us(!1),await dn(260)),we.packGlide(),te.yaw=-.42,te.pitch=.13,wi(0)),Me();let U=Nt;await Xt(620,Y=>{let tt=Ln(Y);Nt=R?U+(1-U)*tt:1-tt,at.group.position.set(R?13*(1-tt):13*tt,kn+Fn/2,0)}),R||(at.group.visible=!1,Se="pack",O&&(te.pitch=.42)),F=!1,Me()}let Vu=()=>h.emblem==="star"?"china":"glass";async function em(){F=!0,Se="smoke",Me("light"),wi(.7);let R=G;G=null,R.visible=!1;let U=It.group;U.visible=!0,R.updateWorldMatrix(!0,!1),$.matrixWorld.clone().invert().multiply(R.matrixWorld).decompose(U.position,U.quaternion,pn),te.pitch=eM,ze.yaw=ze.pitch=0;for(let Q of xn)Q.visible=!1;Object.assign(It.S,{burnt:0,ash:0,lit:!1,heat:0}),Object.assign(Z,{lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,shown:!1,tilt:0}),Z.off.set(0,0,0),Z.offGo.set(0,0,0),te.zoom=1,Te.clear();let Y=U.position.clone(),tt=U.quaternion.clone(),pt=ve(-1.02,-.2,-1.5);Xt(620,Q=>{Nt=Ln(Q)}),Xt(760,Q=>{let bt=Ln(Q);U.position.lerpVectors(Y,kp.p,bt),U.quaternion.slerpQuaternions(tt,kp.q,bt)}),at.group.visible=!0,at.snap(0),at.group.position.set(9,-1.5,0),await Hu(ve(9,-1.5,0),pt,820,-.35,0),!Lt&&(Us(!0),await dn(330),F=!1,Me("strike"))}async function nm(){if(F=!0,Me("light"),await Ll(),await dn(420),Lt)return;let R=It.S,U=vt.material.uniforms;we.catchFire(),R.lit=!0;let Y=Eu("in");await Xt(1700,At=>{Y.set(.25+.65*Math.sin(At*Math.PI)**.7,.2+.5*Math.sin(At*Math.PI)),R.heat=.35+.95*Math.sin(Math.min(1,At*1.3)*Math.PI*.5)*(.85+.15*Math.sin(At*19)),R.burnt=.26*Pa(At),R.ash=R.burnt*.7,U.uLean.value=-.1+.32*Math.sin(At*Math.PI),Math.random()<.16&&(Wi(It.end(pn)),Al(pn,1,.34,.2))}),Y.stop(),U.uLean.value=0,Z.shown=!0,wi(1);let tt=It.group;if(Us(!1),await dn(200),Lt)return;Vt.visible=!0,we.dish(Vu());let pt=at.group.position.clone();Hu(pt,ve(10,-2,1),700,0,-.4).then(()=>at.group.visible=!1),Xt(900,At=>{Vt.position.lerpVectors(ve(Bn.x-11,Bn.y,Bn.z),Bn,Pa(At))});let Q=tt.position.clone(),bt=tt.quaternion.clone();await Xt(900,At=>{let Zt=Ln(At);tt.position.lerpVectors(Q,Ur.p,Zt),tt.quaternion.slerpQuaternions(bt,Ur.q,Zt),Ls(tt)}),Z.lit=!0,Z.breath=.55,F=!1,Me()}async function im(){if(F)return;F=!0,Z.hold=!1,Z.offGo.set(0,0,0),Z.off.set(0,0,0);let R=It.group,U=R.position.clone(),Y=R.quaternion.clone(),tt=ve(0,0,1),pt=new Sn,Q=La(ve(Bn.x+.15,Bn.y+2.15,Bn.z+.1),ve(-.62,-.42,-.42),1.2),bt=ve(0,1,0).applyQuaternion(Q.q).multiplyScalar(-(It.S.burnt-It.S.ash));Q.p.add(bt),await Xt(260,jt=>{let Ie=Ln(jt);R.position.lerpVectors(U,Q.p,Ie),R.quaternion.slerpQuaternions(Y,Q.q,Ie),Ls(R)});let At=!1;we.tap(),await Xt(330,jt=>{let Ie=Math.sin(jt*Math.PI*4)*(1-jt)*.075;R.quaternion.copy(Q.q).premultiply(pt.setFromAxisAngle(tt,Ie)),Ls(R),jt>.2&&!At&&(At=!0,Cl(!0))});let Zt=R.position.clone();await Xt(300,jt=>{let Ie=Ln(jt);R.position.lerpVectors(Zt,Ur.p,Ie),R.quaternion.slerpQuaternions(Q.q,Ur.q,Ie),Ls(R)}),F=!1,Me()}async function Gu(R){F=!0,Z.hold=!1,Z.breath=0,Me("stub");let U=It.group,Y=It.S,tt=U.position.clone(),pt=U.quaternion.clone(),Q=La(ve(Bn.x+.2,Bn.y+.42,Bn.z+.1),ve(-.45,-.82,-.34),1.2),bt=Y.ash,At=Math.min(bt,.04),Zt=Q.p.clone().addScaledVector(ve(0,1,0).applyQuaternion(Q.q),-(Y.burnt-At));U.position.copy(Zt),U.quaternion.copy(Q.q),Y.ash=At,Uu(U),Zt.copy(U.position),Y.ash=bt,U.position.copy(tt),U.quaternion.copy(pt);let jt=Zt.clone().add(ve(.5,1.6,0));await Xt(560,Fe=>{let Ze=Ln(Fe);U.position.lerpVectors(tt,jt,Ze),U.quaternion.slerpQuaternions(pt,Q.q,Ze),Ls(U)}),Y.ash>.1&&Cl(!0),jt.copy(U.position),await Xt(200,Fe=>U.position.lerpVectors(jt,Zt,Fe*Fe)),we.stub(Vu()),Wi(It.end(pn));let Ie=pn.clone();Al(Ie,5,.42,.3),Z.lit=!1,Br("emS","inS");let en=Y.heat,rn=Y.burnt;if(await Xt(620,Fe=>{Y.heat=en*(1-Fe),Y.burnt=rn+.14*Fe,U.position.copy(Zt),U.position.x+=Math.sin(Fe*17)*.09,Uu(U)}),Y.heat=0,await dn(R?1300:900),Lt)return;wi(0),we.packGlide();let mn=U.position.clone();await Xt(620,Fe=>{let Ze=Ln(Fe);Nt=1-Ze,Vt.position.x=Bn.x-11*Ze,U.position.x=mn.x-11*Ze;for(let Fs of xn)Fs.position.x-=.4*Ze}),U.visible=Vt.visible=!1;for(let Fe of xn)Fe.visible=!1;Z.shown=!1,Te.clear(),Se="pack",te.pitch=.42,F=!1,Me(),Tn()}let Hn=(R,U,Y="")=>si(R,null,Y,U);function sm(){let R=Hn("\u6309\u4F4F\u5438",null,"primary main");R.addEventListener("pointerdown",U=>{U.preventDefault();try{R.setPointerCapture(U.pointerId)}catch{}as(!0)});for(let U of["pointerup","pointercancel","lostpointercapture"])R.addEventListener(U,()=>as(!1));return R.addEventListener("keydown",U=>{(U.key===" "||U.key==="Enter")&&!U.repeat&&as(!0)}),R.addEventListener("keyup",()=>as(!1)),R.addEventListener("contextmenu",U=>U.preventDefault()),R}let as=R=>{R&&(F||!Z.lit)||(Z.hold=R,ye())};function Ul(){if(F)return;if(Qe===0)return $p();if(Qe===1||O<.5)return Rl(!0);if(Qe===2)return Jp();let R=gt.find(U=>!U.gone);R?ku(R):Pl()}function Me(R){let U=gt.filter(Q=>!Q.gone).length,Y="primary main",tt;Se==="lighter"?tt=at.open?[Hn("\u5408\u4E0A",()=>Us(!1)),Hn(Z.flameGo?"\u7184\u706B":"\u6253\u706B",()=>{Z.flameGo?(Dl(),we.snuff(),Me(),ye()):Ll().then(()=>Me())},Y)]:[Hn("\u5F00\u76D6",()=>Us(!0),Y)]:Se==="smoke"?tt=R==="strike"?[Hn("\u6253\u706B",()=>{F||nm()},Y)]:R==="light"||!Z.lit?[Hn(R==="stub"?"\u6390\u706D":"\u70B9\u70DF",null,Y)]:[Hn("\u5F39\u7070",im),sm(),Hn("\u6390\u706D",()=>{F||Gu()})]:G?tt=[Hn("\u653E\u56DE",()=>{F||zu()}),Hn("\u70B9\u70DF",()=>{F||em()},Y)]:tt=[O>.5&&Hn("\u5408\u4E0A",()=>{F||Rl(!1)}),Hn(Qe===0?"\u62C6\u5851\u5C01":O<.5?"\u5F00\u76D6":Qe===2?"\u6495\u9521\u7EB8":U?"\u6765\u4E00\u6839":"\u6362\u4E00\u5305",Ul,Y),Qe>0&&U>0&&Hn("\u6362\u4E00\u5305",()=>{F||Pl()})],n.replaceChildren(...tt.filter(Boolean));let pt=F&&!(Se==="smoke"&&Z.lit);for(let Q of n.children)Q.disabled=pt;s.textContent=Se==="lighter"?"\u6253\u706B\u673A":Se==="smoke"||G?"\u9999\u70DF":"\u70DF\u76D2",r.textContent=Qe===3&&Se==="pack"&&!G?U:"",a.hidden=o.hidden=Se==="smoke",a.disabled=o.disabled=l.disabled=F,o.hidden||=!!G;{let Q=Se==="lighter";a.z!==Q&&(a.z=Q,a.replaceChildren(Fl(Q?"close":"lighter")),a.setAttribute("aria-label",Q?"\u5173\u4E0A":"\u6253\u706B\u673A"))}o.hidden||=Se==="lighter",l.hidden=o.hidden}a.onclick=()=>tm(Se!=="lighter");let rm=ve(0,0,1),Wu=new Yo,Ei=new Map,Xe=null,Ns=null,qu=(R,U)=>{let Y=v.getBoundingClientRect();return Wu.setFromCamera(new ot((R.clientX-Y.left)/Y.width*2-1,1-(R.clientY-Y.top)/Y.height*2),I),Wu.intersectObjects(U,!1)[0]};v.addEventListener("pointerdown",R=>{try{v.setPointerCapture(R.pointerId)}catch{}if(Ei.set(R.pointerId,R),Ei.size===2&&Se!=="smoke"){let[U,Y]=[...Ei.values()];Xe=null,Ns={d:Math.hypot(U.clientX-Y.clientX,U.clientY-Y.clientY),zoom:te.zoom};return}if(Xe={lx:R.clientX,ly:R.clientY,x:R.clientX,y:R.clientY,t:performance.now(),moved:0},ut=!0,ze.yaw=ze.pitch=Z.spin.x=Z.spin.y=0,Se==="smoke"){let U=Xe;U.o=Z.off.clone(),U.timer=setTimeout(()=>{Xe===U&&U.moved<10&&as(!0)},170)}ye()}),v.addEventListener("pointermove",R=>{if(!Ei.has(R.pointerId))return;if(Ei.set(R.pointerId,R),Ns&&Ei.size===2){let[Q,bt]=[...Ei.values()];return te.zoom=Jn(Ns.zoom*Math.hypot(Q.clientX-bt.clientX,Q.clientY-bt.clientY)/Ns.d,.7,G?5:4),ye()}if(!Xe)return;let U=R.clientX-Xe.lx,Y=R.clientY-Xe.ly,tt=performance.now(),pt=Math.max(8,tt-(Xe.pt||Xe.t));if(Xe.moved+=Math.abs(U)+Math.abs(Y),Xe.lx=R.clientX,Xe.ly=R.clientY,Xe.pt=tt,Se==="smoke"){if(Z.hold||Xe.moved<10||F)return;Z.offGo.set(Jn(Xe.o.x+(R.clientX-Xe.x)*Z.cm,-3.2,4.2),Jn(Xe.o.y-(R.clientY-Xe.y)*Z.cm,-2.2,6.5),0);return}if(G){if(F)return;let Q=.0115/Math.sqrt(qe.zoom);Nu(U*Q,Y*Q),Z.spin.x=Z.spin.x*.6+U*Q/pt*.4,Z.spin.y=Z.spin.y*.6+Y*Q/pt*.4;return}te.yaw+=U*.0095,te.pitch+=Y*.0075,ze.yaw=ze.yaw*.6+U*.0095/pt*.4,ze.pitch=ze.pitch*.6+Y*.0075/pt*.4});let Xu=R=>{if(Ei.delete(R.pointerId),Ns){Ei.size<2&&(Ns=Xe=null,ut=!1);return}if(!Xe)return;let U=Xe;if(Xe=null,ut=!1,Se==="smoke")return clearTimeout(U.timer),Z.offGo.set(0,0,0),as(!1);performance.now()-(U.pt||0)>80&&(ze.yaw=ze.pitch=Z.spin.x=Z.spin.y=0),U.moved<8&&performance.now()-U.t<500&&R.type==="pointerup"&&am(R),ye()};v.addEventListener("pointerup",Xu),v.addEventListener("pointercancel",Xu),v.addEventListener("wheel",R=>{R.preventDefault(),te.zoom=Jn(te.zoom*Math.exp(-R.deltaY*.0012),.7,G?5:4),ye()},{passive:!1});function am(R){if(F||G)return;if(Se==="lighter"){let Y=qu(R,at.parts);return Y?Y.object===at.wheel&&at.open&&!Z.flameGo?Ll().then(()=>Me()):Us(!at.open):void 0}let U=qu(R,[xt,b,...nt.visible?gt.filter(Y=>!Y.gone):[]]);if(U){if(Qe<3||O<.5)return Ul();gt.includes(U.object)?ku(U.object):Rl(!1)}}function om(){let R=jt=>Ie=>{m[jt]=Ie,ni(),Tn()},U=(jt,Ie)=>$u(Ie,()=>m[jt],R(jt)),Y=jt=>{te.yaw=jt-.2,te.pitch=0,ze.yaw=ze.pitch=0,ye()},tt=Pe("div","chips");for(let[jt,Ie]of al){let en=si(Ie,null,"chip"+(m.film===jt?" on":""),()=>{m.film=jt;for(let mn of tt.children)mn.classList.toggle("on",mn===en);Q(),Yt.uFilm.value=al.findIndex(mn=>mn[0]===jt);let rn=te.yaw;t||Xt(900,mn=>{te.yaw=rn+Math.sin(mn*Math.PI*2)*.3*(1-mn)},()=>{te.yaw=rn}),ye(),Tn()});tt.append(en)}let pt=Object.assign(Pe("input","range no-drag"),{type:"range",min:0,max:1,step:.01,value:m.amt});pt.setAttribute("aria-label","\u8986\u819C\u5F3A\u5EA6");let Q=()=>pt.hidden=m.film==="matte"||m.film==="gloss";Q(),pt.oninput=()=>{m.amt=+pt.value,Yt.uAmt.value=m.amt*1.5,ye(),Tn()};let bt=Pe("div","cols");for(let[jt,Ie]of h.COLORS){let en=Pe("button",m.base===jt?"on":"");en.type="button",en.style.background=jt,en.setAttribute("aria-label",Ie),en.onclick=()=>{m.base=jt;for(let rn of bt.children)rn.classList.toggle("on",rn===en);Mi(),ni(),Tn()},bt.append(en)}let At=(jt,Ie,en,rn)=>{let mn=si("\u6362\u4E00\u53E5",null,"sm",Ze=>{Ze.preventDefault(),m[en]=(m[en]+1)%5,Mi(),Y(rn),Tn()}),Fe=Ol(jt,()=>m[Ie],Ze=>{m[Ie]=Ze,mn.hidden=!Ze,Mi(),Y(rn),Tn()});return mn.hidden=!m[Ie],Fe.insertBefore(mn,Fe.lastChild),Fe},Zt=[Xi("\u8986\u819C",[Os(tt,pt)]),Xi("\u76D2\u8272",[Os(bt)]),Xi("\u8B66\u793A\u6587",[At("\u6B63\u9762","warnF","nf",0),At("\u80CC\u9762","warnB","nb",Math.PI)]),Xi("\u70DF\u5634",[Os(U("tip",[["theme","\u4E3B\u9898"],["cork","\u8F6F\u6728"],["white","\u767D"],["black","\u9ED1"]]))]),Xi("\u9521\u7EB8",[Os(U("liner",[["silver","\u94F6"],["gold","\u91D1"]]))]),Xi("\u62C6\u5C01\u5E26",[Os(U("tape",[["silver","\u94F6"],["gold","\u91D1"],["red","\u7EA2"]]))]),Xi(null,[Ol("\u97F3\u6548",Ip,Pp)])];Ju((jt,Ie)=>{jt.append(...Zt),requestAnimationFrame(()=>{bi.b=Ie.offsetHeight+8,ye()})},()=>Ua())}o.onclick=()=>{F||om()},await Mi();let lm=Math.min(20,d().gone||0);if(Qe===3)for(let R of gt.slice(0,lm))R.gone=!0,R.visible=!1;Fa(Qe),w=O=0,nt.visible=C.visible=!1,Ua(),je.h=0;{let R=Si();Object.assign(je,R)}Ds(),v.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>Gi().then(()=>{Qe>=2&&!O&&!F&&(Bu(!0),te.pitch=.42,Me(),ye())}))),v.addEventListener("webglcontextlost",R=>{R.preventDefault(),Lt=!0,i.lost()});let cm=()=>{as(!1),document.hidden?(Br("inS","outS","emS"),Z.flameGo&&Se==="lighter"&&(Dl(),Me())):ye()};document.addEventListener("visibilitychange",cm),addEventListener("pageshow",ye);function hm(){if(g()&&m.film===h.LOOK.film)return null;let R=[{...qe},{...je},Ht.rotation.x,nt.visible,C.visible,V.position.y];Object.assign(qe,{yaw:0,pitch:.02,zoom:1}),Ht.rotation.x=0,nt.visible=C.visible=!1,Object.assign(je,{h:Ft*1.24,w:7.2,x:0,y:0}),Ds(!1);let U=[[-$t/2,Ft/2],[$t/2,-Ft/2]].map(([tt,pt])=>{let Q=ve(tt,pt,fe/2).applyMatrix4(V.matrixWorld).project(I);return[(Q.x+1)/2*v.width,(1-Q.y)/2*v.height]}),Y=document.createElement("canvas");return Y.width=Math.round(U[1][0]-U[0][0]),Y.height=Math.round(U[1][1]-U[0][1]),Y.getContext("2d").drawImage(v,U[0][0],U[0][1],Y.width,Y.height,0,0,Y.width,Y.height),Object.assign(qe,R[0]),Object.assign(je,R[1]),Ht.rotation.x=R[2],nt.visible=R[3],C.visible=R[4],Ds(),Y.toDataURL("image/webp",.92)}return{change:Ps,look:hm,get theme(){return h.id},cfg:m,view:qe,goal:te,cg:Z,live:It,renderer:y,scene:A,set:D,cam:I,haze:Te,runs:ii,rest:Gi,draw:Ds,wake:ye,setStage:Fa,next:Ul,fresh:Pl,get zip(){return at},get mode(){return Se},get stage(){return Qe},get acting(){return F},get ready(){return vn},get held(){return G}}}var Pu=new Map,El=i=>(Pu.has(i)||Pu.set(i,As(Ir(i)).then(t=>URL.createObjectURL(t))),Pu.get(i)),Gp=i=>new Promise(t=>setTimeout(t,i)),nM=12.6/17,wl={w:.3207,h:.6911,y:.2172},iM=[5.8/5.5,9.1/8.8],Lu=()=>Promise.all(["shelf","shade",...Object.keys(pi).map(i=>"pack-"+i)].map(El)),Da=null;addEventListener("popstate",()=>Da?.());async function Wp(i){if(Da)return;let t=!0;Da=()=>{},await Lu();let e=Object.keys(pi),n=Pe("div","shelf"),s=Pe("div","wall"),r=Pe("div","wood"),a=si(null,"close","icon glass"),o=Math.min(innerWidth,560),l=Math.round(o*nM),c=Math.ceil(e.length/2),u=Math.max(Math.round(l*.32),Math.round((innerHeight-c*l)*.46)),f={};a.setAttribute("aria-label","\u5173\u4E0A"),n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","\u9009\u70DF\u76D2"),s.style.width=o+"px",Object.assign(r.style,{height:Math.max(innerHeight,u*2+c*l)+"px",backgroundImage:`url(${await El("shelf")})`,backgroundSize:`${o}px ${l}px`,backgroundPositionY:u+"px"}),s.append(r);for(let[x,g]of e.entries()){let p=Pe("button","slot"),y=new Image,v=Pe("div","pack"),_=new Image,T=new Image,E=Pe("b"),A=g===i.theme&&i.look();p.type="button",p.setAttribute("aria-label",pi[g].label),y.className="shade",y.src=await El("shade"),_.src=T.src=A||await El("pack-"+g);for(let z of[y,_,T])z.alt="",z.draggable=!1;let I=o*wl.w,S=l*wl.h,M=A?[1,1]:iM,P=(x%2?.2478:.2522)*o,H=(wl.y+wl.h/2)*l;Object.assign(p.style,{left:x%2*50+"%",top:u+(x>>1)*l+"px",height:l+"px"}),Object.assign(v.style,{width:I*M[0]+"px",height:S*M[1]+"px",left:P-I*M[0]/2+"px",top:H-S*M[1]/2+"px"}),E.style.fontSize=I*.3+"px",v.append(_,T,E),p.append(y,v),p.onclick=()=>m(g),s.append(p),f[g]={s:p,p:v,n:E}}let h=x=>n.animate([{opacity:1-x},{opacity:x}],{duration:320,easing:"ease-in-out",fill:"forwards"}).finished,d=x=>x.key==="Escape"&&!t&&history.back();addEventListener("keydown",d),a.onclick=()=>!t&&history.back(),Da=async()=>{if(t)return void history.pushState({shelf:1},"");t=!0,removeEventListener("keydown",d),n.style.pointerEvents="none",await h(0),n.remove(),Da=null},n.append(s,a),document.body.append(n),history.pushState({shelf:1},""),await Promise.all([...n.querySelectorAll("img")].map(x=>x.decode().catch(()=>{}))),await h(1),t=!1;async function m(x){if(t)return;t=!0;let g=f[x],p=await cl(x).catch(()=>[]);we.pick();try{if(p.length){let y=0,v=0,_=!0,T=()=>{v=y-v<.004?y:v+(y-v)*.16,g.p.style.setProperty("--p",v*100+"%"),g.n.textContent=Math.round(v*100)+"%",_&&requestAnimationFrame(T)};T(),g.s.classList.add("wait"),n.classList.add("pull");try{for(await hl(p,E=>y=E);v<1;)await Gp(16);await Gp(160)}finally{_=!1}g.s.classList.remove("wait")}await i.change(x),t=!1,we.put(),history.back()}catch(y){console.error(y),g.s.classList.remove("wait"),g.p.animate([0,-7,6,-4,3,0].map(v=>({translate:v+"px 0"})),360),t=!1}finally{n.classList.remove("pull")}}}var Vi=i=>document.querySelector(i),sM=Vi("#top"),rM=Vi("#tools"),qp="sager.pack",aM=matchMedia("(prefers-reduced-motion: reduce)").matches,Du=(i,t)=>{let e=si(null,i,"icon");return e.setAttribute("aria-label",t),e.disabled=!0,rM.append(e),e},Xp=Du("shelf","\u9009\u70DF\u76D2"),oM=Du("lighter","\u6253\u706B\u673A"),lM=Du("palette","\u5916\u89C2");Xp.onclick=()=>window.sager&&Wp(window.sager);var Tl={calm:aM,host:Vi("#stage"),bar:Vi("#bar"),top:sM,title:Vi("#left h1"),count:Vi("#count"),lighterB:oM,setB:lM,packB:Xp,load:()=>{try{return JSON.parse(localStorage.getItem(qp))}catch{return null}},save:i=>{document.documentElement.dataset.theme=i.theme;try{localStorage.setItem(qp,JSON.stringify(i))}catch{}},lost:()=>{document.hidden?document.addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload()}};if(/[?&]fps/.test(location.search)){let i=document.createElement("div");i.id="fps",document.body.append(i);let t=[];Tl.beat=e=>{for(t.push(e);e-t[0]>1e3;)t.shift();t.length>2&&(i.textContent=Math.round((t.length-1)*1e3/(e-t[0]))+" fps")}}navigator.serviceWorker?.register("sw.js").catch(()=>{});async function cM(){let i=Tl.load()?.theme,t=await cl(pi[i]?i:"queen");if(!t.length)return window.sager=await Iu(Tl),setTimeout(()=>Lu().catch(()=>{}),1500),lu().catch(()=>{});let e=document.createElement("div"),n=a=>{s=Math.max(s,a);let o=Math.floor(s*100)+"%";e.style.setProperty("--p",s*100+"%"),e.setAttribute("aria-valuenow",parseInt(o));for(let l of e.children)l.textContent=o},s=0;e.id="load",e.setAttribute("role","progressbar"),e.setAttribute("aria-label","\u4E0B\u8F7D"),e.append(document.createElement("b"),document.createElement("i")),n(0),Vi("#ui").append(e),document.body.classList.add("loading"),await hl(t,a=>n(a*.94));let r=await Iu(Tl);n(.97),await Promise.all([r.rest().then(()=>{n(.99),window.sager=r}),Promise.race([Promise.all([lu(),navigator.serviceWorker?.ready]).catch(()=>{}),new Promise(a=>setTimeout(a,4e3))])]),n(1),await new Promise(a=>setTimeout(a,260)),document.body.classList.remove("loading"),e.classList.add("off"),setTimeout(()=>e.remove(),500)}cM().catch(i=>{console.error(i),Vi("#load")?.remove(),document.body.classList.remove("loading"),Vi("#bar").replaceChildren(si("\u91CD\u8BD5",null,"primary main",()=>location.reload()))});
