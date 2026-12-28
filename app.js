/* three.js (MIT) https://threejs.org */
var Ge={"assets/arch.webp":"1d7723a4","assets/bg.webp":"4c482a6e","assets/board-d.webp":"7e1ef830","assets/cave.webp":"bbd079eb","assets/cig-c.webp":"14a1323a","assets/cig-f.webp":"1068d319","assets/crown-c.webp":"4e9b023a","assets/crown-d.webp":"be44c629","assets/env-m.webp":"96fe1196","assets/env.webp":"3b97f376","assets/film-d.webp":"9006158a","assets/foil-d.webp":"27ca79a6","assets/inside-c.webp":"55adb3fb","assets/inside-f.webp":"6b1cc9ad","assets/logo.webp":"f6f183f7","assets/queen-fx.webp":"8e21f2a9","assets/queen.webp":"09a4387d","assets/sheet-c.webp":"12b6a97c","assets/sheet-f.webp":"8171773d","assets/sign.webp":"a3ef3b89","assets/steel-d.webp":"43518a16","assets/zip-c.webp":"0153e853","assets/zip-d.webp":"754ecf6c","fonts/code.woff2":"f7ef3d51","fonts/gothic.woff2":"ccaed14b","fonts/num.woff2":"d855ed6d","fonts/title.woff2":"3ca4c58a"};var Ae=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},Ld={lighter:'<path d="M5 11.5h11V20a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 20z"/><path d="M7.5 11.5v-3h6v3"/><path d="M10.5 2c2 1.9 1.6 4-.2 4S8.7 4 10.5 2z"/><path d="m16 11.5 4-4.5"/>',palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>'};function Dd(i){let t=document.createElement("template");return t.innerHTML=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ld[i]}</svg>`,t.content.firstChild}function Rn(i,t,e,n){let s=Ae("button","btn"+(e?" "+e:""));return s.type="button",t&&s.append(Dd(t)),i&&s.append(Ae("span",null,i)),n&&s.addEventListener("click",n),s}document.addEventListener("pointerdown",i=>{let t=i.target.closest?.("button");if(!t||t.disabled)return;t.classList.add("is-pressed"),navigator.vibrate?.(6);let e=performance.now(),n=()=>{setTimeout(()=>t.classList.remove("is-pressed"),Math.max(0,120-(performance.now()-e))),removeEventListener("pointerup",n),removeEventListener("pointercancel",n)};addEventListener("pointerup",n),addEventListener("pointercancel",n)});var Rh=null;function Bo(i){Rh?.remove();let t=Rh=Ae("div","toast",i);t.setAttribute("role","status"),document.body.append(t),requestAnimationFrame(()=>t.classList.add("on")),setTimeout(()=>{t.classList.remove("on"),setTimeout(()=>t.remove(),350)},2400)}var fi=(i,t)=>{let e=Ae("div","set-sec"),n=Ae("div","set-group");return i&&e.append(Ae("h3","set-h",i)),n.append(...t.filter(Boolean)),e.append(n),e},Ii=(...i)=>{let t=Ae("div","set-pad");return t.append(...i.filter(Boolean)),t},Ud="switch"in HTMLInputElement.prototype,zo=(i,t,e)=>{let n=Ae("label","set-row"),s=Object.assign(Ae("input","set-sw"+(Ud?"":" fb")),{type:"checkbox",checked:!!t()});return s.setAttribute("switch",""),s.onchange=()=>e(s.checked),n.append(Ae("span","set-k",i),s),n},Ch=(i,t,e)=>{let n=Ae("div","seg");n.style.setProperty("--n",i.length);let s=()=>[...n.children].forEach((r,a)=>{let o=r.dataset.v===String(t());r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o)),o&&n.style.setProperty("--i",a)});for(let[r,a]of i){let o=Rn(a,null,"",()=>(e(r),s()));o.dataset.v=String(r),n.append(o)}return s(),n},Jr=null;function Ih(i,t){if(Jr)return;let e=Ae("div","sheet-wrap"),n=Ae("div","sheet"),s=Ae("div","sheet-head"),r=Ae("button","grab"),a=Ae("div","sheet-body");n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),r.type="button",r.setAttribute("aria-label","\u6536\u8D77");let o=()=>history.back();r.onclick=o,s.append(r,Rn("\u5B8C\u6210",null,"sm done",o)),n.append(s,a),e.append(n),i(a,n),document.body.append(e),history.pushState({sheet:1},""),Jr=()=>{Jr=null,e.classList.remove("on"),e.style.pointerEvents="none",t?.(),setTimeout(()=>e.remove(),440)},e.addEventListener("click",p=>p.target===e&&o()),n.addEventListener("keydown",p=>p.key==="Escape"&&o()),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("on")));let l=0,c=0,h=0,f=!1,u=!1;n.addEventListener("touchstart",p=>{u=p.touches.length>1||!!p.target.closest(".no-drag")||!s.contains(p.target)&&a.scrollTop>0,l=p.touches[0].clientY,c=performance.now(),h=0,f=!1},{passive:!0}),n.addEventListener("touchmove",p=>{u||(h=p.touches[0].clientY-l,!f&&h>6&&(f=!0,n.style.transition="none"),f&&(p.cancelable&&p.preventDefault(),n.style.transform=`translate3d(0, ${Math.max(0,h)}px, 0)`))},{passive:!1}),n.addEventListener("touchend",()=>{f&&(n.style.transition=n.style.transform="",(h>90||h/(performance.now()-c)>.6)&&o())})}addEventListener("popstate",()=>Jr?.());var Nd=0,Ph=1,Fd=2;var Gu=1,Od=2,vi=3,ki=0,bn=1,Ze=2,Bi=0,Os=1,Ca=2,Lh=3,Dh=4,us=5,es=100,Bd=101,zd=102,kd=103,Hd=104,Vd=200,fs=201,Gd=202,Wd=203,bl=204,Si=205,Xd=206,qd=207,Yd=208,Zd=209,$d=210,Jd=211,Kd=212,Qd=213,jd=214,Sl=0,wl=1,El=2,Hs=3,Tl=4,Al=5,Rl=6,Cl=7,Wu=0,tp=1,ep=2,zi=0,np=1,ip=2,sp=3,rp=4,ap=5,op=6,lp=7;var Xu=300,Vs=301,Gs=302,br=303,Il=304,io=306,li=1e3,ss=1001,Sr=1002,Pn=1003,cp=1004;var Kr=1005;var en=1006,ko=1007;var Jn=1008;var Ln=1009,qu=1010,Yu=1011,wr=1012,qc=1013,rs=1014,yi=1015,Ti=1016,Yc=1017,Zc=1018,Ws=1020,Zu=35902,$u=1021,Ju=1022,vn=1023,Ku=1024,Qu=1025,Bs=1026,Xs=1027,ju=1028,$c=1029,tf=1030,Jc=1031;var Kc=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,Pl=35840,Ll=35841,Dl=35842,Ul=35843,Nl=36196,Fl=37492,Ol=37496,Bl=37808,zl=37809,kl=37810,Hl=37811,Vl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,$l=37819,Jl=37820,Kl=37821,Ra=36492,Ql=36494,jl=36495,ef=36283,tc=36284,ec=36285,nc=36286;var Ia=2300,ic=2301,Ho=2302,Uh=2400,Nh=2401,Fh=2402;var hp=3200,up=3201;var nf=0,fp=1,Oi="",xn="srgb",tr="srgb-linear",so="linear",be="srgb";var Ms=7680;var Oh=519,dp=512,pp=513,mp=514,sf=515,gp=516,xp=517,vp=518,_p=519,Bh=35044,er=35048;var zh="300 es",Mi=2e3,Pa=2001,Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,sc=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function tn(i,t,e){return Math.max(t,Math.min(e,i))}function yp(i,t){return(i%t+t)%t}function Go(i,t,e){return(1-e)*i+e*t}function cr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],x=s[0],g=s[3],d=s[6],v=s[1],y=s[4],_=s[7],w=s[2],E=s[5],A=s[8];return r[0]=a*x+o*v+l*w,r[3]=a*g+o*y+l*E,r[6]=a*d+o*_+l*A,r[1]=c*x+h*v+f*w,r[4]=c*g+h*y+f*E,r[7]=c*d+h*_+f*A,r[2]=u*x+p*v+m*w,r[5]=u*g+p*y+m*E,r[8]=u*d+p*_+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new ie;function rf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function La(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=La("canvas");return i.style.display="block",i}var kh={};function gr(i){i in kh||(kh[i]=!0,console.warn(i))}function bp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Sp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var de={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?so:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hh=[.64,.33,.3,.6,.15,.06],Vh=[.2126,.7152,.0722],Gh=[.3127,.329],Wh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[tr]:{primaries:Hh,whitePoint:Gh,transfer:so,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:Vh,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:Hh,whitePoint:Gh,transfer:be,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:Vh,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}});var bs,rc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=La("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Da=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xo(s[a].image)):r.push(Xo(s[a]))}else r=Xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tp=0,an=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ss,s=ss,r=en,a=Jn,o=vn,l=Ln,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=nr(),this.name="",this.source=new Da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case Sr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case Sr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Xu;an.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(p+1)/2,w=(d+1)/2,E=(h+u)/4,A=(f+x)/4,R=(m+g)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=A/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=R/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends Hi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Da(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ua=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==u||c!==p||h!==m){let g=1-o,d=l*u+c*p+h*m+f*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,d*v);g=Math.sin(g*E)/w,o=Math.sin(o*E)/w}let _=o*v;if(l=l*g+u*_,c=c*g+p*_,h=h*g+m*_,f=f*g+x*_,g===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-o*p,t[e+2]=c*m+h*p+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qo=new U,qh=new pn,as=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),jr.subVectors(this.max,hr),Ss.subVectors(t.a,hr),ws.subVectors(t.b,hr),Es.subVectors(t.c,hr),Pi.subVectors(ws,Ss),Li.subVectors(Es,ws),Zi.subVectors(Ss,Es);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Zi.z,Zi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Zi.z,0,-Zi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Zi.y,Zi.x,0];return!Yo(e,Ss,ws,Es,jr)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,Ss,ws,Es,jr))?!1:(ta.crossVectors(Pi,Li),e=[ta.x,ta.y,ta.z],Yo(e,Ss,ws,Es,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,Qr=new as,Ss=new U,ws=new U,Es=new U,Pi=new U,Li=new U,Zi=new U,hr=new U,jr=new U,ta=new U,$i=new U;function Yo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ap=new as,ur=new U,Zo=new U,qs=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Zo)),this.expandByPoint(ur.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new U,$o=new U,ea=new U,Di=new U,Jo=new U,na=new U,Ko=new U,Er=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),Di.copy(this.origin).sub($o);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ea),o=Di.dot(this.direction),l=-Di.dot(ea),c=Di.lengthSq(),h=Math.abs(1-a*a),f,u,p,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy($o).addScaledVector(ea,u),p}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){Jo.subVectors(e,t),na.subVectors(n,t),Ko.crossVectors(Jo,na);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,t);let l=o*this.direction.dot(na.crossVectors(Di,na));if(l<0)return null;let c=o*this.direction.dot(Jo.cross(Di));if(c<0||l+c>a)return null;let h=-o*Di.dot(Ko);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,m,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,x=c*f;e[0]=u+x*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Cp)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ui.crossVectors(n,Cn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ui.crossVectors(n,Cn)),Ui.normalize(),ia.crossVectors(Cn,Ui),s[0]=Ui.x,s[4]=ia.x,s[8]=Cn.x,s[1]=Ui.y,s[5]=ia.y,s[9]=Cn.y,s[2]=Ui.z,s[6]=ia.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],x=n[6],g=n[10],d=n[14],v=n[3],y=n[7],_=n[11],w=n[15],E=s[0],A=s[4],R=s[8],b=s[12],M=s[1],I=s[5],k=s[9],z=s[13],W=s[2],Z=s[6],D=s[10],X=s[14],V=s[3],Q=s[7],lt=s[11],ct=s[15];return r[0]=a*E+o*M+l*W+c*V,r[4]=a*A+o*I+l*Z+c*Q,r[8]=a*R+o*k+l*D+c*lt,r[12]=a*b+o*z+l*X+c*ct,r[1]=h*E+f*M+u*W+p*V,r[5]=h*A+f*I+u*Z+p*Q,r[9]=h*R+f*k+u*D+p*lt,r[13]=h*b+f*z+u*X+p*ct,r[2]=m*E+x*M+g*W+d*V,r[6]=m*A+x*I+g*Z+d*Q,r[10]=m*R+x*k+g*D+d*lt,r[14]=m*b+x*z+g*X+d*ct,r[3]=v*E+y*M+_*W+w*V,r[7]=v*A+y*I+_*Z+w*Q,r[11]=v*R+y*k+_*D+w*lt,r[15]=v*b+y*z+_*X+w*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],x=t[7],g=t[11],d=t[15];return m*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*p-n*l*p)+x*(+e*l*p-e*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+g*(+e*c*f-e*o*p-r*a*f+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],x=t[13],g=t[14],d=t[15],v=f*g*c-x*u*c+x*l*p-o*g*p-f*l*d+o*u*d,y=m*u*c-h*g*c-m*l*p+a*g*p+h*l*d-a*u*d,_=h*x*c-m*f*c+m*o*p-a*x*p-h*o*d+a*f*d,w=m*f*l-h*x*l-m*o*u+a*x*u+h*o*g-a*f*g,E=e*v+n*y+s*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=v*A,t[1]=(x*u*r-f*g*r-x*s*p+n*g*p+f*s*d-n*u*d)*A,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*d+n*l*d)*A,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*p-n*l*p)*A,t[4]=y*A,t[5]=(h*g*r-m*u*r+m*s*p-e*g*p-h*s*d+e*u*d)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*d-e*l*d)*A,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*p+e*l*p)*A,t[8]=_*A,t[9]=(m*f*r-h*x*r-m*n*p+e*x*p+h*n*d-e*f*d)*A,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*d+e*o*d)*A,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*p-e*o*p)*A,t[12]=w*A,t[13]=(h*x*s-m*f*s+m*n*u-e*x*u-h*n*g+e*f*g)*A,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*A,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,m=r*f,x=a*h,g=a*f,d=o*f,v=l*c,y=l*h,_=l*f,w=n.x,E=n.y,A=n.z;return s[0]=(1-(x+d))*w,s[1]=(p+_)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(u+d))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(m+y)*A,s[9]=(g-v)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let c=1/r,h=1/a,f=1/o;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,e.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Mi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,m;if(o===Mi)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Pa)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Mi){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,p=(n+s)*h,m,x;if(o===Mi)m=(a+r)*f,x=-2*f;else if(o===Pa)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new U,Zn=new we,Rp=new U(0,0,0),Cp=new U(1,1,1),Ui=new U,ia=new U,Cn=new U,Yh=new we,Zh=new pn,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,$h=new U,As=new pn,mi=new we,sa=new U,fr=new U,Pp=new U,Lp=new pn,Jh=new U(1,0,0),Kh=new U(0,1,0),Qh=new U(0,0,1),jh={type:"added"},Dp={type:"removed"},Rs={type:"childadded",child:null},Qo={type:"childremoved",child:null},Un=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Vn,n=new pn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ie}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(fr,sa,this.up):mi.lookAt(sa,fr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(mi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dp),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Un.DEFAULT_UP=new U(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new U,gi=new U,jo=new U,xi=new U,Cs=new U,Is=new U,tu=new U,tl=new U,el=new U,nl=new U,il=new me,sl=new me,rl=new me,ns=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),gi.subVectors(n,e),jo.subVectors(t,e);let a=$n.dot($n),o=$n.dot(gi),l=$n.dot(jo),c=gi.dot(gi),h=gi.dot(jo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,n),rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(il,r.x),a.addScaledVector(sl,r.y),a.addScaledVector(rl,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),gi.subVectors(t,e),$n.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),$n.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Is.subVectors(r,n),tl.subVectors(t,n);let l=Cs.dot(tl),c=Is.dot(tl);if(l<=0&&c<=0)return e.copy(n);el.subVectors(t,s);let h=Cs.dot(el),f=Is.dot(el);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Cs,a);nl.subVectors(t,r);let p=Cs.dot(nl),m=Is.dot(nl);if(m>=0&&p<=m)return e.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Is,o);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return tu.subVectors(r,s),o=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(tu,o);let d=1/(g+x+u);return a=x*d,o=u*d,e.copy(n).addScaledVector(Cs,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ra={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=yp(t,1),e=tn(e,0,1),n=tn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=al(a,r,t+1/3),this.g=al(a,r,t),this.b=al(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return de.fromWorkingColorSpace(fn.copy(this),t),Math.round(tn(fn.r*255,0,255))*65536+Math.round(tn(fn.g*255,0,255))*256+Math.round(tn(fn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=xn){de.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(ra);let n=Go(Ni.h,ra.h,e),s=Go(Ni.s,ra.s,e),r=Go(Ni.l,ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new he;he.NAMES=af;var Up=0,Vi=class extends Hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=nr(),this.name="",this.blending=Os,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Si,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bl&&(n.blendSrc=this.blendSrc),this.blendDst!==Si&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Na=class extends Vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new U,aa=new rt,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bh&&(t.usage=this.usage),t}};var Fa=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oa=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Np=0,Hn=new we,ol=new Un,Ps=new U,In=new as,dr=new as,je=new U,Be=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?Oa:Fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return ol.lookAt(t),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(In.min,dr.min),In.expandByPoint(je),je.addVectors(In.max,dr.max),In.expandByPoint(je)):(In.expandByPoint(dr.min),In.expandByPoint(dr.max))}In.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)je.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),je.add(Ps)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;let c=new U,h=new U,f=new U,u=new rt,p=new rt,m=new rt,x=new U,g=new U;function d(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),f.sub(c),p.sub(u),m.sub(u);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),o[R].add(x),o[b].add(x),o[M].add(x),l[R].add(g),l[b].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){let M=v[R],I=M.start,k=M.count;for(let z=I,W=I+k;z<W;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new U,_=new U,w=new U,E=new U;function A(R){w.fromBufferAttribute(s,R),E.copy(w);let b=o[R];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(E,b);let I=_.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,b=v.length;R<b;++R){let M=v[R],I=M.start,k=M.count;for(let z=I,W=I+k;z<W;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new Xe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new we,Ji=new Er,oa=new qs,nu=new U,la=new U,ca=new U,ha=new U,ll=new U,ua=new U,iu=new U,fa=new U,Se=class extends Un{constructor(t=new Be,e=new Na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(ll.fromBufferAttribute(f,t),a?ua.addScaledVector(ll,h):ua.addScaledVector(ll.sub(e),h))}e.add(ua)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(oa.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(oa,nu)===null||Ji.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],d=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,w=y;_<w;_+=3){let E=o.getX(_),A=o.getX(_+1),R=o.getX(_+2);s=da(this,d,t,n,c,h,f,E,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let v=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=da(this,a,t,n,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],d=a[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,w=y;_<w;_+=3){let E=_,A=_+1,R=_+2;s=da(this,d,t,n,c,h,f,E,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let v=g,y=g+1,_=g+2;s=da(this,a,t,n,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Fp(i,t,e,n,s,r,a,o){let l;if(t.side===bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ki,o),l===null)return null;fa.copy(o),fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:i}}function da(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);let h=Fp(i,t,e,n,la,ca,ha,iu);if(h){let f=new U;ns.getBarycoord(iu,la,ca,ha,f),s&&(h.uv=ns.getInterpolatedAttribute(s,o,l,c,f,new rt)),r&&(h.uv1=ns.getInterpolatedAttribute(r,o,l,c,f,new rt)),a&&(h.normal=ns.getInterpolatedAttribute(a,o,l,c,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};ns.getNormal(la,ca,ha,u.normal),h.face=u,h.barycoord=f}return h}var wi=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function m(x,g,d,v,y,_,w,E,A,R,b){let M=_/A,I=w/R,k=_/2,z=w/2,W=E/2,Z=A+1,D=R+1,X=0,V=0,Q=new U;for(let lt=0;lt<D;lt++){let ct=lt*I-z;for(let Vt=0;Vt<Z;Vt++){let te=Vt*M-k;Q[x]=te*v,Q[g]=ct*y,Q[d]=W,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[d]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(Vt/A),f.push(1-lt/R),X+=1}}for(let lt=0;lt<R;lt++)for(let ct=0;ct<A;ct++){let Vt=u+ct+Z*lt,te=u+ct+Z*(lt+1),J=u+(ct+1)+Z*(lt+1),ut=u+(ct+1)+Z*lt;l.push(Vt,te,ut),l.push(te,J,ut),V+=6}o.addGroup(p,V,b),p+=V,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function of(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Bp={clone:Ys,merge:gn},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ba=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new U,su=new rt,ru=new rt,dn=class extends Ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Ds=1,lc=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new dn(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new dn(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new dn(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new dn(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new dn(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},za=class extends an{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Vs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cc=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new za(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=en),new lc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},cl=new U,Hp=new U,Vp=new ie,_i=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cl.subVectors(n,e).cross(Hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vp.getNormalMatrix(t),s=this.coplanarPoint(cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new qs,pa=new U,Ar=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],m=s[9],x=s[10],g=s[11],d=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,g-p,_-d).normalize(),n[1].setComponents(l+r,u+c,g+p,_+d).normalize(),n[2].setComponents(l+a,u+h,g+m,_+v).normalize(),n[3].setComponents(l-a,u-h,g-m,_-v).normalize(),n[4].setComponents(l-o,u-f,g-x,_-y).normalize(),e===Mi)n[5].setComponents(l+o,u+f,g+x,_+y).normalize();else if(e===Pa)n[5].setComponents(o,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){let m=f[u],x=f[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){let x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var _n=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],m=[],x=[],g=[];for(let d=0;d<h;d++){let v=d*u-a;for(let y=0;y<c;y++){let _=y*f-r;m.push(_,-v,0),x.push(0,0,1),g.push(y/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let y=v+c*d,_=v+c*(d+1),w=v+1+c*(d+1),E=v+1+c*d;p.push(y,_,E),p.push(_,w,E)}this.setIndex(p),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Vm=`struct PhysicalMaterial {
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
}`,Gm=`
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:Yp,alphatest_fragment:Zp,alphatest_pars_fragment:$p,aomap_fragment:Jp,aomap_pars_fragment:Kp,batching_pars_vertex:Qp,batching_vertex:jp,begin_vertex:tm,beginnormal_vertex:em,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:om,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:fm,common:dm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:vm,emissivemap_pars_fragment:_m,colorspace_fragment:ym,colorspace_pars_fragment:Mm,envmap_fragment:bm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:wm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Fm,envmap_vertex:Tm,fog_vertex:Am,fog_pars_vertex:Rm,fog_fragment:Cm,fog_pars_fragment:Im,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Um,lights_pars_begin:Nm,lights_toon_fragment:Om,lights_toon_pars_fragment:Bm,lights_phong_fragment:zm,lights_phong_pars_fragment:km,lights_physical_fragment:Hm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Gm,lights_fragment_maps:Wm,lights_fragment_end:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:$m,map_fragment:Jm,map_pars_fragment:Km,map_particle_fragment:Qm,map_particle_pars_fragment:jm,metalnessmap_fragment:t0,metalnessmap_pars_fragment:e0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:s0,morphtarget_pars_vertex:r0,morphtarget_vertex:a0,normal_fragment_begin:o0,normal_fragment_maps:l0,normal_pars_fragment:c0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:v0,premultiplied_alpha_fragment:_0,project_vertex:y0,dithering_fragment:M0,dithering_pars_fragment:b0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:E0,shadowmap_pars_vertex:T0,shadowmap_vertex:A0,shadowmask_pars_fragment:R0,skinbase_vertex:C0,skinning_pars_vertex:I0,skinning_vertex:P0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:U0,tonemapping_fragment:N0,tonemapping_pars_fragment:F0,transmission_fragment:O0,transmission_pars_fragment:B0,uv_pars_fragment:z0,uv_pars_vertex:k0,uv_vertex:H0,worldpos_vertex:V0,background_vert:G0,background_frag:W0,backgroundCube_vert:X0,backgroundCube_frag:q0,cube_vert:Y0,cube_frag:Z0,depth_vert:$0,depth_frag:J0,distanceRGBA_vert:K0,distanceRGBA_frag:Q0,equirect_vert:j0,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:vg,shadow_vert:_g,shadow_frag:yg,sprite_vert:Mg,sprite_frag:bg},bt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},oi={basic:{uniforms:gn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:gn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new he(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:gn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:gn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:gn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new he(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:gn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:gn([bt.points,bt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:gn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:gn([bt.common,bt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:gn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:gn([bt.sprite,bt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:gn([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:gn([bt.lights,bt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};oi.physical={uniforms:gn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var ma={r:0,b:0,g:0},Qi=new Vn,Sg=new we;function wg(i,t,e,n,s,r,a){let o=new he(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=m(v);_===null?d(o,l):_&&_.isColor&&(d(_,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,y){let _=m(y);_&&(_.isCubeTexture||_.mapping===io)?(h===void 0&&(h=new Se(new wi(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Ys(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(Qi)),h.material.toneMapped=de.getTransfer(_.colorSpace)!==be,(f!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Se(new _n(2,2),new ze({name:"BackgroundMaterial",uniforms:Ys(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=de.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(ma,of(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:x,addToRenderList:g}}function Eg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(M,I,k,z,W){let Z=!1,D=f(z,k,I);r!==D&&(r=D,c(r.object)),Z=p(M,z,k,W),Z&&m(M,z,k,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(M,I,k,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,I,k){let z=k.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let Z=W[I.id];Z===void 0&&(Z={},W[I.id]=Z);let D=Z[z];return D===void 0&&(D=u(l()),Z[z]=D),D}function u(M){let I=[],k=[],z=[];for(let W=0;W<e;W++)I[W]=0,k[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,I,k,z){let W=r.attributes,Z=I.attributes,D=0,X=k.getAttributes();for(let V in X)if(X[V].location>=0){let lt=W[V],ct=Z[V];if(ct===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),lt===void 0||lt.attribute!==ct||ct&&lt.data!==ct.data)return!0;D++}return r.attributesNum!==D||r.index!==z}function m(M,I,k,z){let W={},Z=I.attributes,D=0,X=k.getAttributes();for(let V in X)if(X[V].location>=0){let lt=Z[V];lt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor));let ct={};ct.attribute=lt,lt&&lt.data&&(ct.data=lt.data),W[V]=ct,D++}r.attributes=W,r.attributesNum=D,r.index=z}function x(){let M=r.newAttributes;for(let I=0,k=M.length;I<k;I++)M[I]=0}function g(M){d(M,0)}function d(M,I){let k=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;k[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),W[M]!==I&&(i.vertexAttribDivisor(M,I),W[M]=I)}function v(){let M=r.newAttributes,I=r.enabledAttributes;for(let k=0,z=I.length;k<z;k++)I[k]!==M[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function y(M,I,k,z,W,Z,D){D===!0?i.vertexAttribIPointer(M,I,k,W,Z):i.vertexAttribPointer(M,I,k,z,W,Z)}function _(M,I,k,z){x();let W=z.attributes,Z=k.getAttributes(),D=I.defaultAttributeValues;for(let X in Z){let V=Z[X];if(V.location>=0){let Q=W[X];if(Q===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let lt=Q.normalized,ct=Q.itemSize,Vt=t.get(Q);if(Vt===void 0)continue;let te=Vt.buffer,J=Vt.type,ut=Vt.bytesPerElement,Dt=J===i.INT||J===i.UNSIGNED_INT||Q.gpuType===qc;if(Q.isInterleavedBufferAttribute){let gt=Q.data,kt=gt.stride,Qt=Q.offset;if(gt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<V.locationSize;Wt++)d(V.location+Wt,gt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)g(V.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Wt=0;Wt<V.locationSize;Wt++)y(V.location+Wt,ct/V.locationSize,J,lt,kt*ut,(Qt+ct/V.locationSize*Wt)*ut,Dt)}else{if(Q.isInstancedBufferAttribute){for(let gt=0;gt<V.locationSize;gt++)d(V.location+gt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<V.locationSize;gt++)g(V.location+gt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let gt=0;gt<V.locationSize;gt++)y(V.location+gt,ct/V.locationSize,J,lt,ct*ut,ct/V.locationSize*gt*ut,Dt)}}else if(D!==void 0){let lt=D[X];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(V.location,lt);break;case 3:i.vertexAttrib3fv(V.location,lt);break;case 4:i.vertexAttrib4fv(V.location,lt);break;default:i.vertexAttrib1fv(V.location,lt)}}}}v()}function w(){R();for(let M in n){let I=n[M];for(let k in I){let z=I[k];for(let W in z)h(z[W].object),delete z[W];delete I[k]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let k in I){let z=I[k];for(let W in z)h(z[W].object),delete z[W];delete I[k]}delete n[M.id]}function A(M){for(let I in n){let k=n[I];if(k[M.id]===void 0)continue;let z=k[M.id];for(let W in z)h(z[W].object),delete z[W];delete k[M.id]}}function R(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Tg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];e.update(p,n,1)}function l(c,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ag(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function Rg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new _i,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,_=d.clippingState||null;l.value=_,_=h(m,u,y,p);for(let w=0;w!==y;++w)_[w]=e[w];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let d=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,_=p;y!==x;++y,_+=4)a.copy(f[y]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Cg(i){let t=new WeakMap;function e(a,o){return o===br?a.mapping=Vs:o===Il&&(a.mapping=Gs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===br||o===Il)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new cc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Rr=class extends Ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ns=4,au=[.125,.215,.35,.446,.526,.582],is=20,hl=new Rr,ou=new he,ul=null,fl=0,dl=0,pl=!1,ts=(1+Math.sqrt(5))/2,Us=1/ts,lu=[new U(-ts,Us,0),new U(ts,Us,0),new U(-Us,0,ts),new U(Us,0,ts),new U(0,ts,-Us),new U(0,ts,Us),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Zs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ul=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ul,fl,dl),this._renderer.xr.enabled=pl,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ul=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Ti,format:vn,colorSpace:tr,depthBuffer:!1},s=cu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ig(r)),this._blurMaterial=Pg(r,t,e)}return s}_compileMaterial(t){let e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,hl)}_sceneToCubeUV(t,e,n,s){let o=new dn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(ou),h.toneMapping=zi,h.autoClear=!1;let p=new Na({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new Se(new wi,p),x=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,x=!0):(p.color.copy(ou),x=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):v===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let y=this._cubeSize;ga(s,v*y,d>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ga(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,hl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lu[(s-r-1)%lu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Se(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*is-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):is;g>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);let d=[],v=0;for(let A=0;A<is;++A){let R=A/x,b=Math.exp(-R*R/2);d.push(b),A===0?v+=b:A<g&&(v+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;let _=this._sizeLods[s],w=3*_*(s>y-Ns?s-y+Ns:0),E=4*(this._cubeSize-_);ga(e,w,E,3*_,2*_),l.setRenderTarget(e),l.render(f,hl)}};function Ig(i){let t=[],e=[],n=[],s=i,r=i-Ns+1+au.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ns?l=au[a-i+Ns-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,x=3,g=2,d=1,v=new Float32Array(x*m*p),y=new Float32Array(g*m*p),_=new Float32Array(d*m*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,R=E>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(b,x*m*E),y.set(u,g*m*E);let M=[E,E,E,E,E,E];_.set(M,d*m*E)}let w=new Be;w.setAttribute("position",new Xe(v,x)),w.setAttribute("uv",new Xe(y,g)),w.setAttribute("faceIndex",new Xe(_,d)),t.push(w),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cu(i,t,e){let n=new Dn(i,t,e);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pg(i,t,e){let n=new Float32Array(is),s=new U(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function hu(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function uu(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function Lg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===br||l===Il,h=l===Vs||l===Gs;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Zs(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Zs(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Dg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ug(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,d=x.length;g<d;g++)t.remove(x[g])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let m in p){let x=p[m];for(let g=0,d=x.length;g<d;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,m=f.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){let w=v[y+0],E=v[y+1],A=v[y+2];u.push(w,E,E,A,A,w)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let w=y+0,E=y+1,A=y+2;u.push(w,E,E,A,A,w)}}else return;let g=new(rf(u)?Oa:Fa)(u,1);g.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Ng(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,u*a,m),e.update(p,n,m))}function h(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,n,1)}function f(u,p,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,m);let d=0;for(let v=0;v<m;v++)d+=p[v]*x[v];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Fg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*w*4*f),A=new Ua(E,_,w,f);A.type=yi,A.needsUpdate=!0;let R=y*4;for(let M=0;M<f;M++){let I=g[M],k=d[M],z=v[M],W=_*w*4*M;for(let Z=0;Z<I.count;Z++){let D=Z*R;p===!0&&(s.fromBufferAttribute(I,Z),E[W+D+0]=s.x,E[W+D+1]=s.y,E[W+D+2]=s.z,E[W+D+3]=0),m===!0&&(s.fromBufferAttribute(k,Z),E[W+D+4]=s.x,E[W+D+5]=s.y,E[W+D+6]=s.z,E[W+D+7]=0),x===!0&&(s.fromBufferAttribute(z,Z),E[W+D+8]=s.x,E[W+D+9]=s.y,E[W+D+10]=s.z,E[W+D+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new rt(_,w)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Bg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ka=class extends an{constructor(t,e,n,s,r,a,o,l,c,h=Bs){if(h!==Bs&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bs&&(n=rs),n===void 0&&h===Xs&&(n=Ws),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cf=new an,fu=new ka(1,1),hf=new Ua,uf=new oc,ff=new za,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ro(i,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),Je(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),Je(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),Je(e,n)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fu.compareFunction=sf,r=fu):r=cf,e.setTexture2D(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ff,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hf,s)}function sx(i){switch(i){case 5126:return zg;case 35664:return kg;case 35665:return Hg;case 35666:return Vg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return $g;case 5125:return Jg;case 36294:return Kg;case 36295:return Qg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,t){i.uniform1fv(this.addr,t)}function ax(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function lx(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function cx(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hx(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ux(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fx(i,t){i.uniform1iv(this.addr,t)}function dx(i,t){i.uniform2iv(this.addr,t)}function px(i,t){i.uniform3iv(this.addr,t)}function mx(i,t){i.uniform4iv(this.addr,t)}function gx(i,t){i.uniform1uiv(this.addr,t)}function xx(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||cf,r[a])}function Mx(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uf,r[a])}function bx(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ff,r[a])}function Sx(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hf,r[a])}function wx(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return vx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Sx}}var hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sx(e.type)}},uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wx(e.type)}},fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ml=/(\w+)(\])?(\[|\.)?/g;function vu(i,t){i.seq.push(t),i.map[t.id]=t}function Ex(i,t,e){let n=i.name,s=n.length;for(ml.lastIndex=0;;){let r=ml.exec(n),a=ml.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vu(e,c===void 0?new hc(o,i,t):new uc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new fc(o),vu(e,f)),e=f}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ex(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _u(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tx=37297,Ax=0;function Rx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yu=new ie;function Cx(i){de._getMatrix(yu,de.workingColorSpace,i);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case so:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rx(i.getShaderSource(t),a)}else return s}function Ix(i,t){let e=Cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Px(i,t){let e;switch(t){case np:e="Linear";break;case ip:e="Reinhard";break;case sp:e="Cineon";break;case rp:e="ACESFilmic";break;case op:e="AgX";break;case lp:e="Neutral";break;case ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xa=new U;function Lx(){de.getLuminanceCoefficients(xa);let i=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function Ux(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xr(i){return i!==""}function bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Su(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(Fx,Bx)}var Ox=new Map;function Bx(i,t){let e=ne[t];if(e===void 0){let n=Ox.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dc(e)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(zx,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Od?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function Vx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Gs:t="ENVMAP_TYPE_CUBE";break;case io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gs&&(t="ENVMAP_MODE_REFRACTION"),t}function Wx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wu:t="ENVMAP_BLENDING_MULTIPLY";break;case tp:t="ENVMAP_BLENDING_MIX";break;case ep:t="ENVMAP_BLENDING_ADD";break}return t}function Xx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Hx(e),c=Vx(e),h=Gx(e),f=Wx(e),u=Xx(e),p=Dx(e),m=Ux(r),x=s.createProgram(),g,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xr).join(`
`),d.length>0&&(d+=`
`)):(g=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),d=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ne.tonemapping_pars_fragment:"",e.toneMapping!==zi?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=dc(a),a=bu(a,e),a=Su(a,e),o=dc(o),o=bu(o,e),o=Su(o,e),a=wu(a),o=wu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+g+a,_=v+d+o,w=_u(s,s.VERTEX_SHADER,y),E=_u(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(w).trim(),W=s.getShaderInfoLog(E).trim(),Z=!0,D=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,E);else{let X=Mu(s,w,"vertex"),V=Mu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+X+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||W==="")&&(D=!1);D&&(I.diagnostics={runnable:Z,programLog:k,vertexShader:{log:z,prefix:g},fragmentShader:{log:W,prefix:d}})}s.deleteShader(w),s.deleteShader(E),R=new ks(s,x),b=Nx(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Tx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ax++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var Yx=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mc(t),e.set(t,n)),n}},mc=class{constructor(t){this.id=Yx++,this.code=t,this.usedTimes=0}};function Zx(i,t,e,n,s,r,a){let o=new Tr,l=new pc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,I,k,z){let W=k.fog,Z=z.geometry,D=b.isMeshStandardMaterial?k.environment:null,X=(b.isMeshStandardMaterial?e:t).get(b.envMap||D),V=X&&X.mapping===io?X.image.height:null,Q=m[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ct=lt!==void 0?lt.length:0,Vt=0;Z.morphAttributes.position!==void 0&&(Vt=1),Z.morphAttributes.normal!==void 0&&(Vt=2),Z.morphAttributes.color!==void 0&&(Vt=3);let te,J,ut,Dt;if(Q){let Zt=oi[Q];te=Zt.vertexShader,J=Zt.fragmentShader}else te=b.vertexShader,J=b.fragmentShader,l.update(b),ut=l.getVertexShaderID(b),Dt=l.getFragmentShaderID(b);let gt=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),Qt=z.isInstancedMesh===!0,Wt=z.isBatchedMesh===!0,re=!!b.map,nt=!!b.matcap,ht=!!X,L=!!b.aoMap,Ft=!!b.lightMap,at=!!b.bumpMap,Et=!!b.normalMap,pt=!!b.displacementMap,Yt=!!b.emissiveMap,Ct=!!b.metalnessMap,C=!!b.roughnessMap,S=b.anisotropy>0,G=b.clearcoat>0,j=b.dispersion>0,it=b.iridescence>0,K=b.sheen>0,_t=b.transmission>0,yt=S&&!!b.anisotropyMap,It=G&&!!b.clearcoatMap,ae=G&&!!b.clearcoatNormalMap,ot=G&&!!b.clearcoatRoughnessMap,Pt=it&&!!b.iridescenceMap,xt=it&&!!b.iridescenceThicknessMap,Gt=K&&!!b.sheenColorMap,ft=K&&!!b.sheenRoughnessMap,ce=!!b.specularMap,qt=!!b.specularColorMap,se=!!b.specularIntensityMap,O=_t&&!!b.transmissionMap,St=_t&&!!b.thicknessMap,$=!!b.gradientMap,tt=!!b.alphaMap,Mt=b.alphaTest>0,wt=!!b.alphaHash,jt=!!b.extensions,oe=zi;b.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Ht={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:J,defines:b.defines,customVertexShaderID:ut,customFragmentShaderID:Dt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Wt,batchingColor:Wt&&z._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&z.instanceColor!==null,instancingMorph:Qt&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:tr,alphaToCoverage:!!b.alphaToCoverage,map:re,matcap:nt,envMap:ht,envMapMode:ht&&X.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:Ft,bumpMap:at,normalMap:Et,displacementMap:u&&pt,emissiveMap:Yt,normalMapObjectSpace:Et&&b.normalMapType===fp,normalMapTangentSpace:Et&&b.normalMapType===nf,metalnessMap:Ct,roughnessMap:C,anisotropy:S,anisotropyMap:yt,clearcoat:G,clearcoatMap:It,clearcoatNormalMap:ae,clearcoatRoughnessMap:ot,dispersion:j,iridescence:it,iridescenceMap:Pt,iridescenceThicknessMap:xt,sheen:K,sheenColorMap:Gt,sheenRoughnessMap:ft,specularMap:ce,specularColorMap:qt,specularIntensityMap:se,transmission:_t,transmissionMap:O,thicknessMap:St,gradientMap:$,opaque:b.transparent===!1&&b.blending===Os&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:Mt,alphaHash:wt,combine:b.combine,mapUv:re&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Ft&&x(b.lightMap.channel),bumpMapUv:at&&x(b.bumpMap.channel),normalMapUv:Et&&x(b.normalMap.channel),displacementMapUv:pt&&x(b.displacementMap.channel),emissiveMapUv:Yt&&x(b.emissiveMap.channel),metalnessMapUv:Ct&&x(b.metalnessMap.channel),roughnessMapUv:C&&x(b.roughnessMap.channel),anisotropyMapUv:yt&&x(b.anisotropyMap.channel),clearcoatMapUv:It&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(b.sheenRoughnessMap.channel),specularMapUv:ce&&x(b.specularMap.channel),specularColorMapUv:qt&&x(b.specularColorMap.channel),specularIntensityMapUv:se&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:St&&x(b.thicknessMap.channel),alphaMapUv:tt&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Et||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(re||tt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:kt,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:re&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===be,decodeVideoTextureEmissive:Yt&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===be,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ze,flipSided:b.side===bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&b.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let M=m[b.type],I;if(M){let k=oi[M];I=Bp.clone(k.uniforms)}else I=b.uniforms;return I}function w(b,M){let I;for(let k=0,z=h.length;k<z;k++){let W=h[k];if(W.cacheKey===M){I=W,++I.usedTimes;break}}return I===void 0&&(I=new qx(i,M,b,r),h.push(I)),I}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:R}}function $x(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Tu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Au(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,p,m,x,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=x,d.group=g),t++,d}function o(f,u,p,m,x,g){let d=a(f,u,p,m,x,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,u,p,m,x,g){let d=a(f,u,p,m,x,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||Jx),n.length>1&&n.sort(u||Tu),s.length>1&&s.sort(u||Tu)}function h(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Kx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Au,i.set(n,[a])):s>=r.length?(a=new Au,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new he};break;case"SpotLight":e={position:new U,direction:new U,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){let t=new Qx,e=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new we,a=new we;function o(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,m=0,x=0,g=0,d=0,v=0,y=0,_=0,w=0,E=0,A=0;c.sort(ev);for(let b=0,M=c.length;b<M;b++){let I=c[b],k=I.color,z=I.intensity,W=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*z,f+=k.g*z,u+=k.b*z;else if(I.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(I.sh.coefficients[D],z);A++}else if(I.isDirectionalLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,V=e.get(I);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=I.shadow.matrix,v++}n.directional[p]=D,p++}else if(I.isSpotLight){let D=t.get(I);D.position.setFromMatrixPosition(I.matrixWorld),D.color.copy(k).multiplyScalar(z),D.distance=W,D.coneCos=Math.cos(I.angle),D.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),D.decay=I.decay,n.spot[x]=D;let X=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,X.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=X.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=Z,_++}x++}else if(I.isRectAreaLight){let D=t.get(I);D.color.copy(k).multiplyScalar(z),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=D,g++}else if(I.isPointLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),D.distance=I.distance,D.decay=I.decay,I.castShadow){let X=I.shadow,V=e.get(I);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=D,m++}else if(I.isHemisphereLight){let D=t.get(I);D.skyColor.copy(I.color).multiplyScalar(z),D.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[d]=D,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==p||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==d||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=p,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=d,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=A,n.version=tv++)}function l(c,h){let f=0,u=0,p=0,m=0,x=0,g=h.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let y=c[d];if(y.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Ru(i){let t=new nv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function iv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ru(i),t.set(s,[o])):r>=a.length?(o=new Ru(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var gc=class extends Vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xc=class extends Vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`;function av(i,t,e){let n=new Ar,s=new rt,r=new rt,a=new me,o=new gc({depthPacking:up}),l=new xc,c={},h=e.maxTextureSize,f={[ki]:bn,[bn]:ki,[Ze]:Ze},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let d=this.type;this.render=function(E,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Bi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=d!==vi&&this.type===vi,W=d===vi&&this.type!==vi;for(let Z=0,D=E.length;Z<D;Z++){let X=E[Z],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();if(s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||z===!0||W===!0){let ct=this.type!==vi?{minFilter:Pn,magFilter:Pn}:{};V.map!==null&&V.map.dispose(),V.map=new Dn(s.x,s.y,ct),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let lt=V.getViewportCount();for(let ct=0;ct<lt;ct++){let Vt=V.getViewport(ct);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),k.viewport(a),V.updateMatrices(X,ct),n=V.getFrustum(),_(A,R,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===vi&&v(V,R),V.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,I)};function v(E,A){let R=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Dn(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,R,u,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,R,p,x,null)}function y(E,A,R,b){let M=null,I=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=M.uuid,z=A.uuid,W=c[k];W===void 0&&(W={},c[k]=W);let Z=W[z];Z===void 0&&(Z=M.clone(),W[z]=Z,A.addEventListener("dispose",w)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,b===vi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=R}return M}function _(E,A,R,b,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===vi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let z=t.update(E),W=E.material;if(Array.isArray(W)){let Z=z.groups;for(let D=0,X=Z.length;D<X;D++){let V=Z[D],Q=W[V.materialIndex];if(Q&&Q.visible){let lt=y(E,Q,b,M);E.onBeforeShadow(i,E,A,R,z,lt,V),i.renderBufferDirect(R,null,z,lt,E,V),E.onAfterShadow(i,E,A,R,z,lt,V)}}}else if(W.visible){let Z=y(E,W,b,M);E.onBeforeShadow(i,E,A,R,z,Z,null),i.renderBufferDirect(R,null,z,Z,E,null),E.onAfterShadow(i,E,A,R,z,Z,null)}}let k=E.children;for(let z=0,W=k.length;z<W;z++)_(k[z],A,R,b,M)}function w(E){E.target.removeEventListener("dispose",w);for(let R in c){let b=c[R],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var ov={[Sl]:wl,[El]:Rl,[Tl]:Cl,[Hs]:Al,[wl]:Sl,[Rl]:El,[Cl]:Tl,[Al]:Hs};function lv(i,t){function e(){let O=!1,St=new me,$=null,tt=new me(0,0,0,0);return{setMask:function(Mt){$!==Mt&&!O&&(i.colorMask(Mt,Mt,Mt,Mt),$=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,wt,jt,oe,Ht){Ht===!0&&(Mt*=oe,wt*=oe,jt*=oe),St.set(Mt,wt,jt,oe),tt.equals(St)===!1&&(i.clearColor(Mt,wt,jt,oe),tt.copy(St))},reset:function(){O=!1,$=null,tt.set(-1,0,0,0)}}}function n(){let O=!1,St=!1,$=null,tt=null,Mt=null;return{setReversed:function(wt){if(St!==wt){let jt=t.get("EXT_clip_control");St?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let oe=Mt;Mt=null,this.setClear(oe)}St=wt},getReversed:function(){return St},setTest:function(wt){wt?gt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(wt){$!==wt&&!O&&(i.depthMask(wt),$=wt)},setFunc:function(wt){if(St&&(wt=ov[wt]),tt!==wt){switch(wt){case Sl:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case Rl:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=wt}},setLocked:function(wt){O=wt},setClear:function(wt){Mt!==wt&&(St&&(wt=1-wt),i.clearDepth(wt),Mt=wt)},reset:function(){O=!1,$=null,tt=null,Mt=null,St=!1}}}function s(){let O=!1,St=null,$=null,tt=null,Mt=null,wt=null,jt=null,oe=null,Ht=null;return{setTest:function(Zt){O||(Zt?gt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Zt){St!==Zt&&!O&&(i.stencilMask(Zt),St=Zt)},setFunc:function(Zt,Re,sn){($!==Zt||tt!==Re||Mt!==sn)&&(i.stencilFunc(Zt,Re,sn),$=Zt,tt=Re,Mt=sn)},setOp:function(Zt,Re,sn){(wt!==Zt||jt!==Re||oe!==sn)&&(i.stencilOp(Zt,Re,sn),wt=Zt,jt=Re,oe=sn)},setLocked:function(Zt){O=Zt},setClear:function(Zt){Ht!==Zt&&(i.clearStencil(Zt),Ht=Zt)},reset:function(){O=!1,St=null,$=null,tt=null,Mt=null,wt=null,jt=null,oe=null,Ht=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],m=null,x=!1,g=null,d=null,v=null,y=null,_=null,w=null,E=null,A=new he(0,0,0),R=0,b=!1,M=null,I=null,k=null,z=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=X>=2);let Q=null,lt={},ct=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),te=new me().fromArray(ct),J=new me().fromArray(Vt);function ut(O,St,$,tt){let Mt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(O,wt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<$;jt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(St+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return wt}let Dt={};Dt[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(Hs),at(!1),Et(Ph),gt(i.CULL_FACE),L(Bi);function gt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function kt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Qt(O,St){return f[O]!==St?(i.bindFramebuffer(O,St),f[O]=St,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=St),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Wt(O,St){let $=p,tt=!1;if(O){$=u.get(St),$===void 0&&($=[],u.set(St,$));let Mt=O.textures;if($.length!==Mt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,jt=Mt.length;wt<jt;wt++)$[wt]=i.COLOR_ATTACHMENT0+wt;$.length=Mt.length,tt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,tt=!0);tt&&i.drawBuffers($)}function re(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let nt={[es]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};nt[kd]=i.MIN,nt[Hd]=i.MAX;let ht={[Vd]:i.ZERO,[fs]:i.ONE,[Gd]:i.SRC_COLOR,[bl]:i.SRC_ALPHA,[$d]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[Xd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[Si]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[qd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(O,St,$,tt,Mt,wt,jt,oe,Ht,Zt){if(O===Bi){x===!0&&(kt(i.BLEND),x=!1);return}if(x===!1&&(gt(i.BLEND),x=!0),O!==us){if(O!==g||Zt!==b){if((d!==es||_!==es)&&(i.blendEquation(i.FUNC_ADD),d=es,_=es),Zt)switch(O){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,w=null,E=null,A.set(0,0,0),R=0,g=O,b=Zt}return}Mt=Mt||St,wt=wt||$,jt=jt||tt,(St!==d||Mt!==_)&&(i.blendEquationSeparate(nt[St],nt[Mt]),d=St,_=Mt),($!==v||tt!==y||wt!==w||jt!==E)&&(i.blendFuncSeparate(ht[$],ht[tt],ht[wt],ht[jt]),v=$,y=tt,w=wt,E=jt),(oe.equals(A)===!1||Ht!==R)&&(i.blendColor(oe.r,oe.g,oe.b,Ht),A.copy(oe),R=Ht),g=O,b=!1}function Ft(O,St){O.side===Ze?kt(i.CULL_FACE):gt(i.CULL_FACE);let $=O.side===bn;St&&($=!$),at($),O.blending===Os&&O.transparent===!1?L(Bi):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let tt=O.stencilWrite;o.setTest(tt),tt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Yt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function Et(O){O!==Nd?(gt(i.CULL_FACE),O!==I&&(O===Ph?i.cullFace(i.BACK):O===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),I=O}function pt(O){O!==k&&(D&&i.lineWidth(O),k=O)}function Yt(O,St,$){O?(gt(i.POLYGON_OFFSET_FILL),(z!==St||W!==$)&&(i.polygonOffset(St,$),z=St,W=$)):kt(i.POLYGON_OFFSET_FILL)}function Ct(O){O?gt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function C(O){O===void 0&&(O=i.TEXTURE0+Z-1),Q!==O&&(i.activeTexture(O),Q=O)}function S(O,St,$){$===void 0&&(Q===null?$=i.TEXTURE0+Z-1:$=Q);let tt=lt[$];tt===void 0&&(tt={type:void 0,texture:void 0},lt[$]=tt),(tt.type!==O||tt.texture!==St)&&(Q!==$&&(i.activeTexture($),Q=$),i.bindTexture(O,St||Dt[O]),tt.type=O,tt.texture=St)}function G(){let O=lt[Q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(O){te.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),te.copy(O))}function ft(O){J.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function ce(O,St){let $=c.get(St);$===void 0&&($=new WeakMap,c.set(St,$));let tt=$.get(O);tt===void 0&&(tt=i.getUniformBlockIndex(St,O.name),$.set(O,tt))}function qt(O,St){let tt=c.get(St).get(O);l.get(St)!==tt&&(i.uniformBlockBinding(St,tt,O.__bindingPointIndex),l.set(St,tt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,lt={},f={},u=new WeakMap,p=[],m=null,x=!1,g=null,d=null,v=null,y=null,_=null,w=null,E=null,A=new he(0,0,0),R=0,b=!1,M=null,I=null,k=null,z=null,W=null,te.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:kt,bindFramebuffer:Qt,drawBuffers:Wt,useProgram:re,setBlending:L,setMaterial:Ft,setFlipSided:at,setCullFace:Et,setLineWidth:pt,setPolygonOffset:Yt,setScissorTest:Ct,activeTexture:C,bindTexture:S,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:Pt,texImage3D:xt,updateUBOMapping:ce,uniformBlockBinding:qt,texStorage2D:ae,texStorage3D:ot,texSubImage2D:K,texSubImage3D:_t,compressedTexSubImage2D:yt,compressedTexSubImage3D:It,scissor:Gt,viewport:ft,reset:se}}function Cu(i,t,e,n){let s=cv(n);switch(e){case $u:return i*t;case Ku:return i*t;case Qu:return i*t*2;case ju:return i*t/s.components*s.byteLength;case $c:return i*t/s.components*s.byteLength;case tf:return i*t*2/s.components*s.byteLength;case Jc:return i*t*2/s.components*s.byteLength;case Ju:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case Kc:return i*t*4/s.components*s.byteLength;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Pl:case Dl:return Math.max(i,8)*Math.max(t,8)/2;case Nl:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case Ql:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ef:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cv(i){switch(i){case Ln:case qu:return{byteLength:1,components:1};case wr:case Yu:case Ti:return{byteLength:2,components:1};case Yc:case Zc:return{byteLength:2,components:4};case rs:case qc:case yi:return{byteLength:4,components:1};case Zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return p?new OffscreenCanvas(C,S):La("canvas")}function x(C,S,G){let j=1,it=Ct(C);if((it.width>G||it.height>G)&&(j=G/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(j*it.width),_t=Math.floor(j*it.height);f===void 0&&(f=m(K,_t));let yt=S?m(K,_t):f;return yt.width=K,yt.height=_t,yt.getContext("2d").drawImage(C,0,0,K,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+_t+")."),yt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function g(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,S,G,j,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=S;if(S===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),S===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){let _t=it?so:de.getTransfer(j);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=_t===be?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(C,S){let G;return C?S===null||S===rs||S===Ws?G=i.DEPTH24_STENCIL8:S===yi?G=i.DEPTH32F_STENCIL8:S===wr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===rs||S===Ws?G=i.DEPTH_COMPONENT24:S===yi?G=i.DEPTH_COMPONENT32F:S===wr&&(G=i.DEPTH_COMPONENT16),G}function w(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pn&&C.minFilter!==en?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function A(C){let S=C.target;S.removeEventListener("dispose",A),M(S)}function R(C){let S=n.get(C);if(S.__webglInit===void 0)return;let G=C.source,j=u.get(G);if(j){let it=j[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(C),Object.keys(j).length===0&&u.delete(G)}n.remove(C)}function b(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let G=C.source,j=u.get(G);delete j[S.__cacheKey],a.memory.textures--}function M(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let it=0;it<S.__webglFramebuffer[j].length;it++)i.deleteFramebuffer(S.__webglFramebuffer[j][it]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=C.textures;for(let j=0,it=G.length;j<it;j++){let K=n.get(G[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(G[j])}n.remove(C)}let I=0;function k(){I=0}function z(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function W(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Z(C,S){let G=n.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,C,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function D(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function X(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function V(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){ut(G,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let Q={[li]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Sr]:i.MIRRORED_REPEAT},lt={[Pn]:i.NEAREST,[cp]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},ct={[dp]:i.NEVER,[_p]:i.ALWAYS,[pp]:i.LESS,[sf]:i.LEQUAL,[mp]:i.EQUAL,[vp]:i.GEQUAL,[gp]:i.GREATER,[xp]:i.NOTEQUAL};function Vt(C,S){if(S.type===yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===en||S.magFilter===ko||S.magFilter===Kr||S.magFilter===Jn||S.minFilter===en||S.minFilter===ko||S.minFilter===Kr||S.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,lt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,lt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Pn||S.minFilter!==Kr&&S.minFilter!==Jn||S.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function te(C,S){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let j=S.source,it=u.get(j);it===void 0&&(it={},u.set(j,it));let K=W(S);if(K!==C.__cacheKey){it[K]===void 0&&(it[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[K].usedTimes++;let _t=it[C.__cacheKey];_t!==void 0&&(it[C.__cacheKey].usedTimes--,_t.usedTimes===0&&b(S)),C.__cacheKey=K,C.__webglTexture=it[K].texture}return G}function J(C,S,G){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);let it=te(C,S),K=S.source;e.bindTexture(j,C.__webglTexture,i.TEXTURE0+G);let _t=n.get(K);if(K.version!==_t.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let yt=de.getPrimaries(de.workingColorSpace),It=S.colorSpace===Oi?null:de.getPrimaries(S.colorSpace),ae=S.colorSpace===Oi||yt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ot=x(S.image,!1,s.maxTextureSize);ot=Yt(S,ot);let Pt=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),Gt=y(S.internalFormat,Pt,xt,S.colorSpace,S.isVideoTexture);Vt(j,S);let ft,ce=S.mipmaps,qt=S.isVideoTexture!==!0,se=_t.__version===void 0||it===!0,O=K.dataReady,St=w(S,ot);if(S.isDepthTexture)Gt=_(S.format===Xs,S.type),se&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Gt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ot.width,ot.height,0,Pt,xt,null));else if(S.isDataTexture)if(ce.length>0){qt&&se&&e.texStorage2D(i.TEXTURE_2D,St,Gt,ce[0].width,ce[0].height);for(let $=0,tt=ce.length;$<tt;$++)ft=ce[$],qt?O&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ft.width,ft.height,Pt,xt,ft.data):e.texImage2D(i.TEXTURE_2D,$,Gt,ft.width,ft.height,0,Pt,xt,ft.data);S.generateMipmaps=!1}else qt?(se&&e.texStorage2D(i.TEXTURE_2D,St,Gt,ot.width,ot.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Pt,xt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ot.width,ot.height,0,Pt,xt,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){qt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Gt,ce[0].width,ce[0].height,ot.depth);for(let $=0,tt=ce.length;$<tt;$++)if(ft=ce[$],S.format!==vn)if(Pt!==null)if(qt){if(O)if(S.layerUpdates.size>0){let Mt=Cu(ft.width,ft.height,S.format,S.type);for(let wt of S.layerUpdates){let jt=ft.data.subarray(wt*Mt/ft.data.BYTES_PER_ELEMENT,(wt+1)*Mt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,wt,ft.width,ft.height,1,Pt,jt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ft.width,ft.height,ot.depth,Pt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Gt,ft.width,ft.height,ot.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ft.width,ft.height,ot.depth,Pt,xt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Gt,ft.width,ft.height,ot.depth,0,Pt,xt,ft.data)}else{qt&&se&&e.texStorage2D(i.TEXTURE_2D,St,Gt,ce[0].width,ce[0].height);for(let $=0,tt=ce.length;$<tt;$++)ft=ce[$],S.format!==vn?Pt!==null?qt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ft.width,ft.height,Pt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Gt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?O&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ft.width,ft.height,Pt,xt,ft.data):e.texImage2D(i.TEXTURE_2D,$,Gt,ft.width,ft.height,0,Pt,xt,ft.data)}else if(S.isDataArrayTexture)if(qt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Gt,ot.width,ot.height,ot.depth),O)if(S.layerUpdates.size>0){let $=Cu(ot.width,ot.height,S.format,S.type);for(let tt of S.layerUpdates){let Mt=ot.data.subarray(tt*$/ot.data.BYTES_PER_ELEMENT,(tt+1)*$/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ot.width,ot.height,1,Pt,xt,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Pt,xt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ot.width,ot.height,ot.depth,0,Pt,xt,ot.data);else if(S.isData3DTexture)qt?(se&&e.texStorage3D(i.TEXTURE_3D,St,Gt,ot.width,ot.height,ot.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Pt,xt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ot.width,ot.height,ot.depth,0,Pt,xt,ot.data);else if(S.isFramebufferTexture){if(se)if(qt)e.texStorage2D(i.TEXTURE_2D,St,Gt,ot.width,ot.height);else{let $=ot.width,tt=ot.height;for(let Mt=0;Mt<St;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Gt,$,tt,0,Pt,xt,null),$>>=1,tt>>=1}}else if(ce.length>0){if(qt&&se){let $=Ct(ce[0]);e.texStorage2D(i.TEXTURE_2D,St,Gt,$.width,$.height)}for(let $=0,tt=ce.length;$<tt;$++)ft=ce[$],qt?O&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Pt,xt,ft):e.texImage2D(i.TEXTURE_2D,$,Gt,Pt,xt,ft);S.generateMipmaps=!1}else if(qt){if(se){let $=Ct(ot);e.texStorage2D(i.TEXTURE_2D,St,Gt,$.width,$.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,xt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Pt,xt,ot);g(S)&&d(j),_t.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ut(C,S,G){if(S.image.length!==6)return;let j=te(C,S),it=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let K=n.get(it);if(it.version!==K.__version||j===!0){e.activeTexture(i.TEXTURE0+G);let _t=de.getPrimaries(de.workingColorSpace),yt=S.colorSpace===Oi?null:de.getPrimaries(S.colorSpace),It=S.colorSpace===Oi||_t===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let ae=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,Pt=[];for(let tt=0;tt<6;tt++)!ae&&!ot?Pt[tt]=x(S.image[tt],!0,s.maxCubemapSize):Pt[tt]=ot?S.image[tt].image:S.image[tt],Pt[tt]=Yt(S,Pt[tt]);let xt=Pt[0],Gt=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),ce=y(S.internalFormat,Gt,ft,S.colorSpace),qt=S.isVideoTexture!==!0,se=K.__version===void 0||j===!0,O=it.dataReady,St=w(S,xt);Vt(i.TEXTURE_CUBE_MAP,S);let $;if(ae){qt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ce,xt.width,xt.height);for(let tt=0;tt<6;tt++){$=Pt[tt].mipmaps;for(let Mt=0;Mt<$.length;Mt++){let wt=$[Mt];S.format!==vn?Gt!==null?qt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,wt.width,wt.height,Gt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,ce,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,wt.width,wt.height,Gt,ft,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,ce,wt.width,wt.height,0,Gt,ft,wt.data)}}}else{if($=S.mipmaps,qt&&se){$.length>0&&St++;let tt=Ct(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ce,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ot){qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Pt[tt].width,Pt[tt].height,Gt,ft,Pt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ce,Pt[tt].width,Pt[tt].height,0,Gt,ft,Pt[tt].data);for(let Mt=0;Mt<$.length;Mt++){let jt=$[Mt].image[tt].image;qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,jt.width,jt.height,Gt,ft,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,ce,jt.width,jt.height,0,Gt,ft,jt.data)}}else{qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Gt,ft,Pt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ce,Gt,ft,Pt[tt]);for(let Mt=0;Mt<$.length;Mt++){let wt=$[Mt];qt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,Gt,ft,wt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,ce,Gt,ft,wt.image[tt])}}}g(S)&&d(i.TEXTURE_CUBE_MAP),K.__version=it.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Dt(C,S,G,j,it,K){let _t=r.convert(G.format,G.colorSpace),yt=r.convert(G.type),It=y(G.internalFormat,_t,yt,G.colorSpace),ae=n.get(S),ot=n.get(G);if(ot.__renderTarget=S,!ae.__hasExternalTextures){let Pt=Math.max(1,S.width>>K),xt=Math.max(1,S.height>>K);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,K,It,Pt,xt,S.depth,0,_t,yt,null):e.texImage2D(it,K,It,Pt,xt,0,_t,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Et(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,it,ot.__webglTexture,0,at(S)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,it,ot.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(C,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let j=S.depthTexture,it=j&&j.isDepthTexture?j.type:null,K=_(S.stencilBuffer,it),_t=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=at(S);Et(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,K,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,C)}else{let j=S.textures;for(let it=0;it<j.length;it++){let K=j[it],_t=r.convert(K.format,K.colorSpace),yt=r.convert(K.type),It=y(K.internalFormat,_t,yt,K.colorSpace),ae=at(S);G&&Et(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,It,S.width,S.height):Et(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,It,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,It,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let it=j.__webglTexture,K=at(S);if(S.depthTexture.format===Bs)Et(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(S.depthTexture.format===Xs)Et(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Qt(C){let S=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=j}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");kt(S.__webglFramebuffer,C)}else if(G){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),gt(S.__webglDepthbuffer[j],C,!1);else{let it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),gt(S.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(C,S,G){let j=n.get(C);S!==void 0&&Dt(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Qt(C)}function re(C){let S=C.texture,G=n.get(C),j=n.get(S);C.addEventListener("dispose",A);let it=C.textures,K=C.isWebGLCubeRenderTarget===!0,_t=it.length>1;if(_t||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,a.memory.textures++),K){G.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[yt]=[];for(let It=0;It<S.mipmaps.length;It++)G.__webglFramebuffer[yt][It]=i.createFramebuffer()}else G.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let yt=0;yt<S.mipmaps.length;yt++)G.__webglFramebuffer[yt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_t)for(let yt=0,It=it.length;yt<It;yt++){let ae=n.get(it[yt]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Et(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let yt=0;yt<it.length;yt++){let It=it[yt];G.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[yt]);let ae=r.convert(It.format,It.colorSpace),ot=r.convert(It.type),Pt=y(It.internalFormat,ae,ot,It.colorSpace,C.isXRRenderTarget===!0),xt=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,Pt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,G.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,S);for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0)for(let It=0;It<S.mipmaps.length;It++)Dt(G.__webglFramebuffer[yt][It],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,It);else Dt(G.__webglFramebuffer[yt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(S)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let yt=0,It=it.length;yt<It;yt++){let ae=it[yt],ot=n.get(ae);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Vt(i.TEXTURE_2D,ae),Dt(G.__webglFramebuffer,C,ae,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),g(ae)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,j.__webglTexture),Vt(yt,S),S.mipmaps&&S.mipmaps.length>0)for(let It=0;It<S.mipmaps.length;It++)Dt(G.__webglFramebuffer[It],C,S,i.COLOR_ATTACHMENT0,yt,It);else Dt(G.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,yt,0);g(S)&&d(yt),e.unbindTexture()}C.depthBuffer&&Qt(C)}function nt(C){let S=C.textures;for(let G=0,j=S.length;G<j;G++){let it=S[G];if(g(it)){let K=v(C),_t=n.get(it).__webglTexture;e.bindTexture(K,_t),d(K),e.unbindTexture()}}}let ht=[],L=[];function Ft(C){if(C.samples>0){if(Et(C)===!1){let S=C.textures,G=C.width,j=C.height,it=i.COLOR_BUFFER_BIT,K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(C),yt=S.length>1;if(yt)for(let It=0;It<S.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let It=0;It<S.length;It++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[It]);let ae=n.get(S[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,G,j,0,0,G,j,it,i.NEAREST),l===!0&&(ht.length=0,L.length=0,ht.push(i.COLOR_ATTACHMENT0+It),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ht.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let It=0;It<S.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,_t.__webglColorRenderbuffer[It]);let ae=n.get(S[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function at(C){return Math.min(s.maxSamples,C.samples)}function Et(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pt(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Yt(C,S){let G=C.colorSpace,j=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==tr&&G!==Oi&&(de.getTransfer(G)===be?(j!==vn||it!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=D,this.setTexture3D=X,this.setTextureCube=V,this.rebindTextures=Wt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Et}function uv(i,t){function e(n,s=Oi){let r,a=de.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.BYTE;if(n===Yu)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===qc)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===$u)return i.ALPHA;if(n===Ju)return i.RGB;if(n===vn)return i.RGBA;if(n===Ku)return i.LUMINANCE;if(n===Qu)return i.LUMINANCE_ALPHA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===ju)return i.RED;if(n===$c)return i.RED_INTEGER;if(n===tf)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===wa||n===Ea||n===Ta||n===Aa)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Ll||n===Dl||n===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Fl)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===Ql||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ef||n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vc=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},fv={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:dv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,x=new _c,g=e.getContextAttributes(),d=null,v=null,y=[],_=[],w=new rt,E=null,A=new dn;A.viewport=new me;let R=new dn;R.viewport=new me;let b=[A,R],M=new vc,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ut=y[J];return ut===void 0&&(ut=new vr,y[J]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(J){let ut=y[J];return ut===void 0&&(ut=new vr,y[J]=ut),ut.getGripSpace()},this.getHand=function(J){let ut=y[J];return ut===void 0&&(ut=new vr,y[J]=ut),ut.getHandSpace()};function z(J){let ut=_.indexOf(J.inputSource);if(ut===-1)return;let Dt=y[ut];Dt!==void 0&&(Dt.update(J.inputSource,J.frame,c||a),Dt.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let J=0;J<y.length;J++){let ut=_[J];ut!==null&&(_[J]=null,y[J].disconnect(ut))}I=null,k=null,x.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,v=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let ut={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Dn(p.framebufferWidth,p.framebufferHeight,{format:vn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ut=null,Dt=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=g.stencil?Xs:Bs,Dt=g.stencil?Ws:rs);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Dn(u.textureWidth,u.textureHeight,{format:vn,type:Ln,depthTexture:new ka(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(J){for(let ut=0;ut<J.removed.length;ut++){let Dt=J.removed[ut],gt=_.indexOf(Dt);gt>=0&&(_[gt]=null,y[gt].disconnect(Dt))}for(let ut=0;ut<J.added.length;ut++){let Dt=J.added[ut],gt=_.indexOf(Dt);if(gt===-1){for(let Qt=0;Qt<y.length;Qt++)if(Qt>=_.length){_.push(Dt),gt=Qt;break}else if(_[Qt]===null){_[Qt]=Dt,gt=Qt;break}if(gt===-1)break}let kt=y[gt];kt&&kt.connect(Dt)}}let D=new U,X=new U;function V(J,ut,Dt){D.setFromMatrixPosition(ut.matrixWorld),X.setFromMatrixPosition(Dt.matrixWorld);let gt=D.distanceTo(X),kt=ut.projectionMatrix.elements,Qt=Dt.projectionMatrix.elements,Wt=kt[14]/(kt[10]-1),re=kt[14]/(kt[10]+1),nt=(kt[9]+1)/kt[5],ht=(kt[9]-1)/kt[5],L=(kt[8]-1)/kt[0],Ft=(Qt[8]+1)/Qt[0],at=Wt*L,Et=Wt*Ft,pt=gt/(-L+Ft),Yt=pt*-L;if(ut.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Yt),J.translateZ(pt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),kt[10]===-1)J.projectionMatrix.copy(ut.projectionMatrix),J.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let Ct=Wt+pt,C=re+pt,S=at-Yt,G=Et+(gt-Yt),j=nt*re/C*Ct,it=ht*re/C*Ct;J.projectionMatrix.makePerspective(S,G,j,it,Ct,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Q(J,ut){ut===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ut.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ut=J.near,Dt=J.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(Dt=x.depthFar)),M.near=R.near=A.near=ut,M.far=R.far=A.far=Dt,(I!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,k=M.far),A.layers.mask=J.layers.mask|2,R.layers.mask=J.layers.mask|4,M.layers.mask=A.layers.mask|R.layers.mask;let gt=J.parent,kt=M.cameras;Q(M,gt);for(let Qt=0;Qt<kt.length;Qt++)Q(kt[Qt],gt);kt.length===2?V(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),lt(J,M,gt)};function lt(J,ut,Dt){Dt===null?J.matrix.copy(ut.matrixWorld):(J.matrix.copy(Dt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ut.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ut.projectionMatrix),J.projectionMatrixInverse.copy(ut.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=sc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ct=null;function Vt(J,ut){if(h=ut.getViewerPose(c||a),m=ut,h!==null){let Dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let gt=!1;Dt.length!==M.cameras.length&&(M.cameras.length=0,gt=!0);for(let Qt=0;Qt<Dt.length;Qt++){let Wt=Dt[Qt],re=null;if(p!==null)re=p.getViewport(Wt);else{let ht=f.getViewSubImage(u,Wt);re=ht.viewport,Qt===0&&(t.setRenderTargetTextures(v,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(v))}let nt=b[Qt];nt===void 0&&(nt=new dn,nt.layers.enable(Qt),nt.viewport=new me,b[Qt]=nt),nt.matrix.fromArray(Wt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Wt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(re.x,re.y,re.width,re.height),Qt===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),gt===!0&&M.cameras.push(nt)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){let Qt=f.getDepthInformation(Dt[0]);Qt&&Qt.isValid&&Qt.texture&&x.init(t,Qt,s.renderState)}}for(let Dt=0;Dt<y.length;Dt++){let gt=_[Dt],kt=y[Dt];gt!==null&&kt!==void 0&&kt.update(gt,ut,c||a)}ct&&ct(J,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),m=null}let te=new lf;te.setAnimationLoop(Vt),this.setAnimationLoop=function(J){ct=J},this.dispose=function(){}}},ji=new Vn,mv=new we;function gv(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,of(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,v,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===bn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===bn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,ji.copy(_),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),g.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(ji)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,v,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===bn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let v=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(v,w);let E=t.render.frame;r[v.id]!==E&&(u(v),r[v.id]=E)}function h(v){let y=f();v.__bindingPointIndex=y;let _=i.createBuffer(),w=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,A=_.length;E<A;E++){let R=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,M=R.length;b<M;b++){let I=R[b];if(p(I,E,b,w)===!0){let k=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],W=0;for(let Z=0;Z<z.length;Z++){let D=z[Z],X=x(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,k+W,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,W),W+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,_,w){let E=v.value,A=y+"_"+_;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{let R=w[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return w[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(v){let y=v.uniforms,_=0,w=16;for(let A=0,R=y.length;A<R;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,I=b.length;M<I;M++){let k=b[M],z=Array.isArray(k.value)?k.value:[k.value];for(let W=0,Z=z.length;W<Z;W++){let D=z[W],X=x(D),V=_%w,Q=V%X.boundary,lt=V+Q;_+=Q,lt!==0&&w-lt<X.storage&&(_+=w-lt),k.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=X.storage}}}let E=_%w;return E>0&&(_+=w-E),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ha=class{constructor(t={}){let{canvas:e=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,w=!1,E=0,A=0,R=null,b=-1,M=null,I=new me,k=new me,z=null,W=new he(0),Z=0,D=e.width,X=e.height,V=1,Q=null,lt=null,ct=new me(0,0,D,X),Vt=new me(0,0,D,X),te=!1,J=new Ar,ut=!1,Dt=!1,gt=new we,kt=new we,Qt=new U,Wt=new me,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ht(){return R===null?V:1}let L=n;function Ft(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),L===null){let F="webgl2";if(L=Ft(F,T),L===null)throw Ft(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let at,Et,pt,Yt,Ct,C,S,G,j,it,K,_t,yt,It,ae,ot,Pt,xt,Gt,ft,ce,qt,se,O;function St(){at=new Dg(L),at.init(),qt=new uv(L,at),Et=new Ag(L,at,t,qt),pt=new lv(L,at),Et.reverseDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),Yt=new Fg(L),Ct=new $x,C=new hv(L,at,pt,Ct,Et,qt,Yt),S=new Cg(_),G=new Lg(_),j=new Gp(L),se=new Eg(L,j),it=new Ug(L,j,Yt,se),K=new Bg(L,it,j,Yt),Gt=new Og(L,Et,C),ot=new Rg(Ct),_t=new Zx(_,S,G,at,Et,se,ot),yt=new gv(_,Ct),It=new Kx,ae=new iv(at),xt=new wg(_,S,G,pt,K,p,l),Pt=new av(_,K,Et),O=new xv(L,Yt,Et,pt),ft=new Tg(L,at,Yt),ce=new Ng(L,at,Yt),Yt.programs=_t.programs,_.capabilities=Et,_.extensions=at,_.properties=Ct,_.renderLists=It,_.shadowMap=Pt,_.state=pt,_.info=Yt}St();let $=new yc(_,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=at.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=at.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(D,X,!1))},this.getSize=function(T){return T.set(D,X)},this.setSize=function(T,F,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,X=F,e.width=Math.floor(T*V),e.height=Math.floor(F*V),q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(D*V,X*V).floor()},this.setDrawingBufferSize=function(T,F,q){D=T,X=F,V=q,e.width=Math.floor(T*q),e.height=Math.floor(F*q),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ct)},this.setViewport=function(T,F,q,Y){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,F,q,Y),pt.viewport(I.copy(ct).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Vt)},this.setScissor=function(T,F,q,Y){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,F,q,Y),pt.scissor(k.copy(Vt).multiplyScalar(V).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(T){pt.setScissorTest(te=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){lt=T},this.getClearColor=function(T){return T.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(T=!0,F=!0,q=!0){let Y=0;if(T){let B=!1;if(R!==null){let dt=R.texture.format;B=dt===Kc||dt===Jc||dt===$c}if(B){let dt=R.texture.type,Tt=dt===Ln||dt===rs||dt===wr||dt===Ws||dt===Yc||dt===Zc,Lt=xt.getClearColor(),Ut=xt.getClearAlpha(),Jt=Lt.r,H=Lt.g,vt=Lt.b;Tt?(m[0]=Jt,m[1]=H,m[2]=vt,m[3]=Ut,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Jt,x[1]=H,x[2]=vt,x[3]=Ut,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}F&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),It.dispose(),ae.dispose(),Ct.dispose(),S.dispose(),G.dispose(),K.dispose(),se.dispose(),O.dispose(),_t.dispose(),$.dispose(),$.removeEventListener("sessionstart",_e),$.removeEventListener("sessionend",Oe),De.stop()};function tt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=Yt.autoReset,F=Pt.enabled,q=Pt.autoUpdate,Y=Pt.needsUpdate,B=Pt.type;St(),Yt.autoReset=T,Pt.enabled=F,Pt.autoUpdate=q,Pt.needsUpdate=Y,Pt.type=B}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function jt(T){let F=T.target;F.removeEventListener("dispose",jt),oe(F)}function oe(T){Ht(T),Ct.remove(T)}function Ht(T){let F=Ct.get(T).programs;F!==void 0&&(F.forEach(function(q){_t.releaseProgram(q)}),T.isShaderMaterial&&_t.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,Y,B,dt){F===null&&(F=re);let Tt=B.isMesh&&B.matrixWorld.determinant()<0,Lt=qn(T,F,q,Y,B);pt.setMaterial(Y,Tt);let Ut=q.index,Jt=1;if(Y.wireframe===!0){if(Ut=it.getWireframeAttribute(q),Ut===void 0)return;Jt=2}let H=q.drawRange,vt=q.attributes.position,Nt=H.start*Jt,fe=(H.start+H.count)*Jt;dt!==null&&(Nt=Math.max(Nt,dt.start*Jt),fe=Math.min(fe,(dt.start+dt.count)*Jt)),Ut!==null?(Nt=Math.max(Nt,0),fe=Math.min(fe,Ut.count)):vt!=null&&(Nt=Math.max(Nt,0),fe=Math.min(fe,vt.count));let ye=fe-Nt;if(ye<0||ye===1/0)return;se.setup(B,Y,Lt,q,Ut);let Qe,pe=ft;if(Ut!==null&&(Qe=j.get(Ut),pe=ce,pe.setIndex(Qe)),B.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*ht()),pe.setMode(L.LINES)):pe.setMode(L.TRIANGLES);else if(B.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),pt.setLineWidth(Ot*ht()),B.isLineSegments?pe.setMode(L.LINES):B.isLineLoop?pe.setMode(L.LINE_LOOP):pe.setMode(L.LINE_STRIP)}else B.isPoints?pe.setMode(L.POINTS):B.isSprite&&pe.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))pe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ot=B._multiDrawStarts,zn=B._multiDrawCounts,Kt=B._multiDrawCount,rn=Ut?j.get(Ut).bytesPerElement:1,Ri=Ct.get(Y).currentProgram.getUniforms();for(let Ne=0;Ne<Kt;Ne++)Ri.setValue(L,"_gl_DrawID",Ne),pe.render(Ot[Ne]/rn,zn[Ne])}else if(B.isInstancedMesh)pe.renderInstances(Nt,ye,B.count);else if(q.isInstancedBufferGeometry){let Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,zn=Math.min(q.instanceCount,Ot);pe.renderInstances(Nt,ye,zn)}else pe.render(Nt,ye)};function Zt(T,F,q){T.transparent===!0&&T.side===Ze&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,Bn(T,F,q),T.side=ki,T.needsUpdate=!0,Bn(T,F,q),T.side=Ze):Bn(T,F,q)}this.compile=function(T,F,q=null){q===null&&(q=T),d=ae.get(q),d.init(F),y.push(d),q.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),T!==q&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let Y=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let dt=B.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let Lt=dt[Tt];Zt(Lt,q,B),Y.add(Lt)}else Zt(dt,q,B),Y.add(dt)}),y.pop(),d=null,Y},this.compileAsync=function(T,F,q=null){let Y=this.compile(T,F,q);return new Promise(B=>{function dt(){if(Y.forEach(function(Tt){Ct.get(Tt).currentProgram.isReady()&&Y.delete(Tt)}),Y.size===0){B(T);return}setTimeout(dt,10)}at.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Re=null;function sn(T){Re&&Re(T)}function _e(){De.stop()}function Oe(){De.start()}let De=new lf;De.setAnimationLoop(sn),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(T){Re=T,$.setAnimationLoop(T),T===null?De.stop():De.start()},$.addEventListener("sessionstart",_e),$.addEventListener("sessionend",Oe),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,R),d=ae.get(T,y.length),d.init(F),y.push(d),kt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(kt),Dt=this.localClippingEnabled,ut=ot.init(this.clippingPlanes,Dt),g=It.get(T,v.length),g.init(),v.push(g),$.enabled===!0&&$.isPresenting===!0){let dt=_.xr.getDepthSensingMesh();dt!==null&&Ke(dt,F,-1/0,_.sortObjects)}Ke(T,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Q,lt),nt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,nt&&xt.addToRenderList(g,T),this.info.render.frame++,ut===!0&&ot.beginShadows();let q=d.state.shadowsArray;Pt.render(q,T,F),ut===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,B=g.transmissive;if(d.setupLights(),F.isArrayCamera){let dt=F.cameras;if(B.length>0)for(let Tt=0,Lt=dt.length;Tt<Lt;Tt++){let Ut=dt[Tt];Ue(Y,B,T,Ut)}nt&&xt.render(T);for(let Tt=0,Lt=dt.length;Tt<Lt;Tt++){let Ut=dt[Tt];wn(g,T,Ut,Ut.viewport)}}else B.length>0&&Ue(Y,B,T,F),nt&&xt.render(T),wn(g,T,F);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,F),se.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],ut===!0&&ot.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ke(T,F,q,Y){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){Y&&Wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(kt);let Tt=K.update(T),Lt=T.material;Lt.visible&&g.push(T,Tt,Lt,q,Wt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){let Tt=K.update(T),Lt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Wt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Wt.copy(Tt.boundingSphere.center)),Wt.applyMatrix4(T.matrixWorld).applyMatrix4(kt)),Array.isArray(Lt)){let Ut=Tt.groups;for(let Jt=0,H=Ut.length;Jt<H;Jt++){let vt=Ut[Jt],Nt=Lt[vt.materialIndex];Nt&&Nt.visible&&g.push(T,Tt,Nt,q,Wt.z,vt)}}else Lt.visible&&g.push(T,Tt,Lt,q,Wt.z,null)}}let dt=T.children;for(let Tt=0,Lt=dt.length;Tt<Lt;Tt++)Ke(dt[Tt],F,q,Y)}function wn(T,F,q,Y){let B=T.opaque,dt=T.transmissive,Tt=T.transparent;d.setupLightsView(q),ut===!0&&ot.setGlobalState(_.clippingPlanes,q),Y&&pt.viewport(I.copy(Y)),B.length>0&&$t(B,F,q),dt.length>0&&$t(dt,F,q),Tt.length>0&&$t(Tt,F,q),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Ue(T,F,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Dn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ti:Ln,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let dt=d.state.transmissionRenderTarget[Y.id],Tt=Y.viewport||I;dt.setSize(Tt.z,Tt.w);let Lt=_.getRenderTarget();_.setRenderTarget(dt),_.getClearColor(W),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),nt&&xt.render(q);let Ut=_.toneMapping;_.toneMapping=zi;let Jt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),ut===!0&&ot.setGlobalState(_.clippingPlanes,Y),$t(T,q,Y),C.updateMultisampleRenderTarget(dt),C.updateRenderTargetMipmap(dt),at.has("WEBGL_multisampled_render_to_texture")===!1){let H=!1;for(let vt=0,Nt=F.length;vt<Nt;vt++){let fe=F[vt],ye=fe.object,Qe=fe.geometry,pe=fe.material,Ot=fe.group;if(pe.side===Ze&&ye.layers.test(Y.layers)){let zn=pe.side;pe.side=bn,pe.needsUpdate=!0,Xn(ye,q,Y,Qe,pe,Ot),pe.side=zn,pe.needsUpdate=!0,H=!0}}H===!0&&(C.updateMultisampleRenderTarget(dt),C.updateRenderTargetMipmap(dt))}_.setRenderTarget(Lt),_.setClearColor(W,Z),Jt!==void 0&&(Y.viewport=Jt),_.toneMapping=Ut}function $t(T,F,q){let Y=F.isScene===!0?F.overrideMaterial:null;for(let B=0,dt=T.length;B<dt;B++){let Tt=T[B],Lt=Tt.object,Ut=Tt.geometry,Jt=Y===null?Tt.material:Y,H=Tt.group;Lt.layers.test(q.layers)&&Xn(Lt,F,q,Ut,Jt,H)}}function Xn(T,F,q,Y,B,dt){T.onBeforeRender(_,F,q,Y,B,dt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,F,q,Y,T,dt),B.transparent===!0&&B.side===Ze&&B.forceSinglePass===!1?(B.side=bn,B.needsUpdate=!0,_.renderBufferDirect(q,F,Y,B,T,dt),B.side=ki,B.needsUpdate=!0,_.renderBufferDirect(q,F,Y,B,T,dt),B.side=Ze):_.renderBufferDirect(q,F,Y,B,T,dt),T.onAfterRender(_,F,q,Y,B,dt)}function Bn(T,F,q){F.isScene!==!0&&(F=re);let Y=Ct.get(T),B=d.state.lights,dt=d.state.shadowsArray,Tt=B.state.version,Lt=_t.getParameters(T,B.state,dt,F,q),Ut=_t.getProgramCacheKey(Lt),Jt=Y.programs;Y.environment=T.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(T.isMeshStandardMaterial?G:S).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",jt),Jt=new Map,Y.programs=Jt);let H=Jt.get(Ut);if(H!==void 0){if(Y.currentProgram===H&&Y.lightsStateVersion===Tt)return En(T,Lt),H}else Lt.uniforms=_t.getUniforms(T),T.onBeforeCompile(Lt,_),H=_t.acquireProgram(Lt,Ut),Jt.set(Ut,H),Y.uniforms=Lt.uniforms;let vt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(vt.clippingPlanes=ot.uniform),En(T,Lt),Y.needsLights=hi(T),Y.lightsStateVersion=Tt,Y.needsLights&&(vt.ambientLightColor.value=B.state.ambient,vt.lightProbe.value=B.state.probe,vt.directionalLights.value=B.state.directional,vt.directionalLightShadows.value=B.state.directionalShadow,vt.spotLights.value=B.state.spot,vt.spotLightShadows.value=B.state.spotShadow,vt.rectAreaLights.value=B.state.rectArea,vt.ltc_1.value=B.state.rectAreaLTC1,vt.ltc_2.value=B.state.rectAreaLTC2,vt.pointLights.value=B.state.point,vt.pointLightShadows.value=B.state.pointShadow,vt.hemisphereLights.value=B.state.hemi,vt.directionalShadowMap.value=B.state.directionalShadowMap,vt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,vt.spotShadowMap.value=B.state.spotShadowMap,vt.spotLightMatrix.value=B.state.spotLightMatrix,vt.spotLightMap.value=B.state.spotLightMap,vt.pointShadowMap.value=B.state.pointShadowMap,vt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=H,Y.uniformsList=null,H}function qi(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=ks.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function En(T,F){let q=Ct.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function qn(T,F,q,Y,B){F.isScene!==!0&&(F=re),C.resetTextureUnits();let dt=F.fog,Tt=Y.isMeshStandardMaterial?F.environment:null,Lt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:tr,Ut=(Y.isMeshStandardMaterial?G:S).get(Y.envMap||Tt),Jt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,H=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),vt=!!q.morphAttributes.position,Nt=!!q.morphAttributes.normal,fe=!!q.morphAttributes.color,ye=zi;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=_.toneMapping);let Qe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pe=Qe!==void 0?Qe.length:0,Ot=Ct.get(Y),zn=d.state.lights;if(ut===!0&&(Dt===!0||T!==M)){let cn=T===M&&Y.id===b;ot.setState(Y,T,cn)}let Kt=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==zn.state.version||Ot.outputColorSpace!==Lt||B.isBatchedMesh&&Ot.batching===!1||!B.isBatchedMesh&&Ot.batching===!0||B.isBatchedMesh&&Ot.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ot.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ot.instancing===!1||!B.isInstancedMesh&&Ot.instancing===!0||B.isSkinnedMesh&&Ot.skinning===!1||!B.isSkinnedMesh&&Ot.skinning===!0||B.isInstancedMesh&&Ot.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ot.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ot.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ot.instancingMorph===!1&&B.morphTexture!==null||Ot.envMap!==Ut||Y.fog===!0&&Ot.fog!==dt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ot.numPlanes||Ot.numIntersection!==ot.numIntersection)||Ot.vertexAlphas!==Jt||Ot.vertexTangents!==H||Ot.morphTargets!==vt||Ot.morphNormals!==Nt||Ot.morphColors!==fe||Ot.toneMapping!==ye||Ot.morphTargetsCount!==pe)&&(Kt=!0):(Kt=!0,Ot.__version=Y.version);let rn=Ot.currentProgram;Kt===!0&&(rn=Bn(Y,F,B));let Ri=!1,Ne=!1,ri=!1,ge=rn.getUniforms(),Tn=Ot.uniforms;if(pt.useProgram(rn.program)&&(Ri=!0,Ne=!0,ri=!0),Y.id!==b&&(b=Y.id,Ne=!0),Ri||M!==T){pt.buffers.depth.getReversed()?(gt.copy(T.projectionMatrix),Sp(gt),wp(gt),ge.setValue(L,"projectionMatrix",gt)):ge.setValue(L,"projectionMatrix",T.projectionMatrix),ge.setValue(L,"viewMatrix",T.matrixWorldInverse);let ai=ge.map.cameraPosition;ai!==void 0&&ai.setValue(L,Qt.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&ge.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Ne=!0,ri=!0)}if(B.isSkinnedMesh){ge.setOptional(L,B,"bindMatrix"),ge.setOptional(L,B,"bindMatrixInverse");let cn=B.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),ge.setValue(L,"boneTexture",cn.boneTexture,C))}B.isBatchedMesh&&(ge.setOptional(L,B,"batchingTexture"),ge.setValue(L,"batchingTexture",B._matricesTexture,C),ge.setOptional(L,B,"batchingIdTexture"),ge.setValue(L,"batchingIdTexture",B._indirectTexture,C),ge.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&ge.setValue(L,"batchingColorTexture",B._colorsTexture,C));let yn=q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&Gt.update(B,q,rn),(Ne||Ot.receiveShadow!==B.receiveShadow)&&(Ot.receiveShadow=B.receiveShadow,ge.setValue(L,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Tn.envMap.value=Ut,Tn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),Ne&&(ge.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&vs(Tn,ri),dt&&Y.fog===!0&&yt.refreshFogUniforms(Tn,dt),yt.refreshMaterialUniforms(Tn,Y,V,X,d.state.transmissionRenderTarget[T.id]),ks.upload(L,qi(Ot),Tn,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ks.upload(L,qi(Ot),Tn,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(L,"center",B.center),ge.setValue(L,"modelViewMatrix",B.modelViewMatrix),ge.setValue(L,"normalMatrix",B.normalMatrix),ge.setValue(L,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let cn=Y.uniformsGroups;for(let ai=0,kn=cn.length;ai<kn;ai++){let hn=cn[ai];O.update(hn,rn),O.bind(hn,rn)}}return rn}function vs(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function hi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,F,q){Ct.get(T.texture).__webglTexture=F,Ct.get(T.depthTexture).__webglTexture=q;let Y=Ct.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let q=Ct.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){R=T,E=F,A=q;let Y=!0,B=null,dt=!1,Tt=!1;if(T){let Ut=Ct.get(T);if(Ut.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Ut.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Ut.__hasExternalTextures)C.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let vt=T.depthTexture;if(Ut.__boundDepthTexture!==vt){if(vt!==null&&Ct.has(vt)&&(T.width!==vt.image.width||T.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Jt=T.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Tt=!0);let H=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(H[F])?B=H[F][q]:B=H[F],dt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?B=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(H)?B=H[q]:B=H,I.copy(T.viewport),k.copy(T.scissor),z=T.scissorTest}else I.copy(ct).multiplyScalar(V).floor(),k.copy(Vt).multiplyScalar(V).floor(),z=te;if(pt.bindFramebuffer(L.FRAMEBUFFER,B)&&Y&&pt.drawBuffers(T,B),pt.viewport(I),pt.scissor(k),pt.setScissorTest(z),dt){let Ut=Ct.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ut.__webglTexture,q)}else if(Tt){let Ut=Ct.get(T.texture),Jt=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.__webglTexture,q||0,Jt)}b=-1},this.readRenderTargetPixels=function(T,F,q,Y,B,dt,Tt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){pt.bindFramebuffer(L.FRAMEBUFFER,Lt);try{let Ut=T.texture,Jt=Ut.format,H=Ut.type;if(!Et.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(H)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Y&&q>=0&&q<=T.height-B&&L.readPixels(F,q,Y,B,qt.convert(Jt),qt.convert(H),dt)}finally{let Ut=R!==null?Ct.get(R).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,Y,B,dt,Tt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){let Ut=T.texture,Jt=Ut.format,H=Ut.type;if(!Et.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(H))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-Y&&q>=0&&q<=T.height-B){pt.bindFramebuffer(L.FRAMEBUFFER,Lt);let vt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,vt),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),L.readPixels(F,q,Y,B,qt.convert(Jt),qt.convert(H),0);let Nt=R!==null?Ct.get(R).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,Nt);let fe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await bp(L,fe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,vt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.deleteBuffer(vt),L.deleteSync(fe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,q=0){T.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let Y=Math.pow(2,-q),B=Math.floor(T.image.width*Y),dt=Math.floor(T.image.height*Y),Tt=F!==null?F.x:0,Lt=F!==null?F.y:0;C.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Tt,Lt,B,dt),pt.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,Y=null,B=0){T.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],F=arguments[2],B=arguments[3]||0,q=null);let dt,Tt,Lt,Ut,Jt,H,vt,Nt,fe,ye=T.isCompressedTexture?T.mipmaps[B]:T.image;q!==null?(dt=q.max.x-q.min.x,Tt=q.max.y-q.min.y,Lt=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,Jt=q.min.y,H=q.isBox3?q.min.z:0):(dt=ye.width,Tt=ye.height,Lt=ye.depth||1,Ut=0,Jt=0,H=0),Y!==null?(vt=Y.x,Nt=Y.y,fe=Y.z):(vt=0,Nt=0,fe=0);let Qe=qt.convert(F.format),pe=qt.convert(F.type),Ot;F.isData3DTexture?(C.setTexture3D(F,0),Ot=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Ot=L.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Ot=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let zn=L.getParameter(L.UNPACK_ROW_LENGTH),Kt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),rn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ri=L.getParameter(L.UNPACK_SKIP_ROWS),Ne=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ye.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ut),L.pixelStorei(L.UNPACK_SKIP_ROWS,Jt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,H);let ri=T.isDataArrayTexture||T.isData3DTexture,ge=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Tn=Ct.get(T),yn=Ct.get(F),cn=Ct.get(Tn.__renderTarget),ai=Ct.get(yn.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,cn.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let kn=0;kn<Lt;kn++)ri&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,B,H+kn),T.isDepthTexture?(ge&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(F).__webglTexture,B,fe+kn),L.blitFramebuffer(Ut,Jt,dt,Tt,vt,Nt,dt,Tt,L.DEPTH_BUFFER_BIT,L.NEAREST)):ge?L.copyTexSubImage3D(Ot,B,vt,Nt,fe+kn,Ut,Jt,dt,Tt):L.copyTexSubImage2D(Ot,B,vt,Nt,fe+kn,Ut,Jt,dt,Tt);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ge?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ot,B,vt,Nt,fe,dt,Tt,Lt,Qe,pe,ye.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ot,B,vt,Nt,fe,dt,Tt,Lt,Qe,ye.data):L.texSubImage3D(Ot,B,vt,Nt,fe,dt,Tt,Lt,Qe,pe,ye):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,vt,Nt,dt,Tt,Qe,pe,ye.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,vt,Nt,ye.width,ye.height,Qe,ye.data):L.texSubImage2D(L.TEXTURE_2D,B,vt,Nt,dt,Tt,Qe,pe,ye);L.pixelStorei(L.UNPACK_ROW_LENGTH,zn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Kt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,rn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ri),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ne),B===0&&F.generateMipmaps&&L.generateMipmap(Ot),pt.unbindTexture()},this.copyTextureToTexture3D=function(T,F,q=null,Y=null,B=0){return T.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],F=arguments[3],B=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,q,Y,B)},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,pt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var $s=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Va=class extends an{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Pn,h=Pn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ir=class extends Vi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ga=new U,Wa=new U,Iu=new we,pr=new Er,va=new qs,gl=new U,Pu=new U,Mc=class extends Un{constructor(t=new Be,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ga.fromBufferAttribute(e,s-1),Wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Wa);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;Iu.copy(s).invert(),pr.copy(t.ray).applyMatrix4(Iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=c){let d=h.getX(x),v=h.getX(x+1),y=_a(this,t,pr,l,d,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(p),d=_a(this,t,pr,l,x,g);d&&e.push(d)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=c){let d=_a(this,t,pr,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){let x=_a(this,t,pr,l,m-1,p);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _a(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ga,Wa,gl,Pu)>n)return;gl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(gl);if(!(l<t.near||l>t.far))return{distance:l,point:Pu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Lu=new U,Du=new U,Xa=class extends Mc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Du.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lu.distanceTo(Du);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qa=class extends an{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],a=[],o=new U,l=new we;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(tn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(tn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bc=class extends Pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ya=new U,xl=new jc,vl=new jc,_l=new jc,Sc=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),c=ya);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),xl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,g),vl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,g),_l.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),vl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),_l.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(xl.calc(l),vl.calc(l),_l.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function vv(i,t){let e=1-i;return e*e*t}function _v(i,t){return 2*(1-i)*i*t}function yv(i,t){return i*i*t}function _r(i,t,e,n){return vv(i,t)+_v(i,e)+yv(i,n)}function Mv(i,t){let e=1-i;return e*e*e*t}function bv(i,t){let e=1-i;return 3*e*e*i*t}function Sv(i,t){return 3*(1-i)*i*i*t}function wv(i,t){return i*i*i*t}function yr(i,t,e,n,s){return Mv(i,t)+bv(i,e)+Sv(i,n)+wv(i,s)}var Ya=class extends Gn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wc=class extends Gn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends Gn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ec=class extends Gn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Gn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tc=class extends Gn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(t,s.x,r.x,a.x),_r(t,s.y,r.y,a.y),_r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Uu(o,l.x,c.x,h.x,f.x),Uu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:Sc,CubicBezierCurve:Ya,CubicBezierCurve3:wc,EllipseCurve:Pr,LineCurve:Za,LineCurve3:Ec,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Tc,SplineCurve:Ja}),Rc=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ac[s.type]().fromJSON(s))}return this}},Js=class extends Rc{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Za(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $a(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ya(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Pr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ka=class i extends Be{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=tn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new U,u=new rt,p=new U,m=new U,x=new U,g=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-g,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-g,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let v=0;v<=e;v++){let y=n+v*h*s,_=Math.sin(y),w=Math.cos(y);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*_,f.y=t[E].y,f.z=t[E].x*w,a.push(f.x,f.y,f.z),u.x=v/e,u.y=E/(t.length-1),o.push(u.x,u.y);let A=l[3*E+0]*_,R=l[3*E+1],b=l[3*E+0]*w;c.push(A,R,b)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,w=_,E=_+t.length,A=_+t.length+1,R=_+1;r.push(w,E,R),r.push(A,R,E)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var os=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Kn=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,x=[],g=n/2,d=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(p,2));function v(){let _=new U,w=new U,E=0,A=(e-t)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,I=M*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,W=z*l+o,Z=Math.sin(W),D=Math.cos(W);w.x=I*Z,w.y=-M*n+g,w.z=I*D,f.push(w.x,w.y,w.z),_.set(Z,A,D).normalize(),u.push(_.x,_.y,_.z),p.push(z,1-M),b.push(m++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=x[b][R],I=x[b+1][R],k=x[b+1][R+1],z=x[b][R+1];(t>0||b!==0)&&(h.push(M,I,z),E+=3),(e>0||b!==r-1)&&(h.push(I,k,z),E+=3)}c.addGroup(d,E,0),d+=E}function y(_){let w=m,E=new rt,A=new U,R=0,b=_===!0?t:e,M=_===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*M,0),u.push(0,M,0),p.push(.5,.5),m++;let I=m;for(let k=0;k<=s;k++){let W=k/s*l+o,Z=Math.cos(W),D=Math.sin(W);A.x=b*D,A.y=g*M,A.z=b*Z,f.push(A.x,A.y,A.z),u.push(0,M,0),E.x=Z*.5+.5,E.y=D*.5*M+.5,p.push(E.x,E.y),m++}for(let k=0;k<s;k++){let z=w+k,W=I+k;_===!0?h.push(W,W+1,z):h.push(W+1,W,z),R+=3}c.addGroup(d,R,_===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cc=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new U,_=new U,w=new U;for(let E=0;E<e.length;E+=3)p(e[E+0],y),p(e[E+1],_),p(e[E+2],w),l(y,_,w,v)}function l(v,y,_,w){let E=w+1,A=[];for(let R=0;R<=E;R++){A[R]=[];let b=v.clone().lerp(_,R/E),M=y.clone().lerp(_,R/E),I=E-R;for(let k=0;k<=I;k++)k===0&&R===E?A[R][k]=b:A[R][k]=b.clone().lerp(M,k/I)}for(let R=0;R<E;R++)for(let b=0;b<2*(E-R)-1;b++){let M=Math.floor(b/2);b%2===0?(u(A[R][M+1]),u(A[R+1][M]),u(A[R][M])):(u(A[R][M+1]),u(A[R+1][M+1]),u(A[R+1][M]))}}function c(v){let y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=g(v)/2/Math.PI+.5,w=d(v)/Math.PI+.5;a.push(_,1-w)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],w=a[v+4],E=Math.max(y,_,w),A=Math.min(y,_,w);E>.9&&A<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){let v=new U,y=new U,_=new U,w=new U,E=new rt,A=new rt,R=new rt;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),E.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),w.copy(v).add(y).add(_).divideScalar(3);let I=g(w);x(E,M+0,v,I),x(A,M+2,y,I),x(R,M+4,_,I)}}function x(v,y,_,w){w<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ks=class extends Js{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Js().fromJSON(s))}return this}},Ev={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=df(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,u,p;if(n&&(r=Iv(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)f=i[m],u=i[m+1],f<o&&(o=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Lr(r,a,e,o,l,p,0),a}};function df(i,t,e,n,s){let r,a;if(s===Hv(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Nu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Nu(r,i[r],i[r+1],a);return a&&ao(a,a.next)&&(Ur(a),a=a.next),a}function ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ao(e,e.next)||Le(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Nv(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Av(i,n,s,r):Tv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ur(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Rv(ls(i),t,e),Lr(i,t,e,n,s,r,2)):a===2&&Cv(i,t,e,n,s,r):Lr(ls(i),t,e,n,s,r,1);break}}}function Tv(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&Fs(s,o,r,l,a,c,m.x,m.y)&&Le(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Av(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<f?h<u?h:u:f<u?f:u,x=o>l?o>c?o:c:l>c?l:c,g=h>f?h>u?h:u:f>u?f:u,d=Ic(p,m,t,e,n),v=Ic(x,g,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Fs(o,h,l,f,c,u,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Fs(o,h,l,f,c,u,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Fs(o,h,l,f,c,u,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Fs(o,h,l,f,c,u,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ao(s,r)&&pf(s,n,n.next,r)&&Dr(s,r)&&Dr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ur(n),Ur(n.next),n=i=r),n=n.next}while(n!==i);return ls(n)}function Cv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bv(a,o)){let l=mf(a,o);a=ls(a,a.next),l=ls(l,l.next),Lr(a,t,e,n,s,r,0),Lr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Iv(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=df(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ov(c));for(s.sort(Pv),r=0;r<s.length;r++)e=Lv(s[r],e);return e}function Pv(i,t){return i.x-t.x}function Lv(i,t){let e=Dv(i,t);if(!e)return t;let n=mf(e,i);return ls(n,n.next),ls(e,e.next)}function Dv(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Fs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Dr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Uv(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function Uv(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function Nv(i,t,e,n){let s=i;do s.z===0&&(s.z=Ic(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Ic(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ov(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Bv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zv(i,t)&&(Dr(i,t)&&Dr(t,i)&&kv(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||ao(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ao(i,t){return i.x===t.x&&i.y===t.y}function pf(i,t,e,n){let s=ba(Le(i,t,e)),r=ba(Le(i,t,n)),a=ba(Le(e,n,i)),o=ba(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&Ma(i,e,t)||r===0&&Ma(i,n,t)||a===0&&Ma(e,i,n)||o===0&&Ma(e,t,n))}function Ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function zv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Dr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function kv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mf(i,t){let e=new Pc(i.i,i.x,i.y),n=new Pc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nu(i,t,e,n){let s=new Pc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Fu(t),Ou(n,t);let a=t.length;e.forEach(Fu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ou(n,e[l]);let o=Ev.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ou(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Nr=class i extends Be{constructor(t=new Ks([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Vv,y,_=!1,w,E,A,R;d&&(y=d.getSpacedPoints(h),_=!0,u=!1,w=d.computeFrenetFrames(h,!1),E=new U,A=new U,R=new U),u||(g=0,p=0,m=0,x=0);let b=o.extractPoints(c),M=b.shape,I=b.holes;if(!Mr.isClockWise(M)){M=M.reverse();for(let nt=0,ht=I.length;nt<ht;nt++){let L=I[nt];Mr.isClockWise(L)&&(I[nt]=L.reverse())}}let z=Mr.triangulateShape(M,I),W=M;for(let nt=0,ht=I.length;nt<ht;nt++){let L=I[nt];M=M.concat(L)}function Z(nt,ht,L){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ht,L)}let D=M.length,X=z.length;function V(nt,ht,L){let Ft,at,Et,pt=nt.x-ht.x,Yt=nt.y-ht.y,Ct=L.x-nt.x,C=L.y-nt.y,S=pt*pt+Yt*Yt,G=pt*C-Yt*Ct;if(Math.abs(G)>Number.EPSILON){let j=Math.sqrt(S),it=Math.sqrt(Ct*Ct+C*C),K=ht.x-Yt/j,_t=ht.y+pt/j,yt=L.x-C/it,It=L.y+Ct/it,ae=((yt-K)*C-(It-_t)*Ct)/(pt*C-Yt*Ct);Ft=K+pt*ae-nt.x,at=_t+Yt*ae-nt.y;let ot=Ft*Ft+at*at;if(ot<=2)return new rt(Ft,at);Et=Math.sqrt(ot/2)}else{let j=!1;pt>Number.EPSILON?Ct>Number.EPSILON&&(j=!0):pt<-Number.EPSILON?Ct<-Number.EPSILON&&(j=!0):Math.sign(Yt)===Math.sign(C)&&(j=!0),j?(Ft=-Yt,at=pt,Et=Math.sqrt(S)):(Ft=pt,at=Yt,Et=Math.sqrt(S/2))}return new rt(Ft/Et,at/Et)}let Q=[];for(let nt=0,ht=W.length,L=ht-1,Ft=nt+1;nt<ht;nt++,L++,Ft++)L===ht&&(L=0),Ft===ht&&(Ft=0),Q[nt]=V(W[nt],W[L],W[Ft]);let lt=[],ct,Vt=Q.concat();for(let nt=0,ht=I.length;nt<ht;nt++){let L=I[nt];ct=[];for(let Ft=0,at=L.length,Et=at-1,pt=Ft+1;Ft<at;Ft++,Et++,pt++)Et===at&&(Et=0),pt===at&&(pt=0),ct[Ft]=V(L[Ft],L[Et],L[pt]);lt.push(ct),Vt=Vt.concat(ct)}for(let nt=0;nt<g;nt++){let ht=nt/g,L=p*Math.cos(ht*Math.PI/2),Ft=m*Math.sin(ht*Math.PI/2)+x;for(let at=0,Et=W.length;at<Et;at++){let pt=Z(W[at],Q[at],Ft);gt(pt.x,pt.y,-L)}for(let at=0,Et=I.length;at<Et;at++){let pt=I[at];ct=lt[at];for(let Yt=0,Ct=pt.length;Yt<Ct;Yt++){let C=Z(pt[Yt],ct[Yt],Ft);gt(C.x,C.y,-L)}}}let te=m+x;for(let nt=0;nt<D;nt++){let ht=u?Z(M[nt],Vt[nt],te):M[nt];_?(A.copy(w.normals[0]).multiplyScalar(ht.x),E.copy(w.binormals[0]).multiplyScalar(ht.y),R.copy(y[0]).add(A).add(E),gt(R.x,R.y,R.z)):gt(ht.x,ht.y,0)}for(let nt=1;nt<=h;nt++)for(let ht=0;ht<D;ht++){let L=u?Z(M[ht],Vt[ht],te):M[ht];_?(A.copy(w.normals[nt]).multiplyScalar(L.x),E.copy(w.binormals[nt]).multiplyScalar(L.y),R.copy(y[nt]).add(A).add(E),gt(R.x,R.y,R.z)):gt(L.x,L.y,f/h*nt)}for(let nt=g-1;nt>=0;nt--){let ht=nt/g,L=p*Math.cos(ht*Math.PI/2),Ft=m*Math.sin(ht*Math.PI/2)+x;for(let at=0,Et=W.length;at<Et;at++){let pt=Z(W[at],Q[at],Ft);gt(pt.x,pt.y,f+L)}for(let at=0,Et=I.length;at<Et;at++){let pt=I[at];ct=lt[at];for(let Yt=0,Ct=pt.length;Yt<Ct;Yt++){let C=Z(pt[Yt],ct[Yt],Ft);_?gt(C.x,C.y+y[h-1].y,y[h-1].x+L):gt(C.x,C.y,f+L)}}}J(),ut();function J(){let nt=s.length/3;if(u){let ht=0,L=D*ht;for(let Ft=0;Ft<X;Ft++){let at=z[Ft];kt(at[2]+L,at[1]+L,at[0]+L)}ht=h+g*2,L=D*ht;for(let Ft=0;Ft<X;Ft++){let at=z[Ft];kt(at[0]+L,at[1]+L,at[2]+L)}}else{for(let ht=0;ht<X;ht++){let L=z[ht];kt(L[2],L[1],L[0])}for(let ht=0;ht<X;ht++){let L=z[ht];kt(L[0]+D*h,L[1]+D*h,L[2]+D*h)}}n.addGroup(nt,s.length/3-nt,0)}function ut(){let nt=s.length/3,ht=0;Dt(W,ht),ht+=W.length;for(let L=0,Ft=I.length;L<Ft;L++){let at=I[L];Dt(at,ht),ht+=at.length}n.addGroup(nt,s.length/3-nt,1)}function Dt(nt,ht){let L=nt.length;for(;--L>=0;){let Ft=L,at=L-1;at<0&&(at=nt.length-1);for(let Et=0,pt=h+g*2;Et<pt;Et++){let Yt=D*Et,Ct=D*(Et+1),C=ht+Ft+Yt,S=ht+at+Yt,G=ht+at+Ct,j=ht+Ft+Ct;Qt(C,S,G,j)}}}function gt(nt,ht,L){l.push(nt),l.push(ht),l.push(L)}function kt(nt,ht,L){Wt(nt),Wt(ht),Wt(L);let Ft=s.length/3,at=v.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);re(at[0]),re(at[1]),re(at[2])}function Qt(nt,ht,L,Ft){Wt(nt),Wt(ht),Wt(Ft),Wt(ht),Wt(L),Wt(Ft);let at=s.length/3,Et=v.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);re(Et[0]),re(Et[1]),re(Et[3]),re(Et[1]),re(Et[2]),re(Et[3])}function Wt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function re(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ac[s.type]().fromJSON(s)),new i(n,t.options)}},Vv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-f),new rt(u,1-m),new rt(x,1-d)]:[new rt(o,1-l),new rt(h,1-f),new rt(p,1-m),new rt(g,1-d)]}};function Gv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qa=class i extends Cc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ja=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,u=new U,p=[],m=[],x=[],g=[];for(let d=0;d<=n;d++){let v=[],y=d/n,_=0;d===0&&a===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let E=w/e;f.x=-t*Math.cos(s+E*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(s+E*r)*Math.sin(a+y*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(E+_,1-y),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let y=h[d][v+1],_=h[d][v],w=h[d+1][v],E=h[d+1][v+1];(d!==0||a>0)&&p.push(y,_,E),(d!==n-1||l<Math.PI)&&p.push(_,w,E)}this.setIndex(p),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ke=class extends Vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nf,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ei=class extends ke{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Sa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,o=2*e-n;break;case Fh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:a=t,l=2*n-e;break;case Fh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,d=-u*g+2*u*x-u*m,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-p)*g+(1.5+p)*x+.5*m,_=p*g-p*x;for(let w=0;w!==o;++w)r[w]=d*a[h+w]+v*a[c+w]+y*a[l+w]+_*a[f+w];return r}},Dc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Uc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case ic:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Wv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=ic;var cs=class extends Qn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ia;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Qn{};Nc.prototype.ValueTypeName="color";var Fc=class extends Qn{};Fc.prototype.ValueTypeName="number";var Oc=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},to=class extends Qn{InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Qn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ia;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Qn{};Bc.prototype.ValueTypeName="vector";var zc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Xv=new zc,kc=class{constructor(t){this.manager=t!==void 0?t:Xv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hc=class extends Un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var yl=new we,Bu=new U,zu=new U,Vc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ku=new we,mr=new U,Ml=new U,Gc=class extends Vc{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(mr),Ml.copy(n.position),Ml.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ml),n.updateMatrixWorld(),s.makeTranslation(-mr.x,-mr.y,-mr.z),ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku)}},js=class extends Hc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var eo=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var th="\\[\\]\\.:\\/",qv=new RegExp("["+th+"]","g"),eh="[^"+th+"]",Yv="[^"+th.replace("\\.","")+"]",Zv=/((?:WC+[\/:])*)/.source.replace("WC",eh),$v=/(WCOD+)?/.source.replace("WCOD",Yv),Jv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),Kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),Qv=new RegExp("^"+Zv+$v+Jv+Kv+"$"),jv=["material","materials","bones","map"],Wc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qv,"")}static parseTrackName(t){let e=Qv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Wc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1);var Hu=new we,no=class{constructor(t,e,n=0,s=1/0){this.ray=new Er(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(t,e=!0,n=[]){return Xc(t,this,n,e),n.sort(Vu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xc(t[s],this,n,e);return n.sort(Vu),n}};function Vu(i,t){return i.distance-t.distance}function Xc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Xc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var le=5.5,zt=8.8,xe=2.3,gf=zt-2.35,t_=zt-1.05,e_=2*(le+xe),rr=e_,ar=zt+xe,Ai={left:{x:0,y:0,w:xe,h:zt},front:{x:xe,y:0,w:le,h:zt},right:{x:xe+le,y:0,w:xe,h:zt},back:{x:2*xe+le,y:0,w:le,h:zt},top:{x:xe,y:zt,w:le,h:xe},bottom:{x:2*xe+le,y:zt,w:le,h:xe}},Or=i=>gf+(t_-gf)*Math.min(1,Math.max(0,(xe/2-i)/xe)),nh=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Fr=(i=0,t=.09,e=!1)=>ih(le,xe,i,t,e);function ih(i,t,e,n,s){let r=2*(i+t),a=i/2-e,o=t/2-e,l=Math.max(.02,n-e),c=[],h=5,f=(g,d,v,y,_,w,E,A,R)=>{for(let b=0;b<=R;b++){let M=b/R;c.push({x:g+(v-g)*M,z:d+(y-d)*M,nx:_,nz:w,u:E+(A-E)*M})}},u=(g,d,v,y)=>{for(let _=1;_<h;_++){let w=v+Math.PI/2*(_/h),E=Math.cos(w),A=Math.sin(w);c.push({x:g+E*l,z:d+A*l,nx:E,nz:A,u:y-n+2*n*(_/h)})}},p=s?60:1,m=s?24:1;f(-a,-o+l,-a,o-l,-1,0,n,t-n,m);let x=(g,d,v,y,_)=>{let w=Math.atan2(v[1],v[0]),E=Math.atan2(y[1],y[0]);for(;E-w>Math.PI;)E-=2*Math.PI;for(;E-w<-Math.PI;)E+=2*Math.PI;for(let A=1;A<h;A++){let R=A/h,b=w+(E-w)*R,M=Math.cos(b),I=Math.sin(b);c.push({x:g+M*l,z:d+I*l,nx:M,nz:I,u:_-n+2*n*R})}};return x(-a+l,o-l,[-1,0],[0,1],t),f(-a+l,o,a-l,o,0,1,t+n,t+i-n,p),x(a-l,o-l,[0,1],[1,0],t+i),f(a,o-l,a,-o+l,1,0,t+i+n,2*t+i-n,m),x(a-l,-o+l,[1,0],[0,-1],2*t+i),f(a-l,-o,-a+l,-o,0,-1,2*t+i+n,r-n,p),x(-a+l,-o+l,[0,-1],[-1,0],r),c.push({x:-a,z:-o+l,nx:-1,nz:0,u:r+n}),c}var sr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.t=[],this.c=[],this.i=[]}v(t,e,n,s,r,a,o,l,c,h,f,u=1){return this.p.push(t,e,n),this.n.push(s,r,a),this.uv.push(o,l),this.t.push(c,h,f),this.c.push(u,u,u),this.p.length/3-1}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}tri(t,e,n){this.i.push(t,e,n)}build(){let t=new Be;return t.setAttribute("position",new ue(this.p,3)),t.setAttribute("normal",new ue(this.n,3)),t.setAttribute("uv",new ue(this.uv,2)),t.setAttribute("aT",new ue(this.t,3)),t.setAttribute("color",new ue(this.c,3)),t.setIndex(this.i),t}},oo=(i,t)=>[i/rr,1-t/ar];function jn({inset:i=0,y0:t,y1:e,capTop:n=!1,capBottom:s=!1,inside:r=!1,fine:a=!1,shade:o=null,skip:l=null,bevel:c=.07,rows:h=0}){let f=new sr,u=Fr(i,.09,a),p=r?-1:1,m=[],x=w=>s?t(w)+c:t(w),g=w=>n?e(w)-c:e(w),d=w=>u.map(E=>{let A=w(E),[R,b]=oo(E.u,zt-A),M=o?o(E,A):1;return f.v(E.x,A,E.z,E.nx*p,0,E.nz*p,R,b,E.nz,0,-E.nx,M)}),v=h||(o?6:1);for(let w=0;w<=v;w++)m.push(d(E=>x(E)+(g(E)-x(E))*(w/v)));let y=(w,E)=>{for(let A=0;A+1<u.length;A++)l&&l(u[A],u[A+1])||(r?f.quad(w[A],E[A],E[A+1],w[A+1]):f.quad(w[A],w[A+1],E[A+1],E[A]))};for(let w=0;w<m.length-1;w++)y(m[w],m[w+1]);let _=w=>{let E=w?1:-1,A=w?zt-0:0,R=w?e(u[0]):t(u[0]),b=null,M=4;for(let D=0;D<=M;D++){let X=Math.PI/2*(D/M),V=c*(1-Math.cos(X)),Q=R-E*c*(1-Math.sin(X)),lt=u.map(ct=>{let[Vt,te]=oo(ct.u,zt-Q),J=[ct.nx*Math.cos(X),E*Math.sin(X),ct.nz*Math.cos(X)];return f.v(ct.x-ct.nx*V,Q,ct.z-ct.nz*V,J[0]*p,J[1]*p,J[2]*p,Vt,te,ct.nz,0,-ct.nx)});b&&(w?y(b,lt):y(lt,b)),b=lt}let I=w?Ai.top:Ai.bottom,k=u.map(D=>{let X=D.x-D.nx*c,V=D.z-D.nz*c,[Q,lt]=oo(I.x+X+le/2,I.y+(w?V+xe/2:xe/2-V));return f.v(X,R,V,0,E*p,0,Q,lt,1,0,0)}),[z,W]=oo(I.x+le/2,I.y+xe/2),Z=f.v(0,R,0,0,E*p,0,z,W,1,0,0);for(let D=0;D+1<k.length;D++)w!==r?f.tri(Z,k[D],k[D+1]):f.tri(Z,k[D+1],k[D])};return n&&_(!0),s&&_(!1),f.build()}function lo({a:i,b:t,y:e,up:n=!0,fine:s=!1,skip:r=null}){let a=new sr,o=Fr(i,.09,s),l=Fr(t,.09,s),c=n?1:-1,h=o.map(u=>a.v(u.x,e(u),u.z,0,c,0,0,0,1,0,0)),f=l.map((u,p)=>a.v(u.x,e(o[p]),u.z,0,c,0,0,0,1,0,0));for(let u=0;u+1<o.length;u++)r&&r(o[u],o[u+1])||(n?a.quad(h[u],h[u+1],f[u+1],f[u]):a.quad(h[u],f[u],f[u+1],h[u+1]));return a.build()}var xf=(i,t)=>i.nz<-.5&&t.nz<-.5,co=i=>i.nz>.5?zt-.78-1.02*(1-nh(1.72,2.3,Math.abs(i.x))):Math.abs(i.nx)>.5?zt-.78-.5*nh(.2,-1.1,i.z):zt-.78,n_=i=>.035*Math.sin(i*23.1)+.025*Math.sin(i*61.7+1.3)+.018*Math.sin(i*139.3),sh=i=>{let t=i.nz>.5?zt-2:i.nz<-.5?zt-.42:zt-2+1.5*nh(.95,-.1,i.z);return Math.min(zt-.32,t+(i.nz<-.5?0:n_(i.u)))};function vf(i,t,e){return jn({inset:e,y0:()=>i-t/2,y1:()=>i+t/2,fine:!0})}function _f(i){let t=String(i).padStart(7,"0").slice(0,7).split("").map(Number),e=t.reduce((r,a,o)=>r+a*(o%2?1:3),0);t.push((10-e%10)%10);let n=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],s=n.map(r=>r.replace(/./g,a=>a==="0"?"1":"0"));return{digits:t.join(""),bits:"101"+t.slice(0,4).map(r=>n[r]).join("")+"01010"+t.slice(4).map(r=>s[r]).join("")+"101"}}var i_=[{n:16,data:12,ecc:12},{n:18,data:18,ecc:14},{n:20,data:22,ecc:18}];function yf(i){let t=[];for(let v=0;v<i.length;v++)/\d/.test(i[v])&&/\d/.test(i[v+1]||"")?(t.push(130+ +i.substr(v,2)),v++):t.push(i.charCodeAt(v)+1);let e=i_.find(v=>v.data>=t.length);if(!e)return null;for(t.length<e.data&&t.push(129);t.length<e.data;){let v=t.length+1,y=149*v%253+1,_=129+y;t.push(_<=254?_:_-254)}let n=[],s=[];for(let v=0,y=1;v<255;v++)n[v]=y,s[y]=v,y<<=1,y&256&&(y^=301);let r=(v,y)=>v&&y?n[(s[v]+s[y])%255]:0,a=[1];for(let v=1;v<=e.ecc;v++){let y=Array(a.length+1).fill(0);a.forEach((_,w)=>{y[w]^=_,y[w+1]^=r(_,n[v])}),a=y}let o=Array(e.ecc).fill(0);for(let v of t){let y=v^o.shift();o.push(0);for(let _=0;_<e.ecc;_++)o[_]^=r(a[_+1],y)}let l=t.concat(o),c=e.n-2,h=Array.from({length:c},()=>Array(c).fill(null)),f=(v,y,_,w)=>{v<0&&(v+=c,y+=4-(c+4)%8),y<0&&(y+=c,v+=4-(c+4)%8),h[v][y]=l[_]>>7-w&1},u=(v,y,_)=>[[-2,-2],[-2,-1],[-1,-2],[-1,-1],[-1,0],[0,-2],[0,-1],[0,0]].forEach(([w,E],A)=>f(v+w,y+E,_,A)),p=(v,y)=>v.forEach(([_,w],E)=>f(_,w,y,E)),m=4,x=0,g=0;do{m===c&&x===0&&p([[c-1,0],[c-1,1],[c-1,2],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),m===c-2&&x===0&&c%4&&p([[c-3,0],[c-2,0],[c-1,0],[0,c-4],[0,c-3],[0,c-2],[0,c-1],[1,c-1]],g++),m===c-2&&x===0&&c%8===4&&p([[c-3,0],[c-2,0],[c-1,0],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),m===c+4&&x===2&&!(c%8)&&p([[c-1,0],[c-1,c-1],[0,c-3],[0,c-2],[0,c-1],[1,c-3],[1,c-2],[1,c-1]],g++);do m<c&&x>=0&&h[m][x]===null&&u(m,x,g++),m-=2,x+=2;while(m>=0&&x<c);m+=1,x+=3;do m>=0&&x<c&&h[m][x]===null&&u(m,x,g++),m+=2,x-=2;while(m<c&&x>=0);m+=3,x+=1}while(m<c||x<c);h[c-1][c-1]===null&&(h[c-1][c-1]=h[c-2][c-2]=1,h[c-1][c-2]=h[c-2][c-1]=0);let d=e.n;return Array.from({length:d},(v,y)=>Array.from({length:d},(_,w)=>w===0||y===d-1?1:y===0?w%2?0:1:w===d-1?y%2?1:0:h[y-1][w-1]))}var rh=4.4,F_=Math.sqrt(le*zt*100/4831.75),or=.03528,Br='"Gothic","Hiragino Kaku Gothic ProN",sans-serif',uo='"Title","Times New Roman",serif',ah='"Code",monospace',Mf='"Num","Futura",sans-serif',s_=["\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5468\u308A\u306E|\u4EBA\u306E|\u5065\u5EB7\u306B|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u5065\u5EB7\u5897\u9032\u6CD5\u3067|\u7981\u3058\u3089\u308C\u3066\u3044\u308B|\u5834\u6240\u3067\u306F|\u55AB\u7159\u3067\u304D\u307E\u305B\u3093\u3002","\u671B\u307E\u306A\u3044|\u53D7\u52D5\u55AB\u7159\u304C|\u751F\u3058\u306A\u3044\u3088\u3046\u3001|\u5C4B\u5916\u3084|\u5BB6\u5EAD\u3067\u3082|\u5468\u56F2\u306E|\u72B6\u6CC1\u306B|\u914D\u616E\u3059\u308B\u3053\u3068\u304C\u3001|\u5065\u5EB7\u5897\u9032\u6CD5\u4E0A\u3001|\u7FA9\u52D9\u4ED8\u3051\u3089\u308C\u3066|\u3044\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u3042\u306A\u305F\u3060\u3051\u3067\u306A\u304F\u3001|\u5468\u308A\u306E\u4EBA\u304C|\u80BA\u304C\u3093\u3001|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3001|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3082|\u9AD8\u3081\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5B50\u4F9B\u306E|\u5065\u5EB7\u306B\u3082|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u305F\u3070\u3053\u306E|\u8AA4\u98F2\u3092|\u9632\u3050\u305F\u3081\u3001|\u4E73\u5E7C\u5150\u306E|\u624B\u304C|\u5C4A\u304B\u306A\u3044|\u6240\u306B|\u4FDD\u7BA1\u30FB\u5EC3\u68C4\u3092\u3002","\u598A\u5A20\u4E2D\u306E|\u55AB\u7159\u306F\u3001|\u80CE\u5150\u306E|\u767A\u80B2\u4E0D\u5168\u306E|\u307B\u304B\u3001|\u65E9\u7523\u3084|\u51FA\u751F\u4F53\u91CD\u306E|\u6E1B\u5C11\u3001|\u4E73\u5E7C\u5150|\u7A81\u7136\u6B7B|\u75C7\u5019\u7FA4\u306E|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],r_=["\u55AB\u7159\u306F\u3001|\u69D8\u3005\u306A|\u75BE\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u3001|\u3042\u306A\u305F\u306E|\u5065\u5EB7\u5BFF\u547D\u3092|\u77ED\u304F\u3059\u308B|\u304A\u305D\u308C\u304C|\u3042\u308A\u307E\u3059\u3002|\u30CB\u30B3\u30C1\u30F3\u306B\u306F|\u4F9D\u5B58\u6027\u304C|\u3042\u308A\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u80BA\u304C\u3093\u3092|\u306F\u3058\u3081\u3001|\u3042\u306A\u305F\u304C|\u69D8\u3005\u306A|\u304C\u3093\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u52D5\u8108\u786C\u5316\u3084|\u8840\u6813\u5F62\u6210\u50BE\u5411\u3092|\u5F37\u3081\u3001|\u3042\u306A\u305F\u304C|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3084|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u80BA\u6C17\u816B\u306A\u3069|\u6162\u6027\u9589\u585E\u6027|\u80BA\u75BE\u60A3|\uFF08\uFF23\uFF2F\uFF30\uFF24\uFF09\u306B|\u306A\u308A\u3001|\u547C\u5438\u56F0\u96E3\u3068\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u6B6F\u5468\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],a_="20\u6B73\u672A\u6E80\u306E|\u8005\u306E|\u55AB\u7159\u306F\u3001|\u6CD5\u5F8B\u3067|\u7981\u3058\u3089\u308C\u3066|\u3044\u307E\u3059\u3002",o_="\u30CB\u30B3\u30C1\u30F3\u30FB\u30BF\u30FC\u30EB\u306E\u6442\u53D6\u91CF\u306F\u3001\u5438\u3044\u65B9\u306B\u3088\u308A\u88FD\u54C1\u306B\u8868\u793A\u3055\u308C\u305F\u5024\u3068\u306F\u7570\u306A\u308A\u307E\u3059\u3002",on=(i,t)=>{let e=document.createElement("canvas");return e.width=Math.round(i),e.height=Math.round(t),e},l_=i=>{let t=parseInt(i.slice(1),16),e=n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return .2126*e(t>>16)+.7152*e(t>>8&255)+.0722*e(t&255)},c_=i=>l_(i)>.2?"#0b0b0d":"#ffffff",ho={gold:"#ff0000",silver:"#00ff00",holo:"#0000ff",none:"#000000",emboss:"#000000"},zr=class{constructor(t,e=null){this.S=t,this.only=e;let n=(e?Ai[e].w:rr)*t,s=(e?Ai[e].h:ar)*t;this.color=on(n,s),this.foil=on(n,s),this.relief=on(n/2,s/2)}close(){for(let t of[this.color,this.foil,this.relief])t.width=t.height=0}panel(t,e){if(this.only&&this.only!==t)return;let n=Ai[t],s=this.S,r=this.only?n.x:0,a=this.only?n.y:0;for(let[o,l,c]of[["color",this.color,s],["foil",this.foil,s],["relief",this.relief,s/2]]){let h=l.getContext("2d");h.save(),h.setTransform(c,0,0,c,(n.x-r)*c,(n.y-a)*c),h.beginPath(),h.rect(0,0,n.w,n.h),h.clip(),h.imageSmoothingQuality="high",e(h,o,n),h.restore()}}stamp(t,e,n){let s=n.img.width*n.k*(n.kx||1),r=n.img.height*n.k,a=n.x-s/2,o=n.y-r/2;if(e==="color"){n.fx!=="emboss"&&t.drawImage(n.img,a,o,s,r);return}if(e==="relief"){if(n.fx!=="emboss")return;t.drawImage(this.tint(n,"#ff0000"),a,o,s,r);return}n.fx!=="emboss"&&t.drawImage(n.plate&&n.fx==="auto"?n.plate:n.edgePlate&&n.fx!=="none"?n.edgePlate:this.tint(n,ho[n.fx]||"#000"),a,o,s,r)}tint(t,e){let n=e;if(t.cache||={},t.cache[n])return t.cache[n];let s=Math.min(1,1e3/t.img.width),r=on(t.img.width*s,t.img.height*s),a=r.getContext("2d");return a.drawImage(t.img,0,0,r.width,r.height),a.globalCompositeOperation="source-in",a.fillStyle=e,a.fillRect(0,0,r.width,r.height),t.cache={[n]:r},r}draw(t,e){let n=t.base,s=c_(n),r=e.front.find(m=>m.kind==="bg"&&m.on),a=e.back.find(m=>m.kind==="bg"&&m.on)||r,o=(m,x,g)=>{m.fillStyle=x==="color"?n:"#000",m.fillRect(0,0,g.w,g.h)},l=(m,x,g,d,v,y,_={})=>{let w=_.fx||"none";m.font=`${_.weight||500} ${y}px ${_.font||Br}`,m.textAlign=_.align||"left",m.textBaseline=_.baseline||"alphabetic","letterSpacing"in m&&(m.letterSpacing=(_.track||0)*y+"px");let E=_.max,A=1,R=m.measureText(g).width;return E&&R>E&&(A=E/R),m.save(),m.translate(d,v),m.scale(A,_.keep?1:A),m.fillStyle=x==="color"?w==="none"?_.color||s:w==="gold"?"#e9c877":"#dfe6ee":x==="foil"?ho[w]:w==="none"?"#000":"#b00000",(x!=="relief"||w!=="none")&&m.fillText(g,0,0),m.restore(),"letterSpacing"in m&&(m.letterSpacing="0px"),Math.min(R,E||R)},c=(m,x,g,d,v,y,_={})=>l(m,x,t.brand,g,d,v,{font:uo,weight:700,fx:t.brandFx,align:"center",track:.04,max:y,..._}),h=(m,x,g)=>{m.fillStyle=m.strokeStyle=x==="color"?t.brandFx==="gold"?"#e9c877":"#e6edf5":x==="foil"?ho[t.brandFx]:"#b00000",g(m)},f=(m,x,g,d,v)=>{let y=this.S,_=this.tmp||=on(le*y,zt*y),w=_.getContext("2d"),E=g.filter(R=>R.on&&R.kind==="bg"),A=(R,b,M)=>{let I=R.createLinearGradient(0,d-v,0,zt);for(let[k,z]of b)I.addColorStop(Math.min(1,Math.max(0,(k-(d-v))/(zt-d+v))),M(z));return I};if(x!=="color"){m.fillStyle=A(m,[[d-v,0],[d,.66],[zt,1]],R=>x==="relief"?`rgba(0,255,0,${R})`:`rgba(0,0,0,${R})`),m.fillRect(0,d-v,le,zt);return}if(E.length){w.setTransform(y,0,0,y,0,0),w.globalCompositeOperation="source-over",w.clearRect(0,0,le,zt),w.imageSmoothingQuality="high";for(let R of E)this.stamp(w,x,R);w.globalCompositeOperation="destination-in",w.fillStyle=A(w,[[d-v,0],[d-v*.3,.05],[d+.6,.16],[zt-.9,.3],[zt,.72]],R=>`rgba(0,0,0,${R})`),w.fillRect(0,0,le,zt),w.globalCompositeOperation="source-over",m.drawImage(_,0,0,le,zt)}m.fillStyle=A(m,[[d-v,0],[d-v*.35,.16],[d+.25,.36],[zt-.8,.46],[zt,.76]],bf(n)),m.fillRect(0,d-v,le,zt)};this.panel("front",(m,x,g)=>{o(m,x,g);for(let v of e.front)v.on&&this.stamp(m,x,v);if(x==="color"){let v=bf(n),y=m.createLinearGradient(0,0,0,2.7);y.addColorStop(0,v(.94)),y.addColorStop(.5,v(.62)),y.addColorStop(1,v(0)),m.fillStyle=y,m.fillRect(0,0,le,2.7)}h(m,x,v=>u_(v,t,le/2,.56,1));let d=zt-3.1;if(x==="relief"&&t.warnF){let v=_=>`rgba(0,255,0,${_})`,y=m.createLinearGradient(0,d-.5,0,zt);y.addColorStop(0,v(0)),y.addColorStop(.2,v(.9)),y.addColorStop(1,v(1)),m.fillStyle=y,m.fillRect(0,d-.5,le,4)}t.warnF&&this.block(m,x,[[s_[t.nf],14]],d-.9,zt-.27,"#ffffff",n)}),this.panel("back",(m,x,g)=>{o(m,x,g);for(let v of e.back)v.on&&this.stamp(m,x,v);f(m,x,e.back,t.warnB?rh:zt-.6,t.warnB?1:.8);let d=t.warnB?rh-.12:zt-.45;h(m,x,v=>fo(v,le/2,d-.2,1.5)),t.warnB&&this.block(m,x,[[r_[t.nb],14],[a_,13]],rh+.1,zt-.27,"#ffffff",n)});let u=(m,x,g,d)=>{if(x!=="color"||!g)return;let v=Math.max(zt/g.img.height,le/g.img.width),y=g.img.width*v,_=g.img.height*v;m.save(),m.globalAlpha=.32,m.translate(d,0),m.scale(-1,1),m.drawImage(g.img,le/2-y/2,zt/2-_/2,y,_),m.restore()},p=(m,x,g)=>{if(!t.warnF){m.save(),m.translate(g,0);for(let d of e.front)d.on&&d_(d)&&this.stamp(m,x,d);m.restore()}};this.panel("left",(m,x,g)=>{o(m,x,g),u(m,x,r,xe),p(m,x,xe),m.translate(xe,0),m.rotate(Math.PI/2),p_(o_,13).forEach((d,v)=>l(m,x,d.join(""),2.5,.84+v*.35,7.7*or,{track:.02})),l(m,x,"\u30BF\u30FC\u30EB",6.65,.98,7.7*or),l(m,x,t.tar+"mg",8.52,.98,7.7*or,{align:"right"}),l(m,x,"\u30CB\u30B3\u30C1\u30F3",6.65,1.36,7.7*or),l(m,x,t.nic.toFixed(1)+"mg",8.52,1.36,7.7*or,{align:"right"})}),this.panel("right",(m,x,g)=>{if(o(m,x,g),u(m,x,r,xe),p(m,x,-le),x==="color"&&(Sf(m,.52,.56,s,"\u7D19","\u7BB1"),Sf(m,1.42,.56,s,"\u30D7\u30E9","\u30D5\u30A3\u30EB\u30E0")),m.translate(0,zt),m.rotate(-Math.PI/2),x==="color"){let d=_f(t.jan),v=.0264,y=d.bits.length*v,_=.52,w=.42;m.fillStyle="#fff",m.fillRect(_-.17,w-.07,y+.34,1.12),m.fillStyle="#0b0b0d",[...d.bits].forEach((E,A)=>{E==="1"&&m.fillRect(_+A*v,w,v*1.02,A<3||A>63||A>30&&A<36?.86:.76)});for(let[E,A]of[[0,d.digits.slice(0,4)],[1,d.digits.slice(4)]])[...A].forEach((R,b)=>l(m,x,R,_+(E?36:3)*v+(b+.5)*7*v,w+.97,.235,{font:Mf,align:"center",color:"#0b0b0d"}))}l(m,x,"\u304A\u554F\u3044\u5408\u308F\u305B\u5148  0120-000-000",.36,1.86,.19,{max:2.15}),c(m,x,2.9,.92,.47,3.4,{align:"left"}),l(m,x,(t.kana?t.kana+"\u30FB":"")+"\u30DC\u30C3\u30AF\u30B9  "+t.count+"\u672C\u5165",2.92,1.3,.22,{max:3.4}),l(m,x,t.maker,2.92,1.66,.2,{font:uo,weight:700,track:.08,max:3.4})}),this.panel("top",(m,x,g)=>{o(m,x,g),u(m,x,r,xe*2+1),c(m,x,le/2,xe/2-.02,.6,le-1),h(m,x,d=>fo(d,le/2,xe/2+.36,1.3)),x!=="relief"&&(m.fillStyle=x==="color"?"#dfe6ee":ho[t.brandFx],m.fillRect(.45,.42,le-.9,.025),m.fillRect(.45,xe-.445,le-.9,.025))}),this.panel("bottom",(m,x,g)=>{if(o(m,x,g),x==="color"){let d=t.code?yf(t.code):[],v=.92/d.length;m.fillStyle=s,d.forEach((y,_)=>y.forEach((w,E)=>{w&&(m.beginPath(),m.arc(.42+(E+.5)*v,.42+(_+.5)*v,v*.46,0,7),m.fill())}))}l(m,x,t.code.replace(/(...)(?=.)/g,"$1 "),.4,1.68,.24,{font:ah,max:1.6,keep:!0}),c(m,x,2.78,1.12,.36,1.75),l(m,x,"BOX",2.78,1.5,.2,{font:Mf,align:"center",track:.2}),l(m,x,"\u8CDE\u5473\u671F\u9650",4.45,.72,.25,{align:"center",fx:t.brandFx}),l(m,x,t.best,4.45,1.13,.33,{font:ah,align:"center"}),l(m,x,t.lot,4.45,1.5,.33,{font:ah,align:"center"})})}block(t,e,n,s,r,a,o){if(e!=="color")return;let l=.34,c=le-.46,h=r-s,f=null;for(let p=0;p<=1.5;p+=.125){let m=n.flatMap(([g,d],v)=>{let y=(d-p)*or;return t.font=`400 ${y}px ${Br}`,f_(t,g,c,y).map((_,w)=>({ln:_,s:y,gap:v&&!w?y*.34:0}))}),x=m.reduce((g,d)=>g+d.s*1.2+d.gap,0);(!f||f.h>h&&x<f.h||x<=h&&m.length<f.lines.length)&&(f={lines:m,h:x,pt:n[0][1]-p})}this.typePt=f.pt;let u=Math.min(1,h/f.h);t.textAlign="left",t.textBaseline="alphabetic",t.lineJoin="round";for(let p of[0,1,2]){let m=r-f.h*u;t.shadowColor=o,t.shadowBlur=[.34,.1,0][p]*this.S,t.fillStyle=a,t.globalAlpha=1;for(let x of f.lines)m+=(x.s*1.2+x.gap)*u,t.font=`400 ${x.s}px ${Br}`,p===2&&(t.strokeStyle=o,t.lineWidth=x.s*.055,t.strokeText(x.ln,l,m-x.s*.24)),t.fillText(x.ln,l,m-x.s*.24)}t.shadowBlur=0,t.shadowColor="transparent"}},ds=null,oh=new Map,wf=i=>{ds=i,oh.clear()};function fo(i,t,e,n){if(!ds)return 0;let s=String(i.fillStyle),r=oh.get(s);if(!r){r=on(ds.width,ds.height);let o=r.getContext("2d");o.drawImage(ds,0,0),o.globalCompositeOperation="source-in",o.fillStyle=s,o.fillRect(0,0,r.width,r.height),oh.set(s,r)}let a=n*ds.height/ds.width;return i.drawImage(r,t-n/2,e-a*.46,n,a),a}function h_(i,t,e,n){i.beginPath(),i.moveTo(t,e-n),i.quadraticCurveTo(t+n*.1,e-n*.1,t+n,e),i.quadraticCurveTo(t+n*.1,e+n*.1,t,e+n),i.quadraticCurveTo(t-n*.1,e+n*.1,t-n,e),i.quadraticCurveTo(t-n*.1,e-n*.1,t,e-n),i.fill()}function u_(i,t,e,n,s){let r="letterSpacing"in i,a=.69*s,o=.018*a;i.font=`${a}px ${uo}`,i.textAlign="left",i.textBaseline="alphabetic",r&&(i.letterSpacing=o+"px");let l=i.measureText(t.brand).width-(r?o:0),c=4.82*s/l;i.save(),i.translate(e-2.41*s,n+.46*s),i.scale(c,c),i.fillText(t.brand,0,0),i.restore(),r&&(i.letterSpacing="0px");let h=1.62*s,f=n+.98*s;fo(i,e,f,h);for(let u of[-1,1]){let p=e+u*1.08*s,m=e+u*2.41*s;i.fillRect(Math.min(p,m),f-.0065*s,Math.abs(m-p),.013*s),h_(i,e+u*.98*s,f,.06*s)}}function f_(i,t,e,n){let s=t.split("|"),r=o=>i.measureText(o).width-(/[、。]$/.test(o)?n*.3:0),a=Array(s.length+1).fill(null);a[s.length]=[0,0,[]];for(let o=s.length-1;o>=0;o--)for(let l=o+1,c="";l<=s.length;l++){c+=s[l-1];let h=r(c);if(h>e&&l>o+1)break;let f=a[l];if(!f)continue;let u=[f[0]+1,f[1]+(l===s.length?0:((e-h)/n)**2),[c,...f[2]]];(!a[o]||u[0]<a[o][0]||u[0]===a[o][0]&&u[1]<a[o][1])&&(a[o]=u)}return a[0][2]}var bf=i=>{let t=parseInt(i.slice(1),16);return e=>`rgba(${t>>16},${t>>8&255},${t&255},${e})`},d_=i=>!i.solid&&(i.kind==="art"||i.kind==="part");function p_(i,t){let e=[],n=Array.isArray(i)?i:i.match(/\d+|./gu);for(;n.length;){let s=Math.min(t,n.length);if(/^[、。]$/.test(n[s]||""))s++;else for(;s<n.length&&/[、。）・ー]/.test(n[s])&&s>t-2;)s--;s<n.length&&/[（]/.test(n[s-1])&&s--,e.push(n.slice(0,s)),n=n.slice(s)}return e}function Sf(i,t,e,n,s,r){let o=s==="\u30D7\u30E9";i.save(),i.translate(t,e),i.rotate(-Math.PI/2),i.strokeStyle=i.fillStyle=n,i.lineWidth=.05,i.lineJoin="round";for(let l of[0,Math.PI])i.save(),i.rotate(l),i.beginPath(),o?(i.moveTo(-.26,.06),i.lineTo(-.26,-.26),i.lineTo(.26-.1,-.26)):i.arc(0,0,.26,Math.PI*.98,Math.PI*1.78),i.stroke(),i.beginPath(),o?(i.moveTo(.26+.03,-.26),i.lineTo(.26-.12,-.26-.09),i.lineTo(.26-.12,-.26+.09)):(i.translate(.26*Math.cos(Math.PI*1.78),.26*Math.sin(Math.PI*1.78)),i.rotate(Math.PI*.28),i.moveTo(.12,0),i.lineTo(-.03,-.09),i.lineTo(-.03,.09)),i.closePath(),i.fill(),i.restore();i.textAlign="center",i.textBaseline="middle",i.font=`700 ${o?.2:.25}px ${Br}`,i.fillText(s,0,.015),i.font=`500 0.12px ${Br}`,i.fillText(r,0,.26+.12),i.restore()}var Ef=i=>/frozen|ice|snow|冰|フローズン|雪/i.test(i.brand+i.kana);function po(i,t,e,n,s){if(i.beginPath(),s){i.lineWidth=n*.13,i.lineCap="round";for(let r=0;r<6;r++){let a=r*Math.PI/3,o=Math.cos(a),l=Math.sin(a);i.moveTo(t,e),i.lineTo(t+o*n,e+l*n);for(let[c,h]of[[.5,.34],[.76,.22]])for(let f of[-1,1]){let u=a+f*.95;i.moveTo(t+o*n*c,e+l*n*c),i.lineTo(t+o*n*c+Math.cos(u)*n*h,e+l*n*c+Math.sin(u)*n*h)}}i.stroke()}else{for(let r=0;r<8;r++){let a=r*Math.PI/4,o=r%2?n*.24:n;i[r?"lineTo":"moveTo"](t+Math.sin(a)*o,e-Math.cos(a)*o)}i.closePath(),i.fill()}}function Tf(i,t,e,n){let s=on(256,256),r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.fillStyle=r.strokeStyle=e,r.globalAlpha=n;for(let[a,o,l]of[[64,64,40],[192,192,40],[192,64,9],[64,192,9]])po(r,a,o,l,Ef(i));return s}function Af(i,t){let s=Math.round(2284.8),r=3.15*272,a=on(640,s),o=on(640,s),l=a.getContext("2d"),c=o.getContext("2d"),h=i.tip==="theme",f=(w,E,A)=>{let R=I=>[1,3,5].map(k=>parseInt(I.slice(k,k+2),16)),b=R(w),M=R(E);return"#"+b.map((I,k)=>Math.round(I+(M[k]-I)*A).toString(16).padStart(2,"0")).join("")},u={gold:["#c08a35","#ffe9ac","#e2b458"],silver:["#aeb9c6","#ffffff","#cfd8e2"],none:null}[i.ring],p=f(i.base,"#ffffff",.9),m=(w,E=!0)=>{w(l,"c"),E&&w(c,"f")},x=(w,E,A)=>{if(!u)return f(i.base,"#ffffff",.5);let R=w.createLinearGradient(0,0,640,0);for(let b=0;b<=8;b++)R.addColorStop(b/8,u[[0,1,2,1][b%4]]);return R},g=(w,E)=>E==="c"?x(w):u?"#0044bb":"#00c800";l.fillStyle=h?p:"#fbfaf6",l.fillRect(0,0,640,s),c.fillStyle="#00c800",c.fillRect(0,0,640,s);for(let w=r;w<s;w+=7)l.fillStyle=`rgba(110,112,120,${w%14<7?.045:.085})`,l.fillRect(0,w,640,3);l.fillStyle={theme:i.base,cork:"#d98f45",white:"#fdfcf8",black:"#16161a"}[i.tip],l.fillRect(0,0,640,r);let d=7,v=()=>(d=d*16807%2147483647)/2147483647;if(i.tip==="cork")for(let w=0;w<620;w++)l.fillStyle=v()<.68?"rgba(255,214,150,.42)":"rgba(142,78,28,.3)",l.beginPath(),l.ellipse(v()*640,v()*r,4+v()*14,4+v()*10,v()*3,0,7),l.fill();let y=(w,E,A,R)=>po(w,E,A,R,Ef(i));if(h){m((A,R)=>{A.fillStyle=g(A,R),A.fillRect(0,20,640,12),A.fillRect(0,40,640,3)});for(let A=0;A<4;A++)for(let R=0;R<6;R++)m((b,M)=>{b.globalAlpha=M==="c"?.5:.6,b.fillStyle=b.strokeStyle=g(b,M),y(b,(R+A%2/2)*640/6+26,96+A*62,13),b.globalAlpha=1});for(let A of[640*.25,640*.75])m((R,b)=>{R.fillStyle=R.strokeStyle=g(R,b),y(R,A,480,62)});let w=640,E=112;if(m((A,R)=>{A.fillStyle=g(A,R),A.fillRect(0,w-18,640,5),A.fillRect(0,w+E+13,640,5)}),t?.lattice)m((A,R)=>{let b=on(480,82),M=b.getContext("2d");M.translate(0,82),M.rotate(-Math.PI/2),M.drawImage(t.lattice,102,460,84,480,0,0,82,480),M.setTransform(1,0,0,1,0,0),M.globalCompositeOperation="source-in",M.fillStyle=R==="c"?u?"#f2f6fb":p:g(A,R),M.fillRect(0,0,480,82);for(let I=0;I<2;I++)A.drawImage(b,0,w,640,E)});else for(let A=0;A<8;A++)m((R,b)=>{R.fillStyle=R.strokeStyle=g(R,b),y(R,(A+.5)*640/8,w+E/2,A%2?24:40)});for(let A=0;A<9;A++)for(let R=0;R<4;R++)l.globalAlpha=.1,l.fillStyle=l.strokeStyle=i.base,y(l,(R+A%2/2)*640/4+60,r+210+A*142,30),l.globalAlpha=1}m((w,E)=>{w.fillStyle=g(w,E),u&&(w.fillRect(0,r-40,640,h?40:20),h||w.fillRect(0,r-12,640,6))}),l.fillStyle="rgba(0,0,0,.09)",l.fillRect(640/2,0,2,s),l.fillStyle=h||i.tip==="black"?"rgba(255,255,255,.4)":"rgba(60,36,14,.5)";for(let w of[1.22,1.32])for(let E=6;E<640;E+=20)l.beginPath(),l.arc(E+(w>1.25?10:0),w*272,2.1,0,7),l.fill();let _=h?i.base:"#27406e";l.textAlign="center",l.fillStyle=_;for(let w of[640*.25,640*.75])l.font=`700 44px ${uo}`,l.fillText(i.brand,w,r+66,286),fo(l,w,r+112,140),l.textAlign="center",h&&t?.sign&&m((E,A)=>{let R=t.sign,b=R.box,M=(b[2]-b[0])*R.img.width,I=(b[3]-b[1])*R.img.height,k=470,z=Math.min(180,k*I/M),W=on(k,z),Z=W.getContext("2d");Z.drawImage(R.img,b[0]*R.img.width,b[1]*R.img.height,M,I,0,0,k,z),Z.globalCompositeOperation="source-in",Z.fillStyle=A==="c"?u?u[2]:_:g(E,A),Z.fillRect(0,0,k,z),E.save(),E.translate(w+z/2,r+190),E.rotate(Math.PI/2),E.drawImage(W,0,0),E.restore()});return{color:a,foil:o}}function lh(i){let t=on(256,256),e=t.getContext("2d"),n=11,s=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle=i==="filter"?"#e4e0d6":"#5a3517",e.fillRect(0,0,256,256);for(let r=0;r<(i==="filter"?2600:420);r++){let a=s()*256,o=s()*256,l=s()*7,c=i==="filter"?4:14+s()*26;e.strokeStyle=i==="filter"?s()<.5?"rgba(255,255,255,.75)":"rgba(120,112,96,.42)":["#9c6631","#7a4a20","#3a210d","#b98445"][s()*4|0],e.lineWidth=i==="filter"?1:3+s()*4,e.beginPath(),e.moveTo(a,o),e.lineTo(a+Math.cos(l)*c,o+Math.sin(l)*c),e.stroke()}return e.strokeStyle="#fbfaf6",e.lineWidth=9,e.beginPath(),e.arc(128,128,125,0,7),e.stroke(),t}var mo=[["matte","\u54D1\u5149"],["gloss","\u4EAE\u819C"],["pearl","\u73E0\u5149"],["rainbow","\u6781\u5149"],["ice","\u788E\u51B0"],["wave","\u6C34\u6CE2"],["star","\u661F\u5C18"],["prism","\u68F1\u955C"]];function Rf(){let i={uPlate:{value:null},uFilm:{value:4},uAmt:{value:.6}},t=new Ei({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.06});return t.userData.u=i,t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},t}function Cf(i){return()=>new ze({transparent:!0,depthWrite:!1,side:Ze,toneMapped:!1,blending:us,blendSrc:fs,blendDst:Si,uniforms:{uS:{value:i},uCr:{value:0},uFade:{value:1}},vertexShader:`attribute vec3 aT; varying vec2 vUv; varying vec3 vN, vT, vP; uniform float uCr;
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
 float veil = .0012 * two + uCr * .03 + fo.g * .008; spec = min(spec, 1.7); gl_FragColor = vec4((vec3(.95, .975, 1.) * spec + vec3(.82, .88, .96) * veil) * uFade, clamp(veil * 2. + spec * .55, 0., .92) * uFade); }`})}var If=typeof Ge>"u"?{}:Ge,ch=i=>i+(If[i]?"?v="+If[i]:""),hh=i=>ch("assets/"+i+".webp");async function Pf(i){let t=await fetch(hh(i));if(!t.ok)throw Error(i+" "+t.status);let e=await t.blob();try{return await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let n=new Image,s=URL.createObjectURL(e);return n.src=s,await n.decode(),URL.revokeObjectURL(s),n}}var go=i=>(i.wrapS=i.wrapT=li,i.repeat.set(1,-1),i.offset.set(0,1),i);async function ci(i,{mips:t=!0,srgb:e=!0,aniso:n=4}={}){let s=await Pf(i),r=new an(s);return r.flipY=!1,e&&(r.colorSpace=xn),r.generateMipmaps=t,t||(r.minFilter=en),r.anisotropy=n,r.aspect=s.height/s.width,r.needsUpdate=!0,r.onUpdate=()=>{s.close?.(),r.onUpdate=null},go(r)}function ti(i,{srgb:t=!0,up:e=!0}={}){let n=new qa(i);return t&&(n.colorSpace=xn),n.anisotropy=4,n.wrapS=n.wrapT=li,e&&(n.flipY=!1,go(n)),n}function Lf(i,t){let e=`uniform sampler2D t; uniform vec2 px; float q(vec2 o){ vec2 p = vec2(v.x, V) * .5; p = clamp(p, px * .5, .5 - px * .5); return texture2D(t, p + o * .5).r; }
`,n=l=>e.replace("V)",l?"1. - v.y)":"v.y)"),s={normal:t.mat(n(!0)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(vec2(-d(q(vec2(0.))), d(q(vec2(1., 0.)))) * .5 + .5, 1., 1.); }",{t:{value:null},px:{value:new rt}}),orm:t.mat(n(!0)+"void main(){ gl_FragColor = vec4(q(vec2(1.)), q(vec2(0., 1.)), 1., 1.); }",{t:{value:null},px:{value:new rt}}),planes:t.mat(n(!1)+"void main(){ gl_FragColor = vec4(q(vec2(0.)), q(vec2(1., 0.)), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new rt}}),slopes:t.mat(n(!1)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(d(q(vec2(0.))), d(q(vec2(1., 0.))), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new rt}}),mask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ float m = texture2D(t, vec2(v.x, v.y)).r; gl_FragColor = vec4(m, mix(.80, .24, m), m, 1.); }",{t:{value:null},px:{value:new rt}}),merge:t.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 a = texture2D(t, v).rgb, b = texture2D(u, v).rgb; gl_FragColor = vec4(a.g, a.b, b.r, b.g); }",{t:{value:null},u:{value:null},px:{value:new rt}}),cigmask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb; gl_FragColor = vec4(c.b / .733, c.g, c.b / .733, 1.); }",{t:{value:null},px:{value:new rt}})},r=(l,c,h,f=!0)=>new Dn(l,c,{type:h?Ti:Ln,format:vn,depthBuffer:!1,generateMipmaps:f,minFilter:f?Jn:en,magFilter:en,wrapS:li,wrapT:li,anisotropy:4}),a=(l,c,h,f)=>{let u=s[l];u.uniforms.t.value=c;let p=c.image;return u.uniforms.px.value.set(1/p.width,1/p.height),f&&(u.uniforms.u.value=f),t.run(u,h),i.setRenderTarget(null),h.texture},o=async l=>{let c=await Pf(l),h=new an(c);return h.flipY=!1,h.generateMipmaps=!1,h.minFilter=h.magFilter=en,h.needsUpdate=!0,{t:h,w:c.width,h:c.height,done:()=>{h.dispose(),c.close?.()}}};return{raw:o,out:r,pass:a,async relief(l){let c=await o(l),h=a("normal",c.t,r(c.w/2,c.h/2,!0)),f=a("orm",c.t,r(c.w/2,c.h/2,!1));return c.done(),[h,f]},async planes(l){let c=await o(l),h=a("planes",c.t,r(c.w/2,c.h/2,!1));return c.done(),h},async slopes(l){let c=await o(l),h=a("slopes",c.t,r(c.w/2,c.h/2,!0,!1));return c.done(),h},async mask(l){let c=await o(l),h=a("mask",c.t,r(c.w,c.h,!1));return c.done(),go(h)},merge(l,c){let h=ti(l,{srgb:!1}),f=ti(c,{srgb:!1}),u=a("merge",h,r(l.width,l.height,!1),f);return h.dispose(),f.dispose(),u},cigmask(l){let c=ti(l,{srgb:!1}),h=a("cigmask",c,r(l.width,l.height,!1));return c.dispose(),go(h)}}}var m_="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",ps=(i,t,e={})=>new Dn(Math.max(1,i|0),Math.max(1,t|0),{type:Ti,format:vn,depthBuffer:!1,minFilter:en,magFilter:en,generateMipmaps:!1,...e});function Df(i){let t=new Se(new _n(2,2)),e=new $s,n=new Rr(-1,1,1,-1,0,1);return t.frustumCulled=!1,e.add(t),{mat:(s,r)=>new ze({vertexShader:m_,fragmentShader:`precision highp float; varying vec2 v;
`+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1}),run(s,r){t.material=s,i.setRenderTarget(r),i.render(e,n)},geo:t.geometry}}var uh="float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }";function Uf(i,t){let e=(o,l)=>ps(o,o,{type:Ln,generateMipmaps:!0,minFilter:Jn,wrapS:l,wrapT:l,anisotropy:4}),n=e(1024,Sr),s=e(256,li),r=t.mat(uh+`float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.5 + sn(p*2.03+3.7)*.27 + sn(p*4.1+7.1)*.15 + sn(p*8.3+1.9)*.08; }
void main(){ vec2 q = (v - .5) * 40.; float grain = sf(q * .55 + 3.), vein = pow(1. - abs(sf(q * .32 + sf(q * .8) * 1.4) * 2. - 1.), 9.) * smoothstep(.35, .75, sf(q * .21 + 9.)); gl_FragColor = vec4(grain, vein, sn(q * 11.) * .6 + h(floor(q * 25.6)) * .4, 1.); }`,{}),a=t.mat(uh+`float pn(vec2 p, float w, float s){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 a = mod(i, w) + s, c = mod(i + 1., w) + s; return mix(mix(h(a), h(vec2(c.x, a.y)), f.x), mix(h(vec2(a.x, c.y)), h(c), f.x), f.y); } float pf(float w, float s){ float r = 0., k = .5; for (int i = 0; i < 5; i++) { r += pn(v * w, w, s) * k; w *= 2.; k *= .5; s += 17.3; } return r / .97; }
void main(){ gl_FragColor = vec4(pf(4., 1.), pf(5., 41.), pf(8., 83.), pf(3., 127.)); }`,{});return t.run(r,n),t.run(a,s),r.dispose(),a.dispose(),i.setRenderTarget(null),{stone:n,cloud:s}}async function fh(i,t,e,n="env"){let s=await e.raw(n),r=ps(s.w,s.h),a=t.mat("uniform sampler2D t; void main(){ vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); gl_FragColor = vec4(c / (1. - c * .985), 1.); }",{t:{value:s.t}});t.run(a,r),r.texture.mapping=br;let o=new Zs(i),l=o.fromEquirectangular(r.texture);return o.dispose(),r.dispose(),a.dispose(),s.done(),i.setRenderTarget(null),l}var xo=new U(-6.2,8.2,9);async function Nf(i,t,e,n){let s=await ci("cave",{mips:!1}),r=new Ie;r.matrixAutoUpdate=!1,t.add(r);let a=new Se(new _n(150,120),new ze({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:s},uDim:{value:1}},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 p; uniform sampler2D t; uniform float uDim; void main(){ float y = abs(p.y) + .2, x = p.x / 34. + .5; vec3 c = texture2D(t, vec2(1. - abs(mod(x, 2.) - 1.), .545 - min(y / 48., .53))).rgb; c *= mix(1.15, .16, smoothstep(0., 30., y)) * mix(.34, 1., smoothstep(1.25, .25, abs(x - .5) * 1.6)); vec2 d = normalize(vec2(.62, -.78)), o = p - vec2(-17., 30.); float al = dot(o, d), ac = dot(o, vec2(-d.y, d.x)); float beam = exp(-ac * ac / (3. + al * al * .035)) * smoothstep(0., 9., al) * smoothstep(46., 10., al); gl_FragColor = vec4((c * .60 + vec3(.075, .115, .15) * beam * .75) * uDim, 1.); }"}));a.position.z=-30,a.renderOrder=-3,r.add(a);let o=()=>Array.from({length:3},()=>new me(0,0,0,0)),l={tR:{value:null},tA:{value:null},tB:{value:null},tC:{value:null},tS:{value:n.texture},uRes:{value:new rt(1,1)},uA:{value:1},uDim:{value:1},uFoot:{value:o()},uTurn:{value:o()},uTall:{value:new U},uKey:{value:xo.clone()},uFire:{value:new me(0,0,0,0)},uEmber:{value:new me(0,0,0,0)}},c=new Se(new _n(130,110).rotateX(-Math.PI/2),new ze({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:l,vertexShader:"varying vec3 p; varying vec3 w; varying vec3 n; void main(){ p = position; n = normalMatrix * vec3(0., 1., 0.); vec4 m = modelViewMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 p; varying vec3 w; varying vec3 n; uniform sampler2D tR, tA, tB, tC, tS; uniform vec2 uRes; uniform float uA, uDim; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber; uniform vec3 uKey, uTall;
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
 vec3 stone = mix(vec3(.010, .0125, .017), vec3(.036, .046, .060), grain * .75) + vein * vec3(.030, .046, .062) + (s.b - .5) * .006;
 vec3 L = uKey - vec3(q.x, 0., q.y); float d2 = dot(L, L), pool = exp(-dot(q - vec2(-.6, -.4), q - vec2(-.6, -.4)) * .010); vec3 lit = vec3(1., .965, .90) * (205. / d2) * (L.y / sqrt(d2)) * pool * sun;
 vec3 c = stone * (lit * 1.05 + vec3(.20, .30, .40) * ao) * uDim; c += R * (F * 1.25 + .10) * mix(1., .72, vein) * mix(.55, 1., ao);
 for (int i = 0; i < 2; i++) { vec4 l = i == 0 ? uFire : uEmber; if (l.w > 0.) { vec3 d = l.xyz - p; float r2 = dot(d, d); c += (i == 0 ? vec3(1., .46, .13) : vec3(1., .20, .04)) * l.w * (stone * 3.2 + .0025) * max(d.y, 0.) / (sqrt(r2) * (r2 + 2.)) * ao; } }
 float far = length(q * vec2(.62, 1.)); gl_FragColor = vec4(c, uA * smoothstep(27., 9., far)); }`}));c.renderOrder=-2,r.add(c);let h=i.getContext(),f=h.getInternalformatParameter(h.RENDERBUFFER,h.RGBA16F,h.SAMPLES)||[],u=Math.min(4,f.length?Math.max(...f):0),p,m,x=[],g=[],d={w:0,h:0},v=()=>({value:new rt}),y=()=>({value:null}),_=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = vec3(0.); float n = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 c = min(texture2D(t, v + (vec2(x, y) * 2. - 1.) * px).rgb, 24.); float l = max(c.r, max(c.g, c.b)), k = 1. / (1. + l * .4); s += c * (smoothstep(.85, 2.2, l) + .012) * k; n += k; } gl_FragColor = vec4(s / n, 1.); }",{t:y(),px:v()}),w=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = texture2D(t, v).rgb * 4.; s += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(s / 8., 1.); }",{t:y(),px:v()}),E=e.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 s = 2. * (texture2D(u, v + px).rgb + texture2D(u, v - px).rgb + texture2D(u, v + vec2(px.x, -px.y)).rgb + texture2D(u, v - vec2(px.x, -px.y)).rgb) + texture2D(u, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(0., px.y) * 2.).rgb + texture2D(u, v - vec2(0., px.y) * 2.).rgb; gl_FragColor = vec4(texture2D(t, v).rgb + s / 12., 1.); }",{t:y(),u:y(),px:v()}),A=e.mat(uh+`uniform sampler2D t, b; uniform float uT;
vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)), s = .8 - .04; if (p < s) return c; float d = 1. - s, n = 1. - d * d / (p + d - s); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
void main(){ vec3 c = texture2D(t, v).rgb + texture2D(b, v).rgb * .16; vec2 e = v - .5; c *= 1. - .58 * smoothstep(.25, .95, length(e * vec2(.9, 1.05)) * 1.25); c = neutral(max(c * 1.16, 0.));
 c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c = mix(c, c * c * (3. - 2. * c), .16); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c += (h(v * 911. + fract(uT)) - .5) * .012; gl_FragColor = vec4(c, 1.); }`,{t:y(),b:y(),uT:{value:0}}),R=()=>{p?.dispose(),m?.dispose(),[...x,...g.flat()].forEach(k=>k.dispose()),x=[],g=[]},b=new we,M=new we,I=(k,z,W)=>{k.uniforms.t.value=z.texture,k.uniforms.px.value.set(1/z.width,1/z.height),e.run(k,W)};return{world:r,U:l,back:a,table:c,last:A,res:d,get full(){return p},size(k,z,W){let Z=Math.round(k*W),D=Math.round(z*W);if(!(Z===d.w&&D===d.h)){i.setPixelRatio(1),i.setSize(Z,D,!1),d.w=Z,d.h=D,R(),p=ps(Z,D,{depthBuffer:!0,samples:u}),m=ps(Z/2,D/2,{depthBuffer:!0}),x=[4,8,16].map(X=>ps(Z/X,D/X));for(let X=0,V=Z/2,Q=D/2;X<5;X++,V/=2,Q/=2)g.push([ps(V,Q),ps(V,Q)]);l.uRes.value.set(Z,D),[l.tR.value,l.tA.value,l.tB.value,l.tC.value]=[m,...x].map(X=>X.texture)}},render(k,z,W,{mirror:Z=!0,hide:D=[]}={}){b.makeRotationX(z),r.matrix.copy(b),c.position.y=a.position.y=W;let X=Math.max(0,Math.min(1,(z+.1)/.13));if(l.uA.value=X,c.visible=X>.01,i.setClearColor(0,1),Z&&X>.01&&z>.005){M.makeScale(1,-1,1),M.elements[13]=2*W,r.matrix.multiply(M),c.visible=!1;let Q=D.map(ct=>ct.visible);D.forEach(ct=>ct.visible=!1),t.updateMatrixWorld(!0),i.setRenderTarget(m),i.render(t,k),D.forEach((ct,Vt)=>ct.visible=Q[Vt]),c.visible=!0,r.matrix.copy(b);let lt=m;for(let ct of x)I(w,lt,ct),lt=ct}t.updateMatrixWorld(!0),i.setRenderTarget(p),i.render(t,k),I(_,p,g[0][0]);for(let Q=1;Q<5;Q++)I(w,g[Q-1][0],g[Q][0]);let V=g[4][0];for(let Q=3;Q>=0;Q--)E.uniforms.t.value=g[Q][0].texture,E.uniforms.u.value=V.texture,E.uniforms.px.value.set(1/V.width,1/V.height),e.run(E,g[Q][1]),V=g[Q][1];A.uniforms.t.value=p.texture,A.uniforms.b.value=V.texture,e.run(A,null)}}}var Nn=56,dh=5.6,vo=30,_o=class{constructor(t,e){let n=this.g=new Be,s=[];this.pos=new Xe(new Float32Array(Nn*6),3).setUsage(er),this.k=new Xe(new Float32Array(Nn*8),4).setUsage(er),n.setAttribute("position",this.pos),n.setAttribute("k",this.k),this.m=new Xe(new Float32Array(Nn*2),1).setUsage(er),n.setAttribute("m",this.m);for(let l=0;l<Nn-1;l++)s.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);n.setIndex(s);let r={transparent:!0,depthWrite:!1,toneMapped:!1,side:Ze,blending:us,blendSrc:fs,blendDst:Si};this.u={t:{value:e.texture},uT:{value:0},uGlow:{value:0}},this.line=new Se(n,new ze({...r,uniforms:this.u,vertexShader:"attribute vec4 k; attribute float m; varying vec4 q; varying float far; void main(){ q = k; far = m; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec4 q; varying float far; uniform sampler2D t; uniform float uT, uGlow;
void main(){ float w = q.w, x = q.x / w, a = q.y, e = uT - a, old = smoothstep(.25, 1.7, a); // e\uFF1A\u8FD9\u4E00\u6BB5\u662F\u54EA\u4E00\u523B\u5192\u51FA\u6765\u7684\uFF0C\u7EB9\u8DEF\u8DDF\u7740\u5B83\u8D70
 vec4 n = textureLod(t, vec2(x * .10 + .3, e * .115), 2.4); float bend = (n.r - .5) * 1.5 + (textureLod(t, vec2(x * .22 + .7, e * .27 + a * .03), 2.4).g - .5) * .8; float y = x + bend * old;
 float line = exp(-pow(x * w / (.030 + a * .022), 2.)) * (1. - smoothstep(.5, 1.6, a) * .75);
 float r = textureLod(t, vec2(y * .30 + .1, e * .085 + .4), 2.4).b, r2 = textureLod(t, vec2(y * .52 - a * .02, e * .16), 2.4).a; float silk = pow(1. - abs(r * 2. - 1.), 7.) + .55 * pow(1. - abs(r2 * 2. - 1.), 9.);
 float body = exp(-y * y * 3.4) * smoothstep(1., .55, abs(x)); float d = line * .62 + old * body * (.13 + silk * .62); d *= q.z * smoothstep(.05, .7, far) * smoothstep(0., .95, far - y * y * .45 + (n.a - .5) * 1.3 * old) * /* \u65AD\u53E3\uFF1A\u79BB\u65AD\u5F00\u5904\u8D8A\u8FD1\u8D8A\u6DE1\uFF0C\u4E24\u8FB9\u5148\u6CA1\u3001\u4E2D\u95F4\u540E\u6CA1\uFF0C\u518D\u88AB\u4E91\u7EB9\u54AC\u788E\uFF0C\u4E0D\u4F1A\u662F\u4E00\u5200\u5207\u5E73 */ smoothstep(${dh.toFixed(1)}, 1.8, a) * smoothstep(0., .05, a);
 vec3 c = mix(vec3(.34, .42, .54), vec3(.55, .62, .72), clamp(silk * .6 + line, 0., 1.)) + vec3(1., .30, .07) * uGlow * exp(-a * 7.); d = min(d, .8); gl_FragColor = vec4(c * d, d); }`})),this.line.frustumCulled=!1,this.line.renderOrder=6,this.line.visible=!1,t.add(this.line);let a=this.pg=new eo,o=new _n(1,1);a.index=o.index,a.setAttribute("position",o.attributes.position),a.setAttribute("uv",o.attributes.uv),this.a=new Cr(new Float32Array(vo*4),4).setUsage(er),this.b=new Cr(new Float32Array(vo*4),4).setUsage(er),a.setAttribute("A",this.a),a.setAttribute("B",this.b),this.cloud=new Se(a,new ze({...r,uniforms:{t:{value:e.texture}},vertexShader:"attribute vec4 A, B; varying vec2 v; varying vec3 q; void main(){ v = uv; q = B.yzw; vec4 m = modelViewMatrix * vec4(A.xyz, 1.); float c = cos(B.x), s = sin(B.x); m.xy += mat2(c, s, -s, c) * position.xy * A.w; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying vec3 q; uniform sampler2D t; // q\uFF1A\u6D53\u5EA6\u3001\u6D3B\u4E86\u591A\u5C11\u3001\u968F\u673A\u6570
void main(){ vec2 p = v - .5; float r = length(p) * 2.; if (r >= 1. || q.x < .002) discard; vec2 s = vec2(q.z, q.z * 1.7); vec4 a = textureLod(t, p * vec2(.30, .24) + s + q.y * .06, 1.6); vec4 b = textureLod(t, p * vec2(.62, .46) + s * 2.3 - q.y * .12 + (a.rg - .5) * .34, 1.);
 float n = a.r * .55 + b.g * .45, m = 1. - r; float e = mix(.34, .60, q.y), silk = pow(1. - abs(b.b * 2. - 1.), 3.); float d = smoothstep(e, e + .62, n * .70 + m * .42) * smoothstep(0., .75, m) * (.55 + .75 * silk); d *= q.x; float lit = clamp(.45 + (textureLod(t, p * vec2(.30, .24) + s + q.y * .06 + vec2(-.030, .040), 1.6).r - a.r) * -2.4 + p.y * .3, 0., 1.); vec3 c = mix(vec3(.17, .24, .34), vec3(.52, .60, .70), lit); gl_FragColor = vec4(c * d, d); }`})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=7,this.cloud.visible=!1,t.add(this.cloud),this.path=[],this.p=[],this.row=Array.from({length:Nn},()=>({a:0,x:0,y:0,z:0,w:0,s:0}))}trail(t,e,n){let s=this.path;for(s.length||(this.born=t),n*=Math.min(1,(t-this.born)/1.1),!s.length||t-s[0].t>.05?s.unshift({t,x:e.x,y:e.y,z:e.z,s:n}):Object.assign(s[0],{x:e.x,y:e.y,z:e.z,s:n});s.length>2&&t-s[s.length-1].t>dh+.2;)s.pop()}puff(t,e,n,s,r,a,o,l,c,h){this.p.length>=vo&&this.p.shift(),this.p.push({x:t,y:e,z:n,vx:s,vy:r,vz:a,size:o,grow:l,life:c,dens:h,age:0,r:Math.random()*6.3,w:(Math.random()-.5)*.35,k:Math.random()})}step(t,e){let n=t/1e3,s=this.path,r=!1;if(this.u.uT.value=e,s.length>1&&s.some(a=>a.s>.01)){r=!0;for(let l=0,c=0;l<Nn;l++){let h=(l/(Nn-1))**1.25*dh,f=e-h;for(;c<s.length-2&&s[c+1].t>f;)c++;let u=s[c],p=s[c+1],m=Math.max(0,Math.min(1,(u.t-f)/Math.max(1e-4,u.t-p.t))),x=Math.min(1,h/2.2),g=f,d=u.x+(p.x-u.x)*m+x*x*(Math.sin(g*.9+h*.7)*.75+Math.sin(g*1.9+1.3)*.42+Math.sin(g*3.7+h)*.16*x),v=u.y+(p.y-u.y)*m+h*(2.7-.15*h)+.03,y=u.z+(p.z-u.z)*m,_=.16+1.75*x**1.7+h*.1,w=f<s[s.length-1].t?0:u.s+(p.s-u.s)*m;Object.assign(this.row[l],{a:h,x:d,y:v,z:y,w:_,s:w})}let a=this.row,o=(l,c,h)=>{let f=Math.max(0,Math.min(1,(l-c)/(h-c)));return f*f*(3-2*f)};for(let l=0;l<5;l++)for(let c=1;c<Nn-1;c++){let h=a[c],f=a[c-1],u=a[c+1],p=Math.min(.5,h.a*.45),m=(h.a-f.a)/(u.a-f.a);h.x+=(f.x+(u.x-f.x)*m-h.x)*p,h.y+=(f.y+(u.y-f.y)*m-h.y)*p}for(let l=0;l<Nn;l++){let c=a[l],h=a[Math.max(0,l-1)],f=a[Math.min(Nn-1,l+1)],u=(f.y-h.y)/(f.a-h.a),p=1-o(c.w,.22,.6)*(1-o(u,.5,2));c.k=c.s*Math.min(1,Math.sqrt(3.4/Math.max(Math.hypot(u,(f.x-h.x)/(f.a-h.a)),.1))),c.m=3*Math.min(p,Math.min(1,c.s*4)),c.l=l?Math.hypot(c.x-h.x,c.y-h.y)/(c.w*.8+.12):0}for(let l=1;l<Nn;l++)a[l].m=Math.min(a[l].m,a[l-1].m+a[l].l);for(let l=Nn-2;l>=0;l--)a[l].m=Math.min(a[l].m,a[l+1].m+a[l+1].l);for(let l=0;l<Nn;l++){let c=a[l];for(let h of[0,1])this.pos.setXYZ(l*2+h,c.x+(h?c.w:-c.w),c.y,c.z),this.k.setXYZW(l*2+h,h?c.w:-c.w,c.a,c.k,c.w),this.m.setX(l*2+h,c.m)}this.m.needsUpdate=!0,this.pos.needsUpdate=this.k.needsUpdate=!0}if(this.line.visible=r,this.p=this.p.filter(a=>(a.age+=n)<a.life),this.cloud.visible=this.p.length>0,this.p.length){r=!0;for(let a=0;a<vo;a++){let o=this.p[a];if(!o){this.b.setXYZW(a,0,0,1,0),this.a.setXYZW(a,0,0,0,0);continue}let l=Math.exp(-n*1.05),c=o.age/o.life;o.vx=o.vx*l+Math.sin(e*.8+o.k*9+o.y*.4)*n*.55,o.vy=o.vy*l+.62*n,o.vz*=l,o.x+=o.vx*n,o.y+=o.vy*n,o.z+=o.vz*n,o.r+=o.w*n,this.a.setXYZW(a,o.x,o.y,o.z,o.size+o.grow*(1-Math.exp(-o.age*.9))),this.b.setXYZW(a,o.r,o.dens*Math.min(1,c*9)*(1-c)**1.15,c,o.k)}this.a.needsUpdate=this.b.needsUpdate=!0}return r}clear(){this.path.length=0,this.p.length=0,this.line.visible=this.cloud.visible=!1}};var g_=[{id:"bg",kind:"bg",fx:"none",src:"bg"},{id:"arch",kind:"frame",fx:"silver",src:"arch",at:{k:.00465,x:2.75,y:5.59}},{id:"art",kind:"art",fx:"auto",src:"queen",plateSrc:"queen-fx",at:{k:.0033,x:2.96,y:5.945}},{id:"sign",kind:"sign",fx:"silver",src:"sign"}],ph=async i=>{let t=new Image;t.src=i,await t.decode();let e=on(t.naturalWidth,t.naturalHeight);return e.getContext("2d").drawImage(t,0,0),e};function x_(i){let e=Math.round(100*i.height/i.width),n=on(100,e),s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,100,e);let r=s.getImageData(0,0,100,e).data,a=100,o=0,l=e,c=0;for(let h=3;h<r.length;h+=4)if(r[h]>24){let f=(h-3)/4%100,u=(h-3)/4/100|0;a=Math.min(a,f),o=Math.max(o,f),l=Math.min(l,u),c=Math.max(c,u)}return[a/100,l/e,(o+1)/100,(c+1)/e]}async function Ff(i){return wf(await ph(i("logo"))),Promise.all(g_.map(async t=>{let[e,n]=await Promise.all([ph(i(t.src)),t.plateSrc?ph(i(t.plateSrc)):null]);return{...t,img:e,plate:n,box:x_(e),kx:1,on:!0}}))}function Of(i,t){let e=p=>({...p,k:Math.max(zt/p.img.height,le/p.img.width),x:le/2,y:zt/2}),n=p=>i.find(m=>m.kind===p),s=n("sign"),r=s.img.width,a=s.img.height,[o,l,c,h]=s.box,f=t.warnB?[4.3,2.7,2.05]:[4.8,4,4],u=Math.min(f[0]/((c-o)*r),f[1]/((h-l)*a));return{front:[e(n("bg")),{...n("frame"),...n("frame").at},{...n("art"),...n("art").at}],back:[e(n("bg")),{...s,k:u,x:le/2-((o+c)/2-.5)*r*u,y:f[2]-((l+h)/2-.5)*a*u}]}}var ms={film:"gloss",amt:.42,base:"#0c2247",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"silver",liner:"silver",tape:"silver"},Bf={brand:"FROZEN QUEEN",kana:"\u30D5\u30ED\u30FC\u30BA\u30F3\u30FB\u30AF\u30A4\u30FC\u30F3",from:"BROWN DUST II",maker:"BROWN DUST II TOBACCO",tar:8,nic:.7,count:20,jan:"2000213",brandFx:"silver"},zf=[["#0c2247","\u591C\u84DD"],["#1d4f8f","\u51B0\u84DD"],["#2b1f55","\u7D2B"],["#0d0d11","\u9ED1"],["#a9cdec","\u6D45\u84DD"],["#f2f4f7","\u767D"]];var kf=()=>null,Pe=null,Wi=null,Hf=i=>kf=i,Mo=()=>{let i=kf();return Pe=i?.ctx||null,i&&Wi?.context!==Pe&&(Wi=Pe.createGain(),Wi.gain.value=.55,Wi.connect(i.out)),Pe?.state==="running"},yo=null,Vf=()=>{if(!yo){yo=Pe.createBuffer(1,Pe.sampleRate*2,Pe.sampleRate);let t=yo.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}let i=Pe.createBufferSource();return i.buffer=yo,i.loop=!0,i};function nn(i,t,e,n,s,r,a=0){if(!Mo())return;let o=Pe.currentTime+i,l=Vf(),c=Pe.createBiquadFilter(),h=Pe.createGain();if(c.type="bandpass",c.Q.value=s,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(n,o+t),h.gain.setValueAtTime(0,o),a)for(let f=0;f<t*a;f++)h.gain.linearRampToValueAtTime(r*(.15+Math.random()**3),o+f/a);else h.gain.linearRampToValueAtTime(r,o+.008);h.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(c).connect(h).connect(Wi),l.start(o,Math.random()),l.stop(o+t+.02)}function gs(i,t,e,n=.05){if(!Mo())return;let s=Pe.currentTime+i,r=Pe.createOscillator(),a=Pe.createGain();r.type="triangle",r.frequency.setValueAtTime(t,s),r.frequency.exponentialRampToValueAtTime(t*.45,s+n),a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+n),r.connect(a).connect(Wi),r.start(s),r.stop(s+n)}function mh(i,t,e,n){if(!Mo())return;let s=Pe.currentTime+i;for(let[r,a,o]of t){let l=Pe.createOscillator(),c=Pe.createGain();l.frequency.value=r*(1+(Math.random()-.5)*.008),c.gain.setValueAtTime(0,s),c.gain.linearRampToValueAtTime(e*a,s+.0015),c.gain.exponentialRampToValueAtTime(1e-4,s+n*o),l.connect(c).connect(Wi),l.start(s),l.stop(s+n*o+.02)}}function kr(i){if(!Mo())return{set(){},stop(){}};let t=Vf(),e=Pe.createBiquadFilter(),n=Pe.createGain();n.gain.value=0;let s=0,r=0;return i==="flame"?(e.type="lowpass",e.frequency.value=420):i==="in"?(e.type="bandpass",e.frequency.value=900,e.Q.value=.8):(e.type="lowpass",e.frequency.value=900),t.connect(e).connect(n).connect(Wi),t.start(0,Math.random()),i==="flame"&&(s=setInterval(()=>n.gain.setTargetAtTime(r*(.55+Math.random()*.75),Pe.currentTime,.05),90)),i==="in"&&(s=setInterval(()=>{if(r>.02)for(let a=0;a<1+Math.random()*4;a++)nn(Math.random()*.08,.005+Math.random()*.012,2600+Math.random()*4800,1800,2.5,.1+.5*r*Math.random())},70)),{set(a,o){r=a,i!=="flame"&&n.gain.setTargetAtTime(a,Pe.currentTime,.12),o&&e.frequency.setTargetAtTime(o,Pe.currentTime,.2)},stop(){clearInterval(s),n.gain.setTargetAtTime(0,Pe.currentTime,.12),t.stop(Pe.currentTime+.9)}}}var ln={tape(){nn(0,.75,3200,6200,1.2,.5,90)},film(){nn(0,.5,5200,3400,.8,.6,60)},open(){nn(0,.07,1400,700,1,.5),gs(.01,520,.5)},close(){nn(0,.05,1800,900,1,.7),gs(0,360,.8,.07)},clink(){nn(0,.012,5200,3200,.8,1),mh(0,[[2480,.5,.9],[3890,.42,.7],[5630,.3,.5],[8120,.2,.32]],.5,.34),mh(.075,[[3120,.4,.5],[6240,.25,.3]],.3,.16),gs(0,900,.25,.03)},clack(){nn(0,.02,3e3,1400,.7,1.1),mh(0,[[1720,.6,.6],[2950,.4,.45],[4480,.25,.3]],.6,.2),gs(0,300,1,.07)},flint(){nn(0,.115,2600,6800,.7,1.1,260),nn(.02,.07,900,1500,1.2,.4,200)},whoomp(){nn(0,.3,160,620,.6,1.5),nn(.02,.18,900,400,.5,.35)},catchFire(){nn(0,.5,5200,3e3,1,.5,120)},tap(){gs(0,700,.35,.03),gs(.15,640,.32,.03),nn(.24,.16,3600,2200,1,.1,80)},sizzle(){nn(0,.9,6800,2600,.8,.6,140),nn(0,.16,700,300,.8,.7)},foil(){nn(0,.55,4200,7400,.7,.8,110)},slide(){nn(0,.32,1500,2600,1.4,.3)},put(){nn(0,.25,2400,1300,1.4,.26),gs(.22,240,.25)}};var v_=(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},Ee=null,Hr=null,Vr=null,Gr=v_("sager.sound",!0);try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}var bo=()=>Vr=Ee?{t:Ee.currentTime,w:performance.now()}:null,Gf=()=>!!(Ee&&Vr&&performance.now()-Vr.w>400&&Ee.currentTime-Vr.t<.02);function Wf(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;try{Ee=new i({latencyHint:"interactive"})}catch{Ee=new i}let t=Ee.createDynamicsCompressor();return t.threshold.value=-16,t.knee.value=10,t.ratio.value=6,t.attack.value=.002,t.release.value=.22,Hr=Ee.createGain(),Hr.gain.value=.85,Hr.connect(t).connect(Ee.destination),bo(),Ee}function Xf(){let i=Ee;return Ee=Hr=null,i?.close?.().catch(()=>{}),Wf()}function qf(){if(Gr){if(Ee?.state==="running"){if(!Gf())return void bo();Xf()}if((!Ee||Ee.state==="closed")&&Wf(),!!Ee){Ee.resume().catch(()=>{});try{let i=Ee.createBufferSource();i.buffer=Ee.createBuffer(1,1,22050),i.connect(Ee.destination),i.start(0)}catch{}bo()}}}for(let i of["touchend","pointerup","click","keydown"])addEventListener(i,qf,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{Ee&&(document.hidden?(Ee.suspend().catch(()=>{}),Vr=null):Gr&&(Ee.resume().catch(()=>{}),bo(),setTimeout(()=>{!document.hidden&&Ee&&(Ee.state!=="running"||Gf())&&Xf()},700)))});var Yf=()=>Gr&&Ee?{ctx:Ee,out:Hr}:null,Zf=()=>Gr;function $f(i){Gr=i;try{localStorage.setItem("sager.sound",JSON.stringify(i))}catch{}i?qf():Ee?.suspend().catch(()=>{})}var xs=3.8,Fn=5.7,Xr=1.3,ei=3.52,gh=2*(xs+Xr),xh=Fn+.5,__=.24;function Wr(i,{inside:t=!1,capTop:e=!1,capBottom:n=!1,inset:s=0}={}){let r=new sr,a=t?-1:1,o=ih(xs,Xr,s,__,!1),l=null,c,h=(u,p)=>[(u+xs)/(gh*1.2),.25/xh];for(let[u,p,m]of i){let x=Math.sqrt(1-m*m),g=o.map(d=>r.v(d.x-d.nx*p,u,d.z-d.nz*p,d.nx*x*a,m*a,d.nz*x*a,d.u/gh,1-(Fn-u)/xh,d.nz,0,-d.nx));if(l)for(let d=0;d+1<g.length;d++)t?r.quad(l[d],g[d],g[d+1],l[d+1]):r.quad(l[d],l[d+1],g[d+1],g[d]);l=g,c=[u,p]}let f=(u,p)=>{let[m,x]=u,g=(p?1:-1)*a,d=o.map(w=>{let E=w.x-w.nx*x,A=w.z-w.nz*x,[R,b]=h(E,A);return r.v(E,m,A,0,g,0,R,b,1,0,0)}),[v,y]=h(0,0),_=r.v(0,m+(p?.03:0),0,0,g,0,v,y,1,0,0);for(let w=0;w+1<d.length;w++)g>0?r.tri(_,d[w],d[w+1]):r.tri(_,d[w+1],d[w])};return e&&f(c,!0),n&&f(i[0],!1),r.build()}async function Jf(i){let[t,[e,n],s,[r,a],[o,l]]=await Promise.all([ci("zip-c"),i.relief("zip-d"),ci("crown-c"),i.relief("crown-d"),i.relief("steel-d")]);return{map:t,normal:e,orm:n,crown:s,crownN:r,crownO:a,steelN:o,steelO:l}}function Kf(i,t){let e=new Ie,n=new Ie;n.position.y=-Fn/2,e.add(n);let s=new Ei({map:i.map,normalMap:i.normal,normalScale:new rt(1,1),roughness:1,metalness:1,roughnessMap:i.orm,clearcoat:1,clearcoatMap:i.orm,clearcoatRoughness:.03,envMap:t,envMapIntensity:.62}),r={normalMap:i.steelN,normalScale:new rt(.07,.07),roughnessMap:i.steelO,metalness:1,envMap:t,envMapIntensity:.62},a=new ke({...r,color:15133424,roughness:.95}),o=new ke({...r,color:12173514,roughness:1.3}),l=new ke({color:2827554,roughness:1}),c=4.8,h=D=>{let X=D.attributes.uv,V=D.type,Q=V==="ExtrudeGeometry"?[1,1]:V==="BoxGeometry"?[1.2,1.2]:V==="CylinderGeometry"?[.6,.5]:[gh,xh];if(!D.userData.cm){D.userData.cm=!0;for(let lt=0;lt<X.count;lt++)X.setXY(lt,X.getX(lt)*Q[0]/c,X.getY(lt)*Q[1]/c)}return D},f=(D,X,V=n,Q=0,lt=0,ct=0)=>{(X===a||X===o)&&h(D);let Vt=new Se(D,X);return Vt.position.set(Q,lt,ct),V.add(Vt),Vt},u=f(Wr([[0,.05,-.7],[.05,0,0],[ei-.02,0,0],[ei,.02,.7]],{capBottom:!0}),s);f(Wr([[1.5,0,0],[ei,0,0]],{inset:.06,inside:!0}),o);let p=new Ie,m=new Ie;p.position.set(-xs/2-.02,ei+.01,0),m.position.copy(p.position).negate(),p.add(m),n.add(p);let x=[0,1,2,3,4,5].map(D=>{let X=Math.PI/2*(D/5),V=.17;return[Fn-V+Math.sin(X)*V,V*(1-Math.cos(X)),Math.sin(X)]}),g=f(Wr([[ei+.02,.02,-.7],[ei+.04,0,0],...x],{capTop:!0}),s,m);f(Wr([[ei+.02,0,0],[Fn-.2,0,0],[Fn-.08,.1,.8]],{inset:.07,inside:!0,capTop:!0}),o,m);for(let D=0;D<5;D++){let X=f(new Kn(.075,.075,.19,14),a,D%2?p:n,D%2?0:-xs/2-.02,D%2?0:ei+.01,(D-2)*.2);X.rotation.x=Math.PI/2}f(Wr([[1.4,0,0],[ei+.1,0,0],[ei+.13,.04,.8]],{inset:.075,capTop:!0}),a);let d=ei+.13,v=new Ks;v.moveTo(-1.08,0),v.lineTo(-1.08,1.24),v.quadraticCurveTo(-1.08,1.38,-.94,1.38),v.lineTo(.62,1.38),v.quadraticCurveTo(.76,1.38,.76,1.24),v.lineTo(.76,.86),v.quadraticCurveTo(.8,.74,1,.74),v.lineTo(1.42,.74),v.quadraticCurveTo(1.56,.74,1.56,.58),v.lineTo(1.56,0);for(let[D,X]of[[.32,[-.68,-.16,.36]],[.7,[-.42,.1]],[1.08,[-.68,-.16,.36]]])for(let V of X){let Q=new Js;Q.absarc(V,D,.145,0,Math.PI*2),v.holes.push(Q)}let y=new Nr(v,{depth:.04,bevelEnabled:!1,curveSegments:14});for(let D of[.42,-.46])f(y,a,n,0,d,D);f(new wi(.04,1.24,.86),a,n,-1.06,d+.62,0),f(new wi(.04,.6,.86),a,n,.74,d+1.06,0);let _=new Ks;for(let D=0;D<=72;D++){let X=D/72*Math.PI*2,V=D%2?.35:.315;_[D?"lineTo":"moveTo"](Math.cos(X)*V,Math.sin(X)*V)}let w=f(new Nr(_,{depth:.46,bevelEnabled:!1}).translate(0,0,-.23),new ke({color:8226191,metalness:.9,roughness:.42,flatShading:!0}),n,1.13,d+.62,0),E=f(new Kn(.07,.07,.98,12),a,n,1.13,d+.62,0);E.rotation.x=Math.PI/2;let A=f(new wi(.5,.09,.5),o,n,-1.4,d+.2,0);A.rotation.z=-.5;let R=f(new Kn(.11,.13,.95,12),l,n,-.16,d+.47,0),b=new _n(2.72,2.72*i.crown.aspect),M=D=>new Ei({map:i.crown,alphaTest:.5,metalness:1,roughness:.3,side:Ze,...D}),I=M({color:5923954});for(let D=0;D<5;D++)f(b,D<4?I:M({normalMap:i.crownN,normalScale:new rt(.6,.6),roughness:1,roughnessMap:i.crownO,clearcoat:1,clearcoatMap:i.crownO,envMap:t,envMapIntensity:.66}),m,0,Fn-1.18,Xr/2+.012+D*.016);let k=new Map;e.traverse(D=>{D.material?.envMap&&k.set(D.material,D.material.envMapIntensity)});let z=0,W=0,Z=0;return{group:e,body:u,lidOut:g,wheel:w,parts:[u,g,w],get open(){return W>.5},lit(D){for(let[X,V]of k)X.envMapIntensity=V*D},set(D){W=D,Z=D?6:-5},snap(D){W=z=D,Z=0,p.rotation.z=z*2.2},wick(D){return n.localToWorld(D.set(-.16,d+.95,0))},spark(D){return n.localToWorld(D.set(.72,d+.75,0))},step(D){let X=D/1e3;return Math.abs(W-z)+Math.abs(Z)<.002?(z=W,!1):(Z+=((W-z)*260-Z*15)*X,z+=Z*X,z<0&&(z=0,Z*=-.22),z>1&&(z=1,Z*=-.35),p.rotation.z=z*2.2,!0)}}}function Qf(){let i=new ze({transparent:!0,depthWrite:!1,toneMapped:!1,blending:us,blendSrc:fs,blendDst:Si,uniforms:{uT:{value:0},uOn:{value:0},uLean:{value:0},uPull:{value:0}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; uniform float uT, uOn, uLean, uPull;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float y = v.y, x = (v.x - .5) * 2.; float t = uT; float H = (.66 + .12 * n(vec2(t * 2.3, 1.)) + .04 * sin(t * 11.)) * uOn;
 float sway = (n(vec2(t * 1.1, y * 1.3)) - .5) * .55 * y + (n(vec2(t * 3.4 , y * 3. - t * 3.)) - .5) * .28 * y + uLean * y * y; x -= sway; x += (n(vec2(x * 3., y * 5. - t * 4.5)) - .5) * .16 * smoothstep(.1, .7, y);
 float q = clamp(y / max(H, .01), 0., 1.2); float w = .30 * pow(q + .02, .38) * pow(max(1. - q, 0.), .72) * 1.35 + .012; float d = abs(x) / max(w, .001); float body = smoothstep(1.08, .30, d) * step(q, 1.);
 vec3 col = mix(vec3(1., .36, .05), vec3(1., .74, .26), smoothstep(1., .35, d)); col = mix(col, vec3(1., .95, .74), smoothstep(.62, .0, d) * smoothstep(.12, .42, q) * smoothstep(1., .55, q));
 float a = body * (.30 + .70 * smoothstep(.06, .34, q)); vec3 blue = vec3(.10, .32, 1.) * exp(-q * 11.) * smoothstep(1.5, .3, abs(x) / .19) * 1.2; float halo = exp(-pow(length(vec2(x * 1.15, (y - H * .5) * 1.25)), 2.) * 7.) * .16;
 vec3 hue = mix(vec3(1., .20, .015), vec3(1., .47, .07), smoothstep(1., .45, d)); hue = mix(hue, vec3(1., .72, .28), smoothstep(.6, .05, d) * smoothstep(.10, .40, q)); float dark = smoothstep(.55, .0, d) * smoothstep(.30, .05, q); vec3 c = hue * a * a * (1.5 + 1.6 * smoothstep(.75, .1, d)) * (1. - dark * .7) + (vec3(.02, .10, .75) * exp(-q * 9.) * smoothstep(1.4, .4, abs(x) / .19) * .9 + vec3(1., .34, .08) * halo * .22) * uOn; gl_FragColor = vec4(c, clamp(a * a * .55 * (1. - dark * .6), 0., 1.)); }`}),t=new Se(new _n(3.4,4.6).translate(0,2.3,0),i);return t.renderOrder=8,t.visible=!1,t}var jf="float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }",Wn=8.4,ni=.374,td=5;function ed(i,t){let e={uB:{value:-Wn/2},uE:{value:-Wn/2-1},uG:{value:0},uL:{value:0},uT:{value:0}},n=new Ie,s=(u,p)=>(u.onBeforeCompile=m=>{Object.assign(m.uniforms,e),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL; varying float vY, vA; ${jf}`).replace("#include <begin_vertex>",p?`#include <begin_vertex>
 vA = atan(position.z, position.x); vY = uE + .12; transformed.xz *= .84 + .14 * sn(vec2(cos(vA) * 2. + 3., sin(vA) * 2. + 5.)); transformed.y *= .55 + .9 * sn(position.xz * 6.);`:`#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); float past = smoothstep(uB + .03, uB - .16, position.y) * uL; transformed.xz *= 1. - past * (.05 + .11 * sn(vec2(cos(vA) * 2.2 + sin(vA) * 1.7, position.y * 4.6))); transformed.x += past * pow(max(uB - position.y, 0.), 2.) * .05;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uG, uL, uT; varying float vY, vA; ${jf}`).replace("#include <map_fragment>",`#include <map_fragment>
 vec2 ap = vec2(cos(vA) * 1.6 + sin(vA) * .7, sin(vA) * 1.6); float line = uB + .09 * (sf(ap * 1.7 + 4.) - .5); ${p?"":"if (uL > .5 && vY < uE + .10 * sn(ap * 3.)) discard;"}
 float ash = uL * ${p?"1.":"step(vY, line)"}; float scorch = uL * smoothstep(line + .42, line, vY); vec2 gp = vec2(ap.x * 2.2 + ap.y * 1.3, vY * 5.);
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.27, .13, .045), scorch * scorch * .8); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.010, .008, .007), uL * smoothstep(line + .10, line + .02, vY));
 float cr = sf(gp * 2.6), fl = sf(vec2(vA * 3.2, vY * 15.) + sf(gp * 3.) * 2.), rib = smoothstep(.42, .60, fl); vec3 grey = mix(vec3(.055, .052, .055), mix(vec3(.30, .295, .30), vec3(.62, .61, .60), smoothstep(.35, .7, cr)), rib);
 diffuseColor.rgb = mix(diffuseColor.rgb, grey, ash);
 float band = ${p?"exp(-max(uB - uE, 0.) * 3.4)":"smoothstep(line - .55, line - .04, vY) * ash"}; float seam = 1. - rib; float lick = smoothstep(line - .13, line - .015, vY) * ash${p?" * 0.":""};
 float breathe = .8 + .2 * sn(vec2(uT * 1.3, vA * 2.)); float hot = uL * breathe * (band * (.10 + seam * 1.25 + clamp(uG - .5, 0., 1.) * .55) + lick * (.5 + .9 * sn(vec2(vA * 5., uT * .7))));
 vec3 glow = mix(vec3(1., .055, .004), vec3(1., .21, .025), clamp(uG, 0., 1.)); glow = mix(glow, vec3(1., .46, .10), smoothstep(.7, 1.25, uG) * seam);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, 1., max(ash, scorch));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor *= 1. - max(ash, scorch);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += glow * hot * (.55 + uG * 3.6);`)},u.customProgramCacheKey=()=>p?"tip":"rod",u),r=s(new ke({roughness:1,metalness:1})),a=s(new ke({roughness:1,color:16777215}),!0);a.map=new Va(new Uint8Array([255,255,255,255]),1,1),a.map.needsUpdate=!0;let o=new Se(new Kn(ni,ni,Wn,36,150,!0),r),l=new Se(new ja(ni*.95,28,12),a),c=new Se(new os(ni,28).rotateX(-Math.PI/2),t),h=new Se(new os(ni,28).rotateX(Math.PI/2),null);c.position.y=Wn/2,h.position.y=-Wn/2,n.add(o,l,c,h),n.visible=!1;let f={burnt:0,ash:0,lit:!1,heat:0};return{group:n,rod:o,S:f,dress(u){r.map=i.map,r.metalnessMap=r.roughnessMap=r.bumpMap=i.metalnessMap,r.bumpScale=i.bumpScale,r.needsUpdate=!0,h.material=u},update(u){e.uT.value=u,e.uL.value=f.lit||f.burnt>0?1:0,e.uB.value=-Wn/2+f.burnt,e.uE.value=e.uB.value-f.ash,e.uG.value=f.heat,l.visible=f.burnt>0,l.position.y=e.uE.value+.06,l.scale.y=.62,h.visible=!l.visible},end(u){return n.localToWorld(u.set(0,e.uE.value-.05,0))},coal(u){return n.localToWorld(u.set(0,e.uB.value-.1,0))},tipM:a}}var So=class{constructor(t){this.p=[];let e=this.N=60,n=new Be;this.a=new Xe(new Float32Array(e*6),3),this.c=new Xe(new Float32Array(e*6),3),n.setAttribute("position",this.a),n.setAttribute("color",this.c),this.o=new Xa(n,new Ir({vertexColors:!0,transparent:!0,blending:Ca,depthWrite:!1,toneMapped:!1})),this.o.frustumCulled=!1,this.o.renderOrder=9,t.add(this.o)}burst(t,e,n=1,s=-1){for(let r=0;r<e;r++)this.p.push({x:t.x,y:t.y,z:t.z,vx:(s*(2+Math.random()*7)+(Math.random()-.5)*5)*n,vy:(1.5+Math.random()*7)*n,vz:(Math.random()-.3)*7*n,age:0,life:.12+Math.random()*.34});for(;this.p.length>this.N;)this.p.shift()}step(t){let e=t/1e3;this.p=this.p.filter(n=>(n.age+=e)<n.life);for(let n=0;n<this.N;n++){let s=this.p[n],r=n*2;if(!s){this.a.setXYZ(r,0,0,-99),this.a.setXYZ(r+1,0,0,-99);continue}s.vy-=22*e;let a=s.x,o=s.y,l=s.z;s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let c=1-s.age/s.life;this.a.setXYZ(r,a-s.vx*.012,o-s.vy*.012,l),this.a.setXYZ(r+1,s.x,s.y,s.z),this.c.setXYZ(r,3*c,c,.05),this.c.setXYZ(r+1,9*c,5.5*c,2*c)}return this.a.needsUpdate=this.c.needsUpdate=!0,this.o.visible=this.p.length>0,this.o.visible}};var id="smokesager",qr=i=>new URL(i,location.href).href,wo=i=>(i/1048576).toFixed(1).replace(/\.0$/,"")+" MB",y_=async()=>(await(await fetch("files.json",{cache:"no-store"}).catch(()=>null)||await caches.match(qr("files.json"))).json()).files;async function nd(){let i=await y_(),t=await caches.open(id),e=new Set((await t.keys()).map(r=>r.url)),n=Object.entries(i),s=n.filter(([r])=>!e.has(qr(r)));return{all:n,miss:s,box:t,total:n.reduce((r,[,a])=>r+a,0)}}function sd(){let i=Ae("p","note",""),t=Ae("div","meter"),e=Ae("i"),n=Ae("div","off");t.append(e),t.hidden=!0,t.setAttribute("role","progressbar"),t.setAttribute("aria-label","\u4E0B\u8F7D\u8FDB\u5EA6");let s=async()=>{try{let o=await nd();i.textContent=o.miss.length?`\u4E00\u5171 ${wo(o.total)}`:`\u5DF2\u7ECF\u5B58\u597D\uFF0C${wo(o.total)}\uFF0C\u6CA1\u7F51\u4E5F\u80FD\u7528`,r.disabled=!o.miss.length}catch{i.textContent="\u73B0\u5728\u8FDE\u4E0D\u4E0A\u7F51"}},r=Rn("\u4E0B\u8F7D\u5230\u672C\u5730","download","",async()=>{r.disabled=!0;let o=0,l=0,c=0;try{await navigator.storage?.persist?.();let{miss:h,box:f,total:u}=await nd(),p=h.reduce((d,[,v])=>d+v,0)||u,m=h.slice();t.hidden=!1,e.style.width="0",await Promise.all(Array.from({length:4},async()=>{for(;m.length;){let[d,v]=m.shift();try{let y=await fetch(d);if(!y.ok)throw 0;await f.put(qr(d),y),c+=v}catch{o++}l++,e.style.width=(c/p*100).toFixed(1)+"%",i.textContent=`${wo(c)} / ${wo(p)}`}}));let x=await fetch("./");x.ok&&await f.put(qr("./"),x);let g=await fetch("files.json");g.ok&&await f.put(qr("files.json"),g)}catch{o++}t.hidden=!0,Bo(o?"\u6709\u51E0\u4E2A\u6CA1\u4E0B\u597D\uFF0C\u518D\u70B9\u4E00\u6B21\u8865\u4E0A":"\u5B58\u597D\u4E86"),s()}),a=Rn(null,"trash","",async()=>{await caches.delete(id),Bo("\u5220\u6389\u4E86"),s()});return a.setAttribute("aria-label","\u5220\u6389\u5B58\u5728\u672C\u5730\u7684"),n.append(r,a),self.caches?s():(r.disabled=a.disabled=!0,i.textContent="\u8FD9\u4E2A\u6D4F\u89C8\u5668\u5B58\u4E0D\u4E86"),Ii(n,i,t)}var Xi=i=>i[Math.random()*i.length|0],vh="ABCDEFGHJKLMNPQRSTUVWXYZ",Eo="0123456789",rd=()=>{let i=new Date;return i.setMonth(i.getMonth()+10,1),{code:Array.from({length:12},()=>Xi("23456789"+vh)).join(""),lot:Xi(vh)+Xi("123456789")+Xi(Eo)+Xi(vh)+Xi(Eo)+Xi(Eo)+Xi(Eo),best:i.getFullYear()+"."+String(i.getMonth()+1).padStart(2,"0")}},_h=i=>{let t;return()=>t||=i()},To=async(i,t)=>{let e=new FontFace(i,`url(${ch("fonts/"+t+".woff2")}) format("woff2")`,{weight:"100 900"});document.fonts.add(e),await e.load().catch(()=>{})},ad=_h(()=>Promise.all([To("Gothic","gothic"),To("Title","title"),To("Num","num"),To("Code","code")])),M_=()=>new Promise(requestAnimationFrame),Sn=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,Yr=i=>1-(1-i)**3,ii=(i,t,e)=>Math.max(t,Math.min(e,i)),Te=(i=0,t=0,e=0)=>new U(i,t,e),b_=Te(0,-1,0),cd=Te(0,1,0),Ao=(i,t,e=0)=>{t.normalize();let n=new pn().setFromUnitVectors(b_,t).multiply(new pn().setFromAxisAngle(cd,e));return{p:i.clone().addScaledVector(t,-Wn/2),q:n}},On=-zt/2,si=Te(-1.75,On,-.9),od=Ao(Te(-1.2,3.75,-.2),Te(-.86,.34,-.36),1.5),lr=Ao(Te(-1.7,1.55,-1),Te(-.54,.8,-.26),1.2),ld=Ao(Te(-.3,.7,-2.4),Te(-.05,.3,-.95),1.2),S_=.24;async function hd(i){let{calm:t,host:e,bar:n,count:s,lighterB:r,setB:a}=i,o=()=>performance.now()/1e3;Hf(Yf);let l=i.load()||{},c={...ms,...rd(),...l.cfg,...Bf},h=()=>["base","warnF","warnB","nf","nb"].every(P=>c[P]===ms[P]),f=()=>c.tip===ms.tip&&c.ring===ms.ring&&c.base===ms.base,u=new Ha({antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),p=u.domElement,m=Df(u),x=Lf(u,m),g=Uf(u,m),d=new $s,v=new dn(26,1,4,140),y=_h(async()=>{let[P]=await Promise.all([Ff(hh),ad()]);return P}),[_,w,E,A]=await Promise.all([fh(u,m,x),Nf(u,d,m,g.stone),x.slopes("film-d"),h()?Promise.all([ci("sheet-c",{aniso:8}),x.planes("sheet-f")]):y().then(()=>null)]);e.append(p);let R=w.world,b=new Ie,M=new Ie,I=new Ie,k=new Ie,z=xo.y-On;d.environment=_.texture,d.add(k),R.add(b),b.add(M),M.add(I),M.position.y=-zt/2,w.U.uKey.value.y=z;let W=new js(16774116,0,0,2),Z=new js(16751170,0,0,1.6),D=new js(16734752,0,2.6,1.8);W.position.copy(xo),R.add(W,Z,D);let X=(P,N,et=M)=>{let st=new Se(P,N);return et.add(st),st},V=(P,N={})=>new ke({color:P,roughness:.82,vertexColors:!0,...N}),Q=Rf(),lt=Q.userData.u,ct=V(16777215),Vt=new ke({color:2763306,roughness:.9}),te=V(16777215),J=.035,ut=.006,Dt=P=>(N,et)=>ii(1-(zt-et-P)*.16,.28,1),gt=P=>Or(P.z)-ut,kt=P=>Or(P.z)+ut,Qt=X(jn({y0:()=>0,y1:gt,capBottom:!0}),Q);X(jn({inset:J,y0:()=>J,y1:gt,inside:!0,shade:Dt(.8)}),ct,I),X(lo({a:0,b:J,y:gt}),Vt);let Wt=new Ie,re=new Ie;Wt.position.set(0,Or(-xe/2),-xe/2),re.position.copy(Wt.position).negate(),Wt.add(re),M.add(Wt);let nt=new Ie;re.add(nt);let ht=X(jn({y0:kt,y1:()=>zt,capTop:!0}),Q,re);X(jn({inset:J,y0:kt,y1:()=>zt-J,inside:!0,capTop:!0,shade:(P,N)=>1-.12*(N-Or(P.z))}),ct,nt),X(lo({a:0,b:J,y:kt,up:!1}),Vt,re);let L={fine:!0,skip:xf};X(jn({inset:.045,y0:()=>3,y1:co,...L}),te,I),X(jn({inset:.075,y0:()=>3,y1:co,inside:!0,shade:Dt(.4),...L}),ct,I),X(lo({a:.045,b:.075,y:co,...L}),Vt,I);let Ft=P=>{P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_maps>",ne.normal_fragment_maps.replace("mapN.xy *= normalScale;",`mapN.xy *= normalScale; { vec2 q = vNormalMapUv * vec2(${rr.toFixed(2)}, ${ar.toFixed(2)}) / .085; vec2 a = vec2(q.x + q.y, q.x - q.y) * 3.14159, g = cos(a) * pow(abs(sin(a)), vec2(5.)) * sign(sin(a)); float far = clamp(1.3 - length(fwidth(a)) * .45, 0., 1.); mapN.xy += vec2(g.x + g.y, g.x - g.y) * .34 * far; }`))},at=new ke({color:16185595,metalness:1,roughness:1,normalScale:new rt(1.25,1.25),envMapIntensity:2,side:Ze,vertexColors:!0}),Et=at.clone();Et.transparent=Et.forceSinglePass=!0,at.onBeforeCompile=Et.onBeforeCompile=Ft,X(jn({inset:.085,y0:()=>.05,y1:sh,fine:!0,shade:Dt(.5)}),at,I);let pt=X(jn({inset:.085,y0:sh,y1:()=>zt-.3,fine:!0,capTop:!0}),Et,I),Yt=Cf(E),Ct=zt-2.03,C=(P,N)=>X(jn({inset:-.014,fine:!0,rows:N,...P}),Yt()),S=C({y0:()=>Ct-.05,y1:()=>zt+.014,capTop:!0},12),G=C({y0:()=>-.014,y1:()=>Ct-.05,capBottom:!0},26),j=new ke({color:15330802,metalness:.7,roughness:.18,transparent:!0,opacity:.88,side:Ze,forceSinglePass:!0}),it=X(vf(Ct,.13,-.02),j),K=X(new _n(2.4,.13,24,1),j);K.visible=!1,S.renderOrder=G.renderOrder=3,it.renderOrder=K.renderOrder=4;let _t=new ke({roughness:1,metalness:1,bumpScale:1.4}),yt=new ke({roughness:1,color:14605526,normalScale:new rt(.32,.32)}),It=new ke({roughness:1}),ae=new Kn(ni,ni,Wn,40,1),ot=[],Pt=new Kn(ni,ni,5,40,1).translate(0,(Wn-5)/2,0);{let P=Pt.attributes.uv;for(let N=0;N<82;N++)P.setY(N,1-(1-P.getY(N))*(5/Wn))}[7,6,7].forEach((P,N)=>{for(let et=0;et<P;et++){let st=X(Pt,[_t,yt,It],I);st.home=Te((et-(P-1)/2)*ni*2.006,.06+Wn/2,(1-N)*.652),st.position.copy(st.home),st.rotation.y=N*1.7+et*2.1,st.homeQ=st.quaternion.clone(),ot.push(st)}}),Qt.renderOrder=ht.renderOrder=-1;let xt=null,Gt=Qf(),ft=ed(_t,yt),ce=new So(R),qt=new _o(R,g.cloud);R.add(Gt,ft.group);let se=new Ie,O=new Ei({color:3107764,roughness:.06,metalness:.55,clearcoat:1,clearcoatRoughness:.03,side:Ze,flatShading:!0});X(new Ka([[0,0],[1.9,0],[2.05,.08],[2.55,.95],[2.62,1],[2.62,1.06],[2.56,1.1],[2.3,1.1],[2.22,1.04],[1.86,.34],[1.7,.22],[0,.22]].map(([P,N])=>new rt(P,N)),20).toNonIndexed(),O,se);{let P=on(256,256),N=P.getContext("2d");N.scale(256/3.4,256/3.4),N.strokeStyle=N.fillStyle="#e8eef6",N.lineWidth=.05,po(N,1.7,1.7,.85,!0);let et=X(new os(1.7,48).rotateX(-Math.PI/2),new ke({map:ti(P,{up:!1}),transparent:!0,metalness:.9,roughness:.25}),se);et.position.y=.235}se.visible=!1,se.position.copy(si),R.add(se);let St=new ke({color:10197142,roughness:1}),$=Array.from({length:7},(P,N)=>{let et=new Qa(1,1),st=et.attributes.position;for(let mt=0;mt<st.count;mt++){let Bt=.75+.5*Math.abs(Math.sin(st.getX(mt)*7+st.getY(mt)*5+st.getZ(mt)*9+N));st.setXYZ(mt,st.getX(mt)*Bt,st.getY(mt)*Bt,st.getZ(mt)*Bt)}et.computeVertexNormals();let At=X(et,St,R);return At.visible=!1,At.v=Te(),At}),tt=(P,N)=>{P[N]?.dispose(),P[N]=null};async function Mt(){if(h()){if(!lt.uPlate.value||Q.custom){let[P,N]=A&&!Q.map?A:await Promise.all([ci("sheet-c",{aniso:8}),x.planes("sheet-f")]);tt(Q,"map"),lt.uPlate.value?.dispose(),Q.map=P,lt.uPlate.value=N,Q.custom=!1,u.initTexture(P)}ad().then(()=>{if(Q.custom)return;let P=new zr(160,"bottom");P.draw(c,{front:[],back:[]});let N=ti(P.color);u.copyTextureToTexture(N,Q.map,null,new rt(Ai.bottom.x*160,Ai.bottom.y*160)),N.dispose(),P.close(),vt()})}else{let P=await y(),N=new zr(160);N.draw(c,Of(P,c));let et=ti(N.color),st=x.merge(N.foil,N.relief);u.initTexture(et),N.close(),tt(Q,"map"),lt.uPlate.value?.dispose(),Q.map=et,lt.uPlate.value=st,Q.custom=!0}Q.needsUpdate=!0,lt.uFilm.value=mo.findIndex(P=>P[0]===c.film),lt.uAmt.value=c.amt*1.5,vt()}async function wt(){if(f()){if(!_t.map||_t.custom){let[et,st]=await Promise.all([ci("cig-c"),x.mask("cig-f")]);tt(_t,"map"),tt(_t,"metalnessMap"),_t.map=et,_t.metalnessMap=st,_t.custom=!1}}else{let et=await y(),st=Af(c,{lattice:et[1].img,sign:et[3]});tt(_t,"map"),tt(_t,"metalnessMap"),_t.map=ti(st.color),_t.metalnessMap=x.cigmask(st.foil),_t.custom=!0}_t.roughnessMap=_t.bumpMap=_t.metalnessMap,_t.needsUpdate=!0,ft.dress(It);let P=c.liner==="gold",N=(et,st,At,mt,Bt=!0)=>{let ee=ti(Tf(c,st,At,mt),{srgb:Bt,up:!1});return ee.repeat.set(et*1.4,et),ee};tt(at,"map"),tt(te,"map"),tt(te,"metalnessMap"),at.map=Et.map=N(9,P?"#f0c878":"#f3f6fa",P?"#c99a45":"#b4bfcd",.5),te.map=N(11,c.base,"#e6eef8",.9),te.metalnessMap=te.roughnessMap=N(11,"#00c800","#0038ff",1,!1),at.needsUpdate=Et.needsUpdate=te.needsUpdate=!0,j.color.set({gold:15781240,silver:15330802,red:13115436}[c.tape]),vt()}let jt=_h(async()=>{let[P,N,[et,st],[At],[mt],Bt,ee]=await Promise.all([fh(u,m,x,"env-m"),Jf(x),x.relief("foil-d"),x.relief("board-d"),x.relief("board-d"),ci("inside-c"),x.mask("inside-f"),wt()]);At.repeat.set(rr/3.41,ar/3.41),mt.repeat.set(.26,.26);for(let Xt of[at,Et])Object.assign(Xt,{normalMap:et,roughnessMap:st,envMap:P.texture,envMapIntensity:.75});Object.assign(ct,{map:Bt,metalnessMap:ee,roughnessMap:ee,roughness:1,metalness:1,normalMap:At,normalScale:new rt(.5,.5)}),Object.assign(te,{roughness:1,metalness:1,normalMap:At,normalScale:new rt(.3,.3)}),yt.map=ti(lh("filter"),{up:!1}),yt.normalMap=mt,It.map=ti(lh("leaf"),{up:!1});for(let Xt of[ct,te,yt,It])Xt.needsUpdate=!0;xt=Kf(N,P.texture),xt.group.visible=!1,R.add(xt.group);for(let Xt of[N.map,N.crown,Bt,_t.map])await M_(),u.initTexture(Xt);u.setRenderTarget(w.full);let Rt=u.compileAsync(d,v);u.setRenderTarget(null),await Rt,Ut=!0,Me(),vt()}),oe={yaw:-.42,pitch:.13,zoom:1},Ht={...oe},Zt={yaw:0,pitch:0},Re={h:0,w:0,x:0,y:0},sn={t:0,b:0},_e="pack",Oe=l.stage||0,De=0,Ke=0,wn=0,Ue=null,$t=!1,Xn=!1,Bn=0,qi=0,En=!1,qn=0,vs=0,hi=0,T=0,F={w:1,h:1},q=Math.min(2,devicePixelRatio||1),Y=q,B=0,dt=0,Tt=0,Lt=0,Ut=!1,Jt=new Set,H={lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,puff:0,inS:null,outS:null,flameS:null,flame:0,flameGo:0,shown:!1,mouth:0,spit:0,off:Te(),offGo:Te(),tilt:0,spin:{x:0,y:0}},vt=()=>{!Bn&&!En&&(clearTimeout(dt),qi=0,Bn=requestAnimationFrame(zn))},Nt=(P,N,et,st=0)=>new Promise(At=>{Jt.add({t:-st,ms:t?Math.min(P,120):P,fn:N,done:()=>{et?.(),At()}}),vt()}),fe=P=>Nt(P,()=>{}),ye=()=>{let P=Math.cos(oe.pitch);return _e==="smoke"?H.lit||H.shown?{h:17.2,w:9.4,x:0,y:2.5}:{h:13.4,w:8.6,x:.3,y:2}:_e==="lighter"?xt.open?{h:11.2,w:9,x:-.7,y:(On+Fn/2)*P+1.1}:{h:8.6,w:6.4,x:0,y:(On+Fn/2)*P}:Ue?{h:11.4,w:6.7,x:0,y:.35}:{h:zt*(1.24+De*.2),w:7.2,x:0,y:De*.55+T*.5}},Qe=new pn,pe=Te(1,0,0),Ot=(P,N)=>{Ue.quaternion.premultiply(Qe.setFromAxisAngle(cd,P)).premultiply(Qe.setFromAxisAngle(pe,N))};function zn(P){if(Bn=0,En)return;let N=Math.min(40,qi?P-qi:16),et=N/1e3;qi=P;let st=!1;for(let Rt of[...Jt])Rt.t+=N,Rt.t>=0&&Rt.fn(Math.min(1,Rt.t/Rt.ms)),Rt.t>=Rt.ms&&(Jt.delete(Rt),Rt.done()),st=!0;if(Ue&&!$t){let Rt=H.spin;if(!Xn&&Math.abs(Rt.x)+Math.abs(Rt.y)>2e-5){Ot(Rt.x*N,Rt.y*N);let Xt=.9955**N;Rt.x*=Xt,Rt.y*=Xt,st=!0}}else if(!Xn&&_e!=="smoke"){Ht.yaw+=Zt.yaw*N,Ht.pitch+=Zt.pitch*N;let Rt=.994**N;Zt.yaw*=Rt,Zt.pitch*=Rt}Ht.pitch=ii(Ht.pitch,-1.25,1.42);let At=1-Math.exp(-N/(Xn?28:95));for(let Rt in oe){let Xt=Ht[Rt]-oe[Rt];Math.abs(Xt)>4e-4?(oe[Rt]+=Xt*At,st=!0):oe[Rt]=Ht[Rt]}let mt=(Ke-De)*22e-5*N;wn=(wn+mt*N*.62)*.985**N,Math.abs(Ke-De)+Math.abs(wn)>8e-4?(De+=wn*N*.09,De<0&&(De=0,wn=0),De>1.06&&(wn*=-.3),st=!0):(De=Ke,wn=0),Wt.rotation.x=-De*2.15,Vt.color.setScalar(.16+.8*Math.min(1,De*6)),I.visible=nt.visible=De>.002||Ke>.5;{let Rt=Ue?1:0;Math.abs(Rt-Lt)>.002?(Lt+=(Rt-Lt)*(1-Math.exp(-N/240)),st=!0):Lt=Rt}let Bt=ye(),ee=Re.h?1-Math.exp(-N/260):1;for(let Rt in Re){let Xt=Bt[Rt]-Re[Rt];Math.abs(Xt)>.002?(Re[Rt]+=Xt*ee,st=!0):Re[Rt]=Bt[Rt]}Math.abs(vs-qn)>.002?(qn+=(vs-qn)*(1-Math.exp(-N/320)),st=!0):qn=vs,xt?.group.visible&&xt.step(N)&&(st=!0),ai(N,et)&&(st=!0),Tt++,ri(_e!=="smoke"||$t||Tt%3===0),(st||Xn)&&(Bn=requestAnimationFrame(zn)),i.beat?.(P),B=N>34?B+1:Math.max(0,B-2),B>70&&Y===q&&q>1.5&&(Y=q*.8,B=0,ge()),!Bn&&Y<q?dt=setTimeout(()=>{Bn||En||(w.size(F.w,F.h,q),ri(),w.size_=!0)},160):Bn&&w.size_&&(w.size_=!1,w.size(F.w,F.h,Y))}let Kt=Te(),rn=Te(),Ri=new pn,Ne=P=>R.worldToLocal(P);function ri(P=!0){d.environmentIntensity=.92-qn*.52,xt&&xt.lit(1-qn*.3),W.intensity=232*(1-qn*.72),w.U.uDim.value=1-qn*.62,w.back.material.uniforms.uDim.value=1-qn*.5,b.visible=hi<.995,b.position.set(-15*hi-1.2*Lt,T,-2*hi-9*Lt),b.rotation.y=oe.yaw,_e==="lighter"&&xt.group.rotation.set(0,oe.yaw,0);let N=w.U.uFoot.value,et=w.U.uTurn.value,st=(Xt,qe,He,Ye,ve,Ve,mn,$r,Oo)=>{N[Xt].set(He,Ye,qe?ve:0,Ve),et[Xt].set(Math.cos(mn),Math.sin(mn),$r,Oo)},At=xt?.group;st(0,b.visible,b.position.x,b.position.z,le/2,xe/2,oe.yaw,.09,T),At&&st(1,At.visible,At.position.x,At.position.z,xs/2,Xr/2,At.rotation.y,.24,Math.max(0,At.position.y-Fn/2-On)),st(2,se.visible,se.position.x,se.position.z,1.95,1.95,0,1.95,Math.max(0,se.position.y-On)),w.U.uTall.value.set(zt,xt?.open?3.6:Fn,1.1);let mt=Math.max(80,F.h-sn.t-sn.b),Bt=Math.max(Re.h*F.h/mt,Re.w*F.h/F.w)/(_e==="smoke"?1:oe.zoom),ee=Bt/(2*Math.tan(v.fov*Math.PI/360)),Rt=(sn.t-sn.b)/2*Bt/F.h;H.cm=Bt/F.h,v.position.set(Re.x,Re.y+Rt,ee+1),v.lookAt(Re.x,Re.y+Rt,0),v.updateMatrixWorld(),Gt.visible&&Gt.quaternion.copy(Ri.setFromRotationMatrix(R.matrixWorld).invert()).multiply(v.quaternion),w.last.uniforms.uT.value=o(),qt.u.uGlow.value=H.lit?ft.S.heat:H.flame*.5,w.U.uFire.value.set(Z.position.x,Z.position.y-On,Z.position.z,H.flame*5),w.U.uEmber.value.set(D.position.x,D.position.y-On,D.position.z,H.lit?ft.S.heat*.5:0),w.render(v,oe.pitch,On,{mirror:P,hide:[k,qt.line,qt.cloud]})}let ge=()=>{let P=e.clientWidth,N=e.clientHeight;if(!P||!N||En)return;F={w:P,h:N};let et=e.getBoundingClientRect();sn.t=Math.max(0,i.top.getBoundingClientRect().bottom-et.top),sn.b=Math.max(0,et.bottom-n.getBoundingClientRect().top)+6,w.size(P,N,Y),v.aspect=P/N,v.updateProjectionMatrix(),vt()},Tn=new ResizeObserver(ge);Tn.observe(e),Tn.observe(n);let yn=()=>Math.random()-.5,cn=(P,N,et=.5,st=.22)=>{for(let At=0;At<N;At++)qt.puff(P.x+yn()*.2,P.y+yn()*.1,P.z+yn()*.2,yn()*.8,1.1+Math.random()*.9,0,et*(.7+Math.random()*.6),et*3.2,1.6+Math.random()*1.1,st)};function ai(P,N){let et=!1,st=o();if(H.flame+=(H.flameGo-H.flame)*(1-Math.exp(-P/(H.flameGo?90:45))),H.flameGo||H.flame>.01){et=!0,Gt.visible=!0,Ne(xt.wick(Kt)),Gt.position.copy(Kt),Gt.position.y-=.42;let mt=Gt.material.uniforms;mt.uT.value=st,mt.uOn.value=H.flame,Z.position.set(Kt.x,Kt.y+1.1,Kt.z+.7),Z.intensity=H.flame*(15+2.6*Math.sin(st*13)+1.9*Math.sin(st*29))}else Gt.visible=!1,Z.intensity=0;ce.step(P)&&(et=!0);let At=ft.S;if(ft.group.visible){let mt=H.lit&&H.hold&&H.breath<1&&!H.out&&!H.wait;if(H.lit){et=!0,At.heat+=((mt?1.15:.2+.05*Math.sin(st*1.7))-At.heat)*(1-Math.exp(-P/(mt?330:700)));let Bt=(.0075+.115*Math.max(0,At.heat-.25))*N;if(At.burnt+=Bt,At.ash+=Bt*.96,At.ash>2.5&&kn(!1),mt)H.breath+=N/3.6,H.inS||=kr("in"),H.inS.set(.1+H.breath*.06,900+H.breath*700);else if(H.inS){H.inS.set(0);let ee=H.inS;H.inS=null,setTimeout(()=>ee.stop(),400)}!mt&&H.breath>.04&&!H.out&&!H.wait&&(H.wait=.45),At.burnt>=td&&!$t&&Sh(!0)}if(H.d+=((mt?1:0)-H.d)*(1-Math.exp(-P/(mt?380:520))),H.lit&&!$t){let Bt=ft.group;Bt.position.lerpVectors(lr.p,ld.p,H.d),Bt.position.y+=Math.sin(st*.9)*.05,Bt.position.x+=Math.sin(st*.53)*.04,Bt.quaternion.slerpQuaternions(lr.q,ld.q,H.d);let ee=1-Math.exp(-P/(Xn?70:380)),Rt=H.off.x;H.off.lerp(H.offGo,ee),Bt.position.add(H.off),H.tilt+=(ii((H.off.x-Rt)/Math.max(N,.004)*-.028,-.5,.5)-H.tilt)*(1-Math.exp(-P/140)),Bt.quaternion.premultiply(Qe.setFromAxisAngle(wd,H.tilt))}ft.update(st),ft.group.updateMatrixWorld(!0),Ne(ft.coal(rn)),D.position.set(rn.x,rn.y+.2,rn.z+.6),D.intensity=H.lit?At.heat*3.4:0,H.shown&&(Ne(ft.end(Kt)),Kt.lerp(rn,.55),qt.trail(st,Kt,H.lit?(1-H.d*.7)*(.86+.14*Math.sin(st*2.3)):0))}else D.intensity=0;if(H.wait&&(et=!0,H.wait-=N,H.wait<=0&&(H.wait=0,H.out=H.len=.7+H.breath*2.1,H.load=H.breath,H.mouth=Math.random()-.5,H.outS=kr("out"))),H.out){et=!0,H.out=Math.max(0,H.out-N);let mt=H.out/H.len,Bt=.25+.75*Math.sin(Math.min(1,mt*1.15)*Math.PI)**.6;for(H.outS.set(.16*Bt*(.4+H.load),500+500*Bt),H.spit+=N*(6+5*H.load);H.spit>1;)H.spit--,qt.puff(.55+H.mouth*.5+yn()*.25,-3.1+yn()*.2,5.4+yn()*.5,(-.5+H.mouth*1.6+yn()*3.2)*Bt,(5.2+Math.random()*3.4)*Bt,(-5-Math.random()*3)*Bt,1.5,5.6+Math.random()*3.6,4+Math.random()*2.2,(.24+.24*H.load)*Bt);if(!H.out){H.breath=0,H.outS.set(0);let ee=H.outS;H.outS=null,setTimeout(()=>ee.stop(),500)}}qt.step(P,st)&&(et=!0);for(let mt of $)mt.visible&&(et=!0,mt.v.y-=26*N,mt.position.addScaledVector(mt.v,N),mt.rotation.x+=N*5,mt.rotation.z+=N*3,mt.position.y<On+.32&&mt.v.y<0&&(mt.v.set(0,0,0),mt.position.y=On+.3,mt.rotation.x-=N*5,mt.rotation.z-=N*3));return et}function kn(P){let N=ft.S,et=N.ash;if(!(et<.06)){Ne(ft.end(Kt));for(let[st,At]of $.entries()){At.visible=!0,At.scale.setScalar(ii(.08+et*.08,.08,.26)*(.6+Math.random()*.6)),Ne(ft.coal(At.position)).lerp(Kt,st/$.length);let mt=Math.sqrt(2*Math.max(1,At.position.y-On)/26);At.v.set((si.x+(Math.random()-.5)*1.6-At.position.x)/mt,P?1.2:0,(si.z+(Math.random()-.5)*1.4-At.position.z)/mt)}N.ash=.04}}let hn=()=>i.save({cfg:Object.fromEntries([...Object.keys(ms),"code","lot","best"].map(P=>[P,c[P]])),stage:Oe,gone:ot.filter(P=>P.gone).length});function Io(P){Oe=P,S.visible=G.visible=it.visible=P<1,pt.visible=P<3,Ke=De=P>=2&&Ut?1:0,wn=0,it.geometry.setDrawRange(0,1/0),T=0;for(let N of[S,G,pt])N.position.set(0,0,0),N.rotation.set(0,0,0),N.scale.set(1,1,1),N.material.uniforms?(N.material.uniforms.uCr.value=0,N.material.uniforms.uFade.value=1):N.material.opacity=1;Me(),vt()}async function pd(){$t=!0,Me(),ln.tape();let P=Fr(-.02,.09,!0),N=it.geometry.index.count,et=K.geometry.attributes.position,st=P[P.length-1].u,At=P[0].u,mt=Ht.yaw;K.visible=!0,await Nt(1150,Rt=>{let Xt=Sn(Rt),qe=At+(st-At)*Xt,He=P.findIndex(Ve=>Ve.u>=qe);He<1&&(He=1);let Ye=P[He];Ht.yaw=mt+Math.sin(Rt*Math.PI)*.7,it.geometry.setDrawRange(Math.floor(N/6*Xt)*6,1/0);let ve=.4+2*Math.min(1,Rt*2);for(let Ve=0;Ve<=24;Ve++){let mn=Ve/24*ve,$r=mn*.55,Oo=Ye.x+Ye.nx*mn*.9+Ye.nz*Math.sin($r)*.45,Cd=Ye.z+Ye.nz*mn*.9-Ye.nx*Math.sin($r)*.45,Id=Ct+Math.sin(mn*1.6+Rt*9)*.09*mn;for(let Ah of[0,1])et.setXYZ(Ve+Ah*25,Oo,Id+(Ah?-.065:.065),Cd)}et.needsUpdate=!0,K.geometry.computeVertexNormals()}),K.visible=it.visible=!1,ln.film();let Bt=S.material.uniforms,ee=G.material.uniforms;await Promise.all([Nt(520,Rt=>{T=Sn(Rt)*2.4}),Nt(1e3,Rt=>{let Xt=Yr(Rt);S.position.set(Xt*1.4,Xt*3.6-Rt*Rt*1.2,Xt*1.5),S.rotation.z=-Xt*.5,Bt.uCr.value=Math.min(1,Rt*1.5),Bt.uFade.value=1-ii((Rt-.55)/.45,0,1)}),Nt(1150,Rt=>{let Xt=Rt*Rt*(3-2*Rt);G.position.set(Xt*.5,-Math.min(Xt*5,2.4),Xt*3.4),G.rotation.x=Xt*.5,G.scale.y=1-Xt*.45,ee.uCr.value=Math.min(1,Rt*1.25),ee.uFade.value=1-ii((Rt-.6)/.4,0,1)},null,320),Nt(300,()=>{},()=>ln.film(),200)]),S.visible=G.visible=!1,Oe=1,Nt(420,Rt=>{T=2.4*(1-Sn(Rt))},()=>{T=0,ln.put()}),$t=!1,Me(),hn()}async function Po(P){P&&!Ut&&($t=!0,Me(),await jt(),$t=!1),Ke=P?1:0,wn=P?.6:-.6,P?ln.open():ln.close(),P&&(Oe=Math.max(2,Oe),Ht.pitch=ii(Ht.pitch,.42,.7),Ht.yaw=Math.round(Ht.yaw/(2*Math.PI))*2*Math.PI-.42,Zt.yaw=Zt.pitch=0),Me(),hn(),vt()}async function md(){$t=!0,Me(),ln.foil(),await Nt(640,P=>{let N=Yr(P);pt.rotation.set(N*1.25,0,-N*.25),pt.position.set(N*.8,N*.9+Math.sin(N*2.2)*1.5,N*3.2),pt.material.opacity=1-Math.max(0,P-.45)/.55}),pt.visible=!1,Oe=3,$t=!1,Me(),hn()}let Lo={p:Te(.1,.25,6),q:new pn().setFromEuler(new Vn(.12,Math.PI/2,-.56,"ZXY"))},gd=()=>M.getWorldQuaternion(new pn),xd=(P,N)=>{let et=P.home.clone();return et.y+=N,M.localToWorld(et)};async function yh(P){$t=!0,Me(),P.geometry=ae,ln.slide(),await Nt(420,At=>{P.position.y=P.home.y+Sn(At)*8.5}),k.attach(P);let N=P.position.clone(),et=P.quaternion.clone(),st=N.clone().lerp(Lo.p,.5);st.y+=1.4,st.z+=1.5,await Nt(480,At=>{let mt=Sn(At),Bt=1-mt;P.position.set(0,0,0).addScaledVector(N,Bt*Bt).addScaledVector(st,2*Bt*mt).addScaledVector(Lo.p,mt*mt),P.quaternion.slerpQuaternions(et,Lo.q,mt)}),Ue=P,H.spin.x=.0016,H.spin.y=0,Ht.zoom=1,P.gone=!0,Ci(.4),$t=!1,Me(),hn()}async function Mh(){let P=Ue;Ue=null,$t=!0,Ht.zoom=1,Ci(0),Me(),await Nt(200,()=>{});let N=P.position.clone(),et=P.quaternion.clone();await Nt(460,st=>{let At=Sn(st);P.position.lerpVectors(N,xd(P,8.5),At),P.quaternion.slerpQuaternions(et,gd().multiply(P.homeQ),At)}),I.attach(P),P.quaternion.copy(P.homeQ),ln.put(),await Nt(300,st=>{P.position.copy(P.home),P.position.y+=(1-Sn(st))*8.5}),P.position.copy(P.home),P.geometry=Pt,P.gone=!1,$t=!1,Me(),hn()}function Do(){Ue=null;for(let P of ot)I.attach(P),P.position.copy(P.home),P.quaternion.copy(P.homeQ),P.geometry=Pt,P.visible=!0,P.gone=!1;Object.assign(c,rd()),Ht.pitch=.13,Ht.yaw=-.42,Ht.zoom=1,Ci(0),Mt(),Io(0),hn()}let Ci=P=>{vs=P};function vd(P=1){ln.flint();let N=xt.wheel.rotation.z;Nt(130,et=>{xt.wheel.rotation.z=N+et*1.9}),xt.group.updateMatrixWorld(!0),ce.burst(Ne(xt.spark(Kt)),24,P),cn(Kt,1,.3,.16)}let Uo=async()=>{vd(),await fe(150),!(En||!xt.open)&&(ln.whoomp(),H.flameGo=1,H.flameS?.stop(),H.flameS=kr("flame"),H.flameS.set(.16),vt())},No=()=>{H.flameGo=0,H.flameS?.stop(),H.flameS=null},_s=P=>{xt.set(P?1:0),P?ln.clink():Nt(110,()=>{},()=>{No(),ln.clack()}),Me(),vt()},bh=(P,N,et,st=0,At=0)=>Nt(et,mt=>{let Bt=Yr(mt);xt.group.position.lerpVectors(P,N,Bt),xt.group.rotation.set(.05,-.12,st+(At-st)*Bt)});async function _d(P){if($t)return;$t=!0,Me(),await jt(),P?(Ue&&($t=!1,await Mh(),$t=!0),_e="lighter",xt.group.visible=!0,xt.snap(0),Ht.yaw=oe.yaw=-.42,Ht.pitch=oe.pitch=.12,Ht.zoom=1,Zt.yaw=Zt.pitch=0,Ci(.55)):(xt.open&&(_s(!1),await fe(260)),Ht.yaw=-.42,Ht.pitch=.13,Ci(0)),Me();let N=hi;await Nt(620,et=>{let st=Sn(et);hi=P?N+(1-N)*st:1-st,xt.group.position.set(P?13*(1-st):13*st,On+Fn/2,0)}),P||(xt.group.visible=!1,_e="pack",Ke&&(Ht.pitch=.42)),$t=!1,Me()}async function yd(){$t=!0,_e="smoke",Me("light"),Ci(.7);let P=Ue;Ue=null,P.visible=!1;let N=ft.group;N.visible=!0,P.updateWorldMatrix(!0,!1),R.matrixWorld.clone().invert().multiply(P.matrixWorld).decompose(N.position,N.quaternion,Kt),Ht.pitch=S_,Zt.yaw=Zt.pitch=0;for(let mt of $)mt.visible=!1;Object.assign(ft.S,{burnt:0,ash:0,lit:!1,heat:0}),Object.assign(H,{lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,shown:!1,tilt:0}),H.off.set(0,0,0),H.offGo.set(0,0,0),Ht.zoom=1,qt.clear();let et=N.position.clone(),st=N.quaternion.clone(),At=Te(-1.02,-.2,-1.5);Nt(620,mt=>{hi=Sn(mt)}),Nt(760,mt=>{let Bt=Sn(mt);N.position.lerpVectors(et,od.p,Bt),N.quaternion.slerpQuaternions(st,od.q,Bt)}),xt.group.visible=!0,xt.snap(0),xt.group.position.set(9,-1.5,0),await bh(Te(9,-1.5,0),At,820,-.35,0),!En&&(_s(!0),await fe(330),$t=!1,Me("strike"))}async function Md(){if($t=!0,Me("light"),await Uo(),await fe(420),En)return;let P=ft.S,N=Gt.material.uniforms;ln.catchFire(),P.lit=!0;let et=kr("in");et.set(.12,1e3),await Nt(1700,ee=>{P.heat=.35+.95*Math.sin(Math.min(1,ee*1.3)*Math.PI*.5)*(.85+.15*Math.sin(ee*19)),P.burnt=.26*Yr(ee),P.ash=P.burnt*.7,N.uLean.value=-.1+.32*Math.sin(ee*Math.PI),Math.random()<.16&&(Ne(ft.end(Kt)),cn(Kt,1,.34,.2))}),et.set(0),et.stop(),N.uLean.value=0,H.shown=!0,Ci(1);let st=ft.group;if(_s(!1),await fe(200),En)return;se.visible=!0;let At=xt.group.position.clone();bh(At,Te(10,-2,1),700,0,-.4).then(()=>xt.group.visible=!1),Nt(900,ee=>{se.position.lerpVectors(Te(si.x-11,si.y,si.z),si,Yr(ee))});let mt=st.position.clone(),Bt=st.quaternion.clone();await Nt(900,ee=>{let Rt=Sn(ee);st.position.lerpVectors(mt,lr.p,Rt),st.quaternion.slerpQuaternions(Bt,lr.q,Rt)}),H.lit=!0,H.breath=.55,$t=!1,Me()}async function bd(){if($t)return;$t=!0,H.hold=!1,H.offGo.set(0,0,0),H.off.set(0,0,0);let P=ft.group,N=P.position.clone(),et=P.quaternion.clone(),st=Te(0,0,1),At=new pn,mt=lr.p.clone().add(Te(-.05,-1.5,0));ln.tap(),await Nt(150,ee=>P.position.lerpVectors(N,mt,ee));let Bt=!1;await Nt(330,ee=>{let Rt=Math.sin(ee*Math.PI*4)*(1-ee)*.075;P.quaternion.copy(et).premultiply(At.setFromAxisAngle(st,Rt)),ee>.2&&!Bt&&(Bt=!0,kn(!0))}),await Nt(200,ee=>P.position.lerpVectors(mt,lr.p,Sn(ee))),$t=!1,Me()}async function Sh(P){$t=!0,H.hold=!1,H.breath=0,Me("stub");let N=ft.group,et=ft.S,st=N.position.clone(),At=N.quaternion.clone(),mt=Ao(Te(si.x+.2,si.y+.42,si.z+.1),Te(-.45,-.82,-.34),1.2),Bt=Te(0,1,0).applyQuaternion(mt.q).multiplyScalar(-(et.burnt-et.ash)),ee=mt.p.clone().add(Bt),Rt=ee.clone().add(Te(.5,1.6,0));await Nt(560,ve=>{let Ve=Sn(ve);N.position.lerpVectors(st,Rt,Ve),N.quaternion.slerpQuaternions(At,mt.q,Ve)}),et.ash>.1&&kn(!0),await Nt(200,ve=>N.position.lerpVectors(Rt,ee,ve*ve)),ln.sizzle(),Ne(ft.end(Kt));let Xt=Kt.clone();cn(Xt,5,.42,.3),H.lit=!1;let qe=et.heat,He=et.burnt;if(await Nt(620,ve=>{et.heat=qe*(1-ve),et.burnt=He+.14*ve,N.position.copy(ee).add(Kt.set(Math.sin(ve*17)*.09,-.1*ve,0))}),et.heat=0,await fe(P?1300:900),En)return;Ci(0);let Ye=N.position.clone();await Nt(620,ve=>{let Ve=Sn(ve);hi=1-Ve,se.position.x=si.x-11*Ve,N.position.x=Ye.x-11*Ve;for(let mn of $)mn.position.x-=.4*Ve}),N.visible=se.visible=!1;for(let ve of $)ve.visible=!1;H.shown=!1,qt.clear(),_e="pack",Ht.pitch=.42,$t=!1,Me(),hn()}let An=(P,N,et="")=>Rn(P,null,et,N);function Sd(){let P=An("\u6309\u4F4F\u5438",null,"primary main");P.addEventListener("pointerdown",N=>{N.preventDefault();try{P.setPointerCapture(N.pointerId)}catch{}Yi(!0)});for(let N of["pointerup","pointercancel","lostpointercapture"])P.addEventListener(N,()=>Yi(!1));return P.addEventListener("keydown",N=>{(N.key===" "||N.key==="Enter")&&!N.repeat&&Yi(!0)}),P.addEventListener("keyup",()=>Yi(!1)),P.addEventListener("contextmenu",N=>N.preventDefault()),P}let Yi=P=>{P&&($t||!H.lit)||(H.hold=P,vt())};function Fo(){if($t)return;if(Oe===0)return pd();if(Oe===1||Ke<.5)return Po(!0);if(Oe===2)return md();let P=ot.find(N=>!N.gone);P?yh(P):Do()}function Me(P){let N=ot.filter(mt=>!mt.gone).length,et="primary main",st;_e==="lighter"?st=xt.open?[An("\u5408\u4E0A",()=>_s(!1)),An(H.flameGo?"\u7184\u706B":"\u6253\u706B",()=>{H.flameGo?(No(),Me(),vt()):Uo().then(()=>Me())},et)]:[An("\u5F00\u76D6",()=>_s(!0),et)]:_e==="smoke"?st=P==="strike"?[An("\u6253\u706B",()=>{$t||Md()},et)]:P==="light"||!H.lit?[An(P==="stub"?"\u6390\u706D":"\u70B9\u70DF",null,et)]:[An("\u5F39\u7070",bd),Sd(),An("\u6390\u706D",()=>{$t||Sh()})]:Ue?st=[An("\u653E\u56DE",()=>{$t||Mh()}),An("\u70B9\u70DF",()=>{$t||yd()},et)]:st=[Ke>.5&&An("\u5408\u4E0A",()=>{$t||Po(!1)}),An(Oe===0?"\u62C6\u5851\u5C01":Ke<.5?"\u5F00\u76D6":Oe===2?"\u6495\u9521\u7EB8":N?"\u6765\u4E00\u6839":"\u6362\u4E00\u5305",Fo,et),Oe>0&&N>0&&An("\u6362\u4E00\u5305",()=>{$t||Do()})],n.replaceChildren(...st.filter(Boolean));let At=$t&&!(_e==="smoke"&&H.lit);for(let mt of n.children)mt.disabled=At;s.textContent=Oe===3&&_e==="pack"&&!Ue?N:"",r.hidden=a.hidden=_e==="smoke",r.disabled=$t,a.disabled=$t,a.hidden||=!!Ue,r.classList.toggle("on",_e==="lighter"),a.hidden||=_e==="lighter"}r.onclick=()=>_d(_e!=="lighter");let wd=Te(0,0,1),wh=new no,ui=new Map,Fe=null,ys=null,Eh=(P,N)=>{let et=p.getBoundingClientRect();return wh.setFromCamera(new rt((P.clientX-et.left)/et.width*2-1,1-(P.clientY-et.top)/et.height*2),v),wh.intersectObjects(N,!1)[0]};p.addEventListener("pointerdown",P=>{try{p.setPointerCapture(P.pointerId)}catch{}if(ui.set(P.pointerId,P),ui.size===2&&_e!=="smoke"){let[N,et]=[...ui.values()];Fe=null,ys={d:Math.hypot(N.clientX-et.clientX,N.clientY-et.clientY),zoom:Ht.zoom};return}if(Fe={lx:P.clientX,ly:P.clientY,x:P.clientX,y:P.clientY,t:performance.now(),moved:0},Xn=!0,Zt.yaw=Zt.pitch=H.spin.x=H.spin.y=0,_e==="smoke"){let N=Fe;N.o=H.off.clone(),N.timer=setTimeout(()=>{Fe===N&&N.moved<10&&Yi(!0)},170)}vt()}),p.addEventListener("pointermove",P=>{if(!ui.has(P.pointerId))return;if(ui.set(P.pointerId,P),ys&&ui.size===2){let[mt,Bt]=[...ui.values()];return Ht.zoom=ii(ys.zoom*Math.hypot(mt.clientX-Bt.clientX,mt.clientY-Bt.clientY)/ys.d,.7,Ue?5:4),vt()}if(!Fe)return;let N=P.clientX-Fe.lx,et=P.clientY-Fe.ly,st=performance.now(),At=Math.max(8,st-(Fe.pt||Fe.t));if(Fe.moved+=Math.abs(N)+Math.abs(et),Fe.lx=P.clientX,Fe.ly=P.clientY,Fe.pt=st,_e==="smoke"){if(H.hold||Fe.moved<10||$t)return;H.offGo.set(ii(Fe.o.x+(P.clientX-Fe.x)*H.cm,-3.2,4.2),ii(Fe.o.y-(P.clientY-Fe.y)*H.cm,-2.2,6.5),0);return}if(Ue){if($t)return;let mt=.0115/Math.sqrt(oe.zoom);Ot(N*mt,et*mt),H.spin.x=H.spin.x*.6+N*mt/At*.4,H.spin.y=H.spin.y*.6+et*mt/At*.4;return}Ht.yaw+=N*.0095,Ht.pitch+=et*.0075,Zt.yaw=Zt.yaw*.6+N*.0095/At*.4,Zt.pitch=Zt.pitch*.6+et*.0075/At*.4});let Th=P=>{if(ui.delete(P.pointerId),ys){ui.size<2&&(ys=Fe=null,Xn=!1);return}if(!Fe)return;let N=Fe;if(Fe=null,Xn=!1,_e==="smoke")return clearTimeout(N.timer),H.offGo.set(0,0,0),Yi(!1);performance.now()-(N.pt||0)>80&&(Zt.yaw=Zt.pitch=H.spin.x=H.spin.y=0),N.moved<8&&performance.now()-N.t<500&&P.type==="pointerup"&&Ed(P),vt()};p.addEventListener("pointerup",Th),p.addEventListener("pointercancel",Th),p.addEventListener("wheel",P=>{P.preventDefault(),Ht.zoom=ii(Ht.zoom*Math.exp(-P.deltaY*.0012),.7,Ue?5:4),vt()},{passive:!1});function Ed(P){if($t||Ue)return;if(_e==="lighter"){let et=Eh(P,xt.parts);return et?et.object===xt.wheel&&xt.open&&!H.flameGo?Uo().then(()=>Me()):_s(!xt.open):void 0}let N=Eh(P,[Qt,ht,...I.visible?ot.filter(et=>!et.gone):[]]);if(N){if(Oe<3||Ke<.5)return Fo();ot.includes(N.object)?yh(N.object):Po(!1)}}function Td(){let P=Xt=>qe=>{c[Xt]=qe,wt(),hn()},N=(Xt,qe)=>Ch(qe,()=>c[Xt],P(Xt)),et=Xt=>{Ht.yaw=Xt-.2,Ht.pitch=0,Zt.yaw=Zt.pitch=0,vt()},st=Ae("div","chips");for(let[Xt,qe]of mo){let He=Rn(qe,null,"chip"+(c.film===Xt?" on":""),()=>{c.film=Xt;for(let ve of st.children)ve.classList.toggle("on",ve===He);mt(),lt.uFilm.value=mo.findIndex(ve=>ve[0]===Xt);let Ye=Ht.yaw;t||Nt(900,ve=>{Ht.yaw=Ye+Math.sin(ve*Math.PI*2)*.3*(1-ve)},()=>{Ht.yaw=Ye}),vt(),hn()});st.append(He)}let At=Object.assign(Ae("input","range no-drag"),{type:"range",min:0,max:1,step:.01,value:c.amt});At.setAttribute("aria-label","\u8986\u819C\u5F3A\u5EA6");let mt=()=>At.hidden=c.film==="matte"||c.film==="gloss";mt(),At.oninput=()=>{c.amt=+At.value,lt.uAmt.value=c.amt*1.5,vt(),hn()};let Bt=Ae("div","cols");for(let[Xt,qe]of zf){let He=Ae("button",c.base===Xt?"on":"");He.type="button",He.style.background=Xt,He.setAttribute("aria-label",qe),He.onclick=()=>{c.base=Xt;for(let Ye of Bt.children)Ye.classList.toggle("on",Ye===He);Mt(),wt(),hn()},Bt.append(He)}let ee=(Xt,qe,He,Ye)=>{let ve=Rn("\u6362\u4E00\u53E5",null,"sm",mn=>{mn.preventDefault(),c[He]=(c[He]+1)%5,Mt(),et(Ye),hn()}),Ve=zo(Xt,()=>c[qe],mn=>{c[qe]=mn,ve.hidden=!mn,Mt(),et(Ye),hn()});return ve.hidden=!c[qe],Ve.insertBefore(ve,Ve.lastChild),Ve},Rt=[fi("\u8986\u819C",[Ii(st,At)]),fi("\u76D2\u8272",[Ii(Bt)]),fi("\u8B66\u793A\u6587",[ee("\u6B63\u9762","warnF","nf",0),ee("\u80CC\u9762","warnB","nb",Math.PI)]),fi("\u70DF\u5634",[Ii(N("tip",[["theme","\u4E3B\u9898"],["cork","\u8F6F\u6728"],["white","\u767D"],["black","\u9ED1"]]))]),fi("\u9521\u7EB8",[Ii(N("liner",[["silver","\u94F6"],["gold","\u91D1"]]))]),fi("\u62C6\u5C01\u5E26",[Ii(N("tape",[["silver","\u94F6"],["gold","\u91D1"],["red","\u7EA2"]]))]),fi("\u58F0\u97F3",[zo("\u97F3\u6548",Zf,$f)]),fi("\u79BB\u7EBF",[sd()])];Ih((Xt,qe)=>{Xt.append(...Rt),requestAnimationFrame(()=>{sn.b=qe.offsetHeight+8,vt()})},()=>ge())}a.onclick=()=>{$t||Td()},await Mt();let Ad=Math.min(20,l.gone||0);if(Oe===3)for(let P of ot.slice(0,Ad))P.gone=!0,P.visible=!1;Io(Oe),De=Ke=0,I.visible=nt.visible=!1,ge(),Re.h=0;{let P=ye();Object.assign(Re,P)}ri(),p.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>jt().then(()=>{Oe>=2&&!Ke&&!$t&&(Ke=1,wn=.6,Ht.pitch=.42,Me(),vt())}))),p.addEventListener("webglcontextlost",P=>{P.preventDefault(),En=!0,i.lost()});let Rd=()=>{if(Yi(!1),document.hidden){for(let P of["inS","outS"])H[P]?.stop(),H[P]=null;H.flameGo&&_e==="lighter"&&(No(),Me())}else vt()};return document.addEventListener("visibilitychange",Rd),addEventListener("pageshow",vt),{cfg:c,view:oe,goal:Ht,cg:H,live:ft,renderer:u,scene:d,set:w,cam:v,haze:qt,runs:Jt,rest:jt,draw:ri,wake:vt,setStage:Io,next:Fo,fresh:Do,get zip(){return xt},get mode(){return _e},get stage(){return Oe},get acting(){return $t},get ready(){return Ut},get held(){return Ue}}}var Zr=i=>document.querySelector(i),fd=Zr("#top"),ud="sager.pack",w_=matchMedia("(prefers-reduced-motion: reduce)").matches,Ro=Rn(null,"lighter","icon"),Co=Rn(null,"palette","icon");Ro.setAttribute("aria-label","\u6253\u706B\u673A");Co.setAttribute("aria-label","\u5916\u89C2");Ro.disabled=Co.disabled=!0;fd.append(Ro,Co);var dd={calm:w_,host:Zr("#stage"),bar:Zr("#bar"),top:fd,count:Zr("#count"),lighterB:Ro,setB:Co,load:()=>{try{return JSON.parse(localStorage.getItem(ud))}catch{return null}},save:i=>{try{localStorage.setItem(ud,JSON.stringify(i))}catch{}},lost:()=>{document.hidden?document.addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload()}};if(/[?&]fps/.test(location.search)){let i=document.createElement("div");i.id="fps",document.body.append(i);let t=[];dd.beat=e=>{for(t.push(e);e-t[0]>1e3;)t.shift();t.length>2&&(i.textContent=Math.round((t.length-1)*1e3/(e-t[0]))+" fps")}}hd(dd).then(i=>window.sager=i).catch(i=>{console.error(i);let t=Rn("\u6CA1\u8F7D\u5165\u6210\u529F\uFF0C\u70B9\u8FD9\u91CC\u91CD\u8BD5",null,"primary main",()=>location.reload());Zr("#bar").replaceChildren(t)});"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&addEventListener("load",()=>{let i=async()=>{let t=await caches.open("smokesager"),e=new Set((await t.keys()).map(n=>n.url));for(let{name:n}of performance.getEntriesByType("resource"))n.startsWith(location.origin)&&n.includes("?v=")&&!e.has(n)&&await t.add(n).catch(()=>{})};navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(()=>setTimeout(()=>i().catch(()=>{}),2500)).catch(()=>{})});
