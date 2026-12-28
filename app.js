/* three.js (MIT) https://threejs.org */
var H0=Object.defineProperty;var Cc=(i,t)=>{for(var e in t)H0(i,e,{get:t[e],enumerable:!0})};var Fe={"assets/sheet-c.webp":["0ee08bde",518696],"assets/sheet-f.webp":["8171773d",90102],"assets/env.webp":["3b97f376",42238],"assets/cave.webp":["f76df370",36596],"assets/film-d.webp":["9006158a",85354],"assets/arch.webp":["1d7723a4",248422],"assets/bg.webp":["4c482a6e",180396],"assets/board-d.webp":["7e1ef830",182112],"assets/cig-c.webp":["14a1323a",98332],"assets/cig-f.webp":["1068d319",48682],"assets/crown-c.webp":["4e9b023a",24076],"assets/crown-d.webp":["be44c629",76006],"assets/env-m.webp":["96fe1196",41778],"assets/foil-d.webp":["27ca79a6",67374],"assets/foley.wav":["ce1003c3",434092],"assets/inside-c.webp":["55adb3fb",73518],"assets/inside-f.webp":["6b1cc9ad",5628],"assets/kirby/cave.webp":["c93a7573",27956],"assets/kirby/cig-c.webp":["75f4d13f",52476],"assets/kirby/cig-f.webp":["2a475b93",22144],"assets/kirby/crowd.webp":["d369be2c",130264],"assets/kirby/env-m.webp":["1ecfff7a",41488],"assets/kirby/env.webp":["c8a19389",42418],"assets/kirby/face.webp":["abddd755",34030],"assets/kirby/inside-c.webp":["e92d80c6",74590],"assets/kirby/inside-f.webp":["46b8cd90",5846],"assets/kirby/logo-c.webp":["05e44ef9",68188],"assets/kirby/logo-fx.webp":["f9055eeb",9476],"assets/kirby/logo.webp":["2b80e7ee",19556],"assets/kirby/round.woff2":["f3289481",12920],"assets/kirby/sheet-c.webp":["7a5d51df",348846],"assets/kirby/sheet-f.webp":["d4bc045d",29216],"assets/kirby/zip-c.webp":["877d2af2",58010],"assets/kirby/zip-d.webp":["98fcb116",214672],"assets/logo.webp":["f6f183f7",24312],"assets/pack-kirby.webp":["6fdf5c38",57822],"assets/pack-queen.webp":["e46bb191",102410],"assets/pack-snake.webp":["47da5bbd",85706],"assets/queen-fx.webp":["8e21f2a9",111380],"assets/queen.webp":["09a4387d",582276],"assets/shade.webp":["b9f1ba2b",32512],"assets/shelf.webp":["99c5fce7",23886],"assets/sign.webp":["a3ef3b89",33298],"assets/snake/camo.webp":["e8055603",28992],"assets/snake/cave.webp":["e985fd8e",33436],"assets/snake/cig-c.webp":["22786d41",144060],"assets/snake/cig-f.webp":["4cc076b8",16856],"assets/snake/duo.webp":["229340d5",229568],"assets/snake/env-m.webp":["d41d71ff",38986],"assets/snake/env.webp":["a39333f1",39350],"assets/snake/face.webp":["483f6cf9",239060],"assets/snake/inside-c.webp":["9f83aa00",71888],"assets/snake/inside-f.webp":["5e6ba10e",6194],"assets/snake/logo-c.webp":["0c35a5e7",102300],"assets/snake/logo.webp":["a54d6c4a",25216],"assets/snake/sheet-c.webp":["227e391b",518902],"assets/snake/sheet-f.webp":["f4b8ea2f",38418],"assets/snake/slab.woff2":["483ed317",11356],"assets/snake/strokes.webp":["b1d55f3b",23852],"assets/snake/three.webp":["bcd77e7f",2192],"assets/snake/zip-c.webp":["01afb6e6",64092],"assets/snake/zip-d.webp":["7cc15572",237766],"assets/steel-d.webp":["e2309ffa",87232],"assets/zip-c.webp":["ad1fa5c6",239994],"assets/zip-d.webp":["248add51",789108],"fonts/code.woff2":["f7ef3d51",7828],"fonts/gothic.woff2":["ccaed14b",98672],"fonts/num.woff2":["d855ed6d",5760],"fonts/title.woff2":["3ca4c58a",23588],"app.css":["118dc42c",17871]};var Ie=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n},G0={shelf:'<path d="M2 10.6h20M2 21.6h20"/><g fill="currentColor" stroke="none"><rect x="3.2" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="9.7" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="16.2" y="2.2" width="4.6" height="6.4" rx=".9"/><rect x="3.2" y="13.2" width="4.6" height="6.4" rx=".9"/><rect x="9.7" y="13.2" width="4.6" height="6.4" rx=".9"/><rect x="16.2" y="13.2" width="4.6" height="6.4" rx=".9"/></g>',close:'<path d="M18 6 6 18M6 6l12 12"/>',lighter:'<path d="M5 11.5h11V20a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 20z"/><path d="M7.5 11.5v-3h6v3"/><path d="M10.5 2c2 1.9 1.6 4-.2 4S8.7 4 10.5 2z"/><path d="m16 11.5 4-4.5"/>',palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>'};function Pc(i){let t=document.createElement("template");return t.innerHTML=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${G0[i]}</svg>`,t.content.firstChild}function pi(i,t,e,n){let s=Ie("button","btn"+(e?" "+e:""));return s.type="button",t&&s.append(Pc(t)),i&&s.append(Ie("span",null,i)),n&&s.addEventListener("click",n),s}document.addEventListener("pointerdown",i=>{let t=i.target.closest?.("button");if(!t||t.disabled)return;t.classList.add("is-pressed"),navigator.vibrate?.(6);let e=performance.now(),n=()=>{setTimeout(()=>t.classList.remove("is-pressed"),Math.max(0,120-(performance.now()-e))),removeEventListener("pointerup",n),removeEventListener("pointercancel",n)};addEventListener("pointerup",n),addEventListener("pointercancel",n)});var rs=(i,t)=>{let e=Ie("div","set-sec"),n=Ie("div","set-group");return i&&e.append(Ie("h3","set-h",i)),n.append(...t.filter(Boolean)),e.append(n),e},ur=(...i)=>{let t=Ie("div","set-pad");return t.append(...i.filter(Boolean)),t},W0="switch"in HTMLInputElement.prototype,Ic=(i,t,e)=>{let n=Ie("label","set-row"),s=Object.assign(Ie("input","set-sw"+(W0?"":" fb")),{type:"checkbox",checked:!!t()});return s.setAttribute("switch",""),s.onchange=()=>e(s.checked),n.append(Ie("span","set-k",i),s),n},Jf=(i,t,e)=>{let n=Ie("div","seg");n.style.setProperty("--n",i.length);let s=()=>[...n.children].forEach((r,o)=>{let a=r.dataset.v===String(t());r.classList.toggle("on",a),r.setAttribute("aria-pressed",String(a)),a&&n.style.setProperty("--i",o)});for(let[r,o]of i){let a=pi(o,null,"",()=>(e(r),s()));a.dataset.v=String(r),n.append(a)}return s(),n},Ma=null;function jf(i,t){if(Ma)return;let e=Ie("div","sheet-wrap"),n=Ie("div","sheet"),s=Ie("div","sheet-head"),r=Ie("button","grab"),o=Ie("div","sheet-body");n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),r.type="button",r.setAttribute("aria-label","\u6536\u8D77");let a=()=>history.back();r.onclick=a,s.append(r,pi("\u5B8C\u6210",null,"sm done",a)),n.append(s,o),e.append(n),i(o,n),document.body.append(e),history.pushState({sheet:1},""),Ma=()=>{Ma=null,e.classList.remove("on"),e.style.pointerEvents="none",t?.(),setTimeout(()=>e.remove(),440)},e.addEventListener("click",f=>f.target===e&&a()),n.addEventListener("keydown",f=>f.key==="Escape"&&a()),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("on")));let l=0,c=0,h=0,d=!1,u=!1;n.addEventListener("touchstart",f=>{u=f.touches.length>1||!!f.target.closest(".no-drag")||!s.contains(f.target)&&o.scrollTop>0,l=f.touches[0].clientY,c=performance.now(),h=0,d=!1},{passive:!0}),n.addEventListener("touchmove",f=>{u||(h=f.touches[0].clientY-l,!d&&h>6&&(d=!0,n.style.transition="none"),d&&(f.cancelable&&f.preventDefault(),n.style.transform=`translate3d(0, ${Math.max(0,h)}px, 0)`))},{passive:!1}),n.addEventListener("touchend",()=>{d&&(n.style.transition=n.style.transform="",(h>90||h/(performance.now()-c)>.6)&&a())})}addEventListener("popstate",()=>Ma?.());var q0=0,Qf=1,X0=2;var dp=1,Y0=2,Vi=3,ps=0,Yn=1,He=2,Ci=0,Cr=1,el=2,td=3,ed=4,Ks=5,Hs=100,$0=101,Z0=102,K0=103,J0=104,j0=200,Js=201,Q0=202,tg=203,ph=204,Xi=205,eg=206,ng=207,ig=208,sg=209,rg=210,og=211,ag=212,lg=213,cg=214,mh=0,gh=1,xh=2,Dr=3,vh=4,yh=5,_h=6,Mh=7,pp=0,hg=1,ug=2,ds=0,fg=1,dg=2,pg=3,mg=4,gg=5,xg=6,vg=7;var mp=300,Ur=301,Nr=302,Oo=303,bh=304,Cl=306,hi=1e3,Ws=1001,Bo=1002,ii=1003,yg=1004;var ba=1005;var je=1006,Lc=1007;var vi=1008;var si=1009,gp=1010,xp=1011,zo=1012,Nu=1013,qs=1014,Ri=1015,Zi=1016,Fu=1017,Ou=1018,Fr=1020,vp=35902,yp=1021,_p=1022,kn=1023,Mp=1024,bp=1025,Pr=1026,Or=1027,Bu=1028,zu=1029,wp=1030,ku=1031;var Hu=1033,Ka=33776,Ja=33777,ja=33778,Qa=33779,wh=35840,Sh=35841,Eh=35842,Th=35843,Ah=36196,Rh=37492,Ch=37496,Ph=37808,Ih=37809,Lh=37810,Dh=37811,Uh=37812,Nh=37813,Fh=37814,Oh=37815,Bh=37816,zh=37817,kh=37818,Hh=37819,Vh=37820,Gh=37821,tl=36492,Wh=36494,qh=36495,Sp=36283,Xh=36284,Yh=36285,$h=36286;var nl=2300,Zh=2301,Dc=2302,nd=2400,id=2401,sd=2402;var _g=3200,Mg=3201;var Ep=0,bg=1,fs="",zn="srgb",qr="srgb-linear",Pl="linear",Oe="srgb";var fr=7680;var rd=519,wg=512,Sg=513,Eg=514,Tp=515,Tg=516,Ag=517,Rg=518,Cg=519,od=35044,Xr=35048;var ad="300 es",Wi=2e3,il=2001,ms=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uc=Math.PI/180,Kh=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function mn(i,t,e){return Math.max(t,Math.min(e,i))}function Pg(i,t){return(i%t+t)%t}function Nc(i,t,e){return(1-e)*i+e*t}function bo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],S=s[2],w=s[5],A=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*g+a*v+l*w,r[6]=o*p+a*_+l*A,r[1]=c*x+h*y+d*S,r[4]=c*g+h*v+d*w,r[7]=c*p+h*_+d*A,r[2]=u*x+f*y+m*S,r[5]=u*g+f*v+m*w,r[8]=u*p+f*_+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new ue;function Ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ig(){let i=sl("canvas");return i.style.display="block",i}var ld={};function Io(i){i in ld||(ld[i]=!0,console.warn(i))}function Lg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Dg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ug(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var we={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Oe&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Oe&&(i.r=Ir(i.r),i.g=Ir(i.g),i.b=Ir(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fs?Pl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cd=[.64,.33,.3,.6,.15,.06],hd=[.2126,.7152,.0722],ud=[.3127,.329],fd=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[qr]:{primaries:cd,whitePoint:ud,transfer:Pl,toXYZ:fd,fromXYZ:dd,luminanceCoefficients:hd,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:cd,whitePoint:ud,transfer:Oe,toXYZ:fd,fromXYZ:dd,luminanceCoefficients:hd,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}});var dr,Jh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{dr===void 0&&(dr=sl("canvas")),dr.width=t.width,dr.height=t.height;let n=dr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=dr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ng=0,rl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,_n=class i extends ms{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ws,s=Ws,r=je,o=vi,a=kn,l=si,c=i.DEFAULT_ANISOTROPY,h=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Yr(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hi:t.x=t.x-Math.floor(t.x);break;case Ws:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hi:t.y=t.y-Math.floor(t.y);break;case Ws:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=mp;_n.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,S=(p+1)/2,w=(h+u)/4,A=(d+x)/4,R=(m+g)/4;return v>_&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=A/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=R/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jh=class extends ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new rl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends jh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ol=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qh=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-a,p=l*u+c*f+h*m+d*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),w=Math.atan2(S,p*y);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}let _=a*y;if(l=l*g+u*_,c=c*g+f*_,h=h*g+m*_,d=d*g+x*_,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bc.copy(this).projectOnVector(t),this.sub(Bc)}reflect(t){return this.sub(Bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bc=new D,pd=new on,Yi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wo),Sa.subVectors(this.max,wo),pr.subVectors(t.a,wo),mr.subVectors(t.b,wo),gr.subVectors(t.c,wo),os.subVectors(mr,pr),as.subVectors(gr,mr),Us.subVectors(pr,gr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Us.z,Us.y,os.z,0,-os.x,as.z,0,-as.x,Us.z,0,-Us.x,-os.y,os.x,0,-as.y,as.x,0,-Us.y,Us.x,0];return!zc(e,pr,mr,gr,Sa)||(e=[1,0,0,0,1,0,0,0,1],!zc(e,pr,mr,gr,Sa))?!1:(Ea.crossVectors(os,as),e=[Ea.x,Ea.y,Ea.z],zc(e,pr,mr,gr,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Oi=[new D,new D,new D,new D,new D,new D,new D,new D],mi=new D,wa=new Yi,pr=new D,mr=new D,gr=new D,os=new D,as=new D,Us=new D,wo=new D,Sa=new D,Ea=new D,Ns=new D;function zc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Og=new Yi,So=new D,kc=new D,gs=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Og.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(kc)),this.expandByPoint(So.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new D,Hc=new D,Ta=new D,ls=new D,Vc=new D,Aa=new D,Gc=new D,ko=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hc.copy(t).add(e).multiplyScalar(.5),Ta.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(Hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ta),a=ls.dot(this.direction),l=-ls.dot(Ta),c=ls.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Hc).addScaledVector(Ta,u),f}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){Vc.subVectors(e,t),Aa.subVectors(n,t),Gc.crossVectors(Vc,Aa);let o=this.direction.dot(Gc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,t);let l=a*this.direction.dot(Aa.crossVectors(ls,Aa));if(l<0)return null;let c=a*this.direction.dot(Vc.cross(ls));if(c<0||l+c>o)return null;let h=-a*ls.dot(Gc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,x,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bg,t,zg)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),cs.crossVectors(n,ei),cs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),cs.crossVectors(n,ei)),cs.normalize(),Ra.crossVectors(ei,cs),s[0]=cs.x,s[4]=Ra.x,s[8]=ei.x,s[1]=cs.y,s[5]=Ra.y,s[9]=ei.y,s[2]=cs.z,s[6]=Ra.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],_=n[11],S=n[15],w=s[0],A=s[4],R=s[8],b=s[12],M=s[1],P=s[5],O=s[9],z=s[13],Y=s[2],K=s[6],q=s[10],nt=s[14],V=s[3],N=s[7],Z=s[11],$=s[15];return r[0]=o*w+a*M+l*Y+c*V,r[4]=o*A+a*P+l*K+c*N,r[8]=o*R+a*O+l*q+c*Z,r[12]=o*b+a*z+l*nt+c*$,r[1]=h*w+d*M+u*Y+f*V,r[5]=h*A+d*P+u*K+f*N,r[9]=h*R+d*O+u*q+f*Z,r[13]=h*b+d*z+u*nt+f*$,r[2]=m*w+x*M+g*Y+p*V,r[6]=m*A+x*P+g*K+p*N,r[10]=m*R+x*O+g*q+p*Z,r[14]=m*b+x*z+g*nt+p*$,r[3]=y*w+v*M+_*Y+S*V,r[7]=y*A+v*P+_*K+S*N,r[11]=y*R+v*O+_*q+S*Z,r[15]=y*b+v*z+_*nt+S*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+x*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+g*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=d*g*c-x*u*c+x*l*f-a*g*f-d*l*p+a*u*p,v=m*u*c-h*g*c-m*l*f+o*g*f+h*l*p-o*u*p,_=h*x*c-m*d*c+m*a*f-o*x*f-h*a*p+o*d*p,S=m*d*l-h*x*l-m*a*u+o*x*u+h*a*g-o*d*g,w=e*y+n*v+s*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=y*A,t[1]=(x*u*r-d*g*r-x*s*f+n*g*f+d*s*p-n*u*p)*A,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*A,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*A,t[4]=v*A,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*A,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*A,t[8]=_*A,t[9]=(m*d*r-h*x*r-m*n*f+e*x*f+h*n*p-e*d*p)*A,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*A,t[12]=S*A,t[13]=(h*x*s-m*d*s+m*n*u-e*x*u-h*n*g+e*d*g)*A,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*A,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,g=o*d,p=a*d,y=l*c,v=l*h,_=l*d,S=n.x,w=n.y,A=n.z;return s[0]=(1-(x+p))*S,s[1]=(f+_)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(u+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+v)*A,s[9]=(g-y)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gi.copy(this);let c=1/r,h=1/o,d=1/a;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,e.setFromRotationMatrix(gi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,m;if(a===Wi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===il)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h,m,x;if(a===Wi)m=(o+r)*d,x=-2*d;else if(a===il)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new D,gi=new me,Bg=new D(0,0,0),zg=new D(1,1,1),cs=new D,Ra=new D,ei=new D,md=new me,gd=new on,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kg=0,xd=new D,vr=new on,zi=new me,Ca=new D,Eo=new D,Hg=new D,Vg=new on,vd=new D(1,0,0),yd=new D(0,1,0),_d=new D(0,0,1),Md={type:"added"},Gg={type:"removed"},yr={type:"childadded",child:null},Wc={type:"childremoved",child:null},oi=class i extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Ln,n=new on,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ue}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(vd,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vd,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Eo,Ca,this.up):zi.lookAt(Ca,Eo,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(zi),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gg),Wc.child=t,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,t,Hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,Vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};oi.DEFAULT_UP=new D(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new D,ki=new D,qc=new D,Hi=new D,_r=new D,Mr=new D,bd=new D,Xc=new D,Yc=new D,$c=new D,Zc=new ve,Kc=new ve,Jc=new ve,Vs=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),ki.subVectors(n,e),qc.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(ki),l=xi.dot(qc),c=ki.dot(ki),h=ki.dot(qc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zc.setScalar(0),Kc.setScalar(0),Jc.setScalar(0),Zc.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,n),Jc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),ki.subVectors(t,e),xi.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),xi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),Mr.subVectors(r,n),Xc.subVectors(t,n);let l=_r.dot(Xc),c=Mr.dot(Xc);if(l<=0&&c<=0)return e.copy(n);Yc.subVectors(t,s);let h=_r.dot(Yc),d=Mr.dot(Yc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(_r,o);$c.subVectors(t,r);let f=_r.dot($c),m=Mr.dot($c);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Mr,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return bd.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(bd,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(_r,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Pg(t,1),e=mn(e,0,1),n=mn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jc(o,r,t+1/3),this.g=jc(o,r,t),this.b=jc(o,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=zn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zn){let n=Rp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zn){return we.fromWorkingColorSpace(Pn.copy(this),t),Math.round(mn(Pn.r*255,0,255))*65536+Math.round(mn(Pn.g*255,0,255))*256+Math.round(mn(Pn.b*255,0,255))}getHexString(t=zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=zn){we.fromWorkingColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==zn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(Pa);let n=Nc(hs.h,Pa.h,e),s=Nc(hs.s,Pa.s,e),r=Nc(hs.l,Pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new re;re.NAMES=Rp;var Wg=0,xs=class extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Yr(),this.name="",this.blending=Cr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=Xi,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ph&&(n.blendSrc=this.blendSrc),this.blendDst!==Xi&&(n.blendDst=this.blendDst),this.blendEquation!==Hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pi=class extends xs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new D,Ia=new ot,rn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),s=Xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),s=Xn(s,this.array),r=Xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==od&&(t.usage=this.usage),t}};var al=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ll=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},qg=0,ci=new me,Qc=new oi,br=new D,ni=new Yi,To=new Yi,pn=new D,Ae=class i extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ap(t)?ll:al)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(ni.min,To.min),ni.expandByPoint(pn),pn.addVectors(ni.max,To.max),ni.expandByPoint(pn)):(ni.expandByPoint(To.min),ni.expandByPoint(To.max))}ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(t,c),pn.add(br)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let c=new D,h=new D,d=new D,u=new ot,f=new ot,m=new ot,x=new D,g=new D;function p(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[R].add(x),a[b].add(x),a[M].add(x),l[R].add(g),l[b].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){let M=y[R],P=M.start,O=M.count;for(let z=P,Y=P+O;z<Y;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new D,_=new D,S=new D,w=new D;function A(R){S.fromBufferAttribute(s,R),w.copy(S);let b=a[R];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),_.crossVectors(w,b);let P=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,b=y.length;R<b;++R){let M=y[R],P=M.start,O=M.count;for(let z=P,Y=P+O;z<Y;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new rn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wd=new me,Fs=new ko,La=new gs,Sd=new D,Da=new D,Ua=new D,Na=new D,th=new D,Fa=new D,Ed=new D,Oa=new D,le=class extends oi{constructor(t=new Ae,e=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(th.fromBufferAttribute(d,t),o?Fa.addScaledVector(th,h):Fa.addScaledVector(th.sub(e),h))}e.add(Fa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(La.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(La,Sd)===null||Fs.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(wd.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(wd),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,S=v;_<S;_+=3){let w=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);s=Ba(this,p,t,n,c,h,d,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=Ba(this,o,t,n,c,h,d,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,S=v;_<S;_+=3){let w=_,A=_+1,R=_+2;s=Ba(this,p,t,n,c,h,d,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=Ba(this,o,t,n,c,h,d,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Xg(i,t,e,n,s,r,o,a){let l;if(t.side===Yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ps,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oa);return c<e.near||c>e.far?null:{distance:c,point:Oa.clone(),object:i}}function Ba(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Da),i.getVertexPosition(l,Ua),i.getVertexPosition(c,Na);let h=Xg(i,t,e,n,Da,Ua,Na,Ed);if(h){let d=new D;Vs.getBarycoord(Ed,Da,Ua,Na,d),s&&(h.uv=Vs.getInterpolatedAttribute(s,a,l,c,d,new ot)),r&&(h.uv1=Vs.getInterpolatedAttribute(r,a,l,c,d,new ot)),o&&(h.normal=Vs.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};Vs.getNormal(Da,Ua,Na,u.normal),h.face=u,h.barycoord=d}return h}var Vo=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function m(x,g,p,y,v,_,S,w,A,R,b){let M=_/A,P=S/R,O=_/2,z=S/2,Y=w/2,K=A+1,q=R+1,nt=0,V=0,N=new D;for(let Z=0;Z<q;Z++){let $=Z*P-z;for(let bt=0;bt<K;bt++){let ee=bt*M-O;N[x]=ee*y,N[g]=$*v,N[p]=Y,c.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[p]=w>0?1:-1,h.push(N.x,N.y,N.z),d.push(bt/A),d.push(1-Z/R),nt+=1}}for(let Z=0;Z<R;Z++)for(let $=0;$<A;$++){let bt=u+$+K*Z,ee=u+$+K*(Z+1),Q=u+($+1)+K*(Z+1),ht=u+($+1)+K*Z;l.push(bt,ee,ht),l.push(ee,Q,ht),V+=6}a.addGroup(f,V,b),f+=V,u+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=Br(i[e]);for(let s in n)t[s]=n[s]}return t}function Yg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var $g={clone:Br,merge:Bn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends xs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=Yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},cl=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new D,Td=new ot,Ad=new ot,In=class extends cl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kh*2*Math.atan(Math.tan(Uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ad),e.subVectors(Ad,Td)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wr=-90,Sr=1,tu=class extends oi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(wr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new In(wr,Sr,t,e);r.layers=this.layers,this.add(r);let o=new In(wr,Sr,t,e);o.layers=this.layers,this.add(o);let a=new In(wr,Sr,t,e);a.layers=this.layers,this.add(a);let l=new In(wr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new In(wr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===il)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},hl=class extends _n{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ur,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eu=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vo(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Ci});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=je),new tu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},eh=new D,Jg=new D,jg=new ue,Gi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eh.subVectors(n,e).cross(Jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(eh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jg.getNormalMatrix(t),s=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new gs,za=new D,Go=class{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,g-f,_-p).normalize(),n[1].setComponents(l+r,u+c,g+f,_+p).normalize(),n[2].setComponents(l+o,u+h,g+m,_+y).normalize(),n[3].setComponents(l-o,u-h,g-m,_-y).normalize(),n[4].setComponents(l-a,u-d,g-x,_-v).normalize(),e===Wi)n[5].setComponents(l+a,u+d,g+x,_+v).normalize();else if(e===il)n[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){return Os.center.set(0,0,0),Os.radius=.7071067811865476,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var gn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*u-o;for(let v=0;v<c;v++){let _=v*d-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),S=y+1+c*(p+1),w=y+1+c*p;f.push(v,_,w),f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ex=`vec3 transformedNormal = objectNormal;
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
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,jx=`struct PhysicalMaterial {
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
}`,Qx=`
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,hv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bv=`#ifdef USE_NORMALMAP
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
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bv=`float getShadowMask() {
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
}`,zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,M1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,T1=`#define TOON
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
}`,A1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,I1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:tx,alphahash_pars_fragment:ex,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:sx,alphatest_pars_fragment:rx,aomap_fragment:ox,aomap_pars_fragment:ax,batching_pars_vertex:lx,batching_vertex:cx,begin_vertex:hx,beginnormal_vertex:ux,bsdfs:fx,iridescence_fragment:dx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:vx,color_fragment:yx,color_pars_fragment:_x,color_pars_vertex:Mx,color_vertex:bx,common:wx,cube_uv_reflection_fragment:Sx,defaultnormal_vertex:Ex,displacementmap_pars_vertex:Tx,displacementmap_vertex:Ax,emissivemap_fragment:Rx,emissivemap_pars_fragment:Cx,colorspace_fragment:Px,colorspace_pars_fragment:Ix,envmap_fragment:Lx,envmap_common_pars_fragment:Dx,envmap_pars_fragment:Ux,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Xx,envmap_vertex:Fx,fog_vertex:Ox,fog_pars_vertex:Bx,fog_fragment:zx,fog_pars_fragment:kx,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Wx,lights_pars_begin:qx,lights_toon_fragment:Yx,lights_toon_pars_fragment:$x,lights_phong_fragment:Zx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Jx,lights_physical_pars_fragment:jx,lights_fragment_begin:Qx,lights_fragment_maps:tv,lights_fragment_end:ev,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:sv,logdepthbuf_vertex:rv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:hv,metalnessmap_pars_fragment:uv,morphinstance_vertex:fv,morphcolor_vertex:dv,morphnormal_vertex:pv,morphtarget_pars_vertex:mv,morphtarget_vertex:gv,normal_fragment_begin:xv,normal_fragment_maps:vv,normal_pars_fragment:yv,normal_pars_vertex:_v,normal_vertex:Mv,normalmap_pars_fragment:bv,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Sv,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Tv,opaque_fragment:Av,packing:Rv,premultiplied_alpha_fragment:Cv,project_vertex:Pv,dithering_fragment:Iv,dithering_pars_fragment:Lv,roughnessmap_fragment:Dv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:Fv,shadowmap_vertex:Ov,shadowmask_pars_fragment:Bv,skinbase_vertex:zv,skinning_pars_vertex:kv,skinning_vertex:Hv,skinnormal_vertex:Vv,specularmap_fragment:Gv,specularmap_pars_fragment:Wv,tonemapping_fragment:qv,tonemapping_pars_fragment:Xv,transmission_fragment:Yv,transmission_pars_fragment:$v,uv_pars_fragment:Zv,uv_pars_vertex:Kv,uv_vertex:Jv,worldpos_vertex:jv,background_vert:Qv,background_frag:t1,backgroundCube_vert:e1,backgroundCube_frag:n1,cube_vert:i1,cube_frag:s1,depth_vert:r1,depth_frag:o1,distanceRGBA_vert:a1,distanceRGBA_frag:l1,equirect_vert:c1,equirect_frag:h1,linedashed_vert:u1,linedashed_frag:f1,meshbasic_vert:d1,meshbasic_frag:p1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:x1,meshmatcap_frag:v1,meshnormal_vert:y1,meshnormal_frag:_1,meshphong_vert:M1,meshphong_frag:b1,meshphysical_vert:w1,meshphysical_frag:S1,meshtoon_vert:E1,meshtoon_frag:T1,points_vert:A1,points_frag:R1,shadow_vert:C1,shadow_frag:P1,sprite_vert:I1,sprite_frag:L1},At={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Ai={basic:{uniforms:Bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new re(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Bn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Bn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new re(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Bn([At.points,At.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Bn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Bn([At.common,At.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Bn([At.sprite,At.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Bn([At.common,At.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Bn([At.lights,At.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Ai.physical={uniforms:Bn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ka={r:0,b:0,g:0},Bs=new Ln,D1=new me;function U1(i,t,e,n,s,r,o){let a=new re(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=m(y);_===null?p(a,l):_&&_.isColor&&(p(_,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Cl)?(h===void 0&&(h=new le(new Vo(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Br(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bs.copy(v.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(Bs)),h.material.toneMapped=we.getTransfer(_.colorSpace)!==Oe,(d!==_||u!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new le(new gn(2,2),new tn({name:"BackgroundMaterial",uniforms:Br(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=we.getTransfer(_.colorSpace)!==Oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(ka,Cp(i)),n.buffers.color.setClear(ka.r,ka.g,ka.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g}}function N1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,P,O,z,Y){let K=!1,q=d(z,O,P);r!==q&&(r=q,c(r.object)),K=f(M,z,O,Y),K&&m(M,z,O,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(M,P,O,z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,P,O){let z=O.wireframe===!0,Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let K=Y[P.id];K===void 0&&(K={},Y[P.id]=K);let q=K[z];return q===void 0&&(q=u(l()),K[z]=q),q}function u(M){let P=[],O=[],z=[];for(let Y=0;Y<e;Y++)P[Y]=0,O[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,P,O,z){let Y=r.attributes,K=P.attributes,q=0,nt=O.getAttributes();for(let V in nt)if(nt[V].location>=0){let Z=Y[V],$=K[V];if($===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),Z===void 0||Z.attribute!==$||$&&Z.data!==$.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function m(M,P,O,z){let Y={},K=P.attributes,q=0,nt=O.getAttributes();for(let V in nt)if(nt[V].location>=0){let Z=K[V];Z===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));let $={};$.attribute=Z,Z&&Z.data&&($.data=Z.data),Y[V]=$,q++}r.attributes=Y,r.attributesNum=q,r.index=z}function x(){let M=r.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function g(M){p(M,0)}function p(M,P){let O=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;O[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),Y[M]!==P&&(i.vertexAttribDivisor(M,P),Y[M]=P)}function y(){let M=r.newAttributes,P=r.enabledAttributes;for(let O=0,z=P.length;O<z;O++)P[O]!==M[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function v(M,P,O,z,Y,K,q){q===!0?i.vertexAttribIPointer(M,P,O,Y,K):i.vertexAttribPointer(M,P,O,z,Y,K)}function _(M,P,O,z){x();let Y=z.attributes,K=O.getAttributes(),q=P.defaultAttributeValues;for(let nt in K){let V=K[nt];if(V.location>=0){let N=Y[nt];if(N===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),N!==void 0){let Z=N.normalized,$=N.itemSize,bt=t.get(N);if(bt===void 0)continue;let ee=bt.buffer,Q=bt.type,ht=bt.bytesPerElement,_t=Q===i.INT||Q===i.UNSIGNED_INT||N.gpuType===Nu;if(N.isInterleavedBufferAttribute){let rt=N.data,St=rt.stride,zt=N.offset;if(rt.isInstancedInterleavedBuffer){for(let qt=0;qt<V.locationSize;qt++)p(V.location+qt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let qt=0;qt<V.locationSize;qt++)g(V.location+qt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let qt=0;qt<V.locationSize;qt++)v(V.location+qt,$/V.locationSize,Q,Z,St*ht,(zt+$/V.locationSize*qt)*ht,_t)}else{if(N.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)p(V.location+rt,N.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let rt=0;rt<V.locationSize;rt++)g(V.location+rt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let rt=0;rt<V.locationSize;rt++)v(V.location+rt,$/V.locationSize,Q,Z,$*ht,$/V.locationSize*rt*ht,_t)}}else if(q!==void 0){let Z=q[nt];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(V.location,Z);break;case 3:i.vertexAttrib3fv(V.location,Z);break;case 4:i.vertexAttrib4fv(V.location,Z);break;default:i.vertexAttrib1fv(V.location,Z)}}}}y()}function S(){R();for(let M in n){let P=n[M];for(let O in P){let z=P[O];for(let Y in z)h(z[Y].object),delete z[Y];delete P[O]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let O in P){let z=P[O];for(let Y in z)h(z[Y].object),delete z[Y];delete P[O]}delete n[M.id]}function A(M){for(let P in n){let O=n[P];if(O[M.id]===void 0)continue;let z=O[M.id];for(let Y in z)h(z[Y].object),delete z[Y];delete O[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function F1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===Zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==si&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ri&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function B1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gi,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=h(m,u,v,f);for(let S=0;S!==v;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function z1(i){let t=new WeakMap;function e(o,a){return a===Oo?o.mapping=Ur:a===bh&&(o.mapping=Nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oo||a===bh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new eu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wo=class extends cl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ar=4,Rd=[.125,.215,.35,.446,.526,.582],Gs=20,nh=new Wo,Cd=new re,ih=null,sh=0,rh=0,oh=!1,ks=(1+Math.sqrt(5))/2,Er=1/ks,Pd=[new D(-ks,Er,0),new D(ks,Er,0),new D(-Er,0,ks),new D(Er,0,ks),new D(0,ks,-Er),new D(0,ks,Er),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ih,sh,rh),this._renderer.xr.enabled=oh,t.scissorTest=!1,Ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ur||t.mapping===Nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Zi,format:kn,colorSpace:qr,depthBuffer:!1},s=Id(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k1(r)),this._blurMaterial=H1(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,nh)}_sceneToCubeUV(t,e,n,s){let a=new In(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Cd),h.toneMapping=ds,h.autoClear=!1;let f=new Pi({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),m=new le(new Vo,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Cd),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Ha(s,y*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ur||t.mapping===Nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ha(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,nh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pd[(s-r-1)%Pd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new le(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);let p=[],y=0;for(let A=0;A<Gs;++A){let R=A/x,b=Math.exp(-R*R/2);p.push(b),A===0?y+=b:A<g&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let _=this._sizeLods[s],S=3*_*(s>v-Ar?s-v+Ar:0),w=4*(this._cubeSize-_);Ha(e,S,w,3*_,2*_),l.setRenderTarget(e),l.render(d,nh)}};function k1(i){let t=[],e=[],n=[],s=i,r=i-Ar+1+Rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ar?l=Rd[o-i+Ar-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let w=0;w<f;w++){let A=w%3*2/3-1,R=w>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(b,x*m*w),v.set(u,g*m*w);let M=[w,w,w,w,w,w];_.set(M,p*m*w)}let S=new Ae;S.setAttribute("position",new rn(y,x)),S.setAttribute("uv",new rn(v,g)),S.setAttribute("faceIndex",new rn(_,p)),t.push(S),s>Ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Id(i,t,e){let n=new ri(i,t,e);return n.texture.mapping=Cl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ha(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function H1(i,t,e){let n=new Float32Array(Gs),s=new D(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ld(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Dd(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}function V1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Oo||l===bh,h=l===Ur||l===Nr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new zr(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new zr(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function G1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function W1(i,t,e,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){let S=y[v+0],w=y[v+1],A=y[v+2];u.push(S,w,w,A,A,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let S=v+0,w=v+1,A=v+2;u.push(S,w,w,A,A,S)}}else return;let g=new(Ap(u)?ll:al)(u,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function q1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function X1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y1(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*S*4*d),A=new ol(w,_,S,d);A.type=Ri,A.needsUpdate=!0;let R=v*4;for(let M=0;M<d;M++){let P=g[M],O=p[M],z=y[M],Y=_*S*4*M;for(let K=0;K<P.count;K++){let q=K*R;f===!0&&(s.fromBufferAttribute(P,K),w[Y+q+0]=s.x,w[Y+q+1]=s.y,w[Y+q+2]=s.z,w[Y+q+3]=0),m===!0&&(s.fromBufferAttribute(O,K),w[Y+q+4]=s.x,w[Y+q+5]=s.y,w[Y+q+6]=s.z,w[Y+q+7]=0),x===!0&&(s.fromBufferAttribute(z,K),w[Y+q+8]=s.x,w[Y+q+9]=s.y,w[Y+q+10]=s.z,w[Y+q+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new ot(_,S)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ul=class extends _n{constructor(t,e,n,s,r,o,a,l,c,h=Pr){if(h!==Pr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Pr&&(n=qs),n===void 0&&h===Or&&(n=Fr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ii,this.minFilter=l!==void 0?l:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ip=new _n,Ud=new ul(1,1),Lp=new ol,Dp=new Qh,Up=new hl,Nd=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function $r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Il(i,t){let e=Fd[t];e===void 0&&(e=new Int32Array(t),Fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function Q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;zd.set(n),i.uniformMatrix2fv(this.addr,!1,zd),un(e,n)}}function ty(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),un(e,n)}}function ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),un(e,n)}}function ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function oy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ud.compareFunction=Tp,r=Ud):r=Ip,e.setTexture2D(t||r,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dp,s)}function fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Up,s)}function dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lp,s)}function py(i){switch(i){case 5126:return Z1;case 35664:return K1;case 35665:return J1;case 35666:return j1;case 35674:return Q1;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return dy}}function my(i,t){i.uniform1fv(this.addr,t)}function gy(i,t){let e=$r(t,this.size,2);i.uniform2fv(this.addr,e)}function xy(i,t){let e=$r(t,this.size,3);i.uniform3fv(this.addr,e)}function vy(i,t){let e=$r(t,this.size,4);i.uniform4fv(this.addr,e)}function yy(i,t){let e=$r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _y(i,t){let e=$r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function My(i,t){let e=$r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function by(i,t){i.uniform1iv(this.addr,t)}function wy(i,t){i.uniform2iv(this.addr,t)}function Sy(i,t){i.uniform3iv(this.addr,t)}function Ey(i,t){i.uniform4iv(this.addr,t)}function Ty(i,t){i.uniform1uiv(this.addr,t)}function Ay(i,t){i.uniform2uiv(this.addr,t)}function Ry(i,t){i.uniform3uiv(this.addr,t)}function Cy(i,t){i.uniform4uiv(this.addr,t)}function Py(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ip,r[o])}function Iy(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dp,r[o])}function Ly(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Up,r[o])}function Dy(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lp,r[o])}function Uy(i){switch(i){case 5126:return my;case 35664:return gy;case 35665:return xy;case 35666:return vy;case 35674:return yy;case 35675:return _y;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return wy;case 35668:case 35672:return Sy;case 35669:case 35673:return Ey;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Dy}}var nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=py(e.type)}},iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uy(e.type)}},su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function kd(i,t){i.seq.push(t),i.map[t.id]=t}function Ny(i,t,e){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),o=ah.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kd(e,c===void 0?new nu(a,i,t):new iu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new su(a),kd(e,d)),e=d}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ny(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fy=37297,Oy=0;function By(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vd=new ue;function zy(i){we._getMatrix(Vd,we.workingColorSpace,i);let t=`mat3( ${Vd.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Pl:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+By(i.getShaderSource(t),o)}else return s}function ky(i,t){let e=zy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hy(i,t){let e;switch(t){case fg:e="Linear";break;case dg:e="Reinhard";break;case pg:e="Cineon";break;case mg:e="ACESFilmic";break;case xg:e="AgX";break;case vg:e="Neutral";break;case gg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Va=new D;function Vy(){we.getLuminanceCoefficients(Va);let i=Va.x.toFixed(4),t=Va.y.toFixed(4),e=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function Wy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Lo(i){return i!==""}function Wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(i){return i.replace(Xy,$y)}var Yy=new Map;function $y(i,t){let e=Yt[t];if(e===void 0){let n=Yy.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ru(e)}var Zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(Zy,Ky)}function Ky(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Y0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function jy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ur:case Nr:t="ENVMAP_TYPE_CUBE";break;case Cl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Nr&&(t="ENVMAP_MODE_REFRACTION"),t}function t_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pp:t="ENVMAP_BLENDING_MULTIPLY";break;case hg:t="ENVMAP_BLENDING_MIX";break;case ug:t="ENVMAP_BLENDING_ADD";break}return t}function e_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function n_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Jy(e),c=jy(e),h=Qy(e),d=t_(e),u=e_(e),f=Gy(e),m=Wy(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Lo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Lo).join(`
`),p.length>0&&(p+=`
`)):(g=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),p=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ds?"#define TONE_MAPPING":"",e.toneMapping!==ds?Yt.tonemapping_pars_fragment:"",e.toneMapping!==ds?Hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,ky("linearToOutputTexel",e.outputColorSpace),Vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),o=ru(o),o=Wd(o,e),o=qd(o,e),a=ru(a),a=Wd(a,e),a=qd(a,e),o=Xd(o),a=Xd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,S=Hd(s,s.VERTEX_SHADER,v),w=Hd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(S).trim(),Y=s.getShaderInfoLog(w).trim(),K=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,w);else{let nt=Gd(s,S,"vertex"),V=Gd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+nt+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||Y==="")&&(q=!1);q&&(P.diagnostics={runnable:K,programLog:O,vertexShader:{log:z,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(S),s.deleteShader(w),R=new Lr(s,x),b=qy(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Fy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Oy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var i_=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new au(t),e.set(t,n)),n}},au=class{constructor(t){this.id=i_++,this.code=t,this.usedTimes=0}};function s_(i,t,e,n,s,r,o){let a=new Ho,l=new ou,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,O,z){let Y=O.fog,K=z.geometry,q=b.isMeshStandardMaterial?O.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),V=nt&&nt.mapping===Cl?nt.image.height:null,N=m[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let Z=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,$=Z!==void 0?Z.length:0,bt=0;K.morphAttributes.position!==void 0&&(bt=1),K.morphAttributes.normal!==void 0&&(bt=2),K.morphAttributes.color!==void 0&&(bt=3);let ee,Q,ht,_t;if(N){let de=Ai[N];ee=de.vertexShader,Q=de.fragmentShader}else ee=b.vertexShader,Q=b.fragmentShader,l.update(b),ht=l.getVertexShaderID(b),_t=l.getFragmentShaderID(b);let rt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),zt=z.isInstancedMesh===!0,qt=z.isBatchedMesh===!0,se=!!b.map,lt=!!b.matcap,mt=!!nt,L=!!b.aoMap,Vt=!!b.lightMap,gt=!!b.bumpMap,Ft=!!b.normalMap,wt=!!b.displacementMap,Kt=!!b.emissiveMap,Tt=!!b.metalnessMap,I=!!b.roughnessMap,E=b.anisotropy>0,X=b.clearcoat>0,st=b.dispersion>0,ft=b.iridescence>0,it=b.sheen>0,Dt=b.transmission>0,Et=E&&!!b.anisotropyMap,Ot=X&&!!b.clearcoatMap,ce=X&&!!b.clearcoatNormalMap,yt=X&&!!b.clearcoatRoughnessMap,Lt=ft&&!!b.iridescenceMap,Xt=ft&&!!b.iridescenceThicknessMap,Qt=it&&!!b.sheenColorMap,Ut=it&&!!b.sheenRoughnessMap,he=!!b.specularMap,Ht=!!b.specularColorMap,ye=!!b.specularIntensityMap,k=Dt&&!!b.transmissionMap,Rt=Dt&&!!b.thicknessMap,j=!!b.gradientMap,at=!!b.alphaMap,Pt=b.alphaTest>0,ct=!!b.alphaHash,Jt=!!b.extensions,Gt=ds;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let nn={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:ee,fragmentShader:Q,defines:b.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:qt,batchingColor:qt&&z._colorsTexture!==null,instancing:zt,instancingColor:zt&&z.instanceColor!==null,instancingMorph:zt&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:qr,alphaToCoverage:!!b.alphaToCoverage,map:se,matcap:lt,envMap:mt,envMapMode:mt&&nt.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:Vt,bumpMap:gt,normalMap:Ft,displacementMap:u&&wt,emissiveMap:Kt,normalMapObjectSpace:Ft&&b.normalMapType===bg,normalMapTangentSpace:Ft&&b.normalMapType===Ep,metalnessMap:Tt,roughnessMap:I,anisotropy:E,anisotropyMap:Et,clearcoat:X,clearcoatMap:Ot,clearcoatNormalMap:ce,clearcoatRoughnessMap:yt,dispersion:st,iridescence:ft,iridescenceMap:Lt,iridescenceThicknessMap:Xt,sheen:it,sheenColorMap:Qt,sheenRoughnessMap:Ut,specularMap:he,specularColorMap:Ht,specularIntensityMap:ye,transmission:Dt,transmissionMap:k,thicknessMap:Rt,gradientMap:j,opaque:b.transparent===!1&&b.blending===Cr&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:Pt,alphaHash:ct,combine:b.combine,mapUv:se&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Vt&&x(b.lightMap.channel),bumpMapUv:gt&&x(b.bumpMap.channel),normalMapUv:Ft&&x(b.normalMap.channel),displacementMapUv:wt&&x(b.displacementMap.channel),emissiveMapUv:Kt&&x(b.emissiveMap.channel),metalnessMapUv:Tt&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:Et&&x(b.anisotropyMap.channel),clearcoatMapUv:Ot&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(b.sheenRoughnessMap.channel),specularMapUv:he&&x(b.specularMap.channel),specularColorMapUv:Ht&&x(b.specularColorMap.channel),specularIntensityMapUv:ye&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:Rt&&x(b.thicknessMap.channel),alphaMapUv:at&&x(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Ft||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(se||at),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:St,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:se&&b.map.isVideoTexture===!0&&we.getTransfer(b.map.colorSpace)===Oe,decodeVideoTextureEmissive:Kt&&b.emissiveMap.isVideoTexture===!0&&we.getTransfer(b.emissiveMap.colorSpace)===Oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===He,flipSided:b.side===Yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&b.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=m[b.type],P;if(M){let O=Ai[M];P=$g.clone(O.uniforms)}else P=b.uniforms;return P}function S(b,M){let P;for(let O=0,z=h.length;O<z;O++){let Y=h[O];if(Y.cacheKey===M){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new n_(i,M,b,r),h.push(P)),P}function w(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:R}}function r_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function o_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,m,x,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||o_),n.length>1&&n.sort(u||$d),s.length>1&&s.sort(u||$d)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function a_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zd,i.set(n,[o])):s>=r.length?(o=new Zd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function l_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new re};break;case"SpotLight":e={position:new D,direction:new D,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h_=0;function u_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f_(i){let t=new l_,e=c_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new me,o=new me;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,S=0,w=0,A=0;c.sort(u_);for(let b=0,M=c.length;b<M;b++){let P=c[b],O=P.color,z=P.intensity,Y=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*z,d+=O.g*z,u+=O.b*z;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],z);A++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,V=e.get(P);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=q,f++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(O).multiplyScalar(z),q.distance=Y,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[x]=q;let nt=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,nt.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[x]=nt.matrix,P.castShadow){let V=e.get(P);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=K,_++}x++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(O).multiplyScalar(z),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=q,g++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let nt=P.shadow,V=e.get(P);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,V.shadowCameraNear=nt.camera.near,V.shadowCameraFar=nt.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=P.shadow.matrix,v++}n.point[m]=q,m++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(z),q.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=q,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=A,n.version=h_++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Kd(i){let t=new f_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function d_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kd(i),t.set(s,[a])):r>=o.length?(a=new Kd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var lu=class extends xs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cu=class extends xs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`;function g_(i,t,e){let n=new Go,s=new ot,r=new ot,o=new ve,a=new lu({depthPacking:Mg}),l=new cu,c={},h=e.maxTextureSize,d={[ps]:Yn,[Yn]:ps,[He]:He},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ae;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dp;let p=this.type;this.render=function(w,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ci),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=p!==Vi&&this.type===Vi,Y=p===Vi&&this.type!==Vi;for(let K=0,q=w.length;K<q;K++){let nt=w[K],V=nt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let N=V.getFrameExtents();if(s.multiply(N),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,V.mapSize.y=r.y)),V.map===null||z===!0||Y===!0){let $=this.type!==Vi?{minFilter:ii,magFilter:ii}:{};V.map!==null&&V.map.dispose(),V.map=new ri(s.x,s.y,$),V.map.texture.name=nt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let Z=V.getViewportCount();for(let $=0;$<Z;$++){let bt=V.getViewport($);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),O.viewport(o),V.updateMatrices(nt,$),n=V.getFrustum(),_(A,R,V.camera,nt,this.type)}V.isPointLightShadow!==!0&&this.type===Vi&&y(V,R),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,P)};function y(w,A){let R=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ri(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,R,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,R,f,x,null)}function v(w,A,R,b){let M=null,P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=M.uuid,z=A.uuid,Y=c[O];Y===void 0&&(Y={},c[O]=Y);let K=Y[z];K===void 0&&(K=M.clone(),Y[z]=K,A.addEventListener("dispose",S)),M=K}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Vi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=R}return M}function _(w,A,R,b,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Vi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let z=t.update(w),Y=w.material;if(Array.isArray(Y)){let K=z.groups;for(let q=0,nt=K.length;q<nt;q++){let V=K[q],N=Y[V.materialIndex];if(N&&N.visible){let Z=v(w,N,b,M);w.onBeforeShadow(i,w,A,R,z,Z,V),i.renderBufferDirect(R,null,z,Z,w,V),w.onAfterShadow(i,w,A,R,z,Z,V)}}}else if(Y.visible){let K=v(w,Y,b,M);w.onBeforeShadow(i,w,A,R,z,K,null),i.renderBufferDirect(R,null,z,K,w,null),w.onAfterShadow(i,w,A,R,z,K,null)}}let O=w.children;for(let z=0,Y=O.length;z<Y;z++)_(O[z],A,R,b,M)}function S(w){w.target.removeEventListener("dispose",S);for(let R in c){let b=c[R],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var x_={[mh]:gh,[xh]:_h,[vh]:Mh,[Dr]:yh,[gh]:mh,[_h]:xh,[Mh]:vh,[yh]:Dr};function v_(i,t){function e(){let k=!1,Rt=new ve,j=null,at=new ve(0,0,0,0);return{setMask:function(Pt){j!==Pt&&!k&&(i.colorMask(Pt,Pt,Pt,Pt),j=Pt)},setLocked:function(Pt){k=Pt},setClear:function(Pt,ct,Jt,Gt,nn){nn===!0&&(Pt*=Gt,ct*=Gt,Jt*=Gt),Rt.set(Pt,ct,Jt,Gt),at.equals(Rt)===!1&&(i.clearColor(Pt,ct,Jt,Gt),at.copy(Rt))},reset:function(){k=!1,j=null,at.set(-1,0,0,0)}}}function n(){let k=!1,Rt=!1,j=null,at=null,Pt=null;return{setReversed:function(ct){if(Rt!==ct){let Jt=t.get("EXT_clip_control");Rt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let Gt=Pt;Pt=null,this.setClear(Gt)}Rt=ct},getReversed:function(){return Rt},setTest:function(ct){ct?rt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(ct){j!==ct&&!k&&(i.depthMask(ct),j=ct)},setFunc:function(ct){if(Rt&&(ct=x_[ct]),at!==ct){switch(ct){case mh:i.depthFunc(i.NEVER);break;case gh:i.depthFunc(i.ALWAYS);break;case xh:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case vh:i.depthFunc(i.EQUAL);break;case yh:i.depthFunc(i.GEQUAL);break;case _h:i.depthFunc(i.GREATER);break;case Mh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=ct}},setLocked:function(ct){k=ct},setClear:function(ct){Pt!==ct&&(Rt&&(ct=1-ct),i.clearDepth(ct),Pt=ct)},reset:function(){k=!1,j=null,at=null,Pt=null,Rt=!1}}}function s(){let k=!1,Rt=null,j=null,at=null,Pt=null,ct=null,Jt=null,Gt=null,nn=null;return{setTest:function(de){k||(de?rt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(de){Rt!==de&&!k&&(i.stencilMask(de),Rt=de)},setFunc:function(de,Ge,ne){(j!==de||at!==Ge||Pt!==ne)&&(i.stencilFunc(de,Ge,ne),j=de,at=Ge,Pt=ne)},setOp:function(de,Ge,ne){(ct!==de||Jt!==Ge||Gt!==ne)&&(i.stencilOp(de,Ge,ne),ct=de,Jt=Ge,Gt=ne)},setLocked:function(de){k=de},setClear:function(de){nn!==de&&(i.clearStencil(de),nn=de)},reset:function(){k=!1,Rt=null,j=null,at=null,Pt=null,ct=null,Jt=null,Gt=null,nn=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,S=null,w=null,A=new re(0,0,0),R=0,b=!1,M=null,P=null,O=null,z=null,Y=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=nt>=2);let N=null,Z={},$=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),ee=new ve().fromArray($),Q=new ve().fromArray(bt);function ht(k,Rt,j,at){let Pt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(k,ct),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<j;Jt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(Rt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return ct}let _t={};_t[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Dr),gt(!1),Ft(Qf),rt(i.CULL_FACE),L(Ci);function rt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function St(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function zt(k,Rt){return d[k]!==Rt?(i.bindFramebuffer(k,Rt),d[k]=Rt,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Rt),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function qt(k,Rt){let j=f,at=!1;if(k){j=u.get(Rt),j===void 0&&(j=[],u.set(Rt,j));let Pt=k.textures;if(j.length!==Pt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Jt=Pt.length;ct<Jt;ct++)j[ct]=i.COLOR_ATTACHMENT0+ct;j.length=Pt.length,at=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,at=!0);at&&i.drawBuffers(j)}function se(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let lt={[Hs]:i.FUNC_ADD,[$0]:i.FUNC_SUBTRACT,[Z0]:i.FUNC_REVERSE_SUBTRACT};lt[K0]=i.MIN,lt[J0]=i.MAX;let mt={[j0]:i.ZERO,[Js]:i.ONE,[Q0]:i.SRC_COLOR,[ph]:i.SRC_ALPHA,[rg]:i.SRC_ALPHA_SATURATE,[ig]:i.DST_COLOR,[eg]:i.DST_ALPHA,[tg]:i.ONE_MINUS_SRC_COLOR,[Xi]:i.ONE_MINUS_SRC_ALPHA,[sg]:i.ONE_MINUS_DST_COLOR,[ng]:i.ONE_MINUS_DST_ALPHA,[og]:i.CONSTANT_COLOR,[ag]:i.ONE_MINUS_CONSTANT_COLOR,[lg]:i.CONSTANT_ALPHA,[cg]:i.ONE_MINUS_CONSTANT_ALPHA};function L(k,Rt,j,at,Pt,ct,Jt,Gt,nn,de){if(k===Ci){x===!0&&(St(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),k!==Ks){if(k!==g||de!==b){if((p!==Hs||_!==Hs)&&(i.blendEquation(i.FUNC_ADD),p=Hs,_=Hs),de)switch(k){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.ONE,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,v=null,S=null,w=null,A.set(0,0,0),R=0,g=k,b=de}return}Pt=Pt||Rt,ct=ct||j,Jt=Jt||at,(Rt!==p||Pt!==_)&&(i.blendEquationSeparate(lt[Rt],lt[Pt]),p=Rt,_=Pt),(j!==y||at!==v||ct!==S||Jt!==w)&&(i.blendFuncSeparate(mt[j],mt[at],mt[ct],mt[Jt]),y=j,v=at,S=ct,w=Jt),(Gt.equals(A)===!1||nn!==R)&&(i.blendColor(Gt.r,Gt.g,Gt.b,nn),A.copy(Gt),R=nn),g=k,b=!1}function Vt(k,Rt){k.side===He?St(i.CULL_FACE):rt(i.CULL_FACE);let j=k.side===Yn;Rt&&(j=!j),gt(j),k.blending===Cr&&k.transparent===!1?L(Ci):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let at=k.stencilWrite;a.setTest(at),at&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Kt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function Ft(k){k!==q0?(rt(i.CULL_FACE),k!==P&&(k===Qf?i.cullFace(i.BACK):k===X0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),P=k}function wt(k){k!==O&&(q&&i.lineWidth(k),O=k)}function Kt(k,Rt,j){k?(rt(i.POLYGON_OFFSET_FILL),(z!==Rt||Y!==j)&&(i.polygonOffset(Rt,j),z=Rt,Y=j)):St(i.POLYGON_OFFSET_FILL)}function Tt(k){k?rt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function I(k){k===void 0&&(k=i.TEXTURE0+K-1),N!==k&&(i.activeTexture(k),N=k)}function E(k,Rt,j){j===void 0&&(N===null?j=i.TEXTURE0+K-1:j=N);let at=Z[j];at===void 0&&(at={type:void 0,texture:void 0},Z[j]=at),(at.type!==k||at.texture!==Rt)&&(N!==j&&(i.activeTexture(j),N=j),i.bindTexture(k,Rt||_t[k]),at.type=k,at.texture=Rt)}function X(){let k=Z[N];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qt(k){ee.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ee.copy(k))}function Ut(k){Q.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Q.copy(k))}function he(k,Rt){let j=c.get(Rt);j===void 0&&(j=new WeakMap,c.set(Rt,j));let at=j.get(k);at===void 0&&(at=i.getUniformBlockIndex(Rt,k.name),j.set(k,at))}function Ht(k,Rt){let at=c.get(Rt).get(k);l.get(Rt)!==at&&(i.uniformBlockBinding(Rt,at,k.__bindingPointIndex),l.set(Rt,at))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,Z={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,S=null,w=null,A=new re(0,0,0),R=0,b=!1,M=null,P=null,O=null,z=null,Y=null,ee.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:St,bindFramebuffer:zt,drawBuffers:qt,useProgram:se,setBlending:L,setMaterial:Vt,setFlipSided:gt,setCullFace:Ft,setLineWidth:wt,setPolygonOffset:Kt,setScissorTest:Tt,activeTexture:I,bindTexture:E,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:ft,texImage2D:Lt,texImage3D:Xt,updateUBOMapping:he,uniformBlockBinding:Ht,texStorage2D:ce,texStorage3D:yt,texSubImage2D:it,texSubImage3D:Dt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Ot,scissor:Qt,viewport:Ut,reset:ye}}function Jd(i,t,e,n){let s=y_(n);switch(e){case yp:return i*t;case Mp:return i*t;case bp:return i*t*2;case Bu:return i*t/s.components*s.byteLength;case zu:return i*t/s.components*s.byteLength;case wp:return i*t*2/s.components*s.byteLength;case ku:return i*t*2/s.components*s.byteLength;case _p:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case Hu:return i*t*4/s.components*s.byteLength;case Ka:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sh:case Th:return Math.max(i,16)*Math.max(t,8)/4;case wh:case Eh:return Math.max(i,8)*Math.max(t,8)/2;case Ah:case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tl:case Wh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sp:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yh:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y_(i){switch(i){case si:case gp:return{byteLength:1,components:1};case zo:case xp:case Zi:return{byteLength:2,components:1};case Fu:case Ou:return{byteLength:2,components:4};case qs:case Nu:case Ri:return{byteLength:4,components:1};case vp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function __(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return f?new OffscreenCanvas(I,E):sl("canvas")}function x(I,E,X){let st=1,ft=Tt(I);if((ft.width>X||ft.height>X)&&(st=X/Math.max(ft.width,ft.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let it=Math.floor(st*ft.width),Dt=Math.floor(st*ft.height);d===void 0&&(d=m(it,Dt));let Et=E?m(it,Dt):d;return Et.width=it,Et.height=Dt,Et.getContext("2d").drawImage(I,0,0,it,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+it+"x"+Dt+")."),Et}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,E,X,st,ft=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let it=E;if(E===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),E===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),E===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),E===i.RGBA){let Dt=ft?Pl:we.getTransfer(st);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=Dt===Oe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(I,E){let X;return I?E===null||E===qs||E===Fr?X=i.DEPTH24_STENCIL8:E===Ri?X=i.DEPTH32F_STENCIL8:E===zo&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qs||E===Fr?X=i.DEPTH_COMPONENT24:E===Ri?X=i.DEPTH_COMPONENT32F:E===zo&&(X=i.DEPTH_COMPONENT16),X}function S(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==ii&&I.minFilter!==je?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){let E=I.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&h.delete(E)}function A(I){let E=I.target;E.removeEventListener("dispose",A),M(E)}function R(I){let E=n.get(I);if(E.__webglInit===void 0)return;let X=I.source,st=u.get(X);if(st){let ft=st[E.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(I),Object.keys(st).length===0&&u.delete(X)}n.remove(I)}function b(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let X=I.source,st=u.get(X);delete st[E.__cacheKey],o.memory.textures--}function M(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let ft=0;ft<E.__webglFramebuffer[st].length;ft++)i.deleteFramebuffer(E.__webglFramebuffer[st][ft]);else i.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)i.deleteFramebuffer(E.__webglFramebuffer[st]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let X=I.textures;for(let st=0,ft=X.length;st<ft;st++){let it=n.get(X[st]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(X[st])}n.remove(I)}let P=0;function O(){P=0}function z(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function Y(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function K(I,E){let X=n.get(I);if(I.isVideoTexture&&wt(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let st=I.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(X,I,E);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function q(I,E){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Q(X,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function nt(I,E){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Q(X,I,E);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function V(I,E){let X=n.get(I);if(I.version>0&&X.__version!==I.version){ht(X,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let N={[hi]:i.REPEAT,[Ws]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},Z={[ii]:i.NEAREST,[yg]:i.NEAREST_MIPMAP_NEAREST,[ba]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Lc]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},$={[wg]:i.NEVER,[Cg]:i.ALWAYS,[Sg]:i.LESS,[Tp]:i.LEQUAL,[Eg]:i.EQUAL,[Rg]:i.GEQUAL,[Tg]:i.GREATER,[Ag]:i.NOTEQUAL};function bt(I,E){if(E.type===Ri&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===je||E.magFilter===Lc||E.magFilter===ba||E.magFilter===vi||E.minFilter===je||E.minFilter===Lc||E.minFilter===ba||E.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,N[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,N[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,N[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Z[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Z[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ii||E.minFilter!==ba&&E.minFilter!==vi||E.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ee(I,E){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",w));let st=E.source,ft=u.get(st);ft===void 0&&(ft={},u.set(st,ft));let it=Y(E);if(it!==I.__cacheKey){ft[it]===void 0&&(ft[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ft[it].usedTimes++;let Dt=ft[I.__cacheKey];Dt!==void 0&&(ft[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(E)),I.__cacheKey=it,I.__webglTexture=ft[it].texture}return X}function Q(I,E,X){let st=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=i.TEXTURE_3D);let ft=ee(I,E),it=E.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+X);let Dt=n.get(it);if(it.version!==Dt.__version||ft===!0){e.activeTexture(i.TEXTURE0+X);let Et=we.getPrimaries(we.workingColorSpace),Ot=E.colorSpace===fs?null:we.getPrimaries(E.colorSpace),ce=E.colorSpace===fs||Et===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let yt=x(E.image,!1,s.maxTextureSize);yt=Kt(E,yt);let Lt=r.convert(E.format,E.colorSpace),Xt=r.convert(E.type),Qt=v(E.internalFormat,Lt,Xt,E.colorSpace,E.isVideoTexture);bt(st,E);let Ut,he=E.mipmaps,Ht=E.isVideoTexture!==!0,ye=Dt.__version===void 0||ft===!0,k=it.dataReady,Rt=S(E,yt);if(E.isDepthTexture)Qt=_(E.format===Or,E.type),ye&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Qt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Qt,yt.width,yt.height,0,Lt,Xt,null));else if(E.isDataTexture)if(he.length>0){Ht&&ye&&e.texStorage2D(i.TEXTURE_2D,Rt,Qt,he[0].width,he[0].height);for(let j=0,at=he.length;j<at;j++)Ut=he[j],Ht?k&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Ut.width,Ut.height,Lt,Xt,Ut.data):e.texImage2D(i.TEXTURE_2D,j,Qt,Ut.width,Ut.height,0,Lt,Xt,Ut.data);E.generateMipmaps=!1}else Ht?(ye&&e.texStorage2D(i.TEXTURE_2D,Rt,Qt,yt.width,yt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Lt,Xt,yt.data)):e.texImage2D(i.TEXTURE_2D,0,Qt,yt.width,yt.height,0,Lt,Xt,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ht&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Qt,he[0].width,he[0].height,yt.depth);for(let j=0,at=he.length;j<at;j++)if(Ut=he[j],E.format!==kn)if(Lt!==null)if(Ht){if(k)if(E.layerUpdates.size>0){let Pt=Jd(Ut.width,Ut.height,E.format,E.type);for(let ct of E.layerUpdates){let Jt=Ut.data.subarray(ct*Pt/Ut.data.BYTES_PER_ELEMENT,(ct+1)*Pt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ct,Ut.width,Ut.height,1,Lt,Jt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ut.width,Ut.height,yt.depth,Lt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Qt,Ut.width,Ut.height,yt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ut.width,Ut.height,yt.depth,Lt,Xt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Qt,Ut.width,Ut.height,yt.depth,0,Lt,Xt,Ut.data)}else{Ht&&ye&&e.texStorage2D(i.TEXTURE_2D,Rt,Qt,he[0].width,he[0].height);for(let j=0,at=he.length;j<at;j++)Ut=he[j],E.format!==kn?Lt!==null?Ht?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Ut.width,Ut.height,Lt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Qt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?k&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Ut.width,Ut.height,Lt,Xt,Ut.data):e.texImage2D(i.TEXTURE_2D,j,Qt,Ut.width,Ut.height,0,Lt,Xt,Ut.data)}else if(E.isDataArrayTexture)if(Ht){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Qt,yt.width,yt.height,yt.depth),k)if(E.layerUpdates.size>0){let j=Jd(yt.width,yt.height,E.format,E.type);for(let at of E.layerUpdates){let Pt=yt.data.subarray(at*j/yt.data.BYTES_PER_ELEMENT,(at+1)*j/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,yt.width,yt.height,1,Lt,Xt,Pt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Lt,Xt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,yt.width,yt.height,yt.depth,0,Lt,Xt,yt.data);else if(E.isData3DTexture)Ht?(ye&&e.texStorage3D(i.TEXTURE_3D,Rt,Qt,yt.width,yt.height,yt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Lt,Xt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Qt,yt.width,yt.height,yt.depth,0,Lt,Xt,yt.data);else if(E.isFramebufferTexture){if(ye)if(Ht)e.texStorage2D(i.TEXTURE_2D,Rt,Qt,yt.width,yt.height);else{let j=yt.width,at=yt.height;for(let Pt=0;Pt<Rt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Qt,j,at,0,Lt,Xt,null),j>>=1,at>>=1}}else if(he.length>0){if(Ht&&ye){let j=Tt(he[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Qt,j.width,j.height)}for(let j=0,at=he.length;j<at;j++)Ut=he[j],Ht?k&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Lt,Xt,Ut):e.texImage2D(i.TEXTURE_2D,j,Qt,Lt,Xt,Ut);E.generateMipmaps=!1}else if(Ht){if(ye){let j=Tt(yt);e.texStorage2D(i.TEXTURE_2D,Rt,Qt,j.width,j.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Xt,yt)}else e.texImage2D(i.TEXTURE_2D,0,Qt,Lt,Xt,yt);g(E)&&p(st),Dt.__version=it.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ht(I,E,X){if(E.image.length!==6)return;let st=ee(I,E),ft=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let it=n.get(ft);if(ft.version!==it.__version||st===!0){e.activeTexture(i.TEXTURE0+X);let Dt=we.getPrimaries(we.workingColorSpace),Et=E.colorSpace===fs?null:we.getPrimaries(E.colorSpace),Ot=E.colorSpace===fs||Dt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ce=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Lt=[];for(let at=0;at<6;at++)!ce&&!yt?Lt[at]=x(E.image[at],!0,s.maxCubemapSize):Lt[at]=yt?E.image[at].image:E.image[at],Lt[at]=Kt(E,Lt[at]);let Xt=Lt[0],Qt=r.convert(E.format,E.colorSpace),Ut=r.convert(E.type),he=v(E.internalFormat,Qt,Ut,E.colorSpace),Ht=E.isVideoTexture!==!0,ye=it.__version===void 0||st===!0,k=ft.dataReady,Rt=S(E,Xt);bt(i.TEXTURE_CUBE_MAP,E);let j;if(ce){Ht&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,he,Xt.width,Xt.height);for(let at=0;at<6;at++){j=Lt[at].mipmaps;for(let Pt=0;Pt<j.length;Pt++){let ct=j[Pt];E.format!==kn?Qt!==null?Ht?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,ct.width,ct.height,Qt,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,he,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,ct.width,ct.height,Qt,Ut,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,he,ct.width,ct.height,0,Qt,Ut,ct.data)}}}else{if(j=E.mipmaps,Ht&&ye){j.length>0&&Rt++;let at=Tt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,he,at.width,at.height)}for(let at=0;at<6;at++)if(yt){Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Lt[at].width,Lt[at].height,Qt,Ut,Lt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,he,Lt[at].width,Lt[at].height,0,Qt,Ut,Lt[at].data);for(let Pt=0;Pt<j.length;Pt++){let Jt=j[Pt].image[at].image;Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,Jt.width,Jt.height,Qt,Ut,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,he,Jt.width,Jt.height,0,Qt,Ut,Jt.data)}}else{Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Qt,Ut,Lt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,he,Qt,Ut,Lt[at]);for(let Pt=0;Pt<j.length;Pt++){let ct=j[Pt];Ht?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,Qt,Ut,ct.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,he,Qt,Ut,ct.image[at])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),it.__version=ft.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function _t(I,E,X,st,ft,it){let Dt=r.convert(X.format,X.colorSpace),Et=r.convert(X.type),Ot=v(X.internalFormat,Dt,Et,X.colorSpace),ce=n.get(E),yt=n.get(X);if(yt.__renderTarget=E,!ce.__hasExternalTextures){let Lt=Math.max(1,E.width>>it),Xt=Math.max(1,E.height>>it);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,it,Ot,Lt,Xt,E.depth,0,Dt,Et,null):e.texImage2D(ft,it,Ot,Lt,Xt,0,Dt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Ft(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ft,yt.__webglTexture,0,gt(E)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ft,yt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(I,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let st=E.depthTexture,ft=st&&st.isDepthTexture?st.type:null,it=_(E.stencilBuffer,ft),Dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=gt(E);Ft(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,it,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,I)}else{let st=E.textures;for(let ft=0;ft<st.length;ft++){let it=st[ft],Dt=r.convert(it.format,it.colorSpace),Et=r.convert(it.type),Ot=v(it.internalFormat,Dt,Et,it.colorSpace),ce=gt(E);X&&Ft(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Ot,E.width,E.height):Ft(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Ot,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(E.depthTexture);st.__renderTarget=E,(!st.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),K(E.depthTexture,0);let ft=st.__webglTexture,it=gt(E);if(E.depthTexture.format===Pr)Ft(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(E.depthTexture.format===Or)Ft(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function zt(I){let E=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let ft=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",ft)};st.addEventListener("dispose",ft),E.__depthDisposeCallback=ft}E.__boundDepthTexture=st}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");St(E.__webglFramebuffer,I)}else if(X){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=i.createRenderbuffer(),rt(E.__webglDepthbuffer[st],I,!1);else{let ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),rt(E.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(I,E,X){let st=n.get(I);E!==void 0&&_t(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&zt(I)}function se(I){let E=I.texture,X=n.get(I),st=n.get(E);I.addEventListener("dispose",A);let ft=I.textures,it=I.isWebGLCubeRenderTarget===!0,Dt=ft.length>1;if(Dt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=E.version,o.memory.textures++),it){X.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[Et]=[];for(let Ot=0;Ot<E.mipmaps.length;Ot++)X.__webglFramebuffer[Et][Ot]=i.createFramebuffer()}else X.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let Et=0;Et<E.mipmaps.length;Et++)X.__webglFramebuffer[Et]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let Et=0,Ot=ft.length;Et<Ot;Et++){let ce=n.get(ft[Et]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Ft(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Et=0;Et<ft.length;Et++){let Ot=ft[Et];X.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Et]);let ce=r.convert(Ot.format,Ot.colorSpace),yt=r.convert(Ot.type),Lt=v(Ot.internalFormat,ce,yt,Ot.colorSpace,I.isXRRenderTarget===!0),Xt=gt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Lt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,X.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),bt(i.TEXTURE_CUBE_MAP,E);for(let Et=0;Et<6;Et++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ot=0;Ot<E.mipmaps.length;Ot++)_t(X.__webglFramebuffer[Et][Ot],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ot);else _t(X.__webglFramebuffer[Et],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Et=0,Ot=ft.length;Et<Ot;Et++){let ce=ft[Et],yt=n.get(ce);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),bt(i.TEXTURE_2D,ce),_t(X.__webglFramebuffer,I,ce,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),g(ce)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,st.__webglTexture),bt(Et,E),E.mipmaps&&E.mipmaps.length>0)for(let Ot=0;Ot<E.mipmaps.length;Ot++)_t(X.__webglFramebuffer[Ot],I,E,i.COLOR_ATTACHMENT0,Et,Ot);else _t(X.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,Et,0);g(E)&&p(Et),e.unbindTexture()}I.depthBuffer&&zt(I)}function lt(I){let E=I.textures;for(let X=0,st=E.length;X<st;X++){let ft=E[X];if(g(ft)){let it=y(I),Dt=n.get(ft).__webglTexture;e.bindTexture(it,Dt),p(it),e.unbindTexture()}}}let mt=[],L=[];function Vt(I){if(I.samples>0){if(Ft(I)===!1){let E=I.textures,X=I.width,st=I.height,ft=i.COLOR_BUFFER_BIT,it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(I),Et=E.length>1;if(Et)for(let Ot=0;Ot<E.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ot=0;Ot<E.length;Ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ot]);let ce=n.get(E[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,X,st,0,0,X,st,ft,i.NEAREST),l===!0&&(mt.length=0,L.length=0,mt.push(i.COLOR_ATTACHMENT0+Ot),I.depthBuffer&&I.resolveDepthBuffer===!1&&(mt.push(it),L.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Ot=0;Ot<E.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ot]);let ce=n.get(E[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,ce,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function gt(I){return Math.min(s.maxSamples,I.samples)}function Ft(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function wt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Kt(I,E){let X=I.colorSpace,st=I.format,ft=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==qr&&X!==fs&&(we.getTransfer(X)===Oe?(st!==kn||ft!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function Tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=V,this.rebindTextures=qt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Ft}function M_(i,t){function e(n,s=fs){let r,o=we.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Fu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ou)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gp)return i.BYTE;if(n===xp)return i.SHORT;if(n===zo)return i.UNSIGNED_SHORT;if(n===Nu)return i.INT;if(n===qs)return i.UNSIGNED_INT;if(n===Ri)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===yp)return i.ALPHA;if(n===_p)return i.RGB;if(n===kn)return i.RGBA;if(n===Mp)return i.LUMINANCE;if(n===bp)return i.LUMINANCE_ALPHA;if(n===Pr)return i.DEPTH_COMPONENT;if(n===Or)return i.DEPTH_STENCIL;if(n===Bu)return i.RED;if(n===zu)return i.RED_INTEGER;if(n===wp)return i.RG;if(n===ku)return i.RG_INTEGER;if(n===Hu)return i.RGBA_INTEGER;if(n===Ka||n===Ja||n===ja||n===Qa)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wh||n===Sh||n===Eh||n===Th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ah||n===Rh||n===Ch)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ah||n===Rh)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ch)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ph||n===Ih||n===Lh||n===Dh||n===Uh||n===Nh||n===Fh||n===Oh||n===Bh||n===zh||n===kh||n===Hh||n===Vh||n===Gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ph)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===Wh||n===qh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sp||n===Xh||n===Yh||n===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hu=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ue=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},b_={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new _n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:w_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends ms{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=new uu,g=e.getContextAttributes(),p=null,y=null,v=[],_=[],S=new ot,w=null,A=new In;A.viewport=new ve;let R=new In;R.viewport=new ve;let b=[A,R],M=new hu,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ht=v[Q];return ht===void 0&&(ht=new Do,v[Q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Q){let ht=v[Q];return ht===void 0&&(ht=new Do,v[Q]=ht),ht.getGripSpace()},this.getHand=function(Q){let ht=v[Q];return ht===void 0&&(ht=new Do,v[Q]=ht),ht.getHandSpace()};function z(Q){let ht=_.indexOf(Q.inputSource);if(ht===-1)return;let _t=v[ht];_t!==void 0&&(_t.update(Q.inputSource,Q.frame,c||o),_t.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",K);for(let Q=0;Q<v.length;Q++){let ht=_[Q];ht!==null&&(_[Q]=null,v[Q].disconnect(ht))}P=null,O=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,y=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ri(f.framebufferWidth,f.framebufferHeight,{format:kn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,_t=null,rt=null;g.depth&&(rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?Or:Pr,_t=g.stencil?Fr:qs);let St={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ri(u.textureWidth,u.textureHeight,{format:kn,type:si,depthTexture:new ul(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(Q){for(let ht=0;ht<Q.removed.length;ht++){let _t=Q.removed[ht],rt=_.indexOf(_t);rt>=0&&(_[rt]=null,v[rt].disconnect(_t))}for(let ht=0;ht<Q.added.length;ht++){let _t=Q.added[ht],rt=_.indexOf(_t);if(rt===-1){for(let zt=0;zt<v.length;zt++)if(zt>=_.length){_.push(_t),rt=zt;break}else if(_[zt]===null){_[zt]=_t,rt=zt;break}if(rt===-1)break}let St=v[rt];St&&St.connect(_t)}}let q=new D,nt=new D;function V(Q,ht,_t){q.setFromMatrixPosition(ht.matrixWorld),nt.setFromMatrixPosition(_t.matrixWorld);let rt=q.distanceTo(nt),St=ht.projectionMatrix.elements,zt=_t.projectionMatrix.elements,qt=St[14]/(St[10]-1),se=St[14]/(St[10]+1),lt=(St[9]+1)/St[5],mt=(St[9]-1)/St[5],L=(St[8]-1)/St[0],Vt=(zt[8]+1)/zt[0],gt=qt*L,Ft=qt*Vt,wt=rt/(-L+Vt),Kt=wt*-L;if(ht.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Kt),Q.translateZ(wt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),St[10]===-1)Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Tt=qt+wt,I=se+wt,E=gt-Kt,X=Ft+(rt-Kt),st=lt*se/I*Tt,ft=mt*se/I*Tt;Q.projectionMatrix.makePerspective(E,X,st,ft,Tt,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function N(Q,ht){ht===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ht.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ht=Q.near,_t=Q.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),M.near=R.near=A.near=ht,M.far=R.far=A.far=_t,(P!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,O=M.far),A.layers.mask=Q.layers.mask|2,R.layers.mask=Q.layers.mask|4,M.layers.mask=A.layers.mask|R.layers.mask;let rt=Q.parent,St=M.cameras;N(M,rt);for(let zt=0;zt<St.length;zt++)N(St[zt],rt);St.length===2?V(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),Z(Q,M,rt)};function Z(Q,ht,_t){_t===null?Q.matrix.copy(ht.matrixWorld):(Q.matrix.copy(_t.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ht.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Kh*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let $=null;function bt(Q,ht){if(h=ht.getViewerPose(c||o),m=ht,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let rt=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let zt=0;zt<_t.length;zt++){let qt=_t[zt],se=null;if(f!==null)se=f.getViewport(qt);else{let mt=d.getViewSubImage(u,qt);se=mt.viewport,zt===0&&(t.setRenderTargetTextures(y,mt.colorTexture,u.ignoreDepthValues?void 0:mt.depthStencilTexture),t.setRenderTarget(y))}let lt=b[zt];lt===void 0&&(lt=new In,lt.layers.enable(zt),lt.viewport=new ve,b[zt]=lt),lt.matrix.fromArray(qt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(qt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(se.x,se.y,se.width,se.height),zt===0&&(M.matrix.copy(lt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push(lt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let zt=d.getDepthInformation(_t[0]);zt&&zt.isValid&&zt.texture&&x.init(t,zt,s.renderState)}}for(let _t=0;_t<v.length;_t++){let rt=_[_t],St=v[_t];rt!==null&&St!==void 0&&St.update(rt,ht,c||o)}$&&$(Q,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let ee=new Pp;ee.setAnimationLoop(bt),this.setAnimationLoop=function(Q){$=Q},this.dispose=function(){}}},zs=new Ln,E_=new me;function T_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Cp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,zs.copy(_),zs.x*=-1,zs.y*=-1,zs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),g.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(zs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));let S=v.program;n.updateUBOMapping(y,S);let w=t.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function h(y){let v=d();y.__bindingPointIndex=v;let _=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=s[y.id],_=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,A=_.length;w<A;w++){let R=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,M=R.length;b<M;b++){let P=R[b];if(f(P,w,b,S)===!0){let O=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],Y=0;for(let K=0;K<z.length;K++){let q=z[K],nt=x(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,O+Y,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,Y),Y+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,_,S){let w=y.value,A=v+"_"+_;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{let R=S[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return S[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(y){let v=y.uniforms,_=0,S=16;for(let A=0,R=v.length;A<R;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,P=b.length;M<P;M++){let O=b[M],z=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,K=z.length;Y<K;Y++){let q=z[Y],nt=x(q),V=_%S,N=V%nt.boundary,Z=V+N;_+=N,Z!==0&&S-Z<nt.storage&&(_+=S-Z),O.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=nt.storage}}}let w=_%S;return w>0&&(_+=S-w),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var fl=class{constructor(t={}){let{canvas:e=Ig(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zn,this.toneMapping=ds,this.toneMappingExposure=1;let _=this,S=!1,w=0,A=0,R=null,b=-1,M=null,P=new ve,O=new ve,z=null,Y=new re(0),K=0,q=e.width,nt=e.height,V=1,N=null,Z=null,$=new ve(0,0,q,nt),bt=new ve(0,0,q,nt),ee=!1,Q=new Go,ht=!1,_t=!1,rt=new me,St=new me,zt=new D,qt=new ve,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function mt(){return R===null?V:1}let L=n;function Vt(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),L===null){let F="webgl2";if(L=Vt(F,T),L===null)throw Vt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let gt,Ft,wt,Kt,Tt,I,E,X,st,ft,it,Dt,Et,Ot,ce,yt,Lt,Xt,Qt,Ut,he,Ht,ye,k;function Rt(){gt=new G1(L),gt.init(),Ht=new M_(L,gt),Ft=new O1(L,gt,t,Ht),wt=new v_(L,gt),Ft.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Kt=new X1(L),Tt=new r_,I=new __(L,gt,wt,Tt,Ft,Ht,Kt),E=new z1(_),X=new V1(_),st=new Qg(L),ye=new N1(L,st),ft=new W1(L,st,Kt,ye),it=new $1(L,ft,st,Kt),Qt=new Y1(L,Ft,I),yt=new B1(Tt),Dt=new s_(_,E,X,gt,Ft,ye,yt),Et=new T_(_,Tt),Ot=new a_,ce=new d_(gt),Xt=new U1(_,E,X,wt,it,f,l),Lt=new g_(_,it,Ft),k=new A_(L,Kt,Ft,wt),Ut=new F1(L,gt,Kt),he=new q1(L,gt,Kt),Kt.programs=Dt.programs,_.capabilities=Ft,_.extensions=gt,_.properties=Tt,_.renderLists=Ot,_.shadowMap=Lt,_.state=wt,_.info=Kt}Rt();let j=new fu(_,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(q,nt,!1))},this.getSize=function(T){return T.set(q,nt)},this.setSize=function(T,F,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,nt=F,e.width=Math.floor(T*V),e.height=Math.floor(F*V),G===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(q*V,nt*V).floor()},this.setDrawingBufferSize=function(T,F,G){q=T,nt=F,V=G,e.width=Math.floor(T*G),e.height=Math.floor(F*G),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy($)},this.setViewport=function(T,F,G,W){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,F,G,W),wt.viewport(P.copy($).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(bt)},this.setScissor=function(T,F,G,W){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,F,G,W),wt.scissor(O.copy(bt).multiplyScalar(V).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(T){wt.setScissorTest(ee=T)},this.setOpaqueSort=function(T){N=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(T=!0,F=!0,G=!0){let W=0;if(T){let B=!1;if(R!==null){let dt=R.texture.format;B=dt===Hu||dt===ku||dt===zu}if(B){let dt=R.texture.type,xt=dt===si||dt===qs||dt===zo||dt===Fr||dt===Fu||dt===Ou,ut=Xt.getClearColor(),Bt=Xt.getClearAlpha(),Zt=ut.r,ie=ut.g,Nt=ut.b;xt?(m[0]=Zt,m[1]=ie,m[2]=Nt,m[3]=Bt,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Zt,x[1]=ie,x[2]=Nt,x[3]=Bt,L.clearBufferiv(L.COLOR,0,x))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Ot.dispose(),ce.dispose(),Tt.dispose(),E.dispose(),X.dispose(),it.dispose(),ye.dispose(),k.dispose(),Dt.dispose(),j.dispose(),j.removeEventListener("sessionstart",ga),j.removeEventListener("sessionend",xa),Nn.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=Kt.autoReset,F=Lt.enabled,G=Lt.autoUpdate,W=Lt.needsUpdate,B=Lt.type;Rt(),Kt.autoReset=T,Lt.enabled=F,Lt.autoUpdate=G,Lt.needsUpdate=W,Lt.type=B}function ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Jt(T){let F=T.target;F.removeEventListener("dispose",Jt),Gt(F)}function Gt(T){nn(T),Tt.remove(T)}function nn(T){let F=Tt.get(T).programs;F!==void 0&&(F.forEach(function(G){Dt.releaseProgram(G)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,G,W,B,dt){F===null&&(F=se);let xt=B.isMesh&&B.matrixWorld.determinant()<0,ut=oe(T,F,G,W,B);wt.setMaterial(W,xt);let Bt=G.index,Zt=1;if(W.wireframe===!0){if(Bt=ft.getWireframeAttribute(G),Bt===void 0)return;Zt=2}let ie=G.drawRange,Nt=G.attributes.position,ae=ie.start*Zt,Re=(ie.start+ie.count)*Zt;dt!==null&&(ae=Math.max(ae,dt.start*Zt),Re=Math.min(Re,(dt.start+dt.count)*Zt)),Bt!==null?(ae=Math.max(ae,0),Re=Math.min(Re,Bt.count)):Nt!=null&&(ae=Math.max(ae,0),Re=Math.min(Re,Nt.count));let Me=Re-ae;if(Me<0||Me===1/0)return;ye.setup(B,W,ut,G,Bt);let Ze,fe=Ut;if(Bt!==null&&(Ze=st.get(Bt),fe=he,fe.setIndex(Ze)),B.isMesh)W.wireframe===!0?(wt.setLineWidth(W.wireframeLinewidth*mt()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(B.isLine){let kt=W.linewidth;kt===void 0&&(kt=1),wt.setLineWidth(kt*mt()),B.isLineSegments?fe.setMode(L.LINES):B.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else B.isPoints?fe.setMode(L.POINTS):B.isSprite&&fe.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)fe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))fe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let kt=B._multiDrawStarts,xn=B._multiDrawCounts,ge=B._multiDrawCount,Fn=Bt?st.get(Bt).bytesPerElement:1,di=Tt.get(W).currentProgram.getUniforms();for(let En=0;En<ge;En++)di.setValue(L,"_gl_DrawID",En),fe.render(kt[En]/Fn,xn[En])}else if(B.isInstancedMesh)fe.renderInstances(ae,Me,B.count);else if(G.isInstancedBufferGeometry){let kt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xn=Math.min(G.instanceCount,kt);fe.renderInstances(ae,Me,xn)}else fe.render(ae,Me)};function de(T,F,G){T.transparent===!0&&T.side===He&&T.forceSinglePass===!1?(T.side=Yn,T.needsUpdate=!0,Cs(T,F,G),T.side=ps,T.needsUpdate=!0,Cs(T,F,G),T.side=He):Cs(T,F,G)}this.compile=function(T,F,G=null){G===null&&(G=T),p=ce.get(G),p.init(F),v.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let dt=B.material;if(dt)if(Array.isArray(dt))for(let xt=0;xt<dt.length;xt++){let ut=dt[xt];de(ut,G,B),W.add(ut)}else de(dt,G,B),W.add(dt)}),v.pop(),p=null,W},this.compileAsync=function(T,F,G=null){let W=this.compile(T,F,G);return new Promise(B=>{function dt(){if(W.forEach(function(xt){Tt.get(xt).currentProgram.isReady()&&W.delete(xt)}),W.size===0){B(T);return}setTimeout(dt,10)}gt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Ge=null;function ne(T){Ge&&Ge(T)}function ga(){Nn.stop()}function xa(){Nn.start()}let Nn=new Pp;Nn.setAnimationLoop(ne),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(T){Ge=T,j.setAnimationLoop(T),T===null?Nn.stop():Nn.start()},j.addEventListener("sessionstart",ga),j.addEventListener("sessionend",xa),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,R),p=ce.get(T,v.length),p.init(F),v.push(p),St.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Q.setFromProjectionMatrix(St),_t=this.localClippingEnabled,ht=yt.init(this.clippingPlanes,_t),g=Ot.get(T,y.length),g.init(),y.push(g),j.enabled===!0&&j.isPresenting===!0){let dt=_.xr.getDepthSensingMesh();dt!==null&&Sn(dt,F,-1/0,_.sortObjects)}Sn(T,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(N,Z),lt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,lt&&Xt.addToRenderList(g,T),this.info.render.frame++,ht===!0&&yt.beginShadows();let G=p.state.shadowsArray;Lt.render(G,T,F),ht===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,B=g.transmissive;if(p.setupLights(),F.isArrayCamera){let dt=F.cameras;if(B.length>0)for(let xt=0,ut=dt.length;xt<ut;xt++){let Bt=dt[xt];or(W,B,T,Bt)}lt&&Xt.render(T);for(let xt=0,ut=dt.length;xt<ut;xt++){let Bt=dt[xt];Di(g,T,Bt,Bt.viewport)}}else B.length>0&&or(W,B,T,F),lt&&Xt.render(T),Di(g,T,F);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,F),ye.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ht===!0&&yt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Sn(T,F,G,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Q.intersectsSprite(T)){W&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(St);let xt=it.update(T),ut=T.material;ut.visible&&g.push(T,xt,ut,G,qt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Q.intersectsObject(T))){let xt=it.update(T),ut=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),qt.copy(xt.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(St)),Array.isArray(ut)){let Bt=xt.groups;for(let Zt=0,ie=Bt.length;Zt<ie;Zt++){let Nt=Bt[Zt],ae=ut[Nt.materialIndex];ae&&ae.visible&&g.push(T,xt,ae,G,qt.z,Nt)}}else ut.visible&&g.push(T,xt,ut,G,qt.z,null)}}let dt=T.children;for(let xt=0,ut=dt.length;xt<ut;xt++)Sn(dt[xt],F,G,W)}function Di(T,F,G,W){let B=T.opaque,dt=T.transmissive,xt=T.transparent;p.setupLightsView(G),ht===!0&&yt.setGlobalState(_.clippingPlanes,G),W&&wt.viewport(P.copy(W)),B.length>0&&Rs(B,F,G),dt.length>0&&Rs(dt,F,G),xt.length>0&&Rs(xt,F,G),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function or(T,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ri(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Zi:si,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let dt=p.state.transmissionRenderTarget[W.id],xt=W.viewport||P;dt.setSize(xt.z,xt.w);let ut=_.getRenderTarget();_.setRenderTarget(dt),_.getClearColor(Y),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),lt&&Xt.render(G);let Bt=_.toneMapping;_.toneMapping=ds;let Zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ht===!0&&yt.setGlobalState(_.clippingPlanes,W),Rs(T,G,W),I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Nt=0,ae=F.length;Nt<ae;Nt++){let Re=F[Nt],Me=Re.object,Ze=Re.geometry,fe=Re.material,kt=Re.group;if(fe.side===He&&Me.layers.test(W.layers)){let xn=fe.side;fe.side=Yn,fe.needsUpdate=!0,is(Me,G,W,Ze,fe,kt),fe.side=xn,fe.needsUpdate=!0,ie=!0}}ie===!0&&(I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt))}_.setRenderTarget(ut),_.setClearColor(Y,K),Zt!==void 0&&(W.viewport=Zt),_.toneMapping=Bt}function Rs(T,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,dt=T.length;B<dt;B++){let xt=T[B],ut=xt.object,Bt=xt.geometry,Zt=W===null?xt.material:W,ie=xt.group;ut.layers.test(G.layers)&&is(ut,F,G,Bt,Zt,ie)}}function is(T,F,G,W,B,dt){T.onBeforeRender(_,F,G,W,B,dt),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,F,G,W,T,dt),B.transparent===!0&&B.side===He&&B.forceSinglePass===!1?(B.side=Yn,B.needsUpdate=!0,_.renderBufferDirect(G,F,W,B,T,dt),B.side=ps,B.needsUpdate=!0,_.renderBufferDirect(G,F,W,B,T,dt),B.side=He):_.renderBufferDirect(G,F,W,B,T,dt),T.onAfterRender(_,F,G,W,B,dt)}function Cs(T,F,G){F.isScene!==!0&&(F=se);let W=Tt.get(T),B=p.state.lights,dt=p.state.shadowsArray,xt=B.state.version,ut=Dt.getParameters(T,B.state,dt,F,G),Bt=Dt.getProgramCacheKey(ut),Zt=W.programs;W.environment=T.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(T.isMeshStandardMaterial?X:E).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Zt===void 0&&(T.addEventListener("dispose",Jt),Zt=new Map,W.programs=Zt);let ie=Zt.get(Bt);if(ie!==void 0){if(W.currentProgram===ie&&W.lightsStateVersion===xt)return Be(T,ut),ie}else ut.uniforms=Dt.getUniforms(T),T.onBeforeCompile(ut,_),ie=Dt.acquireProgram(ut,Bt),Zt.set(Bt,ie),W.uniforms=ut.uniforms;let Nt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=yt.uniform),Be(T,ut),W.needsLights=an(T),W.lightsStateVersion=xt,W.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=ie,W.uniformsList=null,ie}function va(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Lr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Be(T,F){let G=Tt.get(T);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function oe(T,F,G,W,B){F.isScene!==!0&&(F=se),I.resetTextureUnits();let dt=F.fog,xt=W.isMeshStandardMaterial?F.environment:null,ut=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:qr,Bt=(W.isMeshStandardMaterial?X:E).get(W.envMap||xt),Zt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ie=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!G.morphAttributes.position,ae=!!G.morphAttributes.normal,Re=!!G.morphAttributes.color,Me=ds;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Me=_.toneMapping);let Ze=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,fe=Ze!==void 0?Ze.length:0,kt=Tt.get(W),xn=p.state.lights;if(ht===!0&&(_t===!0||T!==M)){let ln=T===M&&W.id===b;yt.setState(W,T,ln)}let ge=!1;W.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==xn.state.version||kt.outputColorSpace!==ut||B.isBatchedMesh&&kt.batching===!1||!B.isBatchedMesh&&kt.batching===!0||B.isBatchedMesh&&kt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&kt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&kt.instancing===!1||!B.isInstancedMesh&&kt.instancing===!0||B.isSkinnedMesh&&kt.skinning===!1||!B.isSkinnedMesh&&kt.skinning===!0||B.isInstancedMesh&&kt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&kt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&kt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&kt.instancingMorph===!1&&B.morphTexture!==null||kt.envMap!==Bt||W.fog===!0&&kt.fog!==dt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==yt.numPlanes||kt.numIntersection!==yt.numIntersection)||kt.vertexAlphas!==Zt||kt.vertexTangents!==ie||kt.morphTargets!==Nt||kt.morphNormals!==ae||kt.morphColors!==Re||kt.toneMapping!==Me||kt.morphTargetsCount!==fe)&&(ge=!0):(ge=!0,kt.__version=W.version);let Fn=kt.currentProgram;ge===!0&&(Fn=Cs(W,F,B));let di=!1,En=!1,Ui=!1,be=Fn.getUniforms(),Jn=kt.uniforms;if(wt.useProgram(Fn.program)&&(di=!0,En=!0,Ui=!0),W.id!==b&&(b=W.id,En=!0),di||M!==T){wt.buffers.depth.getReversed()?(rt.copy(T.projectionMatrix),Dg(rt),Ug(rt),be.setValue(L,"projectionMatrix",rt)):be.setValue(L,"projectionMatrix",T.projectionMatrix),be.setValue(L,"viewMatrix",T.matrixWorldInverse);let jn=be.map.cameraPosition;jn!==void 0&&jn.setValue(L,zt.setFromMatrixPosition(T.matrixWorld)),Ft.logarithmicDepthBuffer&&be.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&be.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,En=!0,Ui=!0)}if(B.isSkinnedMesh){be.setOptional(L,B,"bindMatrix"),be.setOptional(L,B,"bindMatrixInverse");let ln=B.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),be.setValue(L,"boneTexture",ln.boneTexture,I))}B.isBatchedMesh&&(be.setOptional(L,B,"batchingTexture"),be.setValue(L,"batchingTexture",B._matricesTexture,I),be.setOptional(L,B,"batchingIdTexture"),be.setValue(L,"batchingIdTexture",B._indirectTexture,I),be.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&be.setValue(L,"batchingColorTexture",B._colorsTexture,I));let ss=G.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&Qt.update(B,G,Fn),(En||kt.receiveShadow!==B.receiveShadow)&&(kt.receiveShadow=B.receiveShadow,be.setValue(L,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Jn.envMap.value=Bt,Jn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Jn.envMapIntensity.value=F.environmentIntensity),En&&(be.setValue(L,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Xe(Jn,Ui),dt&&W.fog===!0&&Et.refreshFogUniforms(Jn,dt),Et.refreshMaterialUniforms(Jn,W,V,nt,p.state.transmissionRenderTarget[T.id]),Lr.upload(L,va(kt),Jn,I)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Lr.upload(L,va(kt),Jn,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&be.setValue(L,"center",B.center),be.setValue(L,"modelViewMatrix",B.modelViewMatrix),be.setValue(L,"normalMatrix",B.normalMatrix),be.setValue(L,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let ln=W.uniformsGroups;for(let jn=0,Qn=ln.length;jn<Qn;jn++){let J=ln[jn];k.update(J,Fn),k.bind(J,Fn)}}return Fn}function Xe(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function an(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,F,G){Tt.get(T.texture).__webglTexture=F,Tt.get(T.depthTexture).__webglTexture=G;let W=Tt.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let G=Tt.get(T);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,G=0){R=T,w=F,A=G;let W=!0,B=null,dt=!1,xt=!1;if(T){let Bt=Tt.get(T);if(Bt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Bt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Bt.__hasExternalTextures)I.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Nt=T.depthTexture;if(Bt.__boundDepthTexture!==Nt){if(Nt!==null&&Tt.has(Nt)&&(T.width!==Nt.image.width||T.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let Zt=T.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(xt=!0);let ie=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ie[F])?B=ie[F][G]:B=ie[F],dt=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?B=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(ie)?B=ie[G]:B=ie,P.copy(T.viewport),O.copy(T.scissor),z=T.scissorTest}else P.copy($).multiplyScalar(V).floor(),O.copy(bt).multiplyScalar(V).floor(),z=ee;if(wt.bindFramebuffer(L.FRAMEBUFFER,B)&&W&&wt.drawBuffers(T,B),wt.viewport(P),wt.scissor(O),wt.setScissorTest(z),dt){let Bt=Tt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Bt.__webglTexture,G)}else if(xt){let Bt=Tt.get(T.texture),Zt=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.__webglTexture,G||0,Zt)}b=-1},this.readRenderTargetPixels=function(T,F,G,W,B,dt,xt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(ut=ut[xt]),ut){wt.bindFramebuffer(L.FRAMEBUFFER,ut);try{let Bt=T.texture,Zt=Bt.format,ie=Bt.type;if(!Ft.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&G>=0&&G<=T.height-B&&L.readPixels(F,G,W,B,Ht.convert(Zt),Ht.convert(ie),dt)}finally{let Bt=R!==null?Tt.get(R).__webglFramebuffer:null;wt.bindFramebuffer(L.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,F,G,W,B,dt,xt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(ut=ut[xt]),ut){let Bt=T.texture,Zt=Bt.format,ie=Bt.type;if(!Ft.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-W&&G>=0&&G<=T.height-B){wt.bindFramebuffer(L.FRAMEBUFFER,ut);let Nt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),L.readPixels(F,G,W,B,Ht.convert(Zt),Ht.convert(ie),0);let ae=R!==null?Tt.get(R).__webglFramebuffer:null;wt.bindFramebuffer(L.FRAMEBUFFER,ae);let Re=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Lg(L,Re,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.deleteBuffer(Nt),L.deleteSync(Re),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,G=0){T.isTexture!==!0&&(Io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let W=Math.pow(2,-G),B=Math.floor(T.image.width*W),dt=Math.floor(T.image.height*W),xt=F!==null?F.x:0,ut=F!==null?F.y:0;I.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,xt,ut,B,dt),wt.unbindTexture()},this.copyTextureToTexture=function(T,F,G=null,W=null,B=0){T.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],F=arguments[2],B=arguments[3]||0,G=null);let dt,xt,ut,Bt,Zt,ie,Nt,ae,Re,Me=T.isCompressedTexture?T.mipmaps[B]:T.image;G!==null?(dt=G.max.x-G.min.x,xt=G.max.y-G.min.y,ut=G.isBox3?G.max.z-G.min.z:1,Bt=G.min.x,Zt=G.min.y,ie=G.isBox3?G.min.z:0):(dt=Me.width,xt=Me.height,ut=Me.depth||1,Bt=0,Zt=0,ie=0),W!==null?(Nt=W.x,ae=W.y,Re=W.z):(Nt=0,ae=0,Re=0);let Ze=Ht.convert(F.format),fe=Ht.convert(F.type),kt;F.isData3DTexture?(I.setTexture3D(F,0),kt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),kt=L.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let xn=L.getParameter(L.UNPACK_ROW_LENGTH),ge=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Fn=L.getParameter(L.UNPACK_SKIP_PIXELS),di=L.getParameter(L.UNPACK_SKIP_ROWS),En=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ie);let Ui=T.isDataArrayTexture||T.isData3DTexture,be=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Jn=Tt.get(T),ss=Tt.get(F),ln=Tt.get(Jn.__renderTarget),jn=Tt.get(ss.__renderTarget);wt.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),wt.bindFramebuffer(L.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Qn=0;Qn<ut;Qn++)Ui&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,B,ie+Qn),T.isDepthTexture?(be&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,B,Re+Qn),L.blitFramebuffer(Bt,Zt,dt,xt,Nt,ae,dt,xt,L.DEPTH_BUFFER_BIT,L.NEAREST)):be?L.copyTexSubImage3D(kt,B,Nt,ae,Re+Qn,Bt,Zt,dt,xt):L.copyTexSubImage2D(kt,B,Nt,ae,Re+Qn,Bt,Zt,dt,xt);wt.bindFramebuffer(L.READ_FRAMEBUFFER,null),wt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else be?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(kt,B,Nt,ae,Re,dt,xt,ut,Ze,fe,Me.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,B,Nt,ae,Re,dt,xt,ut,Ze,Me.data):L.texSubImage3D(kt,B,Nt,ae,Re,dt,xt,ut,Ze,fe,Me):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Nt,ae,dt,xt,Ze,fe,Me.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Nt,ae,Me.width,Me.height,Ze,Me.data):L.texSubImage2D(L.TEXTURE_2D,B,Nt,ae,dt,xt,Ze,fe,Me);L.pixelStorei(L.UNPACK_ROW_LENGTH,xn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fn),L.pixelStorei(L.UNPACK_SKIP_ROWS,di),L.pixelStorei(L.UNPACK_SKIP_IMAGES,En),B===0&&F.generateMipmaps&&L.generateMipmap(kt),wt.unbindTexture()},this.copyTextureToTexture3D=function(T,F,G=null,W=null,B=0){return T.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,T=arguments[2],F=arguments[3],B=arguments[4]||0),Io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,G,W,B)},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,wt.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var kr=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xs=class extends _n{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ii,h=ii,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new me,jd=new me,Ga=[],Qd=new Yi,R_=new me,Ao=new le,Ro=new gs,dl=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,R_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Qd.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Qd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Ro.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),t.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),jd.multiplyMatrices(n,Tr),Ao.matrixWorld=jd,Ao.raycast(t,Ga);for(let o=0,a=Ga.length;o<a;o++){let l=Ga[o];l.instanceId=r,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,Bu,Ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var qo=class extends xs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pl=new D,ml=new D,tp=new me,Co=new ko,Wa=new gs,lh=new D,ep=new D,du=class extends oi{constructor(t=new Ae,e=new qo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)pl.fromBufferAttribute(e,s-1),ml.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=pl.distanceTo(ml);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,t.ray.intersectsSphere(Wa)===!1)return;tp.copy(s).invert(),Co.copy(t.ray).applyMatrix4(tp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),y=h.getX(x+1),v=qa(this,t,Co,l,p,y);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=qa(this,t,Co,l,x,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=qa(this,t,Co,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=qa(this,t,Co,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qa(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(pl.fromBufferAttribute(o,s),ml.fromBufferAttribute(o,r),e.distanceSqToSegment(pl,ml,lh,ep)>n)return;lh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(lh);if(!(l<t.near||l>t.far))return{distance:l,point:ep.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var np=new D,ip=new D,gl=class extends du{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)np.fromBufferAttribute(e,s),ip.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+np.distanceTo(ip);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xl=class extends _n{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],o=[],a=new D,l=new me;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(mn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(mn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xo=class extends ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pu=class extends Xo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xa=new D,ch=new Gu,hh=new Gu,uh=new Gu,vs=class extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),c=Xa);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ch.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),hh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),uh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),hh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),uh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ch.calc(l),hh.calc(l),uh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function C_(i,t){let e=1-i;return e*e*t}function P_(i,t){return 2*(1-i)*i*t}function I_(i,t){return i*i*t}function Uo(i,t,e,n){return C_(i,t)+P_(i,e)+I_(i,n)}function L_(i,t){let e=1-i;return e*e*e*t}function D_(i,t){let e=1-i;return 3*e*e*i*t}function U_(i,t){return 3*(1-i)*i*i*t}function N_(i,t){return i*i*i*t}function No(i,t,e,n,s){return L_(i,t)+D_(i,e)+U_(i,n)+N_(i,s)}var vl=class extends ui{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mu=class extends ui{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y),No(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends ui{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gu=class extends ui{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends ui{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends ui{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Uo(t,s.x,r.x,o.x),Uo(t,s.y,r.y,o.y),Uo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(sp(a,l.x,c.x,h.x,d.x),sp(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},wl=Object.freeze({__proto__:null,ArcCurve:pu,CatmullRomCurve3:vs,CubicBezierCurve:vl,CubicBezierCurve3:mu,EllipseCurve:Xo,LineCurve:yl,LineCurve3:gu,QuadraticBezierCurve:_l,QuadraticBezierCurve3:Ml,SplineCurve:bl}),xu=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wl[s.type]().fromJSON(s))}return this}},Hr=class extends xu{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yl(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _l(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new vl(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new bl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Xo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ys=class i extends Ae{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=mn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new D,u=new ot,f=new D,m=new D,x=new D,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let v=n+y*h*s,_=Math.sin(v),S=Math.cos(v);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*_,d.y=t[w].y,d.z=t[w].x*S,o.push(d.x,d.y,d.z),u.x=y/e,u.y=w/(t.length-1),a.push(u.x,u.y);let A=l[3*w+0]*_,R=l[3*w+1],b=l[3*w+0]*S;c.push(A,R,b)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,S=_,w=_+t.length,A=_+t.length+1,R=_+1;r.push(S,w,R),r.push(A,R,w)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _s=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ii=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function y(){let _=new D,S=new D,w=0,A=(e-t)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,P=M*(e-t)+t;for(let O=0;O<=s;O++){let z=O/s,Y=z*l+a,K=Math.sin(Y),q=Math.cos(Y);S.x=P*K,S.y=-M*n+g,S.z=P*q,d.push(S.x,S.y,S.z),_.set(K,A,q).normalize(),u.push(_.x,_.y,_.z),f.push(z,1-M),b.push(m++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=x[b][R],P=x[b+1][R],O=x[b+1][R+1],z=x[b][R+1];(t>0||b!==0)&&(h.push(M,P,z),w+=3),(e>0||b!==r-1)&&(h.push(P,O,z),w+=3)}c.addGroup(p,w,0),p+=w}function v(_){let S=m,w=new ot,A=new D,R=0,b=_===!0?t:e,M=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),m++;let P=m;for(let O=0;O<=s;O++){let Y=O/s*l+a,K=Math.cos(Y),q=Math.sin(Y);A.x=b*q,A.y=g*M,A.z=b*K,d.push(A.x,A.y,A.z),u.push(0,M,0),w.x=K*.5+.5,w.y=q*.5*M+.5,f.push(w.x,w.y),m++}for(let O=0;O<s;O++){let z=S+O,Y=P+O;_===!0?h.push(Y,Y+1,z):h.push(Y+1,Y,z),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vu=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new D,_=new D,S=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],v),f(e[w+1],_),f(e[w+2],S),l(v,_,S,y)}function l(y,v,_,S){let w=S+1,A=[];for(let R=0;R<=w;R++){A[R]=[];let b=y.clone().lerp(_,R/w),M=v.clone().lerp(_,R/w),P=w-R;for(let O=0;O<=P;O++)O===0&&R===w?A[R][O]=b:A[R][O]=b.clone().lerp(M,O/P)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){let M=Math.floor(b/2);b%2===0?(u(A[R][M+1]),u(A[R+1][M]),u(A[R][M])):(u(A[R][M+1]),u(A[R+1][M+1]),u(A[R+1][M]))}}function c(y){let v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new D;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(_,1-S)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],S=o[y+4],w=Math.max(v,_,S),A=Math.min(v,_,S);w>.9&&A<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let y=new D,v=new D,_=new D,S=new D,w=new ot,A=new ot,R=new ot;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),w.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),S.copy(y).add(v).add(_).divideScalar(3);let P=g(S);x(w,M+0,y,P),x(A,M+2,v,P),x(R,M+4,_,P)}}function x(y,v,_,S){S<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Yo=class extends Hr{constructor(t){super(t),this.uuid=Yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hr().fromJSON(s))}return this}},F_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Np(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=H_(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)d=i[m],u=i[m+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return $o(r,o,e,a,l,f,0),o}};function Np(i,t,e,n,s){let r,o;if(s===j_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=rp(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=rp(r,i[r],i[r+1],o);return o&&Ll(o,o.next)&&(Ko(o),o=o.next),o}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ll(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&X_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?B_(i,n,s,r):O_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ko(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=z_(Ys(i),t,e),$o(i,t,e,n,s,r,2)):o===2&&k_(i,t,e,n,s,r):$o(Ys(i),t,e,n,s,r,1);break}}}function O_(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Rr(s,a,r,l,o,c,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function B_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,p=yu(f,m,t,e,n),y=yu(x,g,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Rr(a,h,l,d,c,u,v.x,v.y)&&Ye(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Rr(a,h,l,d,c,u,_.x,_.y)&&Ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Rr(a,h,l,d,c,u,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Rr(a,h,l,d,c,u,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function z_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ll(s,r)&&Fp(s,n,n.next,r)&&Zo(s,r)&&Zo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ko(n),Ko(n.next),n=i=r),n=n.next}while(n!==i);return Ys(n)}function k_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Z_(o,a)){let l=Op(o,a);o=Ys(o,o.next),l=Ys(l,l.next),$o(o,t,e,n,s,r,0),$o(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function H_(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Np(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push($_(c));for(s.sort(V_),r=0;r<s.length;r++)e=G_(s[r],e);return e}function V_(i,t){return i.x-t.x}function G_(i,t){let e=W_(i,t);if(!e)return t;let n=Op(e,i);return Ys(n,n.next),Ys(e,e.next)}function W_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Rr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Zo(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&q_(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function q_(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function X_(i,t,e,n){let s=i;do s.z===0&&(s.z=yu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Y_(s)}function Y_(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function yu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Z_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!K_(i,t)&&(Zo(i,t)&&Zo(t,i)&&J_(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||Ll(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ll(i,t){return i.x===t.x&&i.y===t.y}function Fp(i,t,e,n){let s=$a(Ye(i,t,e)),r=$a(Ye(i,t,n)),o=$a(Ye(e,n,i)),a=$a(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&Ya(i,e,t)||r===0&&Ya(i,n,t)||o===0&&Ya(e,i,n)||a===0&&Ya(e,t,n))}function Ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $a(i){return i>0?1:i<0?-1:0}function K_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zo(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function J_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Op(i,t){let e=new _u(i.i,i.x,i.y),n=new _u(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rp(i,t,e,n){let s=new _u(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _u(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function j_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fo=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];op(t),ap(n,t);let o=t.length;e.forEach(op);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ap(n,e[l]);let a=F_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function op(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ap(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Sl=class i extends Ae{constructor(t=new Yo([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Q_,v,_=!1,S,w,A,R;p&&(v=p.getSpacedPoints(h),_=!0,u=!1,S=p.computeFrenetFrames(h,!1),w=new D,A=new D,R=new D),u||(g=0,f=0,m=0,x=0);let b=a.extractPoints(c),M=b.shape,P=b.holes;if(!Fo.isClockWise(M)){M=M.reverse();for(let lt=0,mt=P.length;lt<mt;lt++){let L=P[lt];Fo.isClockWise(L)&&(P[lt]=L.reverse())}}let z=Fo.triangulateShape(M,P),Y=M;for(let lt=0,mt=P.length;lt<mt;lt++){let L=P[lt];M=M.concat(L)}function K(lt,mt,L){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(mt,L)}let q=M.length,nt=z.length;function V(lt,mt,L){let Vt,gt,Ft,wt=lt.x-mt.x,Kt=lt.y-mt.y,Tt=L.x-lt.x,I=L.y-lt.y,E=wt*wt+Kt*Kt,X=wt*I-Kt*Tt;if(Math.abs(X)>Number.EPSILON){let st=Math.sqrt(E),ft=Math.sqrt(Tt*Tt+I*I),it=mt.x-Kt/st,Dt=mt.y+wt/st,Et=L.x-I/ft,Ot=L.y+Tt/ft,ce=((Et-it)*I-(Ot-Dt)*Tt)/(wt*I-Kt*Tt);Vt=it+wt*ce-lt.x,gt=Dt+Kt*ce-lt.y;let yt=Vt*Vt+gt*gt;if(yt<=2)return new ot(Vt,gt);Ft=Math.sqrt(yt/2)}else{let st=!1;wt>Number.EPSILON?Tt>Number.EPSILON&&(st=!0):wt<-Number.EPSILON?Tt<-Number.EPSILON&&(st=!0):Math.sign(Kt)===Math.sign(I)&&(st=!0),st?(Vt=-Kt,gt=wt,Ft=Math.sqrt(E)):(Vt=wt,gt=Kt,Ft=Math.sqrt(E/2))}return new ot(Vt/Ft,gt/Ft)}let N=[];for(let lt=0,mt=Y.length,L=mt-1,Vt=lt+1;lt<mt;lt++,L++,Vt++)L===mt&&(L=0),Vt===mt&&(Vt=0),N[lt]=V(Y[lt],Y[L],Y[Vt]);let Z=[],$,bt=N.concat();for(let lt=0,mt=P.length;lt<mt;lt++){let L=P[lt];$=[];for(let Vt=0,gt=L.length,Ft=gt-1,wt=Vt+1;Vt<gt;Vt++,Ft++,wt++)Ft===gt&&(Ft=0),wt===gt&&(wt=0),$[Vt]=V(L[Vt],L[Ft],L[wt]);Z.push($),bt=bt.concat($)}for(let lt=0;lt<g;lt++){let mt=lt/g,L=f*Math.cos(mt*Math.PI/2),Vt=m*Math.sin(mt*Math.PI/2)+x;for(let gt=0,Ft=Y.length;gt<Ft;gt++){let wt=K(Y[gt],N[gt],Vt);rt(wt.x,wt.y,-L)}for(let gt=0,Ft=P.length;gt<Ft;gt++){let wt=P[gt];$=Z[gt];for(let Kt=0,Tt=wt.length;Kt<Tt;Kt++){let I=K(wt[Kt],$[Kt],Vt);rt(I.x,I.y,-L)}}}let ee=m+x;for(let lt=0;lt<q;lt++){let mt=u?K(M[lt],bt[lt],ee):M[lt];_?(A.copy(S.normals[0]).multiplyScalar(mt.x),w.copy(S.binormals[0]).multiplyScalar(mt.y),R.copy(v[0]).add(A).add(w),rt(R.x,R.y,R.z)):rt(mt.x,mt.y,0)}for(let lt=1;lt<=h;lt++)for(let mt=0;mt<q;mt++){let L=u?K(M[mt],bt[mt],ee):M[mt];_?(A.copy(S.normals[lt]).multiplyScalar(L.x),w.copy(S.binormals[lt]).multiplyScalar(L.y),R.copy(v[lt]).add(A).add(w),rt(R.x,R.y,R.z)):rt(L.x,L.y,d/h*lt)}for(let lt=g-1;lt>=0;lt--){let mt=lt/g,L=f*Math.cos(mt*Math.PI/2),Vt=m*Math.sin(mt*Math.PI/2)+x;for(let gt=0,Ft=Y.length;gt<Ft;gt++){let wt=K(Y[gt],N[gt],Vt);rt(wt.x,wt.y,d+L)}for(let gt=0,Ft=P.length;gt<Ft;gt++){let wt=P[gt];$=Z[gt];for(let Kt=0,Tt=wt.length;Kt<Tt;Kt++){let I=K(wt[Kt],$[Kt],Vt);_?rt(I.x,I.y+v[h-1].y,v[h-1].x+L):rt(I.x,I.y,d+L)}}}Q(),ht();function Q(){let lt=s.length/3;if(u){let mt=0,L=q*mt;for(let Vt=0;Vt<nt;Vt++){let gt=z[Vt];St(gt[2]+L,gt[1]+L,gt[0]+L)}mt=h+g*2,L=q*mt;for(let Vt=0;Vt<nt;Vt++){let gt=z[Vt];St(gt[0]+L,gt[1]+L,gt[2]+L)}}else{for(let mt=0;mt<nt;mt++){let L=z[mt];St(L[2],L[1],L[0])}for(let mt=0;mt<nt;mt++){let L=z[mt];St(L[0]+q*h,L[1]+q*h,L[2]+q*h)}}n.addGroup(lt,s.length/3-lt,0)}function ht(){let lt=s.length/3,mt=0;_t(Y,mt),mt+=Y.length;for(let L=0,Vt=P.length;L<Vt;L++){let gt=P[L];_t(gt,mt),mt+=gt.length}n.addGroup(lt,s.length/3-lt,1)}function _t(lt,mt){let L=lt.length;for(;--L>=0;){let Vt=L,gt=L-1;gt<0&&(gt=lt.length-1);for(let Ft=0,wt=h+g*2;Ft<wt;Ft++){let Kt=q*Ft,Tt=q*(Ft+1),I=mt+Vt+Kt,E=mt+gt+Kt,X=mt+gt+Tt,st=mt+Vt+Tt;zt(I,E,X,st)}}}function rt(lt,mt,L){l.push(lt),l.push(mt),l.push(L)}function St(lt,mt,L){qt(lt),qt(mt),qt(L);let Vt=s.length/3,gt=y.generateTopUV(n,s,Vt-3,Vt-2,Vt-1);se(gt[0]),se(gt[1]),se(gt[2])}function zt(lt,mt,L,Vt){qt(lt),qt(mt),qt(Vt),qt(mt),qt(L),qt(Vt);let gt=s.length/3,Ft=y.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);se(Ft[0]),se(Ft[1]),se(Ft[3]),se(Ft[1]),se(Ft[2]),se(Ft[3])}function qt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function se(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tM(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wl[s.type]().fromJSON(s)),new i(n,t.options)}},Q_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-d),new ot(u,1-m),new ot(x,1-p)]:[new ot(a,1-l),new ot(h,1-d),new ot(f,1-m),new ot(g,1-p)]}};function tM(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jo=class i extends vu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var El=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,d=new D,u=new D;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vr=class i extends Ae{constructor(t=new Ml(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new ot,h=new D,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(f,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),p()}function g(v){h=t.getPointAt(v/e,h);let _=o.normals[v],S=o.binormals[v];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,R=Math.sin(A),b=-Math.cos(A);l.x=b*_.x+R*S.x,l.y=b*_.y+R*S.y,l.z=b*_.z+R*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let S=(s+1)*(v-1)+(_-1),w=(s+1)*v+(_-1),A=(s+1)*v+_,R=(s+1)*(v-1)+_;m.push(S,w,R),m.push(w,A,R)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new wl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var qe=class extends xs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ep,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dn=class extends qe{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Za(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function eM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mu=class extends Gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nd,endingEnd:nd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case id:r=t,a=2*e-n;break;case sd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case id:o=t,l=2*n-e;break;case sd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+y*o[c+S]+v*o[l+S]+_*o[d+S];return r}},bu=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},wu=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Za(e,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Za(t.times,Array),values:Za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case nl:e=this.InterpolantFactoryMethodDiscrete;break;case Zh:e=this.InterpolantFactoryMethodLinear;break;case Dc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nl;case this.InterpolantFactoryMethodLinear:return Zh;case this.InterpolantFactoryMethodSmooth:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&eM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Zh;var $s=class extends yi{constructor(t,e,n){super(t,e,n)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=nl;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Su=class extends yi{};Su.prototype.ValueTypeName="color";var Eu=class extends yi{};Eu.prototype.ValueTypeName="number";var Tu=class extends Gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},Tl=class extends yi{InterpolantFactoryMethodLinear(t){return new Tu(this.times,this.values,this.getValueSize(),t)}};Tl.prototype.ValueTypeName="quaternion";Tl.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends yi{constructor(t,e,n){super(t,e,n)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=nl;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Au=class extends yi{};Au.prototype.ValueTypeName="vector";var Ru=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},nM=new Ru,Cu=class{constructor(t){this.manager=t!==void 0?t:nM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Cu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pu=class extends oi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var fh=new me,lp=new D,cp=new D,Iu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(lp),cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cp),e.updateMatrixWorld(),fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hp=new me,Po=new D,dh=new D,Lu=class extends Iu{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Po.setFromMatrixPosition(t.matrixWorld),n.position.copy(Po),dh.copy(n.position),dh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dh),n.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),hp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hp)}},Wr=class extends Pu{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Al=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Wu="\\[\\]\\.:\\/",iM=new RegExp("["+Wu+"]","g"),qu="[^"+Wu+"]",sM="[^"+Wu.replace("\\.","")+"]",rM=/((?:WC+[\/:])*)/.source.replace("WC",qu),oM=/(WCOD+)?/.source.replace("WCOD",sM),aM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),lM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),cM=new RegExp("^"+rM+oM+aM+lM+"$"),hM=["material","materials","bones","map"],Du=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(iM,"")}static parseTrackName(t){let e=cM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Du;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F2=new Float32Array(1);var up=new me,Rl=class{constructor(t,e,n=0,s=1/0){this.ray=new ko(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return up.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(up),this}intersectObject(t,e=!0,n=[]){return Uu(t,this,n,e),n.sort(fp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Uu(t[s],this,n,e);return n.sort(fp),n}};function fp(i,t){return i.distance-t.distance}function Uu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Uu(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var It=5.5,Ct=8.8,jt=2.3,Bp=Ct-2.35,uM=Ct-1.05,zp=2*(It+jt),Zr=zp,Kr=Ct+jt,Mi={left:{x:0,y:0,w:jt,h:Ct},front:{x:jt,y:0,w:It,h:Ct},right:{x:jt+It,y:0,w:jt,h:Ct},back:{x:2*jt+It,y:0,w:It,h:Ct},top:{x:jt,y:Ct,w:It,h:jt},bottom:{x:2*jt+It,y:Ct,w:It,h:jt}},ta=i=>Bp+(uM-Bp)*Math.min(1,Math.max(0,(jt/2-i)/jt)),Xu=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},jo=(i=0,t=.09,e=!1)=>Zu(It,jt,i,t,e);function Zu(i,t,e,n,s,r=5){let o=2*(i+t),a=i/2-e,l=t/2-e,c=Math.max(.02,n-e),h=[],d=(g,p,y,v,_,S,w,A,R)=>{for(let b=0;b<=R;b++){let M=b/R;h.push({x:g+(y-g)*M,z:p+(v-p)*M,nx:_,nz:S,u:w+(A-w)*M})}},u=(g,p,y,v)=>{for(let _=1;_<r;_++){let S=y+Math.PI/2*(_/r),w=Math.cos(S),A=Math.sin(S);h.push({x:g+w*c,z:p+A*c,nx:w,nz:A,u:v-n+2*n*(_/r)})}},f=s?60:1,m=s?24:1;d(-a,-l+c,-a,l-c,-1,0,n,t-n,m);let x=(g,p,y,v,_)=>{let S=Math.atan2(y[1],y[0]),w=Math.atan2(v[1],v[0]);for(;w-S>Math.PI;)w-=2*Math.PI;for(;w-S<-Math.PI;)w+=2*Math.PI;for(let A=1;A<r;A++){let R=A/r,b=S+(w-S)*R,M=Math.cos(b),P=Math.sin(b);h.push({x:g+M*c,z:p+P*c,nx:M,nz:P,u:_-n+2*n*R})}};return x(-a+c,l-c,[-1,0],[0,1],t),d(-a+c,l,a-c,l,0,1,t+n,t+i-n,f),x(a-c,l-c,[0,1],[1,0],t+i),d(a,l-c,a,-l+c,1,0,t+i+n,2*t+i-n,m),x(a-c,-l+c,[1,0],[0,-1],2*t+i),d(a-c,-l,-a+c,-l,0,-1,2*t+i+n,o-n,f),x(-a+c,-l+c,[0,-1],[-1,0],o),h.push({x:-a,z:-l+c,nx:-1,nz:0,u:o+n}),h}var Qs=class{constructor(){this.p=[],this.n=[],this.uv=[],this.t=[],this.c=[],this.e=[],this.i=[]}v(t,e,n,s,r,o,a,l,c,h,d,u=1,f=0){return this.p.push(t,e,n),this.n.push(s,r,o),this.uv.push(a,l),this.t.push(c,h,d),this.c.push(u,u,u),this.e.push(f),this.p.length/3-1}quad(t,e,n,s){this.i.push(t,e,n,t,n,s)}tri(t,e,n){this.i.push(t,e,n)}build(){let t=new Ae;return t.setAttribute("position",new $t(this.p,3)),t.setAttribute("normal",new $t(this.n,3)),t.setAttribute("uv",new $t(this.uv,2)),t.setAttribute("aT",new $t(this.t,3)),t.setAttribute("color",new $t(this.c,3)),this.e.some(Boolean)&&t.setAttribute("aE",new $t(this.e,1)),t.setIndex(this.i),t}},js=(i,t)=>[i/Zr,1-t/Kr];function Ki({inset:i=0,y0:t,y1:e,capTop:n=!1,capBottom:s=!1,inside:r=!1,fine:o=!1,shade:a=null,skip:l=null,bevel:c=.07,rows:h=0}){let d=new Qs,u=jo(i,.09,o),f=r?-1:1,m=[],x=S=>s?t(S)+c:t(S),g=S=>n?e(S)-c:e(S),p=S=>u.map(w=>{let A=S(w),[R,b]=js(w.u,Ct-A),M=a?a(w,A):1;return d.v(w.x,A,w.z,w.nx*f,0,w.nz*f,R,b,w.nz,0,-w.nx,M)}),y=h||(a?6:1);for(let S=0;S<=y;S++)m.push(p(w=>x(w)+(g(w)-x(w))*(S/y)));let v=(S,w)=>{for(let A=0;A+1<u.length;A++)l&&l(u[A],u[A+1])||(r?d.quad(S[A],w[A],w[A+1],S[A+1]):d.quad(S[A],S[A+1],w[A+1],w[A]))};for(let S=0;S<m.length-1;S++)v(m[S],m[S+1]);let _=S=>{let w=S?1:-1,A=S?Ct-0:0,R=S?e(u[0]):t(u[0]),b=null,M=4;for(let q=0;q<=M;q++){let nt=Math.PI/2*(q/M),V=c*(1-Math.cos(nt)),N=R-w*c*(1-Math.sin(nt)),Z=u.map($=>{let[bt,ee]=js($.u,Ct-N),Q=[$.nx*Math.cos(nt),w*Math.sin(nt),$.nz*Math.cos(nt)];return d.v($.x-$.nx*V,N,$.z-$.nz*V,Q[0]*f,Q[1]*f,Q[2]*f,bt,ee,$.nz,0,-$.nx)});b&&(S?v(b,Z):v(Z,b)),b=Z}let P=S?Mi.top:Mi.bottom,O=u.map(q=>{let nt=q.x-q.nx*c,V=q.z-q.nz*c,[N,Z]=js(P.x+nt+It/2,P.y+(S?V+jt/2:jt/2-V));return d.v(nt,R,V,0,w*f,0,N,Z,1,0,0)}),[z,Y]=js(P.x+It/2,P.y+jt/2),K=d.v(0,R,0,0,w*f,0,z,Y,1,0,0);for(let q=0;q+1<O.length;q++)S!==r?d.tri(K,O[q],O[q+1]):d.tri(K,O[q+1],O[q])};return n&&_(!0),s&&_(!1),d.build()}var Dl=[0,.02,.045,.08,.125,.18,.25],Qo=.05,fM=.085,Yu=i=>Qo*Math.max(0,1-i/.25)**2,$u=i=>.3*Math.max(0,1-i/.06);function dM(){let i=It/2,t=jt/2,e=fM,n=[],s=9,r=[[[-1,0],[0,1],jt,0],[[0,1],[1,0],It,jt],[[1,0],[0,-1],jt,jt+It],[[0,-1],[-1,0],It,2*jt+It]],o=(l,c,h,d,u,f,m,x)=>n.push({x:l,z:c,bx:h[0]*Math.cos(f)+d[0]*Math.sin(f),bz:h[1]*Math.cos(f)+d[1]*Math.sin(f),nx:h[0]*Math.cos(u)+d[0]*Math.sin(u),nz:h[1]*Math.cos(u)+d[1]*Math.sin(u),u:m,e:x});for(let[l,c,h,d]of r){let u=l[0]*(l[0]?i:0)-c[0]*(h/2),f=l[1]*(l[1]?t:0)-c[1]*(h/2),m=h-2*e;for(let p of[...Dl,m/2,...[...Dl].reverse().map(y=>m-y)]){let y=Math.min(p,m-p),v=p<m/2?-1:1;o(u+c[0]*(e+p),f+c[1]*(e+p),l,c,v*Yu(y),0,d+e+p,$u(y))}let x=u+c[0]*(h-e)-l[0]*e,g=f+c[1]*(h-e)-l[1]*e;for(let p=1;p<s;p++){let y=p/s,v=Math.PI/2*y;o(x+e*(l[0]*Math.cos(v)+c[0]*Math.sin(v)),g+e*(l[1]*Math.cos(v)+c[1]*Math.sin(v)),l,c,Qo+(Math.PI/2-2*Qo)*y,v,d+h-e+2*e*y,.3+.7*Math.sin(Math.PI*y))}}let a=n[0];return n.push({...a,u:zp+e}),n}function Ku({y0:i,y1:t,top:e=!1}){let n=new Qs,s=dM(),r=.07,o=e?1:-1,a=e?t:i,l=e?i:t,c=a(s[0]),h=[],d=(y,v,_,S,w,A,R,b,M)=>n.v(v,_,S,y.nx*Math.cos(w),o*Math.sin(w),y.nz*Math.cos(w),A,R,y.nz,0,-y.nx,b,M),u=(y,v,_,S,w=0)=>s.map(A=>d(A,A.x-A.bx*w,y(A),A.z-A.bz*w,v,...js(A.u,Ct-y(A)),_,Math.max(A.e,S)));for(let[y,v]of[[0,.1],[.008,.3],[.02,.74],[.045,.94],[.09,1]])h.push(u(_=>l(_)+o*y,0,v,0));for(let y of[...Dl].reverse())h.push(u(()=>c-o*(r+y),Yu(y),1,$u(y)));for(let y=1;y<=8;y++){let v=y/8,_=Math.PI/2*v;h.push(u(()=>c-o*r*(1-Math.sin(_)),Qo+(Math.PI/2-2*Qo)*v,1,.3+.7*Math.sin(Math.PI*v),r*(1-Math.cos(_))))}let f=(y,v)=>{for(let _=0;_+1<s.length;_++)e?n.quad(y[_],y[_+1],v[_+1],v[_]):n.quad(y[_],v[_],v[_+1],y[_+1])};for(let y=0;y+1<h.length;y++)f(h[y],h[y+1]);let m=e?Mi.top:Mi.bottom,x=y=>s.map(v=>{let _=r+y,S=Math.max(-It/2+_,Math.min(It/2-_,v.x)),w=Math.max(-jt/2+_,Math.min(jt/2-_,v.z)),A=y?{...v,nx:v.nx,nz:v.nz}:v;return d(A,S,c,w,Math.PI/2-Yu(y),...js(m.x+S+It/2,m.y+(e?w+jt/2:jt/2-w)),1,$u(y))}),g=null;for(let y of Dl){let v=x(y);g&&f(g,v),g=v}let p=n.v(0,c,0,0,o,0,...js(m.x+It/2,m.y+jt/2),1,0,0);for(let y=0;y+1<g.length;y++)e?n.tri(p,g[y],g[y+1]):n.tri(p,g[y+1],g[y]);return n.build()}function Ul({a:i,b:t,y:e,up:n=!0,fine:s=!1,skip:r=null}){let o=new Qs,a=jo(i,.09,s),l=jo(t,.09,s),c=n?1:-1,h=a.map(u=>o.v(u.x,e(u),u.z,0,c,0,0,0,1,0,0)),d=l.map((u,f)=>o.v(u.x,e(a[f]),u.z,0,c,0,0,0,1,0,0));for(let u=0;u+1<a.length;u++)r&&r(a[u],a[u+1])||(n?o.quad(h[u],h[u+1],d[u+1],d[u]):o.quad(h[u],d[u],d[u+1],h[u+1]));return o.build()}var kp=(i,t)=>i.nz<-.5&&t.nz<-.5,Nl=i=>i.nz>.5?Ct-.78-1.02*(1-Xu(1.72,2.3,Math.abs(i.x))):Math.abs(i.nx)>.5?Ct-.78-.5*Xu(.2,-1.1,i.z):Ct-.78,pM=i=>.035*Math.sin(i*23.1)+.025*Math.sin(i*61.7+1.3)+.018*Math.sin(i*139.3),Ju=i=>{let t=i.nz>.5?Ct-2:i.nz<-.5?Ct-.42:Ct-2+1.5*Xu(.95,-.1,i.z);return Math.min(Ct-.32,t+(i.nz<-.5?0:pM(i.u)))};function Hp(i,t,e){return Ki({inset:e,y0:()=>i-t/2,y1:()=>i+t/2,fine:!0})}function Vp(i){let t=String(i).padStart(7,"0").slice(0,7).split("").map(Number),e=t.reduce((r,o,a)=>r+o*(a%2?1:3),0);t.push((10-e%10)%10);let n=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],s=n.map(r=>r.replace(/./g,o=>o==="0"?"1":"0"));return{digits:t.join(""),bits:"101"+t.slice(0,4).map(r=>n[r]).join("")+"01010"+t.slice(4).map(r=>s[r]).join("")+"101"}}var mM=[{n:16,data:12,ecc:12},{n:18,data:18,ecc:14},{n:20,data:22,ecc:18}];function Gp(i){let t=[];for(let y=0;y<i.length;y++)/\d/.test(i[y])&&/\d/.test(i[y+1]||"")?(t.push(130+ +i.substr(y,2)),y++):t.push(i.charCodeAt(y)+1);let e=mM.find(y=>y.data>=t.length);if(!e)return null;for(t.length<e.data&&t.push(129);t.length<e.data;){let y=t.length+1,v=149*y%253+1,_=129+v;t.push(_<=254?_:_-254)}let n=[],s=[];for(let y=0,v=1;y<255;y++)n[y]=v,s[v]=y,v<<=1,v&256&&(v^=301);let r=(y,v)=>y&&v?n[(s[y]+s[v])%255]:0,o=[1];for(let y=1;y<=e.ecc;y++){let v=Array(o.length+1).fill(0);o.forEach((_,S)=>{v[S]^=_,v[S+1]^=r(_,n[y])}),o=v}let a=Array(e.ecc).fill(0);for(let y of t){let v=y^a.shift();a.push(0);for(let _=0;_<e.ecc;_++)a[_]^=r(o[_+1],v)}let l=t.concat(a),c=e.n-2,h=Array.from({length:c},()=>Array(c).fill(null)),d=(y,v,_,S)=>{y<0&&(y+=c,v+=4-(c+4)%8),v<0&&(v+=c,y+=4-(c+4)%8),h[y][v]=l[_]>>7-S&1},u=(y,v,_)=>[[-2,-2],[-2,-1],[-1,-2],[-1,-1],[-1,0],[0,-2],[0,-1],[0,0]].forEach(([S,w],A)=>d(y+S,v+w,_,A)),f=(y,v)=>y.forEach(([_,S],w)=>d(_,S,v,w)),m=4,x=0,g=0;do{m===c&&x===0&&f([[c-1,0],[c-1,1],[c-1,2],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),m===c-2&&x===0&&c%4&&f([[c-3,0],[c-2,0],[c-1,0],[0,c-4],[0,c-3],[0,c-2],[0,c-1],[1,c-1]],g++),m===c-2&&x===0&&c%8===4&&f([[c-3,0],[c-2,0],[c-1,0],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],g++),m===c+4&&x===2&&!(c%8)&&f([[c-1,0],[c-1,c-1],[0,c-3],[0,c-2],[0,c-1],[1,c-3],[1,c-2],[1,c-1]],g++);do m<c&&x>=0&&h[m][x]===null&&u(m,x,g++),m-=2,x+=2;while(m>=0&&x<c);m+=1,x+=3;do m>=0&&x<c&&h[m][x]===null&&u(m,x,g++),m+=2,x-=2;while(m<c&&x>=0);m+=3,x+=1}while(m<c||x<c);h[c-1][c-1]===null&&(h[c-1][c-1]=h[c-2][c-2]=1,h[c-1][c-2]=h[c-2][c-1]=0);let p=e.n;return Array.from({length:p},(y,v)=>Array.from({length:p},(_,S)=>S===0||v===p-1?1:v===0?S%2?0:1:S===p-1?v%2?1:0:h[v-1][S-1]))}var Fl=4.4,W2=Math.sqrt(It*Ct*100/4831.75),Jr=.03528,ea='"Gothic","Hiragino Kaku Gothic ProN",sans-serif',Ol='"Title","Times New Roman",serif',ju='"Code",monospace',Wp='"Num","Futura",sans-serif',jr=["\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5468\u308A\u306E|\u4EBA\u306E|\u5065\u5EB7\u306B|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u5065\u5EB7\u5897\u9032\u6CD5\u3067|\u7981\u3058\u3089\u308C\u3066\u3044\u308B|\u5834\u6240\u3067\u306F|\u55AB\u7159\u3067\u304D\u307E\u305B\u3093\u3002","\u671B\u307E\u306A\u3044|\u53D7\u52D5\u55AB\u7159\u304C|\u751F\u3058\u306A\u3044\u3088\u3046\u3001|\u5C4B\u5916\u3084|\u5BB6\u5EAD\u3067\u3082|\u5468\u56F2\u306E|\u72B6\u6CC1\u306B|\u914D\u616E\u3059\u308B\u3053\u3068\u304C\u3001|\u5065\u5EB7\u5897\u9032\u6CD5\u4E0A\u3001|\u7FA9\u52D9\u4ED8\u3051\u3089\u308C\u3066|\u3044\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u3042\u306A\u305F\u3060\u3051\u3067\u306A\u304F\u3001|\u5468\u308A\u306E\u4EBA\u304C|\u80BA\u304C\u3093\u3001|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3001|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3082|\u9AD8\u3081\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5B50\u4F9B\u306E|\u5065\u5EB7\u306B\u3082|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u305F\u3070\u3053\u306E|\u8AA4\u98F2\u3092|\u9632\u3050\u305F\u3081\u3001|\u4E73\u5E7C\u5150\u306E|\u624B\u304C|\u5C4A\u304B\u306A\u3044|\u6240\u306B|\u4FDD\u7BA1\u30FB\u5EC3\u68C4\u3092\u3002","\u598A\u5A20\u4E2D\u306E|\u55AB\u7159\u306F\u3001|\u80CE\u5150\u306E|\u767A\u80B2\u4E0D\u5168\u306E|\u307B\u304B\u3001|\u65E9\u7523\u3084|\u51FA\u751F\u4F53\u91CD\u306E|\u6E1B\u5C11\u3001|\u4E73\u5E7C\u5150|\u7A81\u7136\u6B7B|\u75C7\u5019\u7FA4\u306E|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],Qr=["\u55AB\u7159\u306F\u3001|\u69D8\u3005\u306A|\u75BE\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u3001|\u3042\u306A\u305F\u306E|\u5065\u5EB7\u5BFF\u547D\u3092|\u77ED\u304F\u3059\u308B|\u304A\u305D\u308C\u304C|\u3042\u308A\u307E\u3059\u3002|\u30CB\u30B3\u30C1\u30F3\u306B\u306F|\u4F9D\u5B58\u6027\u304C|\u3042\u308A\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u80BA\u304C\u3093\u3092|\u306F\u3058\u3081\u3001|\u3042\u306A\u305F\u304C|\u69D8\u3005\u306A|\u304C\u3093\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u52D5\u8108\u786C\u5316\u3084|\u8840\u6813\u5F62\u6210\u50BE\u5411\u3092|\u5F37\u3081\u3001|\u3042\u306A\u305F\u304C|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3084|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u80BA\u6C17\u816B\u306A\u3069|\u6162\u6027\u9589\u585E\u6027|\u80BA\u75BE\u60A3|\uFF08\uFF23\uFF2F\uFF30\uFF24\uFF09\u306B|\u306A\u308A\u3001|\u547C\u5438\u56F0\u96E3\u3068\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u6B6F\u5468\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],to="20\u6B73\u672A\u6E80\u306E|\u8005\u306E|\u55AB\u7159\u306F\u3001|\u6CD5\u5F8B\u3067|\u7981\u3058\u3089\u308C\u3066|\u3044\u307E\u3059\u3002",gM=["\u30CB\u30B3\u30C1\u30F3\u30FB\u30BF\u30FC\u30EB\u306E","\u6442\u53D6\u91CF\u306F\u3001\u5438\u3044\u65B9\u306B\u3088\u308A","\u88FD\u54C1\u306B\u8868\u793A\u3055\u308C\u305F","\u5024\u3068\u306F\u7570\u306A\u308A\u307E\u3059\u3002"],Ve=(i,t)=>{let e=document.createElement("canvas");return e.width=Math.round(i),e.height=Math.round(t),e},xM=i=>{let t=parseInt(i.slice(1),16),e=n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return .2126*e(t>>16)+.7152*e(t>>8&255)+.0722*e(t&255)},ia=i=>xM(i)>.2?"#0b0b0d":"#ffffff",Qu={gold:"#ff0000",silver:"#00ff00",holo:"#0000ff",none:"#000000",emboss:"#000000"},na=class{constructor(t,e=null){this.S=t,this.only=e;let n=(e?Mi[e].w:Zr)*t,s=(e?Mi[e].h:Kr)*t;this.color=Ve(n,s),this.foil=Ve(n,s),this.relief=Ve(n/2,s/2)}close(){for(let t of[this.color,this.foil,this.relief])t.width=t.height=0}panel(t,e){if(this.only&&this.only!==t)return;let n=Mi[t],s=this.S,r=this.only?n.x:0,o=this.only?n.y:0;for(let[a,l,c]of[["color",this.color,s],["foil",this.foil,s],["relief",this.relief,s/2]]){let h=l.getContext("2d");h.save(),h.setTransform(c,0,0,c,(n.x-r)*c,(n.y-o)*c),h.beginPath(),h.rect(0,0,n.w,n.h),h.clip(),h.imageSmoothingQuality="high",e(h,a,n),h.restore()}}stamp(t,e,n){let s=n.img.width*n.k*(n.kx||1),r=n.img.height*n.k,o=n.x-s/2,a=n.y-r/2;if(e==="color"){n.fx!=="emboss"&&t.drawImage(n.img,o,a,s,r);return}if(e==="relief"){if(n.fx!=="emboss")return;t.drawImage(this.tint(n,"#ff0000"),o,a,s,r);return}n.fx!=="emboss"&&t.drawImage(n.plate&&n.fx==="auto"?n.plate:n.edgePlate&&n.fx!=="none"?n.edgePlate:this.tint(n,Qu[n.fx]||"#000"),o,a,s,r)}tint(t,e){let n=e;if(t.cache||={},t.cache[n])return t.cache[n];let s=Math.min(1,1e3/t.img.width),r=Ve(t.img.width*s,t.img.height*s),o=r.getContext("2d");return o.drawImage(t.img,0,0,r.width,r.height),o.globalCompositeOperation="source-in",o.fillStyle=e,o.fillRect(0,0,r.width,r.height),t.cache={[n]:r},r}draw(t,e,n){let s=t.base,r=e.ink?.(t)||ia(s),o=e.title||Ol,a=(u,f,m)=>{u.fillStyle=f==="color"?s:"#000",u.fillRect(0,0,m.w,m.h)},l=(u,f,m,x,g,p,y={})=>{let v=y.fx||"none";u.font=`${y.weight||500} ${p}px ${y.font||ea}`,u.textAlign=y.align||"left",u.textBaseline=y.baseline||"alphabetic","letterSpacing"in u&&(u.letterSpacing=(y.track||0)*p+"px");let _=y.max,S=1,w=u.measureText(m).width;return _&&w>_&&(S=_/w),u.save(),u.translate(x,g),u.scale(S,y.keep?1:S),u.fillStyle=f==="color"?v==="none"?y.color||r:v==="gold"?"#e9c877":"#dfe6ee":f==="foil"?Qu[v]:v==="none"?"#000":"#b00000",(f!=="relief"||v!=="none")&&u.fillText(m,0,0),u.restore(),"letterSpacing"in u&&(u.letterSpacing="0px"),Math.min(w,_||w)},c=(u,f,m,x,g,p,y={})=>l(u,f,t.brand,m,x,g,{font:o,weight:700,fx:t.brandFx,align:"center",track:.04,max:p,...y}),h=(u,f,m)=>{u.fillStyle=u.strokeStyle=f==="color"?t.brandFx==="gold"?"#e9c877":"#e6edf5":f==="foil"?Qu[t.brandFx]:"#b00000",m(u)},d=(u,f,m)=>({g:u,plate:f,p:m,sheet:this,S:this.S,cfg:t,base:s,ink:r,art:n,put:x=>this.stamp(u,f,x),text:(...x)=>l(u,f,...x),brand:(...x)=>c(u,f,...x),logo:(...x)=>fn(u,...x),plated:x=>h(u,f,x),notice:(x,g,p,y)=>this.block(u,f,x,g,p,y)});this.panel("front",(u,f,m)=>{a(u,f,m),e.front(d(u,f,m))}),this.panel("back",(u,f,m)=>{a(u,f,m),e.back(d(u,f,m))}),this.panel("left",(u,f,m)=>{a(u,f,m),e.side(d(u,f,m),"left"),u.translate(jt,0),u.rotate(Math.PI/2),gM.forEach((x,g)=>l(u,f,x,2.5,.665+g*.35,7.7*Jr,{track:.02})),l(u,f,"\u30BF\u30FC\u30EB",6.3,.98,7.7*Jr),l(u,f,t.tar+"mg",8.52,.98,7.7*Jr,{align:"right"}),l(u,f,"\u30CB\u30B3\u30C1\u30F3",6.3,1.36,7.7*Jr),l(u,f,t.nic.toFixed(1)+"mg",8.52,1.36,7.7*Jr,{align:"right"})}),this.panel("right",(u,f,m)=>{if(a(u,f,m),e.side(d(u,f,m),"right"),f==="color"&&(qp(u,.52,.56,r,"\u7D19","\u7BB1"),qp(u,1.42,.56,r,"\u30D7\u30E9","\u30D5\u30A3\u30EB\u30E0")),u.translate(0,Ct),u.rotate(-Math.PI/2),f==="color"){let x=Vp(t.jan),g=.0264,p=x.bits.length*g,y=.52,v=.42;u.fillStyle="#fff",u.fillRect(y-.17,v-.07,p+.34,1.12),u.fillStyle="#0b0b0d",[...x.bits].forEach((_,S)=>{_==="1"&&u.fillRect(y+S*g,v,g*1.02,S<3||S>63||S>30&&S<36?.86:.76)});for(let[_,S]of[[0,x.digits.slice(0,4)],[1,x.digits.slice(4)]])[...S].forEach((w,A)=>l(u,f,w,y+(_?36:3)*g+(A+.5)*7*g,v+.97,.235,{font:Wp,align:"center",color:"#0b0b0d"}))}l(u,f,"\u304A\u554F\u3044\u5408\u308F\u305B\u5148  0120-000-000",.36,1.86,.19,{max:2.15}),e.mark(d(u,f,m),"side"),l(u,f,(t.kana?t.kana+"\u30FB":"")+"\u30DC\u30C3\u30AF\u30B9  "+t.count+"\u672C\u5165",2.92,1.3,.22,{max:3.4}),l(u,f,t.maker,2.92,1.66,.2,{font:o,weight:700,track:.08,max:3.4})}),this.panel("top",(u,f,m)=>{a(u,f,m),e.top(d(u,f,m))}),this.panel("bottom",(u,f,m)=>{if(a(u,f,m),f==="color"){let x=t.code?Gp(t.code):[],g=.92/x.length;u.fillStyle=r,x.forEach((p,y)=>p.forEach((v,_)=>{v&&(u.beginPath(),u.arc(.42+(_+.5)*g,.42+(y+.5)*g,g*.46,0,7),u.fill())}))}l(u,f,t.code.replace(/(...)(?=.)/g,"$1 "),.4,1.68,.24,{font:ju,max:1.6,keep:!0}),e.mark(d(u,f,m),"bottom"),l(u,f,"BOX",2.78,1.5,.2,{font:Wp,align:"center",track:.2}),l(u,f,"\u8CDE\u5473\u671F\u9650",4.45,.72,.25,{align:"center",fx:t.brandFx}),l(u,f,t.best,4.45,1.13,.33,{font:ju,align:"center"}),l(u,f,t.lot,4.45,1.5,.33,{font:ju,align:"center"})})}block(t,e,n,s,r,{ink:o,glow:a,edge:l=.055,edgeInk:c=a,blur:h=1}){if(e!=="color")return;let d=.34,u=It-.46,f=r-s,m=null;for(let g=0;g<=1.5;g+=.125){let p=n.flatMap(([v,_],S)=>{let w=(_-g)*Jr;return t.font=`400 ${w}px ${ea}`,vM(t,v,u,w).map((A,R)=>({ln:A,s:w,gap:S&&!R?w*.34:0}))}),y=p.reduce((v,_)=>v+_.s*1.2+_.gap,0);(!m||m.h>f&&y<m.h||y<=f&&p.length<m.lines.length)&&(m={lines:p,h:y,pt:n[0][1]-g})}this.typePt=m.pt;let x=Math.min(1,f/m.h);t.textAlign="left",t.textBaseline="alphabetic",t.lineJoin="round";for(let g of[0,1,2]){let p=r-m.h*x;t.shadowColor=a,t.shadowBlur=[.34,.1,0][g]*this.S*h,t.fillStyle=o,t.globalAlpha=1;for(let y of m.lines)p+=(y.s*1.2+y.gap)*x,t.font=`400 ${y.s}px ${ea}`,g===2&&(t.strokeStyle=c,t.lineWidth=y.s*l,t.strokeText(y.ln,d,p-y.s*.24)),t.fillText(y.ln,d,p-y.s*.24)}t.shadowBlur=0,t.shadowColor="transparent"}},tr=null,tf=new Map,ef=i=>{tr=i,tf.clear()};function fn(i,t,e,n){if(!tr)return 0;let s=String(i.fillStyle),r=s[0]==="#"?tf.get(s):null;if(!r){r=Ve(tr.width,tr.height);let a=r.getContext("2d");a.drawImage(tr,0,0),a.globalCompositeOperation="source-in",a.fillStyle=s[0]==="#"?s:"#e9c877",a.fillRect(0,0,r.width,r.height),s[0]==="#"&&tf.set(s,r)}let o=n*tr.height/tr.width;return i.drawImage(r,t-n/2,e-o*.46,n,o),o}function vM(i,t,e,n){let s=t.split("|"),r=a=>i.measureText(a).width-(/[、。]$/.test(a)?n*.3:0),o=Array(s.length+1).fill(null);o[s.length]=[0,0,[]];for(let a=s.length-1;a>=0;a--)for(let l=a+1,c="";l<=s.length;l++){c+=s[l-1];let h=r(c);if(h>e&&l>a+1)break;let d=o[l];if(!d)continue;let u=[d[0]+1,d[1]+(l===s.length?0:((e-h)/n)**2),[c,...d[2]]];(!o[a]||u[0]<o[a][0]||u[0]===o[a][0]&&u[1]<o[a][1])&&(o[a]=u)}return o[0][2]}var Ms=i=>{let t=parseInt(i.slice(1),16);return e=>`rgba(${t>>16},${t>>8&255},${t&255},${e})`};function qp(i,t,e,n,s,r){let a=s==="\u30D7\u30E9";i.save(),i.translate(t,e),i.rotate(-Math.PI/2),i.strokeStyle=i.fillStyle=n,i.lineWidth=.05,i.lineJoin="round";for(let l of[0,Math.PI])i.save(),i.rotate(l),i.beginPath(),a?(i.moveTo(-.26,.06),i.lineTo(-.26,-.26),i.lineTo(.26-.1,-.26)):i.arc(0,0,.26,Math.PI*.98,Math.PI*1.78),i.stroke(),i.beginPath(),a?(i.moveTo(.26+.03,-.26),i.lineTo(.26-.12,-.26-.09),i.lineTo(.26-.12,-.26+.09)):(i.translate(.26*Math.cos(Math.PI*1.78),.26*Math.sin(Math.PI*1.78)),i.rotate(Math.PI*.28),i.moveTo(.12,0),i.lineTo(-.03,-.09),i.lineTo(-.03,.09)),i.closePath(),i.fill(),i.restore();i.textAlign="center",i.textBaseline="middle",i.font=`700 ${a?.2:.25}px ${ea}`,i.fillText(s,0,.015),i.font=`500 0.12px ${ea}`,i.fillText(r,0,.26+.12),i.restore()}function eo(i,t,e,n){i.beginPath(),i.lineWidth=n*.13,i.lineCap="round";for(let s=0;s<6;s++){let r=s*Math.PI/3,o=Math.cos(r),a=Math.sin(r);i.moveTo(t,e),i.lineTo(t+o*n,e+a*n);for(let[l,c]of[[.5,.34],[.76,.22]])for(let h of[-1,1]){let d=r+h*.95;i.moveTo(t+o*n*l,e+a*n*l),i.lineTo(t+o*n*l+Math.cos(d)*n*c,e+a*n*l+Math.sin(d)*n*c)}}i.stroke()}var sa=(i,t=0,e=12)=>{let n=Array.from({length:10},(r,o)=>{let a=o*Math.PI/5-Math.PI/2+t,l=i*(o%2?.545:1.14);return[Math.cos(a)*l,Math.sin(a)*l]}),s=[];return n.forEach((r,o)=>{let a=n[(o+9)%10],l=n[(o+1)%10],c=o%2?.22:.4,h=[r[0]+(a[0]-r[0])*c,r[1]+(a[1]-r[1])*c],d=[r[0]+(l[0]-r[0])*c,r[1]+(l[1]-r[1])*c];for(let u=0;u<=e;u++){let f=u/e,m=1-f;s.push([m*m*h[0]+2*m*f*r[0]+f*f*d[0],m*m*h[1]+2*m*f*r[1]+f*f*d[1]])}}),s};function Ji(i,t,e,n,s=0){i.beginPath(),sa(n,s,5).forEach(([r,o],a)=>i[a?"lineTo":"moveTo"](t+r,e+o)),i.closePath(),i.fill()}function Xp(i,t,e,n){let s=Ve(256,256),r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.fillStyle=r.strokeStyle=e,r.globalAlpha=n;for(let[o,a,l]of[[64,64,40],[192,192,40],[192,64,9],[64,192,9]])i(r,o,a,l);return s}function Yp(i,t,e){let r=Math.round(2284.8),o=3.15*272,a=Ve(640,r),l=Ve(640,r),c=a.getContext("2d"),h=l.getContext("2d"),d=i.tip==="theme",u=(S,w,A)=>{let R=P=>[1,3,5].map(O=>parseInt(P.slice(O,O+2),16)),b=R(S),M=R(w);return"#"+b.map((P,O)=>Math.round(P+(M[O]-P)*A).toString(16).padStart(2,"0")).join("")},f={gold:["#c08a35","#ffe9ac","#e2b458"],silver:["#aeb9c6","#ffffff","#cfd8e2"],none:null}[i.ring],m=t.paper||u(i.base,"#ffffff",.9),x=(S,w=!0)=>{S(c,"c"),w&&S(h,"f")},g=(S,w,A)=>{if(!f)return u(i.base,"#ffffff",.5);let R=S.createLinearGradient(0,0,640,0);for(let b=0;b<=8;b++)R.addColorStop(b/8,f[[0,1,2,1][b%4]]);return R},p=(S,w)=>w==="c"?g(S):f?"#0044bb":"#00c800";c.fillStyle=d?m:"#fbfaf6",c.fillRect(0,0,640,r),h.fillStyle="#00c800",h.fillRect(0,0,640,r);for(let S=o;S<r;S+=7)c.fillStyle=`rgba(110,112,120,${S%14<7?.045:.085})`,c.fillRect(0,S,640,3);c.fillStyle={theme:i.base,cork:"#d98f45",white:"#fdfcf8",black:"#16161a"}[i.tip],c.fillRect(0,0,640,o);let y=7,v=()=>(y=y*16807%2147483647)/2147483647;if(i.tip==="cork")for(let S=0;S<620;S++)c.fillStyle=v()<.68?"rgba(255,214,150,.42)":"rgba(142,78,28,.3)",c.beginPath(),c.ellipse(v()*640,v()*o,4+v()*14,4+v()*10,v()*3,0,7),c.fill();if(d){let S={g:c,f:h,both:x,foil:p,metal:f,light:m,cw:640,tip:o,art:e,cfg:i};t.cigTip(S),t.cigBand(S);for(let w=0;w<9;w++)for(let A=0;A<4;A++)c.globalAlpha=.1,c.fillStyle=c.strokeStyle=i.base,t.motif(c,(A+w%2/2)*640/4+60,o+210+w*142,30),c.globalAlpha=1}else f&&x((S,w)=>{S.fillStyle=p(S,w),S.fillRect(0,o-40,640,20),S.fillRect(0,o-12,640,6)});c.fillStyle="rgba(0,0,0,.09)",c.fillRect(640/2,0,2,r),c.fillStyle=d||i.tip==="black"?"rgba(255,255,255,.4)":"rgba(60,36,14,.5)";for(let[S,w]of(t.holes||[1.22,1.32]).entries())for(let A=6;A<640;A+=20)c.beginPath(),c.arc(A+(S%2?10:0),w*272,2.1,0,7),c.fill();let _=d?i.base:"#27406e";return c.textAlign="center",c.fillStyle=_,t.cigName({g:c,both:x,foil:p,metal:f,name:_,cw:640,tip:o,theme:d,art:e,cfg:i}),{color:a,foil:l}}function nf(i,t){let e=Ve(256,256),n=e.getContext("2d"),s=11,r=()=>(s=s*16807%2147483647)/2147483647;n.fillStyle=i==="filter"?"#e4e0d6":"#5a3517",n.fillRect(0,0,256,256);for(let o=0;o<(i==="filter"?2600:420);o++){let a=r()*256,l=r()*256,c=r()*7,h=i==="filter"?4:14+r()*26;n.strokeStyle=i==="filter"?r()<.5?"rgba(255,255,255,.75)":"rgba(120,112,96,.42)":["#9c6631","#7a4a20","#3a210d","#b98445"][r()*4|0],n.lineWidth=i==="filter"?1:3+r()*4,n.beginPath(),n.moveTo(a,l),n.lineTo(a+Math.cos(c)*h,l+Math.sin(c)*h),n.stroke()}if(t){let o=n.createRadialGradient(128,122,6,128,128,62);o.addColorStop(0,"#5a4a44"),o.addColorStop(.7,"#8d7c70"),o.addColorStop(1,"#b9aa9b"),n.save(),n.shadowColor="rgba(255,255,255,.9)",n.shadowOffsetY=3,n.shadowBlur=2,n.fillStyle=o,Ji(n,128,128,54,0),n.restore()}return n.strokeStyle="#fbfaf6",n.lineWidth=9,n.beginPath(),n.arc(128,128,125,0,7),n.stroke(),e}var er={value:null};{let t=new Uint8Array(262144),e=1234567;for(let s=0;s<t.length;s++)e=Math.imul(e,1103515245)+12345&2147483647,t[s]=e>>16;let n=er.value=new Xs(t,256,256);n.wrapS=n.wrapT=hi,n.minFilter=n.magFilter=je,n.needsUpdate=!0}var bi={value:1},no=`
uniform sampler2D uGrit; uniform float uCalm; vec3 mh3(vec2 p){ return texelFetch(uGrit, ivec2(p) & 255, 0).rgb; }
float mn(vec2 p){ vec2 i = floor(p), f = p - i; return textureLod(uGrit, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r; }
float mn3(vec3 p){ float k = floor(p.z), f = p.z - k; f = f * f * (3. - 2. * f); return mix(mn(p.xy + k * 17.3), mn(p.xy + (k + 1.) * 17.3), f); }
vec3 sandAt(vec2 p){ vec2 c = floor(p), f = p - c, id = c; float d = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), r = o + mh3(c + o).xy - f; float e = dot(r, r); if (e < d) { d = e; id = c + o; } } return mh3(id + 71.) * 2. - 1.; }
vec3 sand(vec2 q){ // q\uFF1A\u5398\u7C73\u3002\u4E00\u7C92\u5927\u7EA6 0.1 \u6BEB\u7C73\uFF1B\u79BB\u8FDC\u4E86\u5C31\u5E76\u6210\u5927\u4E00\u70B9\u7684\u7C92\uFF0C\u4E0D\u4F1A\u95EA\u6210\u96EA\u82B1
 float s = .0085, l = max(log2(max(length(dFdx(q)), length(dFdy(q))) * 1.25 / s), 0.), k = floor(l); return mix(sandAt(q / (s * exp2(k))), sandAt(q / (s * exp2(k + 1.)) + 17.), l - k); }
float hair(vec2 q){ // \u62C9\u4E1D\uFF1Aq.x \u987A\u7740\u7EB9\uFF0Cq.y \u6A2A\u8FC7\u7EB9\uFF0C\u5398\u7C73\u3002\u4E09\u79CD\u7C97\u7EC6\uFF0C\u7EC6\u5230\u770B\u4E0D\u6E05\u5C31\u6DE1\u6389
 float px = max(length(vec2(dFdx(q.y), dFdy(q.y))), 1e-5), v = 0., w = 60., k = .55; for (int i = 0; i < 3; i++) { v += (mn(vec2(q.x * (.5 + float(i) * .9) + float(i) * 7.3, q.y * w)) - .5) * k * (1. - smoothstep(.3, .9, px * w)); w *= 2.3; k = .8; } return v; }`,yM=`
 { vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .16), a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary + (1. - uCalm) * .006, .25)); }`,_M=(i,t)=>`
 { float L = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (L > ${i.toFixed(2)}) outgoingLight *= (${i.toFixed(2)} + ${(t-i).toFixed(2)} * (1. - exp((${i.toFixed(2)} - L) / ${(t-i).toFixed(2)}))) / L; }
#include <opaque_fragment>`,$p=i=>i.replace("varying vec3 vNormal","centroid varying vec3 vNormal");function $n(i,{key:t,cm:e=[1,1],dir:n="u",hair:s=0,run:r=1,from:o=.62,to:a=1.2,pars:l="",shade:c="",light:h="",after:d="",vertex:u="",vpars:f=""}={}){return s&&(i.defines={...i.defines,USE_UV:""}),i.onBeforeCompile=m=>{m.uniforms.uGrit=er,m.uniforms.uCalm=bi,m.vertexShader=m.vertexShader.replace("#include <normal_pars_vertex>",$p(Yt.normal_pars_vertex)).replace("#include <common>",`#include <common>
varying vec3 vPos;`+f).replace("#include <begin_vertex>",`#include <begin_vertex>
 vPos = position;`+u),m.fragmentShader=m.fragmentShader.replace("#include <normal_pars_fragment>",$p(Yt.normal_pars_fragment)).replace("#include <common>",`#include <common>
varying vec3 vPos;${no}${l}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${s?`{ vec2 q = vUv * vec2(${e[0].toFixed(3)}, ${e[1].toFixed(3)}) * vec2(${(n==="u"?r:1).toFixed(2)}, ${(n==="u"?1:r).toFixed(2)}); float b = hair(${n==="u"?"q":"q.yx"}); mat3 fr = getTangentFrame(-vViewPosition, nonPerturbedNormal, vUv); normal = normalize(normal + fr[${n==="u"?1:0}] * b * ${s.toFixed(3)}); roughnessFactor *= 1. + b * .5; diffuseColor.rgb *= 1. + b * .16; }`:""}${c}`).replace("#include <lights_physical_fragment>","#include <lights_physical_fragment>"+yM+h).replace("#include <opaque_fragment>",d+_M(o,a))},i.customProgramCacheKey=()=>"metal-"+t,i}var Bl=(i,t,e=.26)=>`
 { float sv = ${t}; if (sv > .02) { vec3 g = sand(${i}); normal = normalize(normal + g * ${e.toFixed(2)} * sv); roughnessFactor = mix(roughnessFactor, .27 + .12 * g.x, sv); diffuseColor.rgb *= 1. + (.16 * g.y - .05) * sv; } }`;var zl=[["matte","\u54D1\u5149"],["gloss","\u4EAE\u819C"],["pearl","\u73E0\u5149"],["rainbow","\u6781\u5149"],["ice","\u788E\u51B0"],["wave","\u6C34\u6CE2"],["star","\u661F\u5C18"],["prism","\u68F1\u955C"]],nr=null;function MM(){if(nr)return nr;let i=1536,t=1093,e=2.3,n=new Uint8Array(i*t*4),s=h=>h-Math.floor(h),r=(h,d)=>s(Math.sin(h*127.1+d*311.7)*43758.5453),o=(h,d)=>s(Math.sin(h*269.5+d*183.3)*43758.5453),a=Math.ceil(15.6*e)+3,l=Math.ceil(11.1*e)+3,c=[];for(let h=-1;h<l;h++)for(let d=-1;d<a;d++)c.push(d+r(d,h),h+o(d,h));for(let h=0;h<t;h++)for(let d=0;d<i;d++){let u=(d+.5)/i*15.6*e,f=(h+.5)/t*11.1*e,m=Math.floor(u),x=Math.floor(f),g=9,p=9,y=0,v=0;for(let S=x-1;S<=x+1;S++)for(let w=m-1;w<=m+1;w++){let A=((S+1)*(a+1)+w+1)*2,R=c[A]-u,b=c[A+1]-f,M=R*R+b*b;M<g?(p=g,g=M,y=w,v=S):M<p&&(p=M)}let _=(h*i+d)*4;n[_]=y+1,n[_+1]=v+1,n[_+2]=Math.min(255,(Math.sqrt(p)-Math.sqrt(g))*1e3),n[_+3]=255}return nr=new Xs(n,i,t),nr.minFilter=nr.magFilter=je,nr.needsUpdate=!0,nr}function Zp(){let i={uPlate:{value:null},uFilm:{value:4},uAmt:{value:.6},uCell:{value:null}},t=new Dn({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.06,vertexColors:!0});return t.userData.u=i,t.onBeforeRender=()=>{i.uFilm.value===4&&!i.uCell.value&&(i.uCell.value=MM())},t.onBeforeCompile=e=>{Object.assign(e.uniforms,i,{uCalm:bi,uGrit:er});let n=s=>s.replace("varying vec3 vNormal","centroid varying vec3 vNormal");e.vertexShader=e.vertexShader.replace("#include <normal_pars_vertex>",n(Yt.normal_pars_vertex)).replace("#include <common>",`#include <common>
attribute vec3 aT; attribute float aE; centroid varying vec3 vT; centroid varying float vE;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vT = normalMatrix * aT; vE = aE;`),e.fragmentShader=e.fragmentShader.replace("#include <normal_pars_fragment>",n(Yt.normal_pars_fragment)).replace("#include <common>",`#include <common>
${no}
centroid varying vec3 vT; centroid varying float vE; uniform sampler2D uPlate, uCell; /* \u7EA2\uFF1A\u70EB\u94F6\uFF0C\u7EFF\uFF1A\u956D\u5C04\uFF0C\u84DD\uFF1A\u538B\u51F8\u7684\u5B57\uFF0C\u900F\u660E\uFF1A\u8B66\u793A\u6587\u5360\u7684\u5730\u65B9 */ uniform float uFilm, uAmt;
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
    vec2 g = q * 2.3, w = q / vec2(15.6, 11.1), id = floor(texelFetch(uCell, ivec2(w * vec2(1536., 1093.)), 0).rg * 255. + .5) - 1., near = id + h22(id) - g;
    vec2 r = h22(id + 7.3); float an = r.x * 6.283, t = a * cos(an) + b * sin(an) + .16 * dot(near, vec2(cos(an * 1.7), sin(an * 1.7)));
    float edge = 1. - smoothstep(.0, .055, textureLod(uCell, w, 0.).b * .255);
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
   vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 g = sign(det) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(det) * normal - g); }${Bl("vMapUv * vec2(15.6, 11.1)","paleK")}`).replace("#include <clearcoat_normal_fragment_maps>","clearcoatNormal = mix(clearcoatNormal, normal, step(.001, up)); clearcoatNormal = normalize(clearcoatNormal);").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.clearcoat = max(uFilm < .5 ? 0. : uFilm < 1.5 ? 1. : .55, up); material.clearcoatRoughness = mix(uFilm < 1.5 ? .05 : .12, .04, up); material.clearcoat *= 1. - .8 * paleK; /* \u70EB\u94F6\u538B\u5728\u819C\u5916\u9762\uFF0C\u6C99\u6C99\u7684\uFF0C\u4E0D\u7F69\u4EAE\u819C */
 { float bend = clamp(vE, 0., 1.); material.clearcoat *= 1. - .45 * bend; material.clearcoatRoughness = mix(material.clearcoatRoughness, .36, bend); /* \u6298\u75D5\u4E0A\u7684\u819C\u6563\u4E00\u70B9 */
   vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .18); /* \u4E00\u4E2A\u50CF\u7D20\u91CC\u6CD5\u7EBF\u8F6C\u4E86\u591A\u5C11\uFF0C\u5C31\u7CCA\u591A\u5C11\uFF0C\u53CD\u5149\u4E0D\u4F1A\u788E\u6210\u4E00\u8282\u4E00\u8282 */
   float a = material.clearcoatRoughness * material.clearcoatRoughness; material.clearcoatRoughness = min(1., pow(a * a + vary + (1. - uCalm) * .016, .25)); material.clearcoat *= mix(.45, 1., uCalm); a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary, .25)); }`).replace("#include <opaque_fragment>",`
 { vec3 V = normalize(vViewPosition), T = normalize(vT), B = normalize(cross(normal, T)); vec3 Hv = normalize(V + normalize(vec3(-.35, .55, .8)));
   float a = dot(Hv, T), b = dot(Hv, B), lit = pow(max(dot(normal, Hv), 0.), 3.); vec2 q = vMapUv * vec2(15.6, 11.1);
   vec4 lam = laminate(q, a, b); lam.a *= 1. - .72 * pk.a; float plain = 1. - clamp(metalK + fk.b, 0., 1.);
   outgoingLight += lam.rgb * lam.a * uAmt * (.1 + .9 * lit) * (.42 * plain + .3 * metalK) * (.45 + .55 * smoothstep(.0, .35, inkL));
   vec2 s = h22(floor(q * 74.)); float gl = pow(.5 + .5 * cos((a * cos(s.x * 6.28) + b * sin(s.x * 6.28)) * 34. + s.y * 44.), 22.);
   outgoingLight += mix(rainbow(a * 2.4 + b * 1.2 + q.x * .12 + q.y * .1), vec3(.42, .72, 1.08), .74) * fk.b * (.07 + .27 * lit) + gl * (fk.b * .42 + (metalK - paleK) * .1) * (.25 + lit); }
outgoingLight = min(outgoingLight, vec3(1.9));
#include <opaque_fragment>`)},t}function Kp(i){return()=>new tn({transparent:!0,depthWrite:!1,side:He,toneMapped:!1,blending:Ks,blendSrc:Js,blendDst:Xi,uniforms:{uCalm:bi,uS:{value:i},uCr:{value:0},uFade:{value:1}},vertexShader:`attribute vec3 aT; varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform float uCr;
vec3 n3(vec3 p){ return vec3(sin(p.y * 2.3 + p.z * 1.7) + sin(p.x * 4.1 - p.y * 3.3), sin(p.z * 2.9 + p.x * 1.9) + sin(p.y * 5.1 + p.x * 2.7), sin(p.x * 2.1 + p.y * 2.6) + sin(p.z * 4.4 - p.x * 3.7)); }
void main(){ vUv = uv; vec3 p = position; p += n3(p) * .17 * uCr; p.xz *= 1. - .28 * uCr; p.y += (sin(p.x * 3.1) + sin(p.z * 4.7 + p.x)) * .22 * uCr; vec3 nn = normalize(normal + n3(p * 1.6) * .34 * uCr); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * nn; vT = normalMatrix * aT; vP = mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform sampler2D uS; uniform float uCr, uFade, uCalm; float aa = 0.; // \u4E00\u4E2A\u50CF\u7D20\u91CC\u53CD\u5149\u65B9\u5411\u8F6C\u4E86\u591A\u5C11\uFF1A\u8F6C\u5F97\u591A\u7684\u5730\u65B9\uFF08\u68F1\u4E0A\uFF09\u706F\u7BA1\u81EA\u5DF1\u7CCA\u5F00\uFF0C\u4E0D\u788E\u6210\u4E00\u8282\u4E00\u8282
float band(float x, float c, float w, float soft){ soft += aa; return smoothstep(w + soft, w - soft, abs(x - c)) * min(1., (w + .02) / (w + .02 + aa * .5)); }
float lamps(vec3 R){ float az = atan(R.x, R.z), el = asin(clamp(R.y, -1., 1.)), s = az + el * .55; float up = smoothstep(-.75, .15, el) * smoothstep(1.35, .8, el);
 float v = band(s, -1.13, .062, .012) + band(s, -.985, .012, .006) * .7 + band(s, -.30, .05, .012) * .85 + band(s, -.20, .010, .005) * .5 + band(s, .36, .035, .01) * .7 + band(s, .92, .07, .014) + band(s, 1.09, .012, .006) * .6 + band(s, 1.9, .10, .02) * .9 + band(s, 2.16, .02, .01) * .6 + band(s, -1.95, .09, .02) * .8 + band(s, -2.7, .06, .02) * .7 + band(s, 2.85, .05, .02) * .6;
 return v * up + smoothstep(.98, 1.12, el) * smoothstep(1.45, 1.3, el) * 1.1 + band(el, .66, .05, .02) * smoothstep(.6, 0., abs(R.x)) * .5; }
void main(){
 vec3 N = normalize(vN), T = normalize(vT), V = normalize(-vP); float flipN = dot(N, V) < 0. ? -1. : 1.; vec4 pl = texture2D(uS, vec2(vUv.x, 1. - vUv.y)); vec2 g = pl.rg * vec2(1., -1.) * (1. + uCr * 1.5); vec3 B = cross(N, T); N = normalize(N - T * g.x - B * g.y) * flipN;
 vec3 R = reflect(-V, N); float nv = clamp(dot(N, V), 0., 1.), F = .05 + .95 * pow(1. - nv, 5.); vec2 fo = pl.ba; float two = 1. + fo.r * 1.3;
 aa = min(.5 * (length(dFdx(R)) + length(dFdy(R))) + (1. - uCalm) * .34, .6); float key = lamps(R), sky = .35 + .65 * smoothstep(-.5, .9, R.y);
 float spec = key * (.085 + F * 1.9) * two + sky * (F * .30 + .0008) * two + fo.g * (.022 + key * .22) + uCr * key * .30;
 float veil = .0012 * two + uCr * .03 + fo.g * .008; spec = min(spec, 1.7); gl_FragColor = vec4((vec3(.95, .975, 1.) * spec + vec3(.82, .88, .96) * veil) * uFade, clamp(veil * 2. + spec * .55, 0., .92) * uFade); }`})}var bM="smokesager",so=typeof Fe>"u"?{}:Fe,Jp="queen",sf=i=>Jp=i,bs=i=>i+(so[i]?"?v="+so[i][0]:""),rf=(i,t=Jp)=>{let e="assets/"+t+"/"+i;return bs(so[e]?e:"assets/"+i)},ro=i=>rf(i+".webp"),io=i=>new URL(i,location.href).href,wM=i=>new Promise(t=>setTimeout(t,i)),ra=new Map,jp=new Set,kl=import.meta.url,Hl=globalThis.caches?caches.open(bM).catch(()=>null):Promise.resolve(null);async function Vl(i){let t=await Hl,e=new Set(t?(await t.keys()).map(n=>n.url):[]);return Object.keys(so).filter(n=>(!/^assets\/[^/]+\//.test(n)||n.startsWith("assets/"+i+"/"))&&!e.has(io(bs(n))))}async function Qp(i,t){for(let e=0;;e++){let n=0,s,r=new AbortController,o=()=>{clearTimeout(s),s=setTimeout(()=>r.abort(),15e3)};try{o();let a=await fetch(i,{signal:r.signal}),l=a.headers.get("content-type")||"";if(!a.ok||l.includes("text/html"))throw Error(i+" "+a.status);let c=[];if(a.body)for(let u=a.body.getReader();;){let{done:f,value:m}=await u.read();if(f)break;o(),c.push(m),n+=m.length,t(m.length)}else c.push(await a.arrayBuffer());let h=new Blob(c,{type:l}),d=await Hl;if(!h.size)throw Error(i+" \u7A7A\u7684");return d&&await d.put(io(i),new Response(h,{headers:{"content-type":l}})).then(()=>jp.add(i),()=>{}),h}catch(a){if(t(-n),e>=3)throw a;await wM(500*2**e)}finally{clearTimeout(s)}}}function Gl(i,t){let e=i.reduce((o,a)=>o+so[a][1],0)||1,n=[],s=0,r=o=>{s+=o,t(Math.min(1,s/e))};for(let o of i){let a=bs(o);ra.set(a,new Promise((l,c)=>n.push(()=>Qp(a,r).then(l,c)))),ra.get(a).catch(()=>{})}for(let o=0;o<6;o++)(async()=>{for(;n.length;)await n.shift()()})();return Promise.all(ra.values()).then(()=>{for(let o of jp)ra.delete(o)})}async function ji(i){let t=ra.get(i);if(t)return t;let e=await(await Hl)?.match(io(i));return e?e.blob():Qp(i,()=>{})}async function of(){let i=await Hl;if(!i)return;let t=await fetch("./",{cache:"no-cache"});if(!t.ok||!(await t.clone().text()).includes(new URL(kl).search.slice(1)))return;await i.match(kl)||await i.add(kl),await i.put(io("./"),t);let e=new Set([kl,...Object.keys(so).map(n=>io(bs(n)))]);for(let n of await i.keys())n.url!==io("./")&&!e.has(n.url)&&await i.delete(n);navigator.storage?.persist?.().catch(()=>{})}async function tm(i){let t=await ji(ro(i));try{return await createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let e=new Image,n=URL.createObjectURL(t);return e.src=n,await e.decode(),URL.revokeObjectURL(n),e}}var Wl=i=>(i.wrapS=i.wrapT=hi,i.repeat.set(1,-1),i.offset.set(0,1),i);async function wi(i,{mips:t=!0,srgb:e=!0,aniso:n=4}={}){let s=await tm(i),r=new _n(s);return r.flipY=!1,e&&(r.colorSpace=zn),r.generateMipmaps=t,t||(r.minFilter=je),r.anisotropy=n,r.aspect=s.height/s.width,r.needsUpdate=!0,r.onUpdate=()=>{s.close?.(),r.onUpdate=null},Wl(r)}function Mn(i,{srgb:t=!0,up:e=!0}={}){let n=new xl(i);return t&&(n.colorSpace=zn),n.anisotropy=4,n.wrapS=n.wrapT=hi,e&&(n.flipY=!1,Wl(n)),n}var oo=i=>{i&&(i.userData.rt?.dispose(),i.dispose())};function em(i,t){let e=`uniform sampler2D t; uniform vec2 px; float q(vec2 o){ vec2 p = vec2(v.x, V) * .5; p = clamp(p, px * .5, .5 - px * .5); return texture2D(t, p + o * .5).r; }
`,n=l=>e.replace("V)",l?"1. - v.y)":"v.y)"),s={normal:t.mat(n(!0)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(vec2(-d(q(vec2(0.))), d(q(vec2(1., 0.)))) * .5 + .5, 1., 1.); }",{t:{value:null},px:{value:new ot}}),orm:t.mat(n(!0)+"void main(){ gl_FragColor = vec4(q(vec2(1.)), q(vec2(0., 1.)), 1., 1.); }",{t:{value:null},px:{value:new ot}}),planes:t.mat(n(!1)+"void main(){ gl_FragColor = vec4(q(vec2(0.)), q(vec2(1., 0.)), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new ot}}),slopes:t.mat(n(!1)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(d(q(vec2(0.))), d(q(vec2(1., 0.))), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new ot}}),mask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ float m = texture2D(t, vec2(v.x, v.y)).r; gl_FragColor = vec4(m, mix(.80, .24, m), m, 1.); }",{t:{value:null},px:{value:new ot}}),merge:t.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 a = texture2D(t, v).rgb, b = texture2D(u, v).rgb; gl_FragColor = vec4(a.g, a.b, b.r, b.g); }",{t:{value:null},u:{value:null},px:{value:new ot}}),wear:t.mat("uniform sampler2D t, u; uniform vec2 px; float g(vec2 o){ return texture2D(u, v + o).r; } float k(vec2 e){ return texture2D(t, v + vec2(e.x, 0.)).x - texture2D(t, v - vec2(e.x, 0.)).x + texture2D(t, v + vec2(0., e.y)).y - texture2D(t, v - vec2(0., e.y)).y; } void main(){ float a = k(px * 1.2) * 2.2, b = k(px * 4.8) * 1.3; vec2 w = px * 6.; gl_FragColor = vec4(clamp(max(-a, -b), 0., 1.), clamp(a, 0., 1.), g(vec2(0.)) * (1. - .25 * (g(vec2(w.x, 0.)) + g(vec2(-w.x, 0.)) + g(vec2(0., w.y)) + g(vec2(0., -w.y)))), 1.); }",{t:{value:null},u:{value:null},px:{value:new ot}}),fall:t.mat("uniform sampler2D t, u; uniform vec2 px; float g(vec2 o){ return texture2D(u, v + o).r; } void main(){ vec2 w = px * 6.; gl_FragColor = vec4(vec2(g(vec2(w.x, 0.)) - g(vec2(-w.x, 0.)), g(vec2(0., w.y)) - g(vec2(0., -w.y))) * .5 + .5, 0., 1.); }",{t:{value:null},u:{value:null},px:{value:new ot}}),cigmask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb; gl_FragColor = vec4(c.b / .733, c.g, c.b / .733, 1.); }",{t:{value:null},px:{value:new ot}})},r=(l,c,h,d=!0)=>new ri(l,c,{type:h?Zi:si,format:kn,depthBuffer:!1,generateMipmaps:d,minFilter:d?vi:je,magFilter:je,wrapS:hi,wrapT:hi,anisotropy:4}),o=(l,c,h,d)=>{let u=s[l];u.uniforms.t.value=c;let f=c.image;return u.uniforms.px.value.set(1/f.width,1/f.height),d&&(u.uniforms.u.value=d),t.run(u,h),i.setRenderTarget(null),h.texture.userData.rt=h,h.texture},a=async l=>{let c=await tm(l),h=new _n(c);return h.flipY=!1,h.generateMipmaps=!1,h.minFilter=h.magFilter=je,h.needsUpdate=!0,{t:h,w:c.width,h:c.height,done:()=>{h.dispose(),c.close?.()}}};return{raw:a,out:r,pass:o,async relief(l){let c=await a(l),h=o("normal",c.t,r(c.w/2,c.h/2,!0)),d=o("orm",c.t,r(c.w/2,c.h/2,!1));return c.done(),[h,d]},async planes(l){let c=await a(l),h=o("planes",c.t,r(c.w/2,c.h/2,!1));return c.done(),h},async slopes(l){let c=await a(l),h=o("slopes",c.t,r(c.w/2,c.h/2,!0,!1));return c.done(),h},async mask(l){let c=await a(l),h=o("mask",c.t,r(c.w,c.h,!1));return c.done(),Wl(h)},wear(l,c){let h=(d,u)=>o(d,l,r(l.image.width/u,l.image.height/u,!1),c);return[h("wear",1),h("fall",2)]},merge(l,c){let h=Mn(l,{srgb:!1}),d=Mn(c,{srgb:!1}),u=o("merge",h,r(l.width,l.height,!1),d);return h.dispose(),d.dispose(),u},cigmask(l){let c=Mn(l,{srgb:!1}),h=o("cigmask",c,r(l.width,l.height,!1));return c.dispose(),Wl(h)}}}Yt.opaque_fragment=`{ uvec3 bits = floatBitsToUint(outgoingLight) & 0x7f800000u; if (bits.x == 0x7f800000u || bits.y == 0x7f800000u || bits.z == 0x7f800000u) outgoingLight = vec3(0.); outgoingLight = clamp(outgoingLight, 0., 8.); }
`+Yt.opaque_fragment;var nm=`vec3 sane(vec3 c){ uvec3 b = floatBitsToUint(c) & 0x7f800000u; return b.x == 0x7f800000u || b.y == 0x7f800000u || b.z == 0x7f800000u ? vec3(0.) : clamp(c, 0., 10.); }
`,SM="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",ws=(i,t,e={})=>new ri(Math.max(1,i|0),Math.max(1,t|0),{type:Zi,format:kn,depthBuffer:!1,minFilter:je,magFilter:je,generateMipmaps:!1,...e});function im(i){let t=new le(new gn(2,2)),e=new kr,n=new Wo(-1,1,1,-1,0,1);return t.frustumCulled=!1,e.add(t),{mat:(s,r)=>new tn({vertexShader:SM,fragmentShader:`precision highp float; varying vec2 v;
`+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1}),run(s,r){t.material=s,i.setRenderTarget(r),i.render(e,n)},geo:t.geometry}}var af="float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }";function sm(i,t){let e=(a,l)=>ws(a,a,{type:si,generateMipmaps:!0,minFilter:vi,wrapS:l,wrapT:l,anisotropy:4}),n=e(1024,Bo),s=e(256,hi),r=t.mat(af+`float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.5 + sn(p*2.03+3.7)*.27 + sn(p*4.1+7.1)*.15 + sn(p*8.3+1.9)*.08; }
void main(){ vec2 q = (v - .5) * 40.; float grain = sf(q * .55 + 3.), vein = pow(1. - abs(sf(q * .32 + sf(q * .8) * 1.4) * 2. - 1.), 9.) * smoothstep(.35, .75, sf(q * .21 + 9.)); gl_FragColor = vec4(grain, vein, sn(q * 11.) * .6 + h(floor(q * 25.6)) * .4, 1.); }`,{}),o=t.mat(af+`float pn(vec2 p, float w, float s){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 a = mod(i, w) + s, c = mod(i + 1., w) + s; return mix(mix(h(a), h(vec2(c.x, a.y)), f.x), mix(h(vec2(a.x, c.y)), h(c), f.x), f.y); } float pf(float w, float s){ float r = 0., k = .5; for (int i = 0; i < 5; i++) { r += pn(v * w, w, s) * k; w *= 2.; k *= .5; s += 17.3; } return r / .97; }
void main(){ gl_FragColor = vec4(pf(4., 1.), pf(5., 41.), pf(8., 83.), pf(3., 127.)); }`,{});return t.run(r,n),t.run(o,s),r.dispose(),o.dispose(),i.setRenderTarget(null),{stone:n,cloud:s}}async function ql(i,t,e,n="env"){let s=await e.raw(n),r=ws(s.w,s.h),o=t.mat("uniform sampler2D t; void main(){ vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); gl_FragColor = vec4(c / (1. - c * .985), 1.); }",{t:{value:s.t}});t.run(o,r),r.texture.mapping=Oo;let a=new zr(i),l=a.fromEquirectangular(r.texture);return a.dispose(),r.dispose(),o.dispose(),s.done(),i.setRenderTarget(null),l}var Xl=new D(-6.2,8.2,9);async function rm(i,t,e,n){let s=await wi("cave",{mips:!1}),r=new Ue;r.matrixAutoUpdate=!1,t.add(r);let o=new le(new gn(150,120),new tn({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ci,uniforms:{t:{value:s},uHide:{value:0},uDim:{value:1},uBeam:{value:new D}},vertexShader:"varying vec2 p; varying vec3 eye, dir; void main(){ p = position.xy; eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; dir = position - eye; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 p; varying vec3 eye, dir; uniform sampler2D t; uniform float uDim, uHide; uniform vec3 uBeam; void main(){ if (uHide > .999 && dir.y < 0.) { vec2 q = (eye - dir * eye.y / dir.y).xz + vec2(0., -30.); if (length(q * vec2(.62, 1.)) < 8.9) { gl_FragColor = vec4(0., 0., 0., 1.); return; } } float y = abs(p.y) + .2, x = p.x / 34. + .5; float low = smoothstep(.5, -.9, p.y); vec3 c = vec3(0.); if (low < .002) c = 7. * texture2D(t, vec2(1. - abs(mod(x, 2.) - 1.), .998 - min(y / 25.4, .995))).rgb; else for (int i = 0; i < 5; i++) { float k = (float(i) - 2.) * 1.5, yy = max(y + k * low * (.28 + y * .13), .05), xx = x + (mod(float(i), 2.) - .5) * low * .012 * k; c += 1.4 * texture2D(t, vec2(1. - abs(mod(xx, 2.) - 1.), .998 - min(yy / 25.4, .995))).rgb; } c *= mix(1., .40 * exp(-y * .16), low) / 7.; /* \u5730\u5E73\u7EBF\u4EE5\u4E0B\u662F\u5730\u9762\u6620\u51FA\u6765\u7684\uFF1A\u6697\u3001\u7AD6\u7740\u7CCA\u5F00\uFF0C\u5F80\u4E0B\u6CA1\u8FDB\u9ED1\u91CC */ c *= mix(1.22, .46, smoothstep(2., 30., y)) * mix(.42, 1., smoothstep(1.25, .25, abs(x - .5) * 1.6)); vec2 d = normalize(vec2(.62, -.78)), o = p - vec2(-17., 30.); float al = dot(o, d), ac = dot(o, vec2(-d.y, d.x)); float beam = exp(-ac * ac / (3. + al * al * .035)) * smoothstep(0., 9., al) * smoothstep(46., 10., al); gl_FragColor = vec4((c * .60 + uBeam * beam * .75) * uDim, 1.); }"}));o.position.z=-30,o.renderOrder=-3,r.add(o);let a=()=>Array.from({length:3},()=>new ve(0,0,0,0)),l={tR:{value:null},tA:{value:null},tB:{value:null},tC:{value:null},tS:{value:n.texture},uRes:{value:new ot(1,1)},uA:{value:1},uDim:{value:1},uFoot:{value:a()},uTurn:{value:a()},uTall:{value:new D},uKey:{value:Xl.clone()},uAmb:{value:new D},uDark:{value:new D},uPale:{value:new D},uVein:{value:new D},uFire:{value:new ve(0,0,0,0)},uEmber:{value:new ve(0,0,0,0)}},c=new le(new gn(130,110).rotateX(-Math.PI/2),new tn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:l,vertexShader:"varying vec3 p; varying vec3 w; varying vec3 n; void main(){ p = position; n = normalMatrix * vec3(0., 1., 0.); vec4 m = modelViewMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 p; varying vec3 w; varying vec3 n; uniform sampler2D tR, tA, tB, tC, tS; uniform vec2 uRes; uniform float uA, uDim; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber; uniform vec3 uKey, uTall, uAmb, uDark, uPale, uVein;
vec3 four(sampler2D t, vec2 uv, vec2 o){ return min((texture2D(t, uv + o).rgb + texture2D(t, uv - o).rgb + texture2D(t, uv + vec2(o.x, -o.y)).rgb + texture2D(t, uv - vec2(o.x, -o.y)).rgb) * .25, 2.2); }
vec3 blurred(vec2 uv, float px){ float l = clamp(log2(max(px, 1.) / 2.), 0., 3.); vec2 e = 1. / uRes; if (l < 1.) return mix(four(tR, uv, e * 1.5), four(tA, uv, e * vec2(3., 4.)), l); if (l < 2.) return mix(four(tA, uv, e * vec2(3., 4.)), four(tB, uv, e * vec2(6., 8.)), l - 1.); return mix(four(tB, uv, e * vec2(6., 8.)), four(tC, uv, e * vec2(12., 16.)), l - 2.); }
float box(vec2 q, vec4 f, vec4 t){ vec2 d = q - f.xy; d = vec2(d.x * t.x - d.y * t.y, d.x * t.y + d.y * t.x); vec2 e = abs(d) - f.zw + t.z; return length(max(e, 0.)) + min(max(e.x, e.y), 0.) - t.z; }
void main(){
 vec2 q = p.xz; float far = length(q * vec2(.62, 1.)); if (far > 27.) discard; float ao = 1., near = 40., sun = 1.; vec2 away = normalize(q - uKey.xz); float slope = length(q - uKey.xz) / uKey.y;
 for (int i = 0; i < 3; i++) { vec4 f = uFoot[i], t = uTurn[i]; if (f.z <= 0.) continue; float s = max(box(q, f, t), 0.), h = t.w; near = min(near, s + h); ao *= 1. - .92 * exp(-s * mix(3.2, .5, clamp(h * .3, 0., 1.)) - h * .5) - .35 * exp(-s * .55 - h * .3);
  float tall = (i == 0 ? uTall.x : i == 1 ? uTall.y : uTall.z), shade = 0.; if (s < (h + tall) * slope + 1.6) for (int k = 0; k < 6; k++) { float y = h + tall * (float(k) + .5) / 6., pen = .10 + y * .16; shade = max(shade, smoothstep(pen, -pen * .6, box(q - away * y * slope, f, t))); } sun *= 1. - shade * .93; }
 ao = clamp(ao, 0., 1.); vec3 V = normalize(-w), N = normalize(n); float nv = clamp(abs(dot(N, V)), 0., 1.);
 vec3 s = texture2D(tS, q / 40. + .5).rgb; float grain = s.r, vein = s.g, rough = .35 + grain * .9 + vein * .8, F = .055 + .945 * pow(1. - nv, 5.);
 vec3 R = blurred(gl_FragCoord.xy / uRes, (.0012 + .0036 * min(near, 6.)) * rough * uRes.y * 1.9);
 vec3 stone = mix(uDark, uPale, grain * .75) + vein * uVein + (s.b - .5) * .006;
 vec3 L = uKey - vec3(q.x, 0., q.y); float d2 = dot(L, L), pool = exp(-dot(q - vec2(-.6, -.4), q - vec2(-.6, -.4)) * .010); vec3 lit = vec3(1., .965, .90) * (205. / d2) * (L.y / sqrt(d2)) * pool * sun;
 vec3 c = stone * (lit * 1.05 + uAmb * ao) * uDim; c += R * (F * 1.25 + .10) * mix(1., .72, vein) * mix(.55, 1., ao);
 for (int i = 0; i < 2; i++) { vec4 l = i == 0 ? uFire : uEmber; if (l.w > 0.) { vec3 d = l.xyz - p; float r2 = dot(d, d); c += (i == 0 ? vec3(1., .46, .13) : vec3(1., .20, .04)) * l.w * (stone * 3.2 + .0025) * max(d.y, 0.) / (sqrt(r2) * (r2 + 2.)) * ao; } }
 gl_FragColor = vec4(c, uA * smoothstep(27., 9., far)); }`}));c.renderOrder=-2,r.add(c);let h=i.getContext(),d=h.getInternalformatParameter(h.RENDERBUFFER,h.RGBA16F,h.SAMPLES)||[],u=Math.min(4,d.length?Math.max(...d):0),f=!0,m,x,g,p=[],y=[],v={w:0,h:0},_=()=>({value:new ot}),S=()=>({value:null}),w=e.mat(nm+"uniform sampler2D t; uniform vec2 px, uK; void main(){ vec3 s = vec3(0.); float n = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 c = sane(texture2D(t, min(v * uK + (vec2(x, y) * 2. - 1.) * px, uK - px * .5)).rgb); float l = max(c.r, max(c.g, c.b)), k = 1. / (1. + l * .4); s += c * (smoothstep(.85, 2.2, l) + .012) * k; n += k; } gl_FragColor = vec4(s / n, 1.); }",{t:S(),px:_(),uK:{value:new ot(1,1)}}),A=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = texture2D(t, v).rgb * 4.; s += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(s / 8., 1.); }",{t:S(),px:_()}),R=e.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 s = 2. * (texture2D(u, v + px).rgb + texture2D(u, v - px).rgb + texture2D(u, v + vec2(px.x, -px.y)).rgb + texture2D(u, v - vec2(px.x, -px.y)).rgb) + texture2D(u, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(0., px.y) * 2.).rgb + texture2D(u, v - vec2(0., px.y) * 2.).rgb; gl_FragColor = vec4(texture2D(t, v).rgb + s / 12., 1.); }",{t:S(),u:S(),px:_()}),b=e.mat(nm+af+`uniform sampler2D t, b, m; uniform float uT, uM; uniform vec2 uK, px;
vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)), s = .8 - .04; if (p < s) return c; float d = 1. - s, n = 1. - d * d / (p + d - s); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
void main(){ vec3 c = sane(texture2D(t, min(v * uK, uK - px * .5)).rgb); c += texture2D(b, v).rgb * .16; if (uM > .5) { vec4 s = texture2D(m, v); c = c * (1. - s.a) + s.rgb; } vec2 e = v - .5; c *= 1. - .58 * smoothstep(.25, .95, length(e * vec2(.9, 1.05)) * 1.25); c = neutral(max(c * 1.16, 0.));
 c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c = mix(c, c * c * (3. - 2. * c), .16); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c += (h(v * 911. + fract(uT)) - .5) * .012; gl_FragColor = vec4(c, 1.); }`,{t:S(),b:S(),m:S(),uM:{value:0},uT:{value:0},px:_(),uK:{value:new ot(1,1)}}),M=()=>{m?.dispose(),x?.dispose(),g?.dispose(),[...p,...y.flat()].forEach(nt=>nt.dispose()),p=[],y=[]},P=new me,O=new me,z=(nt,V,N)=>{nt.uniforms.t.value=V.texture,nt.uniforms.px.value.set(1/V.width,1/V.height),e.run(nt,N)},Y=({beam:nt=[.075,.115,.15],amb:V=[.2,.3,.4],stone:N=[.01,.0125,.017,.036,.046,.06,.03,.046,.062]},Z)=>{o.material.uniforms.uBeam.value.fromArray(nt),l.uAmb.value.fromArray(V),l.uDark.value.fromArray(N),l.uPale.value.fromArray(N,3),l.uVein.value.fromArray(N,6),Z&&(o.material.uniforms.t.value.dispose(),o.material.uniforms.t.value=Z)},K=1,q=nt=>{if(K=nt,!m)return;let V=Math.round(v.w*nt),N=Math.round(v.h*nt);m.viewport.set(0,0,V,N),l.uRes.value.set(V,N);let Z=[V/v.w,N/v.h];w.uniforms.uK.value.set(...Z),b.uniforms.uK.value.set(...Z)};return{world:r,U:l,back:o,table:c,last:b,res:v,dress:Y,get full(){return m},size(nt,V,N){let Z=Math.round(nt*N),$=Math.round(V*N);if(Z===v.w&&$===v.h)return!1;i.setPixelRatio(1),i.setSize(Z,$,!1),v.w=Z,v.h=$,M(),m=ws(Z,$,{depthBuffer:!0,samples:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),x=ws(Z/2,$/2,{depthBuffer:!0}),f=!0,g=ws(Z/3,$/3),p=[4,8,16].map(bt=>ws(Z/bt,$/bt));for(let bt=0,ee=Z/2,Q=$/2;bt<5;bt++,ee/=2,Q/=2)y.push([ws(ee,Q),ws(ee,Q)]);return l.uRes.value.set(Z,$),[l.tR.value,l.tA.value,l.tB.value,l.tC.value]=[x,...p].map(bt=>bt.texture),q(K),!0},scale:q,render(nt,V,N,{mirror:Z=!0,hide:$=[],fog:bt=null}={}){f&&(Z=!0,f=!1),P.makeRotationX(V),r.matrix.copy(P),c.position.y=o.position.y=N;let ee=Math.max(0,Math.min(1,(V+.1)/.13));if(l.uA.value=ee,o.material.uniforms.uHide.value=0,c.visible=ee>.01,i.setClearColor(0,1),Z&&ee>.01&&V>.005){O.makeScale(1,-1,1),O.elements[13]=2*N,r.matrix.multiply(O),c.visible=!1;let _t=$.map(St=>St.visible);$.forEach(St=>St.visible=!1),t.updateMatrixWorld(!0),i.setRenderTarget(x),i.render(t,nt),$.forEach((St,zt)=>St.visible=_t[zt]),c.visible=!0,r.matrix.copy(P);let rt=x;for(let St of p)z(A,rt,St),rt=St}o.material.uniforms.uHide.value=ee;let Q=!!bt?.visible;if(Q&&(bt.visible=!1),t.updateMatrixWorld(!0),i.setRenderTarget(m),i.render(t,nt),b.uniforms.uM.value=Q?1:0,Q){bt.visible=!0;let _t=t.children.map(St=>St.visible),rt=r.children.map(St=>St.visible);t.children.forEach(St=>St.visible=St===r),r.children.forEach(St=>St.visible=St===bt),i.setClearColor(0,0),i.setRenderTarget(g),i.render(t,nt),i.setClearColor(0,1),r.children.forEach((St,zt)=>St.visible=rt[zt]),t.children.forEach((St,zt)=>St.visible=_t[zt]),b.uniforms.m.value=g.texture}z(w,m,y[0][0]);for(let _t=1;_t<5;_t++)z(A,y[_t-1][0],y[_t][0]);let ht=y[4][0];for(let _t=3;_t>=0;_t--)R.uniforms.t.value=y[_t][0].texture,R.uniforms.u.value=ht.texture,R.uniforms.px.value.set(1/ht.width,1/ht.height),e.run(R,y[_t][1]),ht=y[_t][1];b.uniforms.t.value=m.texture,b.uniforms.px.value.set(1/v.w,1/v.h),b.uniforms.b.value=ht.texture,e.run(b,null)}}}var ai=56,Yl=5.6,$l=30,Zl=class{constructor(t,e){let n=this.g=new Ae,s=[];this.pos=new rn(new Float32Array(ai*6),3).setUsage(Xr),this.k=new rn(new Float32Array(ai*8),4).setUsage(Xr),n.setAttribute("position",this.pos),n.setAttribute("k",this.k),this.m=new rn(new Float32Array(ai*2),1).setUsage(Xr),n.setAttribute("m",this.m);for(let l=0;l<ai-1;l++)s.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);n.setIndex(s);let r={transparent:!0,depthWrite:!1,toneMapped:!1,side:He,blending:Ks,blendSrc:Js,blendDst:Xi};this.u={t:{value:e.texture},uT:{value:0},uGlow:{value:0},uTint:{value:new D(1,1,1)}},this.line=new le(n,new tn({...r,uniforms:this.u,vertexShader:"attribute vec4 k; attribute float m; varying vec4 q; varying float far; void main(){ q = k; far = m; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec4 q; varying float far; uniform sampler2D t; uniform float uT, uGlow; uniform vec3 uTint;
void main(){ float w = q.w, x = q.x / w, a = q.y, e = uT - a, lim = q.z * smoothstep(.05, .7, far) * smoothstep(${Yl.toFixed(1)}, 1.8, a); if (lim < .006) discard; float old = smoothstep(.25, 1.7, a); // e\uFF1A\u8FD9\u4E00\u6BB5\u662F\u54EA\u4E00\u523B\u5192\u51FA\u6765\u7684\uFF0C\u7EB9\u8DEF\u8DDF\u7740\u5B83\u8D70
 vec4 n = textureLod(t, vec2(x * .10 + .3, e * .115), 2.4); float bend = (n.r - .5) * 1.5 + (textureLod(t, vec2(x * .22 + .7, e * .27 + a * .03), 2.4).g - .5) * .8; float y = x + bend * old;
 float line = exp(-pow(x * w / (.030 + a * .022), 2.)) * (1. - smoothstep(.5, 1.6, a) * .75);
 float r = textureLod(t, vec2(y * .30 + .1, e * .085 + .4), 2.4).b, r2 = textureLod(t, vec2(y * .52 - a * .02, e * .16), 2.4).a; float silk = pow(1. - abs(r * 2. - 1.), 7.) + .55 * pow(1. - abs(r2 * 2. - 1.), 9.);
 float body = exp(-y * y * 3.4) * smoothstep(1., .55, abs(x)); float d = line * .62 + old * body * (.13 + silk * .62); d *= q.z * smoothstep(.05, .7, far) * smoothstep(0., .95, far - y * y * .45 + (n.a - .5) * 1.3 * old) * /* \u65AD\u53E3\uFF1A\u79BB\u65AD\u5F00\u5904\u8D8A\u8FD1\u8D8A\u6DE1\uFF0C\u4E24\u8FB9\u5148\u6CA1\u3001\u4E2D\u95F4\u540E\u6CA1\uFF0C\u518D\u88AB\u4E91\u7EB9\u54AC\u788E\uFF0C\u4E0D\u4F1A\u662F\u4E00\u5200\u5207\u5E73 */ smoothstep(${Yl.toFixed(1)}, 1.8, a) * smoothstep(0., .05, a);
 vec3 c = mix(vec3(.34, .42, .54), vec3(.55, .62, .72), clamp(silk * .6 + line, 0., 1.)) * uTint + vec3(1., .30, .07) * uGlow * exp(-a * 7.); d = min(d, .8); gl_FragColor = vec4(c * d, d); }`})),this.line.frustumCulled=!1,this.line.renderOrder=6,this.line.visible=!1,t.add(this.line);let o=this.pg=new Al,a=new gn(1,1);o.index=a.index,o.setAttribute("position",a.attributes.position),o.setAttribute("uv",a.attributes.uv),this.a=new $i(new Float32Array($l*4),4).setUsage(Xr),this.b=new $i(new Float32Array($l*4),4).setUsage(Xr),o.setAttribute("A",this.a),o.setAttribute("B",this.b),this.cloud=new le(o,new tn({...r,uniforms:{t:{value:e.texture},uTint:this.u.uTint},vertexShader:"attribute vec4 A, B; varying vec2 v; varying vec3 q; void main(){ v = uv; q = B.yzw; vec4 m = modelViewMatrix * vec4(A.xyz, 1.); float c = cos(B.x), s = sin(B.x); m.xy += mat2(c, s, -s, c) * position.xy * A.w; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying vec3 q; uniform sampler2D t; uniform vec3 uTint; // q\uFF1A\u6D53\u5EA6\u3001\u6D3B\u4E86\u591A\u5C11\u3001\u968F\u673A\u6570
void main(){ vec2 p = v - .5; float r = length(p) * 2.; if (r >= 1. || q.x < .002) discard; vec2 s = vec2(q.z, q.z * 1.7); vec4 a = textureLod(t, p * vec2(.30, .24) + s + q.y * .06, 1.6); vec4 b = textureLod(t, p * vec2(.62, .46) + s * 2.3 - q.y * .12 + (a.rg - .5) * .34, 1.);
 float n = a.r * .55 + b.g * .45, m = 1. - r; float e = mix(.34, .60, q.y), silk = pow(1. - abs(b.b * 2. - 1.), 3.); float d = smoothstep(e, e + .62, n * .70 + m * .42) * smoothstep(0., .75, m) * (.55 + .75 * silk); d *= q.x; float lit = clamp(.45 + (textureLod(t, p * vec2(.30, .24) + s + q.y * .06 + vec2(-.030, .040), 1.6).r - a.r) * -2.4 + p.y * .3, 0., 1.); vec3 c = mix(vec3(.17, .24, .34), vec3(.52, .60, .70), lit) * uTint; gl_FragColor = vec4(c * d, d); }`})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=7,this.cloud.visible=!1,t.add(this.cloud),this.path=[],this.p=[],this.row=Array.from({length:ai},()=>({a:0,x:0,y:0,z:0,w:0,s:0}))}trail(t,e,n){let s=this.path;for(s.length||(this.born=t),n*=Math.min(1,(t-this.born)/1.1),!s.length||t-s[0].t>.05?s.unshift({t,x:e.x,y:e.y,z:e.z,s:n}):Object.assign(s[0],{x:e.x,y:e.y,z:e.z,s:n});s.length>2&&t-s[s.length-1].t>Yl+.2;)s.pop()}puff(t,e,n,s,r,o,a,l,c,h){this.p.length>=$l&&this.p.shift(),this.p.push({x:t,y:e,z:n,vx:s,vy:r,vz:o,size:a,grow:l,life:c,dens:h,age:0,r:Math.random()*6.3,w:(Math.random()-.5)*.35,k:Math.random()})}step(t,e){let n=t/1e3,s=this.path,r=!1;if(this.u.uT.value=e,s.length>1&&s.some(o=>o.s>.01)){r=!0;for(let l=0,c=0;l<ai;l++){let h=(l/(ai-1))**1.25*Yl,d=e-h;for(;c<s.length-2&&s[c+1].t>d;)c++;let u=s[c],f=s[c+1],m=Math.max(0,Math.min(1,(u.t-d)/Math.max(1e-4,u.t-f.t))),x=Math.min(1,h/2.2),g=d,p=u.x+(f.x-u.x)*m+x*x*(Math.sin(g*.9+h*.7)*.75+Math.sin(g*1.9+1.3)*.42+Math.sin(g*3.7+h)*.16*x),y=u.y+(f.y-u.y)*m+h*(2.7-.15*h)+.03,v=u.z+(f.z-u.z)*m,_=.16+1.75*x**1.7+h*.1,S=d<s[s.length-1].t?0:u.s+(f.s-u.s)*m;Object.assign(this.row[l],{a:h,x:p,y,z:v,w:_,s:S})}let o=this.row,a=(l,c,h)=>{let d=Math.max(0,Math.min(1,(l-c)/(h-c)));return d*d*(3-2*d)};for(let l=0;l<5;l++)for(let c=1;c<ai-1;c++){let h=o[c],d=o[c-1],u=o[c+1],f=Math.min(.5,h.a*.45),m=(h.a-d.a)/(u.a-d.a);h.x+=(d.x+(u.x-d.x)*m-h.x)*f,h.y+=(d.y+(u.y-d.y)*m-h.y)*f}for(let l=0;l<ai;l++){let c=o[l],h=o[Math.max(0,l-1)],d=o[Math.min(ai-1,l+1)],u=(d.y-h.y)/(d.a-h.a),f=1-a(c.w,.22,.6)*(1-a(u,.5,2));c.k=c.s*Math.min(1,Math.sqrt(3.4/Math.max(Math.hypot(u,(d.x-h.x)/(d.a-h.a)),.1))),c.m=3*Math.min(f,Math.min(1,c.s*4)),c.l=l?Math.hypot(c.x-h.x,c.y-h.y)/(c.w*.8+.12):0}for(let l=1;l<ai;l++)o[l].m=Math.min(o[l].m,o[l-1].m+o[l].l);for(let l=ai-2;l>=0;l--)o[l].m=Math.min(o[l].m,o[l+1].m+o[l+1].l);for(let l=0;l<ai;l++){let c=o[l];for(let h of[0,1])this.pos.setXYZ(l*2+h,c.x+(h?c.w:-c.w),c.y,c.z),this.k.setXYZW(l*2+h,h?c.w:-c.w,c.a,c.k,c.w),this.m.setX(l*2+h,c.m)}this.m.needsUpdate=!0,this.pos.needsUpdate=this.k.needsUpdate=!0}if(this.line.visible=r,this.p=this.p.filter(o=>(o.age+=n)<o.life),this.cloud.visible=this.p.length>0,this.p.length){r=!0;for(let o=0;o<$l;o++){let a=this.p[o];if(!a){this.b.setXYZW(o,0,0,1,0),this.a.setXYZW(o,0,0,0,0);continue}let l=Math.exp(-n*1.05),c=a.age/a.life;a.vx=a.vx*l+Math.sin(e*.8+a.k*9+a.y*.4)*n*.55,a.vy=a.vy*l+.62*n,a.vz*=l,a.x+=a.vx*n,a.y+=a.vy*n,a.z+=a.vz*n,a.r+=a.w*n,this.a.setXYZW(o,a.x,a.y,a.z,a.size+a.grow*(1-Math.exp(-a.age*.9))),this.b.setXYZW(o,a.r,a.dens*Math.min(1,c*9)*(1-c)**1.15,c,a.k)}this.a.needsUpdate=this.b.needsUpdate=!0}return r}clear(){this.path.length=0,this.p.length=0,this.line.visible=this.cloud.visible=!1}};var om=async i=>{let t=new Image;t.src=await i,await t.decode();let e=Ve(t.naturalWidth,t.naturalHeight);return e.getContext("2d").drawImage(t,0,0),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),e};function EM(i){let e=Math.round(100*i.height/i.width),n=Ve(100,e),s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0,100,e);let r=s.getImageData(0,0,100,e).data,o=100,a=0,l=e,c=0;for(let h=3;h<r.length;h+=4)if(r[h]>24){let d=(h-3)/4%100,u=(h-3)/4/100|0;o=Math.min(o,d),a=Math.max(a,d),l=Math.min(l,u),c=Math.max(c,u)}return[o/100,l/e,(a+1)/100,(c+1)/e]}var lf=async i=>ef(await om(i("logo")));async function am(i,t){let e=await Promise.all(i.sources.map(async s=>{let r=await om(t(s));return[s,{img:r,box:EM(r)}]})),n=Object.fromEntries(e);return ef(n.logo.img),n}var cf={};Cc(cf,{COLORS:()=>RM,FIXED:()=>AM,LOOK:()=>TM,back:()=>OM,cigBand:()=>qM,cigName:()=>XM,cigTip:()=>WM,frame:()=>IM,front:()=>FM,label:()=>LM,mark:()=>kM,motif:()=>PM,set:()=>DM,side:()=>BM,sources:()=>CM,top:()=>zM});var TM={film:"gloss",amt:.42,base:"#0c2247",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"silver",liner:"silver",tape:"silver"},AM={brand:"FROZEN QUEEN",kana:"\u30D5\u30ED\u30FC\u30BA\u30F3\u30FB\u30AF\u30A4\u30FC\u30F3",from:"BROWN DUST II",maker:"BROWN DUST II TOBACCO",tar:8,nic:.7,count:20,jan:"2000213",brandFx:"silver"},RM=[["#0c2247","\u591C\u84DD"],["#1d4f8f","\u51B0\u84DD"],["#2b1f55","\u7D2B"],["#0d0d11","\u9ED1"],["#a9cdec","\u6D45\u84DD"],["#f2f4f7","\u767D"]],CM=["bg","arch","queen","queen-fx","sign","logo"],PM=eo,IM="#e6eef8",LM="\u51B0\u96EA\u5973\u738B",DM={tray:3107764,trayInk:"#e8eef6"},lm=i=>({...i,fx:"none",k:Math.max(Ct/i.img.height,It/i.img.width),x:It/2,y:Ct/2}),UM=i=>({...i.arch,fx:"silver",k:.00465,x:2.75,y:5.59}),cm=i=>({...i.queen,fx:"auto",plate:i["queen-fx"].img,k:.0033,x:2.96,y:5.945});function NM(i,t){let e=i.sign,n=e.img.width,s=e.img.height,[r,o,a,l]=e.box,c=t.warnB?[4.3,2.7,2.05]:[4.8,4,4],h=Math.min(c[0]/((a-r)*n),c[1]/((l-o)*s));return{...e,fx:"silver",k:h,x:It/2-((r+a)/2-.5)*n*h,y:c[2]-((o+l)/2-.5)*s*h}}var hm=(i,t)=>{if(i.plate!=="color")return;let{g:e}=i,n=i.art.bg.img,s=Math.max(Ct/n.height,It/n.width),r=n.width*s,o=n.height*s;e.save(),e.globalAlpha=.32,e.translate(t,0),e.scale(-1,1),e.drawImage(n,It/2-r/2,Ct/2-o/2,r,o),e.restore()};function FM(i){let{g:t,plate:e,base:n,cfg:s,art:r}=i;if(i.put(lm(r.bg)),i.put(UM(r)),i.put(cm(r)),e==="color"){let a=Ms(n),l=t.createLinearGradient(0,0,0,2.7);l.addColorStop(0,a(.94)),l.addColorStop(.5,a(.62)),l.addColorStop(1,a(0)),t.fillStyle=l,t.fillRect(0,0,It,2.7)}i.plated(a=>VM(a,s,It/2,.56,1));let o=Ct-3.1;if(e==="relief"&&s.warnF){let a=c=>`rgba(0,255,0,${c})`,l=t.createLinearGradient(0,o-.5,0,Ct);l.addColorStop(0,a(0)),l.addColorStop(.2,a(.9)),l.addColorStop(1,a(1)),t.fillStyle=l,t.fillRect(0,o-.5,It,4)}s.warnF&&i.notice([[jr[s.nf],14]],o-.9,Ct-.27,{ink:"#ffffff",glow:n})}function OM(i){let{cfg:t,art:e,base:n}=i,s=lm(e.bg);i.put(s),i.put(NM(e,t)),HM(i,s,t.warnB?Fl:Ct-.6,t.warnB?1:.8);let r=t.warnB?Fl-.12:Ct-.45;i.plated(o=>fn(o,It/2,r-.2,1.5)),t.warnB&&i.notice([[Qr[t.nb],14],[to,13]],Fl+.1,Ct-.27,{ink:"#ffffff",glow:n})}function BM(i,t){hm(i,jt),!i.cfg.warnF&&(i.g.save(),i.g.translate(t==="left"?jt:-It,0),i.put(cm(i.art)),i.g.restore())}function zM(i){let{g:t,plate:e,cfg:n}=i;hm(i,jt*2+1),i.brand(It/2,jt/2-.02,.6,It-1),i.plated(s=>fn(s,It/2,jt/2+.36,1.3)),e!=="relief"&&(t.fillStyle=e==="color"?"#dfe6ee":"#00ff00",t.fillRect(.45,.42,It-.9,.025),t.fillRect(.45,jt-.445,It-.9,.025))}var kM=(i,t)=>t==="side"?i.brand(2.9,.92,.47,3.4,{align:"left"}):i.brand(2.78,1.12,.36,1.75);function HM(i,t,e,n){let{g:s,plate:r,S:o,base:a,sheet:l}=i,c=l.tmp||=Ve(It*o,Ct*o),h=c.getContext("2d"),d=(u,f,m)=>{let x=u.createLinearGradient(0,e-n,0,Ct);for(let[g,p]of f)x.addColorStop(Math.min(1,Math.max(0,(g-(e-n))/(Ct-e+n))),m(p));return x};if(r!=="color"){s.fillStyle=d(s,[[e-n,0],[e,.66],[Ct,1]],u=>r==="relief"?`rgba(0,255,0,${u})`:`rgba(0,0,0,${u})`),s.fillRect(0,e-n,It,Ct);return}h.setTransform(o,0,0,o,0,0),h.globalCompositeOperation="source-over",h.clearRect(0,0,It,Ct),h.imageSmoothingQuality="high",l.stamp(h,r,t),h.globalCompositeOperation="destination-in",h.fillStyle=d(h,[[e-n,0],[e-n*.3,.05],[e+.6,.16],[Ct-.9,.3],[Ct,.72]],u=>`rgba(0,0,0,${u})`),h.fillRect(0,0,It,Ct),h.globalCompositeOperation="source-over",s.drawImage(c,0,0,It,Ct),s.fillStyle=d(s,[[e-n,0],[e-n*.35,.16],[e+.25,.36],[Ct-.8,.46],[Ct,.76]],Ms(a)),s.fillRect(0,e-n,It,Ct)}function VM(i,t,e,n,s){let r="letterSpacing"in i,o=.69*s,a=.018*o;i.font=`${o}px ${Ol}`,i.textAlign="left",i.textBaseline="alphabetic",r&&(i.letterSpacing=a+"px");let l=i.measureText(t.brand).width-(r?a:0),c=4.82*s/l;i.save(),i.translate(e-2.41*s,n+.46*s),i.scale(c,c),i.fillText(t.brand,0,0),i.restore(),r&&(i.letterSpacing="0px");let h=1.62*s,d=n+.98*s;fn(i,e,d,h);for(let u of[-1,1]){let f=e+u*1.08*s,m=e+u*2.41*s;i.fillRect(Math.min(f,m),d-.0065*s,Math.abs(m-f),.013*s),GM(i,e+u*.98*s,d,.06*s)}}function GM(i,t,e,n){i.beginPath(),i.moveTo(t,e-n),i.quadraticCurveTo(t+n*.1,e-n*.1,t+n,e),i.quadraticCurveTo(t+n*.1,e+n*.1,t,e+n),i.quadraticCurveTo(t-n*.1,e+n*.1,t-n,e),i.quadraticCurveTo(t-n*.1,e-n*.1,t,e-n),i.fill()}function WM({both:i,foil:t,cw:e}){i((n,s)=>{n.fillStyle=t(n,s),n.fillRect(0,20,e,12),n.fillRect(0,40,e,3)});for(let n=0;n<4;n++)for(let s=0;s<6;s++)i((r,o)=>{r.globalAlpha=o==="c"?.5:.6,r.fillStyle=r.strokeStyle=t(r,o),eo(r,(s+n%2/2)*e/6+26,96+n*62,13),r.globalAlpha=1});for(let n of[e*.25,e*.75])i((s,r)=>{s.fillStyle=s.strokeStyle=t(s,r),eo(s,n,480,62)})}function qM({both:i,foil:t,metal:e,light:n,cw:s,tip:r,art:o}){i((c,h)=>{c.fillStyle=t(c,h),c.fillRect(0,622,s,5),c.fillRect(0,765,s,5),e&&c.fillRect(0,r-40,s,40)}),i((c,h)=>{let d=Ve(480,82),u=d.getContext("2d");u.translate(0,82),u.rotate(-Math.PI/2),u.drawImage(o.arch.img,102,460,84,480,0,0,82,480),u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-in",u.fillStyle=h==="c"?e?"#f2f6fb":n:t(c,h),u.fillRect(0,0,480,82);for(let f=0;f<2;f++)c.drawImage(d,0,640,s,112)})}function XM({g:i,both:t,foil:e,metal:n,name:s,cw:r,tip:o,theme:a,art:l,cfg:c}){i.textAlign="center",i.fillStyle=s;for(let h of[r*.25,r*.75])i.font=`700 44px ${Ol}`,i.fillText(c.brand,h,o+66,286),fn(i,h,o+112,140),i.textAlign="center",a&&t((d,u)=>{let f=l.sign,m=f.box,x=(m[2]-m[0])*f.img.width,g=(m[3]-m[1])*f.img.height,p=470,y=Math.min(180,p*g/x),v=Ve(p,y),_=v.getContext("2d");_.drawImage(f.img,m[0]*f.img.width,m[1]*f.img.height,x,g,0,0,p,y),_.globalCompositeOperation="source-in",_.fillStyle=u==="c"?n?n[2]:s:e(d,u),_.fillRect(0,0,p,y),d.save(),d.translate(h+y/2,o+190),d.rotate(Math.PI/2),d.drawImage(v,0,0),d.restore()})}var df={};Cc(df,{COLORS:()=>ZM,FIXED:()=>$M,LOOK:()=>YM,back:()=>ub,cigBand:()=>vb,cigName:()=>yb,cigTip:()=>xb,emblem:()=>ab,faceOut:()=>ib,frame:()=>QM,front:()=>hb,holes:()=>mb,hollow:()=>nb,ink:()=>um,inside:()=>eb,label:()=>rb,light:()=>sb,liner:()=>tb,mark:()=>pb,motif:()=>jM,paper:()=>gb,set:()=>ob,side:()=>fb,sources:()=>KM,title:()=>ff,titleFile:()=>JM,top:()=>db});var YM={film:"gloss",amt:.42,base:"#f7a8bf",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"silver",tape:"gold"},$M={brand:"KIRBY",kana:"\u661F\u306E\u30AB\u30FC\u30D3\u30A3\u30FB\u30AF\u30EA\u30FC\u30E0\u30FB1",maker:"DREAM LAND TOBACCO",tar:1,nic:.1,count:20,jan:"2000220",brandFx:"gold"},ZM=[["#f7a8bf","\u7C89"],["#fbf0df","\u5976\u6CB9"],["#e2506f","\u8349\u8393"],["#9fd3f2","\u5929\u84DD"],["#c3b1ee","\u6DE1\u7D2B"],["#1b1557","\u591C\u84DD"]],KM=["logo","logo-c","logo-fx","face","crowd"],ff='"Round","Hiragino Maru Gothic ProN",sans-serif',JM=["Round","round.woff2"],jM=(i,t,e,n)=>Ji(i,t,e,n,.15),QM="#f0c458",tb="#eab8c6",eb="#e9bb55",nb=!0,ib=!0,sb=.72,rb="\u661F\u4E4B\u5361\u6BD4",ob={smoke:[1.16,1.03,.98],tray:16292532,trayInk:"#ffe2a8",beam:[.16,.085,.115],amb:[.36,.22,.34],stone:[.014,.0105,.016,.052,.04,.058,.058,.038,.056]},ab="star",uf="#241a6e",um=i=>ia(i.base)==="#ffffff"?"#ffffff":uf,hf=(i,t,e,n,s={})=>({...i,fx:"none",k:t/i.img.width,x:e,y:n+t*i.img.height/i.img.width/2,...s}),Kl=(i,t)=>{i.plate==="color"&&(i.g.save(),t(i.g),i.g.restore())},fm=(i,t,e)=>i.notice(t,e,Ct-.27,um(i.cfg)===uf?{ink:uf,glow:"#ffe9ef",edge:.03,blur:.7}:{ink:"#ffffff",glow:i.base,edge:.05}),dm=(i,t)=>i.plated(e=>{for(let[n,s,r,o]of t)Ji(e,n,s,r,o||0)}),lb=(i,t,e,n,s)=>{let r=i.createRadialGradient(t,e,0,t,e,n),o=Ms("#ffe9ee");r.addColorStop(0,o(s)),r.addColorStop(.45,o(s*.55)),r.addColorStop(1,o(0)),i.fillStyle=r,i.fillRect(t-n,e-n,2*n,2*n)};function cb(i,t,e,n){let s=i,r=()=>(s=s*16807%2147483647)/2147483647,o=[];for(let a=0;a<t*30&&o.length<t;a++){let l=.05+.08*r()**2.2,c=.1+(e-.2)*r(),h=.1+(n-.2)*r();o.some(d=>Math.hypot(d[0]-c,d[1]-h)<d[2]+l+.28)||o.push([c,h,l,(r()-.5)*.9])}return o}var pm=(i,t,e,n)=>Kl(i,s=>{s.fillStyle="rgba(255,255,255,.30)";for(let[r,o,a,l]of cb(n,26,t,e))Ji(s,r,o,a,l)});function hb(i){let{cfg:t,art:e,plate:n}=i;Kl(i,l=>lb(l,2.2,3.4,6,.7));let s=hf(e.face,4.15,It/2,2.86);i.put(s),n==="relief"&&i.put({...s,fx:"emboss"});let r=3.7,o=r*e["logo-c"].img.height/e["logo-c"].img.width,a=1.02;i.put({...hf(e["logo-c"],r,It/2,a-o/2),fx:"auto",plate:e["logo-fx"].img}),n==="relief"&&i.put({...hf(e.logo,r,It/2,a-o/2),fx:"emboss"}),i.text("CREAM 1",It/2+.02,2.72,.2,{font:ff,weight:800,align:"center",track:.14,fx:"gold"}),dm(i,[[It/2-.78,2.655,.065,.2],[It/2+.78,2.655,.065,-.2]]),t.warnF&&fm(i,[[jr[t.nf],14]],5.72)}function ub(i){let{cfg:t,art:e,base:n,plate:s}=i,r=e.crowd.img;if(Kl(i,o=>{let a=It/r.width;o.drawImage(r,0,-.35,It,r.height*a)}),!!t.warnB){if(Kl(i,o=>{let a=Ms(n),l=o.createLinearGradient(0,3.45,0,4.8);l.addColorStop(0,a(0)),l.addColorStop(.55,a(.82)),l.addColorStop(1,a(1)),o.fillStyle=l,o.fillRect(0,3.45,It,Ct)}),s==="relief"){let o=i.g,a=c=>`rgba(0,255,0,${c})`,l=o.createLinearGradient(0,4.1,0,4.8);l.addColorStop(0,a(0)),l.addColorStop(1,a(1)),o.fillStyle=l,o.fillRect(0,4.1,It,Ct)}fm(i,[[Qr[t.nb],14],[to,13]],4.5)}}function fb(i,t){pm(i,jt,Ct,t==="left"?5:77)}function db(i){pm(i,It,jt,31),i.plated(t=>fn(t,It/2,jt/2,2.6)),dm(i,[[.75,jt/2,.13,.2],[It-.75,jt/2,.13,-.2]])}function pb(i,t){i.plated(e=>t==="side"?fn(e,3.8,.68,1.75):fn(e,2.78,.98,1.2))}var mb=[1.18,1.27,1.36,1.45],gb="#fff5e4";function xb({g:i,both:t,foil:e,cw:n,art:s}){let r=s.face.img,o=250,a=o*r.height/r.width;t((l,c)=>{l.fillStyle=e(l,c),l.fillRect(0,20,n,12)});for(let l of[n*.25,n*.75])i.drawImage(r,l-o/2,104,o,a);t((l,c)=>{l.globalAlpha=c==="c"?.9:1,l.fillStyle=e(l,c);for(let h=0;h<3;h++)for(let d=0;d<6;d++)Ji(l,(d+h%2/2)*n/6+30,436+h*72,14,.2);l.globalAlpha=1})}function vb({g:i,f:t,both:e,foil:n,cw:s,tip:r,cfg:o}){let a=[96,172,70,132,206,84,150,110],l=a.length,c=s/l,h=r+26,d=u=>{u.beginPath(),u.moveTo(-4,r-40),u.lineTo(-4,h);for(let f=0;f<l;f++){let m=f*c,x=c*.36,g=r+a[f];u.lineTo(m+c*.14,g-x),u.arc(m+c/2,g-x,x,Math.PI,0,!0),u.lineTo(m+c*.86,h),u.arc(m+c,h,c*.14,Math.PI,0)}u.lineTo(s+4,r-40),u.closePath()};e((u,f)=>{d(u),u.strokeStyle=n(u,f),u.lineWidth=9,u.stroke()}),d(i),i.fillStyle=o.base,i.fill(),d(t),t.fillStyle="#00c800",t.fill(),i.fillRect(0,r-48,s,16),t.fillRect(0,r-48,s,16)}function yb({both:i,foil:t,cw:e,tip:n}){i((s,r)=>{s.fillStyle=t(s,r),s.textAlign="center",s.font=`800 25px ${ff}`;for(let o of[e*.25,e*.75])fn(s,o,n+290,190),s.fillText("CREAM 1",o,n+380),[[0,430,20],[30,486,14],[-20,536,11],[11,582,8],[-7,620,6]].forEach(([a,l,c],h)=>Ji(s,o+a,n+l,c,h*.5))})}var gf={};Cc(gf,{COLORS:()=>Mb,FIXED:()=>_b,LOOK:()=>xm,back:()=>Ob,cigBand:()=>Vb,cigName:()=>Gb,cigTip:()=>Hb,emblem:()=>Ab,frame:()=>Eb,front:()=>Fb,holes:()=>Rb,ink:()=>vm,inside:()=>Tb,label:()=>Pb,light:()=>Cb,mark:()=>kb,motif:()=>Lb,paper:()=>Mm,set:()=>Ib,side:()=>Bb,sources:()=>bb,title:()=>wb,titleFile:()=>Sb,top:()=>zb});var xm={film:"gloss",amt:.42,base:"#234a1f",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"gold",tape:"gold"},_b={brand:"SNAKE EATER",kana:"\u30B9\u30CD\u30FC\u30AF\u30A4\u30FC\u30BF\u30FC\u30FB21",maker:"FOX UNIT TOBACCO",tar:21,nic:1.9,count:20,jan:"2000237",brandFx:"silver"},Mb=[["#234a1f","\u4E1B\u6797"],["#6a5a2c","\u67AF\u8349"],["#8b7a58","\u6C99\u6F20"],["#3a4a55","\u96E8\u6797\u591C"],["#5a2a26","\u7EA2\u571F"],["#26282a","\u591C\u6218"]],bb=["logo","logo-c","three","face","duo","camo","strokes"],wb='"Slab",sans-serif',Sb=["Slab","slab.woff2"],Eb="#c9b45e",Tb="#b9c79a",Ab="shell",Rb=[],Cb=1.25,Pb="\u98DF\u86C7\u8005",Ib={smoke:[1,1,.97],tray:4672324,trayInk:3092780,beam:[.085,.095,.07],amb:[.2,.235,.19],stone:[.011,.0135,.008,.044,.05,.032,.046,.058,.034]},vm=i=>ia(i.base)==="#ffffff"?"#f3f4e8":"#12160d",Lb=(i,t,e,n)=>{i.save(),i.translate(t,e),i.rotate(.5+t*.7+e*.3),i.beginPath(),i.moveTo(-n,.1*n),i.quadraticCurveTo(-.35*n,-.62*n,.55*n,-.34*n),i.quadraticCurveTo(.95*n,-.2*n,n,.12*n),i.quadraticCurveTo(.3*n,.42*n,-n,.1*n),i.fill(),i.restore()},mm="#0f2210",Db="#aebd12",Jl=(i,t)=>{i.plate==="color"&&(i.g.save(),t(i.g),i.g.restore())},pf=(i,t,e,n,s)=>Jl(i,r=>{let o=Ms(n),a=r.createLinearGradient(0,t,0,e);for(let[l,c]of s)a.addColorStop(l,o(c));r.fillStyle=a,r.fillRect(0,t,It,Ct-t)}),ym=(i,t,e)=>i.notice(t,e,Ct-.27,{ink:"#ffffff",glow:"#12210d",edge:.05}),Ub=(i,t)=>"#"+[1,3,5].map(e=>Math.round(parseInt(i.slice(e,e+2),16)*t).toString(16).padStart(2,"0")).join(""),gm=new Map,Nb=(i,t,e,n,s,r,o)=>{let a=gm.get(o);if(!a){a=Ve(t.width,t.height);let l=a.getContext("2d");l.drawImage(t,0,0),l.globalCompositeOperation="source-in",l.fillStyle=o,l.fillRect(0,0,a.width,a.height),gm.set(o,a)}i.drawImage(a,e,n,s,r)};function _m(i,t,e,n){let{g:s,plate:r,art:o}=i,a=o["logo-c"].img,l=n*a.height/a.width;s.save(),r==="color"?s.drawImage(a,t-n/2,e,n,l):(s.fillStyle=r==="foil"?"#00ff00":"#b00000",fn(s,t,e+l*.46,n)),s.restore()}var mf=(i,t,e,n,s,r,o)=>{i.save(),o!==xm.base&&(i.fillStyle=o,i.fillRect(e,n,s,r),i.globalAlpha=.82,i.globalCompositeOperation="luminosity"),i.drawImage(t,e,n,s,r),i.restore()};function Fb(i){let t=i.art.face,e=It/t.img.width;i.put({...t,fx:"none",k:e,x:It/2,y:t.img.height*e/2}),pf(i,0,2.6,mm,[[0,.72],[.6,.5],[1,0]]),_m(i,It/2,.52,4.76),pf(i,5,Ct,mm,[[0,0],[.25,.34],[1,.5]]),i.cfg.warnF&&ym(i,[[jr[i.cfg.nf],14]],5.72)}function Ob(i){let{cfg:t,art:e}=i,n=e.duo.img,s=It/883,r=-61*s,o=n.width*s,a=n.height*s;Jl(i,l=>{let c=Ve(n.width,n.height),h=c.getContext("2d");h.fillStyle="#fff",h.fillRect(0,0,c.width,c.height),h.globalCompositeOperation="destination-out",h.drawImage(n,0,0),l.fillStyle="#cfdcb4",l.fillRect(0,0,It,Ct),l.globalCompositeOperation="multiply",l.drawImage(n,r,.1,o,a),l.globalCompositeOperation="source-over",l.drawImage(c,r,.1,o,a)}),t.warnB&&(pf(i,3.7,Ct,Ub(t.base,.78),[[0,0],[.24,.62],[.5,.84],[1,.95]]),ym(i,[[Qr[t.nb],14],[to,13]],4.5))}function Bb(i){Jl(i,t=>mf(t,i.art.camo.img,0,0,3.283,Ct,i.base))}function zb(i){Jl(i,t=>{t.translate(0,jt),t.rotate(-Math.PI/2),mf(t,i.art.camo.img,0,0,jt,It*1.12,i.base)}),_m(i,It/2,.66,3.7)}function kb(i,t){i.plate==="color"&&(i.g.fillStyle=vm(i.cfg),t==="side"?fn(i.g,3.98,.72,2.12):fn(i.g,2.78,.98,1.4))}var Mm="#583419";function Hb({g:i,both:t,foil:e,cw:n,tip:s,art:r,cfg:o}){let a=21,l=()=>(a=a*16807%2147483647)/2147483647,c=2300;i.save(),i.beginPath(),i.rect(0,s,n,c),i.clip(),i.fillStyle=Mm,i.fillRect(0,s,n,c);for(let d=0;d<1500;d++){let u=l()*n,f=s+l()*(c-s),m=20+l()*90;i.strokeStyle=l()<.5?`rgba(38,20,8,${.05+l()*.12})`:`rgba(196,140,86,${.04+l()*.1})`,i.lineWidth=.6+l()*1.6,i.beginPath(),i.moveTo(u,f),i.quadraticCurveTo(u+m*.4,f+m*.62,u+m*.8,f+m*1.5),i.stroke()}let h=(d,u,f,m)=>{i.strokeStyle=f,i.lineWidth=m,i.beginPath(),i.moveTo(0,d),i.lineTo(n,u),i.stroke()};for(let d=-3;d<9;d++){let u=s+d*330;h(u,u+330,"rgba(30,15,6,.55)",3),h(u+4,u+334,"rgba(214,160,104,.28)",2);for(let f=1;f<6;f++){let m=f*54+l()*14;i.strokeStyle="rgba(40,21,9,.26)",i.lineWidth=1.6+l(),i.beginPath(),i.moveTo(0,u+m),i.bezierCurveTo(n*.3,u+m+74,n*.7,u+m+250,n,u+m+316),i.stroke()}}i.restore();for(let[d,u]of[[0,1],[n,-1]])i.save(),i.translate(d,0),i.scale(u,1),mf(i,r.strokes.img,0,0,n/2+1,s,o.base),i.restore();t((d,u)=>{d.fillStyle=e(d,u),d.fillRect(0,20,n,10)})}function Vb({g:i,f:t,both:e,foil:n,cw:s,tip:r}){let o=r-70,a=r+96,l=(c,h)=>{c.beginPath();for(let d of[0,1])for(let u=0;u<=80;u++){let f=d?1-u/80:u/80,m=Math.max(0,Math.cos(f*Math.PI*4+Math.PI))**.8*46;c[!d&&!u?"moveTo":"lineTo"](f*s,d?a+m+h:o-m-h)}c.closePath()};e((c,h)=>{l(c,12),c.fillStyle=n(c,h),c.fill()}),l(i,0),i.fillStyle="#0d120a",i.fill(),l(t,0),t.fillStyle="#00c800",t.fill(),e((c,h)=>{l(c,-7),c.strokeStyle=n(c,h),c.lineWidth=2.5,c.stroke()})}function Gb({g:i,both:t,foil:e,cw:n,tip:s,theme:r,art:o}){let a=o.logo.img,l=196,c=l*a.height/a.width;for(let h of[n*.25,n*.75])r?(t((d,u)=>{d.fillStyle=u==="c"?"#e9c877":e(d,u),fn(d,h,s+13-c*.04,l)}),Nb(i,o.three.img,h-l/2,s+13-c/2,l,c,Db)):(i.fillStyle="#1c2a14",fn(i,h,s+150,200))}var Si={queen:{id:"queen",...cf},kirby:{id:"kirby",...df},snake:{id:"snake",...gf}};var vf=(i,t,e,n,s={})=>{let o=Ve(640,640),a=o.getContext("2d");a.scale(640/(2*t),640/(2*t)),n(a,t);let l=new le(new _s(t,64).rotateX(-Math.PI/2),new qe({map:Mn(o,{up:!1}),transparent:!0,metalness:.9,roughness:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,...s}));return l.position.y=e,i.add(l),l},yf=(i,t,e)=>{let n=41,s=()=>(n=n*16807%2147483647)/2147483647,r=vf(i,t,e,o=>{for(let a=0;a<26;a++){let l=s()*6.283,c=t*.55*Math.sqrt(s()),h=t+Math.cos(l)*c,d=t+Math.sin(l)*c,u=t*(.1+s()*.26),f=o.createRadialGradient(h,d,0,h,d,u),m=70+s()*60;f.addColorStop(0,`rgba(${m},${m*.98},${m*.95},.34)`),f.addColorStop(1,`rgba(${m},${m},${m},0)`),o.fillStyle=f,o.fillRect(0,0,2*t,2*t)}for(let a=0;a<2600;a++){let l=s()*6.283,c=t*.92*s()**.8,h=60+s()*150,d=.004+s()**4*.026;o.fillStyle=`rgba(${h},${h*.985},${h*.96},${.4+s()*.5})`,o.save(),o.translate(t+Math.cos(l)*c,t+Math.sin(l)*c),o.rotate(s()*6),o.fillRect(-d,-d*.4,2*d,.8*d),o.restore()}},{metalness:0,roughness:1,opacity:0,polygonOffsetFactor:-3});r.renderOrder=2,i.userData.dust=r.material};function wm(i,t=144){let e=[];i.forEach(([l,c,h=0],d)=>{let u=i[d-1],f=i[d+1];if(!h||!u||!f)return e.push([l,c]);let m=Math.hypot(u[0]-l,u[1]-c),x=Math.hypot(f[0]-l,f[1]-c),g=Math.min(h,m*.49,x*.49),p=[l+(u[0]-l)/m*g,c+(u[1]-c)/m*g],y=[l+(f[0]-l)/x*g,c+(f[1]-c)/x*g];for(let v=0;v<=4;v++){let _=v/4,S=1-_;e.push([S*S*p[0]+2*S*_*l+_*_*y[0],S*S*p[1]+2*S*_*c+_*_*y[1]])}});let n=new ys(e.map(([l,c])=>new ot(l,c)),t),s=n.attributes.uv,r=e.length,o=0,a=e.map((l,c)=>o+=c?Math.hypot(l[0]-e[c-1][0],l[1]-e[c-1][1]):0);for(let l=0;l<=t;l++)for(let c=0;c<r;c++)s.setXY(l*r+c,l/t*12,a[c]);return n}function Wb(i,t,e){let{tray:n,trayInk:s}=t.set,r=152,o=wm([[0,0],[2.34,0,.03],[2.44,.1,.03],[2.44,.2,.02],[2.57,.24,.02],[2.57,.3,.01],[2.53,.32,.01],[2.53,.36,.01],[2.56,.38,.01],[2.56,.84,.01],[2.53,.86,.01],[2.53,.9,.01],[2.57,.92,.01],[2.57,1.1,.02],[2.47,1.2,.02],[2.27,1.2,.02],[2.2,1.13,.02],[2.12,.62,.06],[2.06,.58,.03],[1.94,.36,.1],[1.74,.255,.1],[1.3,.255,.01],[1.28,.235,.01],[1.24,.235,.01],[1.22,.255,.01],[0,.255]],208),a=o.attributes.position;for(let h=0;h<a.count;h++){let d=a.getX(h),u=a.getY(h),f=a.getZ(h);if(u<.93||Math.hypot(d,f)<2.1)continue;let m=9;for(let g=0;g<4;g++){let p=Math.PI/4+g*Math.PI/2;d*Math.cos(p)+f*Math.sin(p)>0&&(m=Math.min(m,Math.abs(-d*Math.sin(p)+f*Math.cos(p))))}let x=.93+.05*Math.min(1,m/.4)**2;m<.44&&a.setY(h,Math.min(u,x+(u-.93)*.04))}o.computeVertexNormals();{let h=o.attributes.normal,d=a.count/209;for(let u=0;u<d;u++){let f=u,m=208*d+u,x=[0,1,2].map(p=>h.getComponent(f,p)+h.getComponent(m,p)),g=Math.hypot(...x)||1;for(let p of[f,m])h.setXYZ(p,x[0]/g,x[1]/g,x[2]/g)}}let l=new re(s),c=`vec3(${l.r.toFixed(4)}, ${l.g.toFixed(4)}, ${l.b.toFixed(4)})`;i.add(new le(o,$n(new Dn({color:n,metalness:.92,roughness:.52,side:He,anisotropy:.35,anisotropyRotation:Math.PI/2,envMap:e,envMapIntensity:.95}),{key:"gunmetal",hair:.05,run:.05,from:.55,to:1.15,shade:`
 { float rr = length(vPos.xz), out0 = step(2.3, rr), a = atan(vPos.z, vPos.x); vec3 p3 = vPos * 3.1; float big = mn3(p3) * .6 + mn3(p3 * 2.7 + 3.) * .4, fine = mn3(vPos * 95.);
 diffuseColor.rgb *= .86 + .22 * big + .16 * (fine - .5); roughnessFactor += .16 * (fine - .5) + .10 * (big - .5);
 float inn = smoothstep(2.24, 2.12, rr) * step(.24, vPos.y); diffuseColor.rgb = mix(diffuseColor.rgb, ${c} * (.8 + .4 * big), inn * smoothstep(1.15, .5, vPos.y)); // \u91CC\u9762\u7528\u4E45\u4E86\uFF0C\u718F\u5F97\u66F4\u9ED1
 float band = smoothstep(.375, .395, vPos.y) * smoothstep(.845, .825, vPos.y) * step(2.45, rr), wear = 0.;
 if (band > 0.) { vec2 k = vec2(a * ${(r/6.283185).toFixed(5)}, vPos.y * ${(r/(6.283185*2.56)).toFixed(5)}), d = abs(fract(vec2(k.x + k.y, k.x - k.y) * .5) - .5) * 2.; float hh = min(1. - d.x, 1. - d.y); hh = 1. - max(d.x, d.y); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); normal = normalize(abs(det) * normal - sign(det) * (dFdx(hh) * r1 + dFdy(hh) * r2) * .075 * band); diffuseColor.rgb *= mix(1., mix(.30, 1.12, smoothstep(.0, .35, hh)), band); wear += band * smoothstep(.72, .95, hh) * (.35 + .5 * big); }
 float lip = max(smoothstep(.034, .0, abs(vPos.y - 1.115)) * step(2.5, rr), max(smoothstep(.030, .0, abs(vPos.y - 1.19)) * out0 * step(1.1, vPos.y), smoothstep(.022, .0, abs(rr - 2.565)) * (smoothstep(.02, .0, abs(vPos.y - .245)) + smoothstep(.018, .0, abs(vPos.y - .925))))); vec4 slot = vec4(0.); float cr = abs(abs(vPos.x) - abs(vPos.z)) * .70711, edge = smoothstep(.050, .0, abs(cr - .455)) * smoothstep(.93, 1.0, vPos.y) * out0; wear += max(lip, edge) * smoothstep(.22, .62, big * .75 + fine * .35); wear += .10 * smoothstep(.76, .84, mn3(vPos * vec3(7., 40., 7.))) * out0 * (1. - band);
 wear = clamp(wear, 0., 1.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .57, .56), wear * .85); roughnessFactor = mix(roughnessFactor, .30, wear);
 float groove = smoothstep(.030, .0, abs(vPos.y - .34)) + smoothstep(.030, .0, abs(vPos.y - .88)); diffuseColor.rgb *= 1. - .6 * min(groove, 1.) * step(2.4, rr); diffuseColor.rgb *= mix(.4, 1., smoothstep(-.02, .20, vPos.y)); }`}))),Object.assign(i.userData,{r:2,reach:2.6,rim:1.2,floor:.265}),yf(i,1.68,.262)}var xf=16,qb=`
varying vec3 vCam, vNo;
vec3 sky(vec3 o, float r){ return textureCubeUV(envMap, envMapRotation * normalize(mat3(uTurn) * o), r).rgb; }
vec3 cutOf(vec3 p){ // \u5BF9\u9762\u90A3\u5757\u523B\u9762\u671D\u54EA
 float row = floor(clamp(p.y, 0., .77) / .385), a = atan(p.z, p.x) * ${(xf/6.283185).toFixed(5)} + .5 * mod(row, 2.), f = fract(a), up = fract(clamp(p.y, 0., .77) / .385), tip = step(abs(f - .5) * 2., 1. - up); float c = (floor(a) + mix(step(.5, f), .5, tip) - .5 * mod(row, 2.)) * ${(6.283185/xf).toFixed(5)};
 return normalize(vec3(cos(c), mix(-.95, -.42, row) + .22 * tip, sin(c))); }
vec3 through(vec3 p, vec3 d){
 float ty = d.y < 0. ? -p.y / d.y : 9., a = dot(d.xz, d.xz), b = dot(p.xz, d.xz), c = dot(p.xz, p.xz) - 6.1, tr = (-b + sqrt(max(b * b - a * c, 0.))) / max(a, 1e-4), t = min(ty, tr); vec3 q = p + d * t, n;
 float blur = clamp(length(fwidth(q)) * 1.2, .06, .5);
 if (ty < tr) { float r = length(q.xz), s = atan(q.z, q.x) * 3.8197; float k = (abs(fract(s) - .5) - .25) * 2.6; n = normalize(vec3(-q.z, 0., q.x) / max(r, .01) * k * smoothstep(.1, .5, r) * (1. - smoothstep(.05, .22, length(fwidth(q)))) + vec3(q.x, 0., q.z) / max(r, .01) * .22 + vec3(0., -1., 0.)); } else n = cutOf(q);
 vec3 o = refract(d, -n, 1.53), tone = exp(-t * vec3(.46, .15, .05)), col, back = reflect(d, n); if (back.y < 0.) back.y = -back.y; float c0 = dot(d, n), over = smoothstep(-.10, .14, 2.341 * (1. - c0 * c0) - 1.); col = sky(back, blur) * over; // \u5168\u53CD\u5C04\uFF1A\u4EAE
 if (over < 1.) { o = dot(o, o) < .001 ? normalize(d - n * c0) : o; vec3 bend = (o - d) * .045; vec3 m = sky(o, blur); vec3 out1 = .62 * vec3(sky(o - bend, blur).r, m.g, sky(o + bend, blur).b); col += mix(vec3(dot(out1, vec3(.3, .59, .11))), out1, .75) * (1. - over); } // \u6298\u51FA\u53BB\uFF1A\u8FB9\u4E0A\u5E26\u4E00\u70B9\u70B9\u5F69
 return tone * col; }`;function bm(i,t,e){let n={value:new me},s=$n(new Dn({color:329741,metalness:0,roughness:.035,ior:1.54,envMap:i,envMapIntensity:1.1,side:He}),{key:e,from:.55,to:1.15,vpars:`
varying vec3 vCam, vNo;`,vertex:`
 vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vNo = normal;`,pars:`
uniform mat4 uTurn;`,after:`
 { vec3 I = normalize(vPos - vCam), n = ${t?"normalize(cross(dFdx(vPos), dFdy(vPos)))":"normalize(vNo)"}; n *= dot(n, I) > 0. ? -1. : 1.; float f = .045 + .955 * pow(1. - max(dot(n, -I), 0.), 5.);
 outgoingLight += through(vPos, refract(I, n, .650)) * (1. - f) * 1.1; }`}),r=s.onBeforeCompile;return s.onBeforeCompile=o=>{r(o),o.uniforms.uTurn=n,o.fragmentShader=o.fragmentShader.replace("void main() {",qb+`
void main() {`)},s.userData.turn=n,s}function Xb(i,t,e){let n=xf,s=[],r=(f,m,x)=>s.push(...f,...m,...x),o=(f,m,x)=>{let g=x/n*2*Math.PI;return[Math.cos(g)*f,m,Math.sin(g)*f]},a=[[1.8,0,0],[2.4,.385,.5],[2.615,.77,0]];for(let f=0;f<2;f++){let[m,x,g]=a[f],[p,y,v]=a[f+1],_=v>g?0:1;for(let S=0;S<n;S++){let w=o(m,x,S+g),A=o(m,x,S+1+g),R=o(p,y,S+v+_),b=o(p,y,S-1+v+_);r(w,R,A),r(w,b,R)}}for(let f=0;f<n;f++)r([0,0,0],o(1.8,0,f),o(1.8,0,f+1));let l=new Ae;l.setAttribute("position",new $t(s,3)),l.computeVertexNormals(),l.setAttribute("uv",new $t(new Float32Array(s.length/3*2),2));let c=wm([[2.55,.74],[2.6,.79,.02],[2.62,1.03,.06],[2.55,1.1,.05],[2.3,1.1,.07],[2.18,.98,.16],[1.88,.34,.22],[1.62,.22,.25],[.8,.22],[0,.22]],192),h=c.attributes.position;for(let f=0;f<h.count;f++){let m=h.getX(f),x=h.getY(f),g=h.getZ(f);if(Math.hypot(m,g)<1.9||x<.75)continue;let y=9;for(let _=0;_<4;_++){let S=Math.PI/4+_*Math.PI/2;m*Math.cos(S)+g*Math.sin(S)>0&&(y=Math.min(y,Math.abs(-m*Math.sin(S)+g*Math.cos(S))))}let v=1.1-.27*Math.sqrt(Math.max(0,1-(y/.42)**2))*Math.min(1,Math.max(0,(.46-y)/.08));x>v&&h.setY(f,v-(1.1-x)*.25)}c.computeVertexNormals();{let f=c.attributes.normal,m=h.count/193;for(let x=0;x<m;x++){let g=x,p=192*m+x,y=f.getX(g)+f.getX(p),v=f.getY(g)+f.getY(p),_=f.getZ(g)+f.getZ(p),S=Math.hypot(y,v,_)||1;for(let w of[g,p])f.setXYZ(w,y/S,v/S,_/S)}}let d=bm(e,!0,"gemcut"),u=bm(e,!1,"gemlip");for(let[f,m]of[[l,d],[c,u]]){let x=new le(f,m);x.onBeforeRender=()=>m.userData.turn.value.copy(x.matrixWorld),i.add(x)}vf(i,1.55,.228,(f,m)=>{f.strokeStyle=t.set.trayInk,f.globalAlpha=.85,eo(f,m,m,.85)},{metalness:.2,roughness:.7}),Object.assign(i.userData,{r:1.95,reach:2.64,rim:1.1,floor:.235}),yf(i,1.55,.236)}function Yb(i,t,e){let{tray:n}=t.set,s=3.05,r=.2,o=sa(1,r,16),a=o.length,l=[[.62,0,.55],[.74,.05,.32],[.86,.34,.14],[.95,.78,.04],[.99,.98,0],[1,1.06,0],[.985,1.13,0],[.95,1.16,0],[.915,1.13,0],[.89,1.04,0],[.83,.72,.05],[.75,.42,.18],[.66,.28,.4],[.52,.24,.7],[.02,.235,1]],c=new vs(l.map(R=>new D(...R)),!1,"centripetal"),h=(l.length-1)*4,d=Array.from({length:h+1},(R,b)=>c.getPoint(b/h)),u=[],f=[],m=[],x=new re(n),g=new re(16773341),p=x.clone().multiply(new re(.86,.58,.7)),y=x.clone().lerp(new re(16770026),.45);d.forEach(({x:R,y:b,z:M},P)=>{let O=P<=28,z=new re;O?z.copy(x).lerp(p,Math.max(0,1-b/.42)*.85).lerp(y,Math.max(0,(b-.86)/.3)*.8):z.copy(g).multiplyScalar(1-.2*Math.exp(-(((R-.68)/.13)**2)));for(let[Y,K]of o){let q=Math.hypot(Y,K),nt=s*R*(q*(1-M)+.76*M)/q;u.push(Y*nt,Math.max(b,0),K*nt),f.push(z.r,z.g,z.b)}});for(let R=0;R+1<d.length;R++)for(let b=0;b<a;b++){let M=R*a+b,P=R*a+(b+1)%a;m.push(M,M+a,P,P,M+a,P+a)}let v=new Ae;v.setAttribute("position",new $t(u,3)),v.setAttribute("color",new $t(f,3)),v.setIndex(m),v.computeVertexNormals(),i.add(new le(v,$n(new Dn({vertexColors:!0,roughness:.42,clearcoat:1,clearcoatRoughness:.035,side:He}),{key:"china",from:.85,to:1.45,light:`
 { vec3 q = vPos * 2.1; vec3 wob = vec3(mn(q.xy) - mn(q.xy + vec2(.35, 0.)), mn(q.yz) - mn(q.yz + vec2(.35, 0.)), mn(q.zx) - mn(q.zx + vec2(.35, 0.))); clearcoatNormal = normalize(clearcoatNormal + wob * .06); vec3 cx = dFdx(clearcoatNormal), cy = dFdy(clearcoatNormal); float cr = material.clearcoatRoughness * material.clearcoatRoughness; material.clearcoatRoughness = min(1., pow(cr * cr + min(.5 * (dot(cx, cx) + dot(cy, cy)), .12), .25)); }`,after:`
 outgoingLight += diffuseColor.rgb * diffuseColor.rgb * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5) * .10;`})));let _=new vs(o.filter((R,b)=>b%3===0).map(([R,b])=>new D(R*s*.952,1.155,b*s*.952)),!0),S=new Vr(_,320,.045,12,!0),w=S.attributes.position,A=S.attributes.normal;for(let R=0;R<w.count;R++){let b=.006*Math.sin(Math.floor(R/13)*.21)+.004*Math.sin(Math.floor(R/13)*.57);w.setXYZ(R,w.getX(R)+A.getX(R)*b,w.getY(R)+A.getY(R)*b,w.getZ(R)+A.getZ(R)*b)}i.add(new le(S,$n(new qe({color:15908181,metalness:1,roughness:.2,envMap:e,envMapIntensity:.8}),{key:"gilt",from:.7,to:1.4,shade:`
 { float w = mn(vPos.xz * 9.) * .6 + mn(vPos.xz * 31.) * .4; roughnessFactor *= .75 + .7 * w; diffuseColor.rgb *= .84 + .3 * w; }`}))),vf(i,1.45,.25,(R,b)=>{R.fillStyle="#e0a83e",fn(R,b,b,1.75);for(let[M,P,O,z]of[[.62,.72,.13,.2],[2.3,.62,.1,-.3],[2.24,2.18,.14,.3],[.7,2.24,.09,0],[1.45,2.42,.08,.4]])Ji(R,M,P,O,z)}),Object.assign(i.userData,{r:2.1,reach:3.35,rim:1.2,floor:.255}),yf(i,1.5,.256)}function Sm(i,t){let e=new Ue;return(i.emblem==="shell"?Wb:i.emblem==="star"?Yb:Xb)(e,i,t),e}var $b={hinge:137,open:359,close:203,spring:92,scrape:335,tooth:82,clasp:107,flap:275,crease:320,tick:100,flick:100,rip:435,strip:1101,wrap:740,fold:840,crush:530,rub:970,drag:290,glass:165,china:159,base:150,knock:80,inlet:610,outlet:830,coal:62,pop:64,dust:80,stone:353,ceramic:450,stock:372,insert:680,wheel:231,wheel2:305,breath:740,brass:230,patina:258,chime0:243,chime1:243,chime2:243};function Em(i){let t=new DataView(i);if(t.getUint16(20,!0)!==1||t.getUint16(22,!0)!==1||t.getUint32(24,!0)!==16e3||t.getUint16(34,!0)!==16||t.getUint32(36)!==1684108385)throw Error("foley.wav \u683C\u5F0F\u4E0D\u7B26");let e=new Int16Array(i,44),n={},s=0;for(let[r,o]of Object.entries($b)){let a=s+o*16e3/1e3;n[r]=e.subarray(s,a),s=a}if(s!==e.length)throw Error("foley.wav \u957F\u5EA6\u4E0D\u7B26");return n}var Qi=i=>Math.round(i*16e3/1e3),Li=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Hn=i=>Math.sin(Math.PI*i),Zb=(i,t)=>{let e=Math.floor(t);return(i[e]+(i[e+1]-i[e])*(t-e))/32768};function Tm(i,t,e){let n=new Float32Array(Qi(t));function s(a,l,c,h=1,d=0,u=t,f=null){let m=i[a],x=Qi(l),g=Qi(d),p=Math.min(Qi(u),Math.floor((m.length-g-1)/h)),y=Math.min(n.length-x,p);for(let v=0;v<y;v++){let _=Li(v/32)*Li((y-1-v)/120);n[x+v]+=Zb(m,g+v*h)*c*_*(f?f(v/p):1)}}function r(a,l,c,h){let d=Qi(a),u=Math.min(n.length-d,Qi(h*6)),f=2*Math.PI*l/16e3;for(let m=0;m<u;m++)n[d+m]+=c*Li(m/36)*Math.sin(m*f)*Math.exp(-m/Qi(h))}function o(a,l,c){let h=0,d=0,u=1-Math.exp(-2*Math.PI*a/16e3);for(let f=0;f<n.length;f++){let m=e()*2-1;d+=(m-d)*u,h+=(d-h)*.065,n[f]+=(d-h)*l*c(f/n.length)}}return{out:n,layer:s,ring:r,air:o,random:e}}function Am(i,t,e){let n=0,s=0,r=0,o=Qi(50);for(let l=0;l<i.length;l++)n+=i[l]*i[l],l>=o&&(n-=i[l-o]*i[l-o]),s=Math.max(s,n),r=Math.max(r,Math.abs(i[l]));if(!r)throw Error("\u7A7A\u767D\u97F3\u6548");let a=Math.min(t/Math.sqrt(s/o),e/r);for(let l=0;l<i.length;l++)i[l]*=a;return i}function oa(i,t,e){return({layer:n,ring:s,random:r})=>{n("rub",0,.22,e,60*r(),t,a=>Li(a*10)*(1-a)**1.6);let o={glass:"stone",china:"ceramic",brass:"patina",hinge:"drag",flick:"insert"}[i];n(o,0,.63,e*(.84+r()*.08),0,t,a=>Li(a*7)*(1-a)**.8),n(i,t-45,.22,.95+r()*.06),s(t-36,320,.035,9)}}function _f(i,t){return[2,295,.02,.095,({layer:e,random:n})=>{e(i,0,.078,.88,0,106,s=>Li(9*s)*(1-s)),e(t,8,.073,.95,62+n()*24,206,s=>Hn(s)*(1-s)),e("rub",6,.21,.53,190+n()*145,270,s=>Li(6*s)*(1-s)**1.7)}]}var jl={tape:[2,1190,.08,.39,({layer:i,random:t})=>{i("strip",0,.92,.92,0,1150,e=>.18+.82*Hn(e)**2),i("stock",300+t()*35,.49,.73,0,515,Hn),i("tick",1086,.27,.94)}],film:[3,895,.058,.32,({layer:i,random:t},e)=>{i(["wrap","fold","crush"][e],0,.7,.94+t()*.06,0,880,n=>Li(n*12)*(1-n)**.55),i("strip",170,.28,.89,t()*390,685,Hn)}],foil:[2,690,.077,.38,({layer:i,random:t})=>{i("rip",0,.37,.88+t()*.09),i("fold",80,.72,1,170+t()*90,555,Hn)}],lidLift:[3,285,.053,.27,({layer:i,random:t})=>{i("flap",0,.8,1+t()*.07),i("tick",8,.19,.8),i("rub",26,.23,.83,t()*480,220,Hn)}],lidStop:[2,145,.03,.17,({layer:i,ring:t,random:e})=>{i("flick",0,.42,.75+e()*.09),t(14,510,.15,6)}],lidShut:[3,220,.061,.32,({layer:i,ring:t,random:e})=>{i("clasp",0,.7,.92),i("flap",5,.23,1,150+e()*35),t(9,355+e()*40,.22,8),t(12,730,.1,5)}],slide:[3,360,.023,.109,({layer:i,random:t})=>{i("stock",45,.36,.65,24+t()*64,305,e=>Hn(e)**1.6),i("rub",56,.13,.72,160+t()*240,278,Hn)}],slideIn:[2,398,.056,.28,({layer:i,random:t})=>{i("insert",0,.66,1.04,90+t()*120,300,Hn),i("flick",262,.22,.73)}],put:[3,235,.05,.28,({layer:i,ring:t,random:e})=>{i("base",0,.5,.85),i("tick",12+e()*12,.3,.78),t(16,265,.19,13)}],pick:[2,272,.046,.26,({layer:i,random:t})=>{i("flick",0,.14,.89),i("crease",0,.42,1.06,t()*30),i("rub",22,.32,.8,t()*620,230,Hn)}],zipLift:[3,135,.062,.36,({layer:i,ring:t,random:e})=>{i("hinge",0,.77,1.04,28),i("spring",4+e()*3,.29,1.02,39),i("tooth",9,.12,.97,15),t(5,1720,.083,6),t(6,3940,.069,4)}],zipStop:[3,418,.092,.46,({layer:i,ring:t,random:e},n)=>{i("open",0,.54,1,10),i("knock",0,.11,1,7),i("chime"+n,3,.61);let s=1+(e()-.5)*.008;t(4,2420*s,.135,65),t(5,2433*s,.062,51),t(3,3025*s,.094,43),t(4,4230*s,.105,26),t(3,5560*s,.066,10)}],zipShut:[3,220,.071,.45,({layer:i,ring:t,random:e})=>{i("close",0,.52,1,11),i("spring",7+e()*3,.32,1,40),i("hinge",9,.29,1.02,28,27),i("knock",0,.31,.92,6),t(5,760,.192,12),t(6,1370,.139,12),t(4,2270,.17,16),t(3,3780,.133,9),t(10,3150,.078,8)}],zipGlide:[2,730,.057,.3,oa("hinge",620,.86)],packGlide:[2,730,.051,.28,oa("flick",620,.71)],dish_glass:[2,1040,.049,.25,oa("glass",900,.79)],dish_brass:[2,1110,.048,.25,oa("brass",900,.74)],dish_china:[2,1040,.049,.25,oa("china",900,.68)],flint:[4,230,.061,.3,({layer:i,ring:t,random:e},n)=>{i(n%2?"wheel":"wheel2",0,.69,n%2?1.06:1.19,n%2?12:40),i("scrape",0,.24,1.05,75,147,Hn);for(let s=0;s<7;s++)i("tooth",15*s-s*s*.6+e()*2,.09+s*.012,.96+e()*.12,13);t(n%2?135:139,3290,.068,6)}],whoomp:[3,350,.063,.3,({air:i,layer:t})=>{i(790,.48,e=>Li(e*13)*Math.exp(-e*3.4)*(1-e)),t("breath",2,.28,.93,80,335,e=>Hn(e)*(1-e)**2),t("coal",6,.054,.73)}],snuff:[2,165,.035,.17,({air:i})=>i(890,.43,t=>Hn(t)*(1-t)**2)],catchFire:[3,1040,.028,.15,({air:i})=>i(1530,.072,t=>Hn(t)**1.5)],tap:[3,65,.021,.145,({layer:i,random:t})=>{i("flick",0,.34,.67+t()*.06,15,60,e=>(1-e)**1.4),i("knock",2,.22,1.08,0,45,e=>(1-e)**1.5),i("rub",2,.13,.56,170+t()*140,56,e=>Li(6*e)*(1-e)**2)}],ash:[3,280,.022,.11,({layer:i,random:t})=>{for(let e=0;e<7;e++)i("dust",e*24+t()*14,.32*(1-e/7),.8+t()*.28)}],stub_glass:_f("glass","stone"),stub_brass:_f("brass","patina"),stub_china:_f("china","ceramic")},Rm=["flame","inhale","exhale"];function Kb(i,t,e){let{out:s,air:r,layer:o}=Tm(i,4900,e);if(t==="flame")r(460,.58,c=>.68+.13*Math.sin(89*c)+.11*Math.sin(227*c+.8)+.08*Math.sin(354*c)),r(1160,.06,c=>.64+.3*Math.sin(143*c));else{let c=t==="inhale",h=c?440:625;for(let d=-h/2;d<4900;d+=h/2){let u=.88+e()*.13,f=Math.max(0,-d);o(c?"inlet":"outlet",d+f,.54+e()*.11,u,e()*140+f*u,h-f,m=>Math.sin(Math.PI*(f+m*(h-f))/h))}if(!c)for(let d=0;d<4900;d+=330)o("breath",d,.33,.86+e()*.12,e()*70,660,Hn);r(c?1600:1020,.069,d=>.75+.18*Math.sin(31*d))}let a=Qi(300),l=s.slice(a);for(let c=0;c<a;c++){let h=l.length-a+c,d=c/(a-1)*Math.PI/2;l[h]=l[h]*Math.cos(d)+s[c]*Math.sin(d)}return Am(l,.14,.64)}var Aw=[...Object.entries(jl).flatMap(([i,[t]])=>Array.from({length:t},(e,n)=>i+n)),...Rm];function Cm(i,t){let e=42;for(let c of i)e=Math.imul(e,31)+c.charCodeAt(0);let n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;if(Rm.includes(i))return Kb(t,i,n);let[,s,r,o,a]=jl[i.replace(/\d+$/,"")],l=Tm(t,s,n);return a(l,Number(i.match(/\d+$/)[0])),Am(l.out,r,o)}var Pm=`(()=>{var E={hinge:137,open:359,close:203,spring:92,scrape:335,tooth:82,clasp:107,flap:275,crease:320,tick:100,flick:100,rip:435,strip:1101,wrap:740,fold:840,crush:530,rub:970,drag:290,glass:165,china:159,base:150,knock:80,inlet:610,outlet:830,coal:62,pop:64,dust:80,stone:353,ceramic:450,stock:372,insert:680,wheel:231,wheel2:305,breath:740,brass:230,patina:258,chime0:243,chime1:243,chime2:243};function A(t){let s=new DataView(t);if(s.getUint16(20,!0)!==1||s.getUint16(22,!0)!==1||s.getUint32(24,!0)!==16e3||s.getUint16(34,!0)!==16||s.getUint32(36)!==1684108385)throw Error("foley.wav \\u683C\\u5F0F\\u4E0D\\u7B26");let n=new Int16Array(t,44),o={},e=0;for(let[r,f]of Object.entries(E)){let h=e+f*16e3/1e3;o[r]=n.subarray(e,h),e=h}if(e!==n.length)throw Error("foley.wav \\u957F\\u5EA6\\u4E0D\\u7B26");return o}var g=t=>Math.round(t*16e3/1e3),b=t=>t<=0?0:t>=1?1:t*t*(3-2*t),u=t=>Math.sin(Math.PI*t),v=(t,s)=>{let n=Math.floor(s);return(t[n]+(t[n+1]-t[n])*(s-n))/32768};function P(t,s,n){let o=new Float32Array(g(s));function e(h,i,c,l=1,a=0,k=s,p=null){let M=t[h],S=g(i),L=g(a),I=Math.min(g(k),Math.floor((M.length-L-1)/l)),_=Math.min(o.length-S,I);for(let m=0;m<_;m++){let z=b(m/32)*b((_-1-m)/120);o[S+m]+=v(M,L+m*l)*c*z*(p?p(m/I):1)}}function r(h,i,c,l){let a=g(h),k=Math.min(o.length-a,g(l*6)),p=2*Math.PI*i/16e3;for(let M=0;M<k;M++)o[a+M]+=c*b(M/36)*Math.sin(M*p)*Math.exp(-M/g(l))}function f(h,i,c){let l=0,a=0,k=1-Math.exp(-2*Math.PI*h/16e3);for(let p=0;p<o.length;p++){let M=n()*2-1;a+=(M-a)*k,l+=(a-l)*.065,o[p]+=(a-l)*i*c(p/o.length)}}return{out:o,layer:e,ring:r,air:f,random:n}}function R(t,s,n){let o=0,e=0,r=0,f=g(50);for(let i=0;i<t.length;i++)o+=t[i]*t[i],i>=f&&(o-=t[i-f]*t[i-f]),e=Math.max(e,o),r=Math.max(r,Math.abs(t[i]));if(!r)throw Error("\\u7A7A\\u767D\\u97F3\\u6548");let h=Math.min(s/Math.sqrt(e/f),n/r);for(let i=0;i<t.length;i++)t[i]*=h;return t}function w(t,s,n){return({layer:o,ring:e,random:r})=>{o("rub",0,.22,n,60*r(),s,h=>b(h*10)*(1-h)**1.6);let f={glass:"stone",china:"ceramic",brass:"patina",hinge:"drag",flick:"insert"}[t];o(f,0,.63,n*(.84+r()*.08),0,s,h=>b(h*7)*(1-h)**.8),o(t,s-45,.22,.95+r()*.06),e(s-36,320,.035,9)}}function d(t,s){return[2,295,.02,.095,({layer:n,random:o})=>{n(t,0,.078,.88,0,106,e=>b(9*e)*(1-e)),n(s,8,.073,.95,62+o()*24,206,e=>u(e)*(1-e)),n("rub",6,.21,.53,190+o()*145,270,e=>b(6*e)*(1-e)**1.7)}]}var O={tape:[2,1190,.08,.39,({layer:t,random:s})=>{t("strip",0,.92,.92,0,1150,n=>.18+.82*u(n)**2),t("stock",300+s()*35,.49,.73,0,515,u),t("tick",1086,.27,.94)}],film:[3,895,.058,.32,({layer:t,random:s},n)=>{t(["wrap","fold","crush"][n],0,.7,.94+s()*.06,0,880,o=>b(o*12)*(1-o)**.55),t("strip",170,.28,.89,s()*390,685,u)}],foil:[2,690,.077,.38,({layer:t,random:s})=>{t("rip",0,.37,.88+s()*.09),t("fold",80,.72,1,170+s()*90,555,u)}],lidLift:[3,285,.053,.27,({layer:t,random:s})=>{t("flap",0,.8,1+s()*.07),t("tick",8,.19,.8),t("rub",26,.23,.83,s()*480,220,u)}],lidStop:[2,145,.03,.17,({layer:t,ring:s,random:n})=>{t("flick",0,.42,.75+n()*.09),s(14,510,.15,6)}],lidShut:[3,220,.061,.32,({layer:t,ring:s,random:n})=>{t("clasp",0,.7,.92),t("flap",5,.23,1,150+n()*35),s(9,355+n()*40,.22,8),s(12,730,.1,5)}],slide:[3,360,.023,.109,({layer:t,random:s})=>{t("stock",45,.36,.65,24+s()*64,305,n=>u(n)**1.6),t("rub",56,.13,.72,160+s()*240,278,u)}],slideIn:[2,398,.056,.28,({layer:t,random:s})=>{t("insert",0,.66,1.04,90+s()*120,300,u),t("flick",262,.22,.73)}],put:[3,235,.05,.28,({layer:t,ring:s,random:n})=>{t("base",0,.5,.85),t("tick",12+n()*12,.3,.78),s(16,265,.19,13)}],pick:[2,272,.046,.26,({layer:t,random:s})=>{t("flick",0,.14,.89),t("crease",0,.42,1.06,s()*30),t("rub",22,.32,.8,s()*620,230,u)}],zipLift:[3,135,.062,.36,({layer:t,ring:s,random:n})=>{t("hinge",0,.77,1.04,28),t("spring",4+n()*3,.29,1.02,39),t("tooth",9,.12,.97,15),s(5,1720,.083,6),s(6,3940,.069,4)}],zipStop:[3,418,.092,.46,({layer:t,ring:s,random:n},o)=>{t("open",0,.54,1,10),t("knock",0,.11,1,7),t("chime"+o,3,.61);let e=1+(n()-.5)*.008;s(4,2420*e,.135,65),s(5,2433*e,.062,51),s(3,3025*e,.094,43),s(4,4230*e,.105,26),s(3,5560*e,.066,10)}],zipShut:[3,220,.071,.45,({layer:t,ring:s,random:n})=>{t("close",0,.52,1,11),t("spring",7+n()*3,.32,1,40),t("hinge",9,.29,1.02,28,27),t("knock",0,.31,.92,6),s(5,760,.192,12),s(6,1370,.139,12),s(4,2270,.17,16),s(3,3780,.133,9),s(10,3150,.078,8)}],zipGlide:[2,730,.057,.3,w("hinge",620,.86)],packGlide:[2,730,.051,.28,w("flick",620,.71)],dish_glass:[2,1040,.049,.25,w("glass",900,.79)],dish_brass:[2,1110,.048,.25,w("brass",900,.74)],dish_china:[2,1040,.049,.25,w("china",900,.68)],flint:[4,230,.061,.3,({layer:t,ring:s,random:n},o)=>{t(o%2?"wheel":"wheel2",0,.69,o%2?1.06:1.19,o%2?12:40),t("scrape",0,.24,1.05,75,147,u);for(let e=0;e<7;e++)t("tooth",15*e-e*e*.6+n()*2,.09+e*.012,.96+n()*.12,13);s(o%2?135:139,3290,.068,6)}],whoomp:[3,350,.063,.3,({air:t,layer:s})=>{t(790,.48,n=>b(n*13)*Math.exp(-n*3.4)*(1-n)),s("breath",2,.28,.93,80,335,n=>u(n)*(1-n)**2),s("coal",6,.054,.73)}],snuff:[2,165,.035,.17,({air:t})=>t(890,.43,s=>u(s)*(1-s)**2)],catchFire:[3,1040,.028,.15,({air:t})=>t(1530,.072,s=>u(s)**1.5)],tap:[3,65,.021,.145,({layer:t,random:s})=>{t("flick",0,.34,.67+s()*.06,15,60,n=>(1-n)**1.4),t("knock",2,.22,1.08,0,45,n=>(1-n)**1.5),t("rub",2,.13,.56,170+s()*140,56,n=>b(6*n)*(1-n)**2)}],ash:[3,280,.022,.11,({layer:t,random:s})=>{for(let n=0;n<7;n++)t("dust",n*24+s()*14,.32*(1-n/7),.8+s()*.28)}],stub_glass:d("glass","stone"),stub_brass:d("brass","patina"),stub_china:d("china","ceramic")},U=["flame","inhale","exhale"];function F(t,s,n){let{out:e,air:r,layer:f}=P(t,4900,n);if(s==="flame")r(460,.58,c=>.68+.13*Math.sin(89*c)+.11*Math.sin(227*c+.8)+.08*Math.sin(354*c)),r(1160,.06,c=>.64+.3*Math.sin(143*c));else{let c=s==="inhale",l=c?440:625;for(let a=-l/2;a<4900;a+=l/2){let k=.88+n()*.13,p=Math.max(0,-a);f(c?"inlet":"outlet",a+p,.54+n()*.11,k,n()*140+p*k,l-p,M=>Math.sin(Math.PI*(p+M*(l-p))/l))}if(!c)for(let a=0;a<4900;a+=330)f("breath",a,.33,.86+n()*.12,n()*70,660,u);r(c?1600:1020,.069,a=>.75+.18*Math.sin(31*a))}let h=g(300),i=e.slice(h);for(let c=0;c<h;c++){let l=i.length-h+c,a=c/(h-1)*Math.PI/2;i[l]=i[l]*Math.cos(a)+e[c]*Math.sin(a)}return R(i,.14,.64)}var j=[...Object.entries(O).flatMap(([t,[s]])=>Array.from({length:s},(n,o)=>t+o)),...U];function x(t,s){let n=42;for(let c of t)n=Math.imul(n,31)+c.charCodeAt(0);let o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;if(U.includes(t))return F(s,t,o);let[,e,r,f,h]=O[t.replace(/\\d+$/,"")],i=P(s,e,o);return h(i,Number(t.match(/\\d+$/)[0])),R(i.out,r,f)}onmessage=({data:t})=>{let s=A(t);for(let n of j){let o=x(n,s);postMessage([n,o],[o.buffer])}close()};})();
`;var aa=new Map,Im=new Map,ec=()=>null,nc,Mf,Ql,bf,Lm=i=>ec=i;async function Dm(){let i=await(await ji(bs("assets/foley.wav"))).arrayBuffer();nc=Em(i);let t=URL.createObjectURL(new Blob([Pm],{type:"text/javascript"}));try{let e=new Worker(t);e.onmessage=({data:[n,s]})=>{aa.has(n)||aa.set(n,s)},e.onerror=()=>e.terminate(),e.postMessage(i)}catch{}finally{URL.revokeObjectURL(t)}}function Um(i,t){if(i!==Mf&&(Mf=i,Ql=new Map,bf=new Map),!Ql.has(t)){aa.has(t)||aa.set(t,Cm(t,nc));let e=aa.get(t),n=i.createBuffer(1,e.length,16e3);n.copyToChannel(e,0),Ql.set(t,n)}return Ql.get(t)}var Qb=new Set(["zipLift","zipStop","zipShut","flint"]),wf=i=>1+(Math.random()*2-1)*i;function $e(i,t=1,e=0){let n=ec();if(!n||!nc||t<=0)return;let{ctx:s}=n,r=s.currentTime,o=Qb.has(i)?n.metal:n.out;if(s===Mf&&r-(bf.get(i)??-1)<.035)return;let[a]=jl[i],l=Math.floor(Math.random()*a);l===Im.get(i)&&(l=(l+1)%a),Im.set(i,l);let c=s.createBufferSource(),h=s.createGain();c.buffer=Um(s,i+l),bf.set(i,r),c.playbackRate.value=wf(i==="zipStop"?.006:.018),h.gain.value=t*wf(.05),c.connect(h);let d=s.createStereoPanner?.();d?(d.pan.value=e,h.connect(d).connect(o)):h.connect(o),c.onended=()=>{h.disconnect(),d?.disconnect()},c.start(r)}var t2={flame:{key:"flame",vol:.23,lo:520,hi:1150},in:{key:"inhale",vol:.34,lo:1150,hi:2750},out:{key:"exhale",vol:.36,lo:720,hi:2150}},e2={set(){},stop(){},dead:!0};function Sf(i){let t=ec();if(!t||!nc)return e2;let{ctx:e,out:n}=t,s=t2[i],r=!1,o=0,a=0,l=e.createBufferSource();l.buffer=Um(e,s.key),l.loop=!0,l.playbackRate.value=wf(.028);let c=e.createBiquadFilter();c.type="lowpass",c.Q.value=-3,c.frequency.value=s.lo;let h=e.createGain();return h.gain.value=0,l.connect(c).connect(h).connect(n),l.onended=()=>{c.disconnect(),h.disconnect()},l.start(0,Math.random()*l.buffer.duration),{get dead(){return r||ec()?.ctx!==e},set(d,u=d){r||(d=Math.min(1,Math.max(0,d)),u=Math.min(1,Math.max(0,u)),!(Math.abs(d-o)+Math.abs(u-a)<.01&&d!==0)&&(o=d,a=u,h.gain.setTargetAtTime(d*s.vol,e.currentTime,.08),c.frequency.setTargetAtTime(s.lo+(s.hi-s.lo)*u,e.currentTime,.12)))},stop(){r||(r=!0,e.state!=="closed"&&(h.gain.setTargetAtTime(0,e.currentTime,.045),l.stop(e.currentTime+.36)))}}}var tc=(i,t)=>Math.min(1,Math.max(0,i/t))**.8,Ne={tape:()=>$e("tape"),film:()=>$e("film",1,Math.random()*.32-.16),foil:()=>$e("foil"),lidLift:()=>$e("lidLift"),lidStop:i=>$e("lidStop",tc(i,2.4)),lidShut:i=>$e("lidShut",tc(i,6)),slide:()=>$e("slide"),slideIn:()=>$e("slideIn"),put:()=>$e("put"),pick:()=>$e("pick"),zipLift:()=>$e("zipLift"),zipStop:i=>$e("zipStop",tc(i,6)),zipShut:i=>$e("zipShut",tc(i,5.5)),zipGlide:()=>$e("zipGlide",1,.18),packGlide:()=>$e("packGlide",1,-.18),flint:()=>$e("flint"),whoomp:()=>$e("whoomp"),snuff:()=>$e("snuff"),catchFire:()=>$e("catchFire"),tap:()=>$e("tap"),ash:()=>$e("ash",1,-.25),stub:i=>$e("stub_"+i,1,-.24),dish:i=>$e("dish_"+i,1,-.24)};var Fm=(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},_e=null,rc=null,oc=null,ao=null,Om=0,la=Fm("sager.sound",!0),Nm=Fm("sager.volume",60),lo,ic=Number.isFinite(Nm)?Math.min(100,Math.max(0,Nm)):60,Bm=()=>.18*(ic/60)**1.5,Ef=()=>ic;function zm(i){if(Number.isFinite(i)){ic=Math.min(100,Math.max(0,i)),_e&&lo&&lo.gain.setTargetAtTime(Bm(),_e.currentTime,.018);try{localStorage.setItem("sager.volume",JSON.stringify(ic))}catch{}}}try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}var sc=()=>ao=_e?{t:_e.currentTime,w:performance.now()}:null,km=()=>!!(_e&&ao&&performance.now()-ao.w>400&&_e.currentTime-ao.t<.02);function Hm(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;try{_e=new i({latencyHint:"interactive"})}catch{_e=new i}let t=_e.createDynamicsCompressor();t.threshold.value=-9,t.knee.value=8,t.ratio.value=4,t.attack.value=.004,t.release.value=.14,lo=_e.createGain(),lo.gain.value=Bm();let e=(n,s)=>{let r=_e.createBiquadFilter();return r.type="lowpass",r.frequency.value=n,r.Q.value=s,r.connect(t),r};return rc=e(3400,-2),oc=e(5600,-3),t.connect(lo).connect(_e.destination),sc(),_e}function Vm(){let i=_e;return _e=rc=oc=null,i?.close?.().catch(()=>{}),Hm()}function Gm(){if(la){if(_e?.state==="running"){if(!km())return void sc();Vm()}if((!_e||_e.state==="closed")&&Hm(),!!_e){Om=performance.now(),_e.resume().catch(()=>{});try{let i=_e.createBufferSource();i.buffer=_e.createBuffer(1,1,22050),i.connect(_e.destination),i.start(0)}catch{}sc()}}}for(let i of["touchend","pointerup","click","keydown"])addEventListener(i,Gm,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{_e&&(document.hidden?(_e.suspend().catch(()=>{}),ao=null):la&&(_e.resume().catch(()=>{}),sc(),setTimeout(()=>{!document.hidden&&_e&&(_e.state!=="running"||km())&&Vm()},700)))});var Wm=()=>la&&_e&&(_e.state==="running"||performance.now()-Om<600)?{ctx:_e,out:rc,metal:oc}:null,Tf=()=>la;function qm(i){la=i;try{localStorage.setItem("sager.sound",JSON.stringify(i))}catch{}i?Gm():_e&&(_e.close().catch(()=>{}),_e=rc=oc=lo=ao=null)}var Vn=-1.03,wn=.73,Un=.47,ts=1.37,bn=.2,Ss=.064,n2=[1.09,.62],ac=.385,lc=.58,ir=[-1.4,.3],Es=(i,t,e=0,n=2)=>new Sl(i,{depth:t,curveSegments:28,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:n}),Ts=i=>{let t=new Yo;return i(t),t},ha=(i,t=32)=>new ys(i.map(([e,n])=>new ot(e,n)),t),es=(i,t=0,e=0,n=0,s=0,r=0,o=0)=>i.applyMatrix4(new me().makeRotationFromEuler(new Ln(s,r,o))).translate(t,e,n),i2=(i,t)=>{let e=(wn-Vn)/2-i,n=Un-i,s=Math.max(.02,bn-i),r=(Vn+wn)/2,o=[];for(let[a,l,c]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let h=0;h<=14;h++){let d=(c+h/14)*Math.PI/2;o.push(new D(r+a*(e-s)+Math.cos(d)*s,t,l*(n-s)+Math.sin(d)*s))}return o};function ca(i,t){let e=[],n=[],s=[],r=[];for(let a of i){let l=a.index?a.toNonIndexed():a,c=l.attributes.position,h=l.attributes.normal,d=l.attributes.uv;for(let u=0;u<c.count;u++)if(e.push(c.getX(u),c.getY(u),c.getZ(u)),n.push(h.getX(u),h.getY(u),h.getZ(u)),d?s.push(d.getX(u),d.getY(u)):s.push(0,0),t){let f=t(c.getX(u),c.getY(u),c.getZ(u),h.getX(u),h.getY(u),h.getZ(u));r.push(f,f*(.94+.06*f),f*(.88+.12*f))}l.dispose(),l!==a&&a.dispose()}let o=new Ae;return o.setAttribute("position",new $t(e,3)),o.setAttribute("normal",new $t(n,3)),o.setAttribute("uv",new $t(s,2)),t&&o.setAttribute("color",new $t(r,3)),o}var Xm=(i,t,e,n,s)=>[1,-1].map(r=>es(ha([[n*1.16,0],[n*1.16,s*.16],[n*1.1,s*.26],[n*.99,s*.26],[n*.99,s*.42],[n*.95,s*.66],[n*.84,s*.86],[n*.66,s*1],[n*.4,s*1.09],[0,s*1.12]],44),i,t,r*e,r*Math.PI/2));function s2(){let n=[],s=[],r=c=>Math.abs((c%1+1)%1*2-1),o=(c,h)=>{let d=c/(2*Math.PI)*48,u=Math.min(1,(lc/2-Math.abs(h))/.05),f=m=>Math.max(0,r(m)-.22)/.78;return ac-.036*Math.max(f(d+h*7),f(d-h*7)*.8)-.03*(1-u)**1.5};for(let c=0;c<=20;c++)for(let h=0;h<336;h++){let d=h/336*2*Math.PI,u=-lc/2+lc*c/20,f=o(d,u);n.push(Math.cos(d)*f,Math.sin(d)*f,u)}for(let c=0;c<20;c++)for(let h=0;h<336;h++){let d=c*336+h,u=c*336+(h+1)%336;s.push(d,u,u+336,d,u+336,d+336)}let a=new Ae;a.setAttribute("position",new $t(n,3)),a.setIndex(s);let l=a.toNonIndexed();return l.computeVertexNormals(),[l,...[1,-1].map(c=>es(ha([[ac-.03,-.012],[ac-.05,.004],[ac-.07,.012],[.2,.012],[.19,.022],[0,.022]],72),0,0,c*lc/2,c*Math.PI/2))]}function r2(){let i=Ve(64,512),t=i.getContext("2d"),e=9,n=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<512;s++){let r=118+n()*60;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(0,s,64,1)}return i}function o2(){let e=Ve(512,1024),n=e.getContext("2d"),s=5,r=()=>(s=s*16807%2147483647)/2147483647;n.fillStyle="#7d7362",n.fillRect(0,0,512,1024);for(let a=-16,l=0;a<1040;a+=14,l++)for(let c=0;c<24;c++){let h=(c+l)%2*2-1,d=(c*5+l*3)%16===0,u=(c+.5)*(512/24),f=.88+r()*.16,m=(g,p,y)=>`rgb(${g*f},${p*f},${y*f})`;n.save(),n.translate(u,a),n.rotate(h*.62);let x=n.createLinearGradient(0,-6,0,6);if(d?(x.addColorStop(0,"#5a3f26"),x.addColorStop(.4,"#d9a56c"),x.addColorStop(1,"#4b331e")):(x.addColorStop(0,m(178,167,147)),x.addColorStop(.35,m(228,220,203)),x.addColorStop(1,m(140,129,110))),n.fillStyle=x,n.beginPath(),n.ellipse(0,0,15,5.6,0,0,7),n.fill(),!d){n.strokeStyle="rgba(96,84,64,.35)",n.lineWidth=.8;for(let g of[-2.4,0,2.4])n.beginPath(),n.moveTo(-12,g-1),n.lineTo(12,g+1),n.stroke()}n.restore()}let o=n.createLinearGradient(0,0,0,1024);return o.addColorStop(0,"rgba(10,8,7,1)"),o.addColorStop(.2,"rgba(14,11,9,.96)"),o.addColorStop(.42,"rgba(60,38,20,.6)"),o.addColorStop(.62,"rgba(60,38,20,0)"),n.fillStyle=o,n.fillRect(0,0,512,1024),e}function a2(){let i=Ve(368,116),t=i.getContext("2d"),e=100,n=(s,r,o,a,l)=>{t.shadowColor=`rgba(0,0,0,${a})`,t.shadowBlur=l,t.shadowOffsetX=1e3,t.fillStyle="#000",t.beginPath(),t.roundRect((s+1.84)*e-1e3,(.58-o)*e,(r-s)*e,2*o*e,14),t.fill()};return n(Vn,wn,Un,.95,9),n(Vn,wn,Un,.8,22),n(Vn+.08,wn-.08,Un-.08,.9,6),n(.9,1.28,.2,.9,12),n(ir[0]-.24,ir[0]+.24,.26,.9,10),i}function Ym(i,t,{steel:e,env:n}){let s=new Ue;s.position.y=t,i.add(s);let r=N=>new qe({metalness:1,envMap:n,envMapIntensity:.7,...N}),o=(N,Z,$=s)=>{let bt=new le(N,Z);return $.add(bt),bt},a=(N,Z,$)=>$n(new Dn({color:14541804,metalness:1,normalMap:e.normalMap,normalScale:new ot(.02,.02),roughnessMap:e.roughnessMap,roughness:.6,anisotropy:.5,anisotropyRotation:Math.PI/2,envMap:n,envMapIntensity:.5,vertexColors:Z}),{key:N,cm:[2.1,1.5],hair:.07,from:.4,to:.88,shade:$}),l=a("wall",!0,`
 { float foot = smoothstep(-.02, .30, vPos.y); diffuseColor.rgb *= mix(.55, 1., foot); }`),c=a("bare",!1,`
 diffuseColor.rgb *= .92;`),h=(N,Z,$)=>$n(r(Z),{key:N,from:.6,to:1.15,...$}),d=h("tooth",{color:7172730,roughness:.42},{shade:`
 { float dip = smoothstep(.345, .384, length(vPos.xy)); diffuseColor.rgb *= mix(.16, 1.15, dip); roughnessFactor = mix(.8, roughnessFactor, dip); }`}),u=h("oxide",{color:2829618,metalness:.9,roughness:.4,envMapIntensity:.9},{shade:`
 { float gr = mn(vPos.xy * 170.) + mn(vPos.xz * 230.) - 1.; roughnessFactor *= 1. + gr * .35; diffuseColor.rgb *= 1. + gr * .22; }`}),f=h("brass",{color:11703132,roughness:.32,envMapIntensity:.55},{shade:`
 diffuseColor.rgb *= mix(.45, 1., smoothstep(.03, .12, vPos.y)) * (1. + .10 * (mn(vec2(vPos.y * 260., 1.)) - .5));`}),m=h("rivet",{color:14673647,roughness:.24},{to:1.3}),x=wn-Vn-2*bn,g=Ts(N=>{N.moveTo(0,0),N.lineTo(x,0),N.lineTo(x,ts),N.lineTo(0,ts),N.closePath()}),p=[];for(let[N,Z]of[[1.09,[.22,.67,1.12]],[.72,[.445,.895]],[.35,[.22,.67,1.12]]])for(let $ of Z){let bt=new Hr;bt.absarc($,N,.128,0,2*Math.PI,!0),g.holes.push(bt),p.push([Vn+bn+$,N])}let y=[];for(let N of[1,-1])y.push(es(Es(g,Ss),Vn+bn,0,N>0?Un-Ss:-Un));let v=Un-bn,_=Ts(N=>{N.moveTo(-v,0),N.lineTo(-.17,0),N.lineTo(-.17,.36),N.absarc(0,.36,.17,Math.PI,0,!0),N.lineTo(.17,0),N.lineTo(v,0),N.lineTo(v,ts),N.lineTo(-v,ts),N.closePath()});y.push(es(Es(_,Ss),wn-Ss,0,0,0,Math.PI/2));for(let N of[1,-1])y.push(es(Es(Ts(Z=>{let $=bt=>N*bt;Z.moveTo($(v),0),Z.lineTo($(.235),0),Z.bezierCurveTo($(.2),.2,$(.045),.34,$(.034),.62),Z.lineTo($(.034),ts),Z.lineTo($(v),ts),Z.closePath()}),Ss),Vn,0,0,0,Math.PI/2));for(let[N,Z,$]of[[wn-bn,Un-bn,0],[Vn+bn,Un-bn,1],[Vn+bn,-Un+bn,2],[wn-bn,-Un+bn,3]])for(let[bt,ee]of[[bn,!1],[bn-Ss,!0]]){let Q=new Ii(bt,bt,ts,18,1,!0,Math.PI/2-($+1)*Math.PI/2,Math.PI/2);if(ee){let ht=Q.attributes.normal,_t=Q.index;for(let rt=0;rt<ht.count;rt++)ht.setXYZ(rt,-ht.getX(rt),ht.getY(rt),-ht.getZ(rt));for(let rt=0;rt<_t.count;rt+=3){let St=_t.getX(rt);_t.setX(rt,_t.getX(rt+1)),_t.setX(rt+1,St)}}y.push(Q.translate(N,ts/2,Z))}let S=new vs(i2(Ss/2,ts),!0,"catmullrom",.1);y.push(new Vr(S,180,Ss/2+.008,10,!0));for(let[N,Z]of p)for(let $ of[1,-1])y.push(new El(.133,.017,8,32).translate(N,Z,$*(Un-.004)));let[w,A]=n2,R=.27,b=Ts(N=>{N.moveTo(wn-.12,.2),N.lineTo(wn-.12,1.27),N.quadraticCurveTo(wn+.02,1.27,wn+.1,1.17);let Z=.68;N.lineTo(w+Math.cos(Z)*R,A+Math.sin(Z)*R),N.absarc(w,A,R,Z,-Math.PI/2,!0),N.lineTo(wn+.02,A-R),N.closePath()});for(let N of[1,-1])y.push(es(Es(b,.05,.016,4),0,0,N>0?Un-.098:-Un+.048));o(ca(y.map(N=>{let Z=N.attributes.uv,$=N.attributes.position;for(let bt=0;bt<Z.count;bt++)Z.setXY(bt,($.getX(bt)+$.getZ(bt))/2.1,$.getY(bt)/1.5);return N}),(N,Z,$,bt,ee,Q)=>{let ht=N>Vn+.02&&N<wn-.02,_t=Math.abs($)>Un-.02||!ht;return(ht&&Q*$<-.05||N<Vn+bn&&bt>.3||N>wn-bn&&N<wn+.01&&bt<-.3)&&!(_t&&ee>.5)?.3:1}),l);let M=Ts(N=>{N.moveTo(-1.72+.17,-.475),N.lineTo(1.72-.17,-.475),N.quadraticCurveTo(1.72,-.475,1.72,-.475+.17),N.lineTo(1.72,.475-.17),N.quadraticCurveTo(1.72,.475,1.72-.17,.475),N.lineTo(-1.72+.17,.475),N.quadraticCurveTo(-1.72,.475,-1.72,.475-.17),N.lineTo(-1.72,-.475+.17),N.quadraticCurveTo(-1.72,-.475,-1.72+.17,-.475)}),P=es(Es(M,.03,.024,5),0,0,0,-Math.PI/2);P.translate(0,-.012,0);{let N=P.attributes.uv,Z=P.attributes.position;for(let $=0;$<N.count;$++)N.setXY($,Z.getX($)/2.1,Z.getZ($)/1.5)}o(P,c);let O=o(new gn(3.68,1.16).rotateX(-Math.PI/2).translate(0,.0445,0),new Pi({map:Mn(a2(),{up:!1}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));O.renderOrder=1;let z=new Ue;z.position.set(w,A,0),s.add(z);let[Y,...K]=s2();o(Y,d,z),o(ca(K),h("face",{color:9212571,roughness:.36,bumpMap:Mn(r2(),{srgb:!1}),bumpScale:.6}),z),o(ca([...Xm(w,A,Un-.052,.135,.062),...Xm(ir[0],ir[1],.262,.088,.05)]),m),o(ca([ha([[.2,.04],[.2,.075],[.18,.1],[.14,.1],[.135,.115],[.135,.205],[.125,.22],[.105,.222],[.095,.21],[.095,.06]],48).translate(w,0,0),ha([[.2,.04],[.2,.07],[.175,.095],[.135,.095],[.135,.04]],48).translate(-.15,0,0)]),f),o(new Ii(.075,.075,.2,16).translate(w,.16,0),u);let q=Ts(N=>{let[Z,$]=ir,bt=.135;N.moveTo(Z-.24,.02),N.lineTo(Z-bt*.95,$+bt*.3),N.absarc(Z,$,bt,Math.PI-.32,.32,!0),N.lineTo(Z+.24,.02),N.closePath()});o(ca([1,-1].map(N=>es(Es(q,.035,.012,3),0,0,N>0?.215:-.25))),c);let nt=new Ue;nt.position.set(ir[0],ir[1],0),s.add(nt),o(Es(Ts(N=>{N.moveTo(.12,-.12),N.quadraticCurveTo(.2,.02,.1,.13),N.quadraticCurveTo(0,.2,-.12,.15),N.bezierCurveTo(-.3,.06,-.4,.09,-.56,.17),N.quadraticCurveTo(-.68,.22,-.74,.12),N.lineTo(-.77,0),N.quadraticCurveTo(-.77,-.09,-.66,-.1),N.bezierCurveTo(-.44,-.12,-.36,-.12,-.22,-.16),N.quadraticCurveTo(-.02,-.21,.12,-.12)}),.31,.034,6).translate(0,0,-.155),u,nt),o(es(Es(Ts(N=>{N.moveTo(-1.36,.075),N.quadraticCurveTo(-1.2,.06,Vn+.03,.05),N.lineTo(Vn+.03,.068),N.quadraticCurveTo(-1.2,.08,-1.36,.095),N.closePath()}),.26),0,0,-.13),c);let V=ha([[.118,.04],[.122,.45],[.13,.72],[.125,.86],[.1,.94],[.05,.97],[0,.975]],36);{let N=V.attributes.position;for(let Z=0;Z<N.count;Z++){let $=N.getY(Z);N.setX(Z,N.getX(Z)-.15+.05*Math.max(0,$-.5)**2*3)}V.computeVertexNormals()}return o(V,new qe({map:Mn(o2(),{up:!1}),roughness:1,metalness:0})),{wheel:z,cam:N=>nt.rotation.z=(1-N)*-1.35}}var rr=3.8,Zn=5.7,co=1.3,li=3.52,Af=2*(rr+co),Rf=Zn+.5,l2=.24;function sr(i,{inside:t=!1,capTop:e=!1,capBottom:n=!1,inset:s=0}={}){let r=new Qs,o=t?-1:1,a=Zu(rr,co,s,l2,!1,12),l=null,c,h=(u,f)=>[(u+rr)/(Af*1.2),.25/Rf];for(let[u,f,m]of i){let x=Math.sqrt(1-m*m),g=a.map(p=>r.v(p.x-p.nx*f,u,p.z-p.nz*f,p.nx*x*o,m*o,p.nz*x*o,p.u/Af,1-(Zn-u)/Rf,p.nz,0,-p.nx));if(l)for(let p=0;p+1<g.length;p++)t?r.quad(l[p],g[p],g[p+1],l[p+1]):r.quad(l[p],l[p+1],g[p+1],g[p]);l=g,c=[u,f]}let d=(u,f)=>{let[m,x]=u,g=(f?1:-1)*o,p=a.map(S=>{let w=S.x-S.nx*x,A=S.z-S.nz*x,[R,b]=h(w,A);return r.v(w,m,A,0,g,0,R,b,1,0,0)}),[y,v]=h(0,0),_=r.v(0,m+(f?.03:0),0,0,g,0,y,v,1,0,0);for(let S=0;S+1<p.length;S++)g>0?r.tri(_,p[S],p[S+1]):r.tri(_,p[S+1],p[S])};return e&&d(c,!0),n&&d(i[0],!1),r.build()}async function $m(i,t){let e=t.emblem||"crown",n=e==="crown",[s,[r,o],a,[l,c],[h,d]]=await Promise.all([wi("zip-c"),i.relief("zip-d"),n?wi("crown-c"):null,n?i.relief("crown-d"):[],i.relief("steel-d")]),[u,f]=i.wear(r,o);return{badge:e,map:s,normal:r,orm:o,wear:u,fall:f,crown:a,crownN:l,crownO:c,steelN:h,steelO:d}}function c2(i,t,e=.16){let n=sa(i,e,9),s=n.length,r=14,o=[],a=[];for(let c=0;c<=r;c++){let h=Math.cos(c/r*Math.PI*.5)**.72,d=t*Math.sin(c/r*Math.PI*.5)**.92;for(let[u,f]of n)o.push(u*h,-f*h,d)}for(let c=0;c<r;c++)for(let h=0;h<s;h++){let d=c*s+h,u=c*s+(h+1)%s;a.push(d,d+s,u,u,d+s,u+s)}let l=new Ae;return l.setAttribute("position",new $t(o,3)),l.setIndex(a),l.computeVertexNormals(),l}function h2(i,t){$n(i,{key:"skin",from:.8,to:1.5,vpars:`
attribute vec3 aT; centroid varying vec3 vTg;`,vertex:`
 vTg = normalMatrix * aT;`,pars:`
centroid varying vec3 vTg;`,shade:`
 { float cav = smoothstep(.16, .95, wr.r) * (1. - en) * (1. - .95 * smoothstep(.22, .42, dot(diffuseColor.rgb, vec3(.3, .59, .11)))), top = smoothstep(.10, .9, wr.g) * (1. - en);
   diffuseColor.rgb *= 1. - .72 * cav; float g = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.2 + .10, top * .7); roughnessFactor = clamp(roughnessFactor + .28 * cav - .06 * top, .1, 1.);
   linen = (1. - en) * smoothstep(.16, .34, roughnessFactor) * (1. - cav); float b = hair(vec2(vNormalMapUv.y * 6.2, vNormalMapUv.x * 10.2)) * linen; normal = normalize(normal + tT * b * .05); roughnessFactor *= 1. + b * .4; }`,light:`
 material.anisotropy *= linen; material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));`});let e=i.onBeforeCompile;return i.onBeforeCompile=n=>{e(n),n.uniforms.uWear={value:t.wear},n.uniforms.uFall={value:t.fall},n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform sampler2D uWear, uFall; float glaze(vec2 u){ return texture2D(clearcoatMap, u).r; }
void main() {`).replace("#include <map_fragment>",`
 vec3 tV = normalize(vViewPosition), tN = normalize(vNormal), tT = normalize(vTg), tB = cross(tN, tT); float nv = max(dot(tV, tN), .3), linen = 0.; vec4 wr = texture2D(uWear, vNormalMapUv);
 float en = glaze(vNormalMapUv); vec2 deep = -vec2(dot(tV, tT) / 10.2, dot(tV, tB) / 6.2) / nv * .034 * en; deep *= smoothstep(.35, .9, glaze(vNormalMapUv + deep));
 float wall = wr.b; vec2 fall = (texture2D(uFall, vNormalMapUv).rg * 2. - 1.) * en;
 `+Yt.map_fragment.replace("vMapUv","vMapUv + deep * vec2(1., -1.)")+`
 diffuseColor.rgb = mix(diffuseColor.rgb, pow(max(diffuseColor.rgb, 0.), vec3(1. + .55 * (1. / nv - 1.))) * (1. - .55 * smoothstep(0., .5, wall)), en);`).replace("#include <normal_fragment_maps>",Yt.normal_fragment_maps.replaceAll("vNormalMapUv","vNormalMapUv + deep")).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
 clearcoatNormal = normalize(clearcoatNormal - (tT * fall.x + tB * fall.y) * .38);`)},i}function Zm(i,t){let e=new Ue,n=new Ue;n.position.y=-Zn/2,e.add(n);let s=h2(new Dn({anisotropy:.32,map:i.map,normalMap:i.normal,normalScale:new ot(1,1),roughness:1,metalness:1,roughnessMap:i.orm,clearcoat:1,clearcoatMap:i.orm,clearcoatRoughness:.03,envMap:t,envMapIntensity:.62}),i),r={normalMap:i.steelN,normalScale:new ot(.07,.07),roughnessMap:i.steelO,metalness:1,envMap:t,envMapIntensity:.62},o=$n(new Dn({...r,color:15133424,roughness:.95,anisotropy:.55,anisotropyRotation:Math.PI/2}),{key:"steel",cm:[4.8,4.8],hair:.05}),a=$n(new Dn({...r,color:12173514,roughness:1.3,anisotropy:.4,anisotropyRotation:Math.PI/2}),{key:"dull",cm:[4.8,4.8],hair:.06,to:1}),l=new qe({color:2827554,roughness:1}),c=4.8,h=M=>{let P=M.attributes.uv,O=M.type,z=O==="ExtrudeGeometry"?[1,1]:O==="BoxGeometry"?[1.2,1.2]:O==="CylinderGeometry"?[.6,.5]:[Af,Rf];if(!M.userData.cm){M.userData.cm=!0;for(let Y=0;Y<P.count;Y++)P.setXY(Y,P.getX(Y)*z[0]/c,P.getY(Y)*z[1]/c)}return M},d=(M,P,O=n,z=0,Y=0,K=0)=>{(P===o||P===a)&&h(M);let q=new le(M,P);return q.position.set(z,Y,K),O.add(q),q},u=d(sr([...[0,1,2,3,4,5,6].map(M=>{let P=Math.PI/2*(1-M/6),O=.1;return[O-Math.sin(P)*O,O*(1-Math.cos(P)),-Math.sin(P)]}),...[0,1,2,3].map(M=>{let P=Math.PI/2*(M/3),O=.022;return[li-O+Math.sin(P)*O,O*(1-Math.cos(P)),Math.sin(P)*.98]})],{capBottom:!0}),s);d(sr([[1.5,0,0],[li,0,0]],{inset:.085,inside:!0}),a),d(sr([[li,.02,1],[li,.085,1]]),o);let f=new Ue,m=new Ue;f.position.set(-rr/2-.02,li+.01,0),m.position.copy(f.position).negate(),f.add(m),n.add(f);let x=[0,1,2,3,4,5,6,7,8].map(M=>{let P=Math.PI/2*(M/8),O=.17;return[Zn-O+Math.sin(P)*O,O*(1-Math.cos(P)),Math.sin(P)]}),g=d(sr([...[3,2,1,0].map(M=>{let P=Math.PI/2*(M/3),O=.022;return[li+.02+O-Math.sin(P)*O,O*(1-Math.cos(P)),-Math.sin(P)*.98]}),...x],{capTop:!0}),s,m);d(sr([[li+.02,0,0],[Zn-.2,0,0],[Zn-.08,.1,.8]],{inset:.09,inside:!0,capTop:!0}),a,m),d(sr([[li+.02,.09,-1],[li+.02,.02,-1]]),o,m);for(let M=0;M<5;M++){let P=d(new ys([[0,-.094],[.068,-.094],[.084,-.078],[.084,.078],[.068,.094],[0,.094]].map(([O,z])=>new ot(O,z)),28),o,M%2?f:n,M%2?0:-rr/2-.02,M%2?0:li+.01,(M-2)*.2);P.rotation.x=Math.PI/2}d(sr([[1.4,0,0],[li+.1,0,0],[li+.13,.04,.8]],{inset:.1,capTop:!0}),o);let p=li+.13,{wheel:y,cam:v}=Ym(n,p,{steel:o,env:t});if(i.badge==="star")d(c2(.8,.27),$n(new Dn({color:16762442,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.03,envMap:t,envMapIntensity:.8}),{key:"star",from:.8,to:1.5}),m,0,Zn-1.18,co/2-.03);else if(i.badge==="crown"){let M=new gn(2.72,2.72*i.crown.aspect),P=z=>$n(new Dn({map:i.crown,alphaTest:.5,metalness:1,roughness:.3,side:He,...z}),{key:"crown"+(z.normalMap?1:0),from:.7,to:1.4}),O=P({color:5923954});for(let z=0;z<5;z++)d(M,z<4?O:P({normalMap:i.crownN,normalScale:new ot(.6,.6),roughness:1,roughnessMap:i.crownO,clearcoat:1,clearcoatMap:i.crownO,envMap:t,envMapIntensity:.66}),m,0,Zn-1.18,co/2+.012+z*.016)}let _=new Map;e.traverse(M=>{M.material?.envMap&&_.set(M.material,M.material.envMapIntensity)});let S=0,w=0,A=0,R=()=>{f.rotation.z=S*2.2,v(Math.min(1,Math.max(0,S*1.6-.25)))};R();let b={hit:null,group:e,body:u,lidOut:g,wheel:y,parts:[u,g,y],get open(){return w>.5},drop(){e.removeFromParent(),e.traverse(M=>{M.geometry?.dispose();for(let P of["map","bumpMap"])M.material?.[P]?.isCanvasTexture&&M.material[P].dispose();M.material?.dispose()});for(let M of Object.values(i))M?.isTexture&&oo(M)},lit(M){for(let[P,O]of _)P.envMapIntensity=O*M},set(M){w=M,A=M?6:-5},snap(M){w=S=M,A=0,R()},wick(M){return n.localToWorld(M.set(-.15,p+.95,0))},spark(M){return n.localToWorld(M.set(.8,p+.62,0))},step(M){let P=M/1e3;return Math.abs(w-S)+Math.abs(A)<.002?(S=w,!1):(A+=((w-S)*260-A*15)*P,S+=A*P,S<0&&(S=0,A<-.35&&b.hit?.(!1,-A),A*=-.22),S>1&&(S=1,A>.35&&b.hit?.(!0,A),A*=-.35),R(),!0)}};return b}function Km(){let i=new tn({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ks,blendSrc:Js,blendDst:Xi,uniforms:{uT:{value:0},uOn:{value:0},uLean:{value:0},uPull:{value:0}},vertexShader:"varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; uniform float uT, uOn, uLean, uPull;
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
 vec2 edge = smoothstep(vec2(1.7, 4.6), vec2(1.2, 3.8), vec2(abs(v.x), v.y)) * vec2(1., smoothstep(0., .2, v.y)); gl_FragColor = vec4(c * edge.x * edge.y, clamp(body * solid * edge.x, 0., 1.) * min(on, 1.)); }`}),t=new le(new gn(3.4,4.6).translate(0,2.3,0),i);return t.renderOrder=8,t.visible=!1,t}var Jm="float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }",en=8.4,Qe=.374,fc=5,ua=77,Se=()=>{ua=ua+1831565813|0;let i=Math.imul(ua^ua>>>15,1|ua);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},fa=class{constructor(){this.p=[],this.n=[],this.o=[],this.s=[],this.i=[]}add(t,e,n,s){let o=this.p.length/3,a=Se(),l=new D,c=new D,h=new D,d=new D,u=(Se()-.5)*2.4,f=(Se()-.5)*1.1;for(let m=0;m<=7;m++){let x=m/7-.5;l.set(...t(x-.04)[0]),c.set(...t(x+.04)[0]);let[g,p]=t(x);c.sub(l).normalize(),d.set(...p).normalize().applyAxisAngle(c,f+u*x),h.crossVectors(c,d).normalize(),d.crossVectors(h,c);let y=n*(.5-.28*(2*Math.abs(x))**3);for(let v of[-1,1])this.p.push(g[0]+h.x*y*v,g[1]+h.y*y*v,g[2]+h.z*y*v),this.n.push(d.x+h.x*v*.35,d.y+h.y*v*.35,d.z+h.z*v*.35),this.o.push(...s),this.s.push(a)}for(let m=0;m<7;m++){let x=o+m*2;this.i.push(x,x+1,x+2,x+1,x+3,x+2)}}build(){let t=new Ae;t.userData.each=42;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["aO",this.o,3],["aS",this.s,1]])t.setAttribute(e,new $t(n,s));return t.setIndex(this.i),t}},u2=()=>{let i=new fa,t=1500,e=-en/2-.05;for(let n=0;n<t;n++){let s=e+(n+Se())/t*(fc+.4),r=n*2.39996+Se(),o=Qe*(.8+.15*Se()),a=.09+Se()**2*.24,l=(Se()-.5)*2.9,c=.004+Se()**3*.05,h=(Se()-.5)*.08;i.add(d=>{let u=r+d*a*Math.sin(l)/o+h*Math.sin(d*9),f=o+c*(4*d*d-.3);return[[Math.cos(u)*f,s+d*a*Math.cos(l),Math.sin(u)*f],[Math.cos(u),0,Math.sin(u)]]},a,.02+Se()*.03,[Math.cos(r)*o*.9,s,Math.sin(r)*o*.9])}return i.build()},f2=()=>{let i=new fa;for(let t=0;t<190;t++){let e=Se()*6.283,n=Qe*.84*Math.sqrt(Se()),s=.06+Se()**2*.17,r=new D(Se()-.5,(Se()-.62)*.9,Se()-.5).normalize(),o=[Math.cos(e)*n,.03-.1*Se()*(1-(n/Qe)**2)-Se()*.03,Math.sin(e)*n],a=new D(Se()-.5,Se()-.5,Se()-.5).multiplyScalar(.35*s);i.add(l=>{let c=1-4*l*l;return[[o[0]+r.x*s*l+a.x*c,o[1]+r.y*s*l+a.y*c,o[2]+r.z*s*l+a.z*c],[o[0]*2+.01,-.5,o[2]*2]]},s,.02+Se()*.028,o)}return i.build()};function t0(){let i=new Jo(.72,3),t=i.attributes.position,e=new D,n=[],s=[],r=[],o=(h,d,u)=>Math.sin(h*5.1+d*3.3)*Math.sin(d*4.7+u*6.1)*Math.sin(u*5.3-h*2.9),a=h=>{let d=h.index?h.toNonIndexed():h,u=d.attributes;for(let f=0;f<u.position.count;f++){n.push(u.position.getX(f),u.position.getY(f),u.position.getZ(f)),s.push(u.normal.getX(f),u.normal.getY(f),u.normal.getZ(f));let m=u.aS?u.aS.getX(f):.25+.3*o(n.at(-3)*2,n.at(-2)*2,n.at(-1)*2),x=(u.aS?m<.12?.12:.3+.26*m:.2+.16*Math.max(0,m))*(.62+.5*Math.min(1,Math.max(0,n.at(-2)+.6)));r.push(x,x*.985,x*.965)}};for(let h=0;h<t.count;h++){e.fromBufferAttribute(t,h);let d=1+.42*o(e.x*1.6,e.y*1.6,e.z*1.6)+.22*o(e.z*4,e.x*4,e.y*4);t.setXYZ(h,e.x*d*1.15,e.y*d*.72,e.z*d)}i.computeVertexNormals(),a(i);let l=new fa;for(let h=0;h<120;h++){let d=new D(Se()-.5,Se()-.42,Se()-.5).normalize(),u=.92+.26*Se(),f=[d.x*.92*u,d.y*.58*u,d.z*.8*u],m=.28+Se()**2*.7,x=new D(Se()-.5,Se()-.5,Se()-.5).cross(d).normalize(),g=-.22+Se()*.34;l.add(p=>{let y=g*4*p*p;return[[f[0]+x.x*m*p+d.x*y,f[1]+x.y*m*p+d.y*y,f[2]+x.z*m*p+d.z*y],[d.x,d.y,d.z]]},m,.07+Se()*.11,f)}a(l.build());let c=new Ae;for(let[h,d]of[["position",n],["normal",s],["color",r]])c.setAttribute(h,new $t(d,3));return c}var d2=`uniform float uB, uE, uG, uL, uT, uK;
vec3 coal(float d, float gap){ float pull = smoothstep(.35, 1.05, uG), live = smoothstep(.03, .19, uG); float h = exp(-max(d, 0.) * mix(7.5, 3.4, pull)) * live; float t = clamp(h * (.42 + .85 * pull) * mix(.55, 1.15, gap), 0., 1.3);
 return mix(vec3(.85, .045, .004), mix(vec3(1., .20, .018), vec3(1., .50, .13), smoothstep(.55, 1.15, t)), smoothstep(.08, .55, t)) * t * (.62 + 3.3 * pull * t); }`,p2=Yt.lights_fragment_begin.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",`getPointLightInfo( pointLight, geometryPosition, directLight );
		if ( UNROLLED_LOOP_INDEX == 2 ) directLight.color = vec3( 0. ); // \u70DF\u5934\u90A3\u76CF\u706F\u53EA\u7167\u522B\u7684\u4E1C\u897F\uFF1A\u79BB\u70DF\u8EAB\u592A\u8FD1\uFF0C\u4F1A\u7167\u51FA\u4E00\u4E2A\u5706\u6591`),cc=1,ho=.62,jm=`uniform vec4 uW, uF;
vec3 warp(vec3 p, inout vec3 n, float y){ if (uK < .001) return p; float s = y - uB, near = 1. - smoothstep(0., 1.15, s); p.y += uW.w * near * near; p.xz *= 1. + uK * near * .055 * sin(s * 31. + 2. * sin(p.x * 9.));
 float d = max(${cc.toFixed(2)} - (p.y - uB), 0.), A = uW.z, a = A * min(d / ${ho}, 1.), rest = max(d - ${ho}, 0.); vec3 c = vec3(0., p.y, 0.), e = vec3(uW.x, 0., uW.y), w = vec3(-uW.y, 0., uW.x);
 if (d > 0. && A > .001) { float R = ${ho} / A, side = R * (1. - cos(a)) + rest * sin(A), down = R * sin(a) + rest * cos(A); c = e * side + vec3(0., uB + ${cc.toFixed(2)} - down, 0.); vec3 u = e * cos(a) + vec3(0., sin(a), 0.), up = -e * sin(a) + vec3(0., cos(a), 0.); p = c + u * dot(p, e) + w * dot(p, w); n = u * dot(n, e) + w * dot(n, w) + up * n.y; }
 float h = dot(p, uF.xyz) - uF.w; if (h < .05) { float lift = .05 * exp(h / .05 - 1.) - h; p += uF.xyz * lift; vec3 o = p - c; o -= uF.xyz * dot(o, uF.xyz); p += o * min(lift * 1.1, .5); } return p; }`,Qm="transformed.x += pow(max(uB - AT, 0.), 2.) * .05 * uL;",m2="smoothstep(.3, .7, metalnessFactor) * (1. - smoothstep(.30, .55, (max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))) / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), .001)))",e0=Bl(`vMapUv * vec2(${(2*Math.PI*Qe).toFixed(3)}, ${en.toFixed(1)})`,m2);function n0(i){return i.onBeforeCompile=t=>{t.uniforms.uGrit=er,t.uniforms.uCalm=bi,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+no).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef USE_MAP
${e0}
#endif`)},i.customProgramCacheKey=()=>"foiled",i}function i0(i,t){let e={uB:{value:-en/2},uE:{value:-en/2-1},uG:{value:0},uL:{value:0},uT:{value:0},uK:{value:0},uW:{value:new ve(1,0,0,0)},uF:{value:new ve(0,1,0,-99)}},n=new Ue,s=(p,y,v,_)=>(p.onBeforeCompile=S=>{Object.assign(S.uniforms,e,{uGrit:er,uCalm:bi}),v(S),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
${d2}
${Jm}`).replace("#include <lights_fragment_begin>",p2),_(S)},p.customProgramCacheKey=()=>y,p),r=s(new qe({roughness:1,metalness:1}),"rod",p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL, uK; varying float vY, vA; varying float vC; ${Jm}
${jm}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); vec2 dir = vec2(cos(vA), sin(vA)); float past = smoothstep(uB + .02, uB - .07, position.y) * uL; transformed.xz *= 1. - past * (.17 + .05 * sn(dir * 2.4 + position.y * 4.));
 vC = uK * mix(smoothstep(uB + 1.7, uB + .7, position.y) * .34, 1., smoothstep(uB + 1.0, uB + .05, position.y)); float fold = sn(dir * 1.6 + vec2(4., position.y * 5.)) - .5, ridge = abs(sn(vec2(vA * 1.9, position.y * 7.)) - .5); transformed.xz *= 1. + vC * (.16 + .55 * fold - .5 * ridge); ${Qm.replace("AT","position.y")} vec3 wn = objectNormal; transformed = warp(transformed, wn, position.y); vNormal = normalize(normalMatrix * wn);`)},p=>{p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
#include <common_>
varying float vY, vA, vC;`).replace("#include <map_fragment>",`#include <map_fragment>
 vec2 ap = vec2(cos(vA), sin(vA)) * 1.7; float line = uB + .075 * (sf(ap * 1.6 + 4.) - .5) + .018 * (sn(ap * 9.) - .5); if (uL > .5 && vY < uE + .05) discard; float d = line - vY, ash = uL * step(0., d), rim = -d;
 float brown = uL * smoothstep(.30, .02, rim + .10 * (sn(ap * 2.6 + vY * 2.) - .5)), black = uL * smoothstep(.085, .012, rim + .035 * (sn(ap * 6.) - .5)); // \u5F80\u5916\uFF1A\u4E00\u5708\u9ED1\u8FB9\uFF0C\u518D\u662F\u4E00\u70B9\u7126\u9EC4
 diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.40, .23, .12) + vec3(.012, .005, .001), brown * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .010, .009), black);
 float crumb = sf(vec2(vA * 5., vY * 16.)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.030, .028, .028), vec3(.27, .265, .255), smoothstep(.05, .5, d) * (.30 + .70 * crumb)), ash); diffuseColor.rgb *= 1. - .55 * vC * smoothstep(.75, 0., rim);
 vec3 fireK = ash * coal(d, .55 + .75 * crumb) + (1. - ash) * uL * vec3(1., .19, .02) * exp(-max(rim, 0.) * 13.) * smoothstep(.45, 1.1, uG) * .30; // \u5438\u7684\u65F6\u5019\uFF0C\u70ED\u4ECE\u7EB8\u91CC\u900F\u51FA\u6765\u4E00\u70B9`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 if (vC > .01) { vec3 crease = normalize(cross(dFdx(-vViewPosition), dFdy(-vViewPosition))); normal = normalize(mix(normal, crease, min(vC * 1.3, .9))); }
#ifdef USE_MAP
`+e0+`
#endif`).replace("#include <common_>",no).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, 1., max(ash, brown));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor *= 1. - max(ash, max(brown, black));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += fireK;`)}),o=p=>s(new qe({roughness:1,side:He}),p?"crown":"shreds",y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL, uG, uK; attribute vec3 aO; attribute float aS; varying float vY, vS;`).replace("#include <begin_vertex>",p?`#include <begin_vertex>
 vS = aS; vY = uE + position.y; float on = uL * step(uE + .03, uB) * (1. - smoothstep(.0, .35, uK)); transformed = mix(aO, transformed, on * mix(.8, 1.15, aS)); transformed.x += pow(max(uB - uE, 0.), 2.) * .05;`:`#include <begin_vertex>
 vS = aS; vY = position.y; float old = smoothstep(0., 1.4, uB - aO.y), on = uL * step(uE - .02 + .09 * aS, aO.y) * smoothstep(uB + .01, uB - .05, aO.y) * (1. - smoothstep(.0, .35, uK)); transformed = aO + (transformed - aO) * on; transformed.xz *= (1. - .07 * old + .05 * old * (aS - .5)) * mix(.55, 1., on); ${Qm.replace("AT","position.y")}`)},y=>{y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying float vY, vS;`).replace("#include <color_fragment>",`#include <color_fragment>
 float d = uB - vY + .05 * (vS - .5), burntOut = smoothstep(.03, .34, d); float tone = fract(vS * 7.31), pale = mix(.24, .52, tone * tone) * (tone < .16 ? .34 : 1.); diffuseColor.rgb = mix(vec3(.045, .040, .038), vec3(pale, pale * .985, pale * .955), burntOut) * (.82 + .36 * sn(vec2(vS * 40., vY * 30.)));
 vec3 fireK = coal(d, fract(vS * 3.7)) * mix(.34, 1., smoothstep(.4, 1.1, uG));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += fireK;`)}),a=new le(new Ii(Qe,Qe,en,40,150,!0),r),l=new le(u2(),o(!1)),c=new le(f2(),o(!0)),h=new le(new _s(Qe,28).rotateX(-Math.PI/2),t),d=new le(new _s(Qe,28).rotateX(Math.PI/2),null),u=new le(new _s(Qe*.84,24).rotateX(Math.PI/2),s(new qe({roughness:1,color:2894377}),"plug",p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uK;
`+jm).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += pow(max(uB - uE, 0.), 2.) * .05; vec3 wn = objectNormal; transformed.y += uE + .055; transformed = warp(transformed, wn, uE + .055); vNormal = normalize(normalMatrix * wn);`)},p=>{p.fragmentShader=p.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += coal(uB - uE, .8) * .8;`)}));h.position.y=en/2,d.position.y=-en/2,l.frustumCulled=c.frustumCulled=u.frustumCulled=a.frustumCulled=!1,n.add(a,l,c,u,h,d),n.visible=!1;let f={burnt:0,ash:0,lit:!1,heat:0,crush:0,bend:0,short:0},m=new on,x=new D,g=(p,y)=>{let v=-en/2+f.burnt;if(f.crush<.001)return y.set(0,p,0);let _=Math.min(1,Math.max(0,(p-v)/1.15)),S=1-_*_*(3-2*_),w=p+f.short*S*S,A=Math.max(cc-(w-v),0),R=f.bend;if(!A||R<.001)return y.set(0,w,0);let b=R*Math.min(A/ho,1),M=Math.max(A-ho,0),P=ho/R,O=P*(1-Math.cos(b))+M*Math.sin(R);return y.set(e.uW.value.x*O,v+cc-P*Math.sin(b)-M*Math.cos(R),e.uW.value.y*O)};return{group:n,rod:a,S:f,fluff:[l,c],middle:g,settle(p){m.copy(n.quaternion).invert(),x.set(0,-1,0).applyQuaternion(m);let y=Math.hypot(x.x,x.z)||1;e.uW.value.set(x.x/y,x.z/y,f.bend,f.short),e.uF.value.set(-x.x,-x.y,-x.z,p-n.position.y)},tipOf:p=>g(-en/2+f.burnt-f.ash,p),dress(p){r.map=i.map,r.metalnessMap=r.roughnessMap=r.bumpMap=i.metalnessMap,r.bumpScale=i.bumpScale,r.needsUpdate=!0,d.material=p},update(p){e.uT.value=p,e.uL.value=f.lit||f.burnt>0?1:0,e.uB.value=-en/2+f.burnt,e.uE.value=e.uB.value-f.ash,e.uG.value=f.heat,e.uK.value=f.crush;let y=f.burnt>0;u.visible=y;{let v=l.geometry.index.count/42,_=A=>Math.max(0,Math.min(v,Math.floor((A+en/2+.05)/(fc+.4)*v))),S=_(e.uE.value-.12),w=_(e.uB.value+.06);l.geometry.setDrawRange(S*42,(w-S)*42)}l.visible=c.visible=y&&f.crush<.35,c.position.y=e.uE.value+.02,d.visible=!y},end(p){return n.localToWorld(f.crush?g(e.uE.value,p):p.set(0,e.uE.value-.05,0))},coal(p){return n.localToWorld(f.crush?g(e.uB.value,p):p.set(0,e.uB.value-.1,0))}}}var hc=class{constructor(t){let e=this.N=22;this.o=new dl(new Jo(1,0).scale(1.5,.55,.7),new Pi({toneMapped:!1}),e),this.o.instanceColor=new $i(new Float32Array(e*3),3),this.o.frustumCulled=!1,this.o.visible=!1,t.add(this.o),this.p=[],this.m=new me,this.q=new on,this.v=new D,this.k=new D,this.e=new Ln}spill(t,e,n){this.floor=n;for(let s=0;s<e&&this.p.length<this.N;s++){let r=Math.random()*6.283,o=1.2+Math.random()*4.2;this.p.push({x:t.x+Math.cos(r)*.12,y:n+.04,z:t.z+Math.sin(r)*.12,vx:Math.cos(r)*o,vy:.6+Math.random()*2.2,vz:Math.sin(r)*o,r:Math.random()*6,s:.018+Math.random()**2*.034,hot:Math.random()<.4?.5+Math.random()*.5:0,tone:.5+Math.random()})}this.o.visible=!0,this.live=!0}step(t,e=0){if(!this.o.visible||!this.live&&!e)return!1;let n=t/1e3,s=!1;for(let r=0;r<this.N;r++){let o=this.p[r];if(!o){this.o.setMatrixAt(r,this.m.makeScale(0,0,0));continue}o.vy-=26*n,o.x+=o.vx*n,o.y+=o.vy*n,o.z+=o.vz*n;let a=this.floor+o.s*.5;if(o.y<a){o.y=a,o.vy=Math.abs(o.vy)>.8?-o.vy*.25:0;let c=Math.exp(-n*16);o.vx*=c,o.vz*=c}o.hot=Math.max(0,o.hot-n*.75),(o.hot>0||Math.abs(o.vx)+Math.abs(o.vz)>.03)&&(s=!0);let l=o.hot*o.hot;this.o.setMatrixAt(r,this.m.compose(this.v.set(o.x-(this.dx||0),o.y,o.z),this.q.setFromEuler(this.e.set(0,o.r+o.x*3,0)),this.k.setScalar(o.s))),this.o.instanceColor.setXYZ(r,.03*o.tone+l*3.2,.019*o.tone+l*.62,.011*o.tone+l*.05)}return this.o.instanceMatrix.needsUpdate=this.o.instanceColor.needsUpdate=!0,this.live=s,s}clear(){this.p.length=0,this.dx=0,this.o.visible=this.live=!1}},uc=class{constructor(t){this.p=[];let e=this.N=60,n=new Ae;this.a=new rn(new Float32Array(e*6),3),this.c=new rn(new Float32Array(e*6),3),n.setAttribute("position",this.a),n.setAttribute("color",this.c),this.o=new gl(n,new qo({vertexColors:!0,transparent:!0,blending:el,depthWrite:!1,toneMapped:!1})),this.o.frustumCulled=!1,this.o.renderOrder=9,t.add(this.o)}burst(t,e,n=1,s=-1){for(let r=0;r<e;r++)this.p.push({x:t.x,y:t.y,z:t.z,vx:(s*(2+Math.random()*7)+(Math.random()-.5)*5)*n,vy:(1.5+Math.random()*7)*n,vz:(Math.random()-.3)*7*n,age:0,life:.12+Math.random()*.34});for(;this.p.length>this.N;)this.p.shift()}step(t){let e=t/1e3;this.p=this.p.filter(n=>(n.age+=e)<n.life);for(let n=0;n<this.N;n++){let s=this.p[n],r=n*2;if(!s){this.a.setXYZ(r,0,0,-99),this.a.setXYZ(r+1,0,0,-99);continue}s.vy-=22*e;let o=s.x,a=s.y,l=s.z;s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let c=1-s.age/s.life;this.a.setXYZ(r,o-s.vx*.012,a-s.vy*.012,l),this.a.setXYZ(r+1,s.x,s.y,s.z),this.c.setXYZ(r,3*c,c,.05),this.c.setXYZ(r+1,9*c,5.5*c,2*c)}return this.a.needsUpdate=this.c.needsUpdate=!0,this.o.visible=this.p.length>0,this.o.visible}};var As=i=>i[Math.random()*i.length|0],Cf="ABCDEFGHJKLMNPQRSTUVWXYZ",dc="0123456789",s0=()=>{let i=new Date;return i.setMonth(i.getMonth()+10,1),{code:Array.from({length:12},()=>As("23456789"+Cf)).join(""),lot:As(Cf)+As("123456789")+As(dc)+As(Cf)+As(dc)+As(dc)+As(dc),best:i.getFullYear()+"."+String(i.getMonth()+1).padStart(2,"0")}},l0=i=>{let t;return()=>t||=i()},c0=async(i,t)=>{try{let e=new FontFace(i,await(await ji(t)).arrayBuffer(),{weight:"100 900"});await e.load(),document.fonts.add(e)}catch{}},g2=l0(()=>Promise.all([["Gothic","gothic"],["Title","title"],["Num","num"],["Code","code"]].map(([i,t])=>c0(i,bs("fonts/"+t+".woff2"))))),r0=new Map,x2=({id:i,titleFile:[t,e]})=>r0.get(i)||r0.set(i,c0(t,rf(e,i))).get(i),v2=()=>new Promise(requestAnimationFrame),Gn=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,da=i=>1-(1-i)**3,Wn=(i,t,e)=>Math.max(t,Math.min(e,i)),Le=(i=0,t=0,e=0)=>new D(i,t,e),y2=Le(0,-1,0),h0=Le(0,1,0),pa=(i,t,e=0)=>{t.normalize();let n=new on().setFromUnitVectors(y2,t).multiply(new on().setFromAxisAngle(h0,e));return{p:i.clone().addScaledVector(t,-en/2),q:n}},Kn=-Ct/2,fi=Le(-2.15,Kn,-1.1),o0=pa(Le(-1.2,3.75,-.2),Le(-.86,.34,-.36),1.5),uo=pa(Le(-1.75,2.62,-1),Le(-.57,.75,-.28),1.2),a0=pa(Le(1.55,1,-2.4),Le(-.13,.3,-.95),1.2),_2=.24;function M2(){let i=document.createElement("canvas");i.width=384,i.height=280;let t=i.getContext("2d"),e=7,n=()=>(e=e*16807%2147483647)/2147483647;t.translate(192,140);for(let s=0;s<260;s++){let r=n(),o=(n()-.5)*1.1,a=16+n()*96*r;t.save(),t.translate((n()-.5)*46,(n()-.5)*96*(.4+r)),t.rotate(o),t.fillStyle=`rgba(${10+n()*16},${9+n()*12},${8+n()*10},${.03+.09*(1-r)})`,t.beginPath(),t.ellipse(0,0,5+n()*15,a*.42,0,0,7),t.fill(),t.restore()}return i}async function Pf(i){let{calm:t,host:e,bar:n,title:s,count:r,lighterB:o,setB:a,packB:l}=i,c=()=>performance.now()/1e3;Lm(Wm);let h=Dm(),d=i.load()||{},u=d.packs||(d.cfg?{queen:{cfg:d.cfg,stage:d.stage,gone:d.gone}}:{}),f=Si[d.theme]||Si.queen;sf(f.id);let m=()=>u[f.id]||{},x={},g=()=>{for(let C in x)delete x[C];Object.assign(x,f.LOOK,s0(),m().cfg,f.FIXED)};g();let p=()=>["base","warnF","warnB","nf","nb"].every(C=>x[C]===f.LOOK[C]),y=()=>x.tip===f.LOOK.tip&&x.ring===f.LOOK.ring&&x.base===f.LOOK.base,v=new fl({antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),_=v.domElement,S=im(v),w=em(v,S),A=sm(v,S),R=new kr,b=new In(26,1,4,140),M=async C=>URL.createObjectURL(await ji(ro(C))),P=()=>Promise.all([g2(),f.titleFile&&x2(f)]),O=null,z=()=>O||=Promise.all([am(f,M),P()]).then(([C])=>C),[Y,K,q,nt]=await Promise.all([ql(v,S,w),rm(v,R,S,A.stone),w.slopes("film-d"),p()?Promise.all([wi("sheet-c",{aniso:8}),w.planes("sheet-f")]):z().then(()=>null),h]);e.append(_);let V=K.world,N=new Ue,Z=new Ue,$=new Ue,bt=new Ue,ee=Xl.y-Kn;R.environment=Y.texture,K.dress(f.set),R.add(bt),V.add(N),N.add(Z),Z.add($),Z.position.y=-Ct/2,K.U.uKey.value.y=ee;let Q=new Wr(16774116,0,0,2),ht=new Wr(16751170,0,0,1.6),_t=new Wr(16734752,0,2.6,1.8);Q.position.copy(Xl),V.add(Q,ht,_t);let rt=(C,U,H=Z)=>{let tt=new le(C,U);return H.add(tt),tt},St=(C,U={})=>new qe({color:C,roughness:.82,vertexColors:!0,...U}),zt=Zp(),qt=zt.userData.u,se=St(16777215),lt=new qe({color:2763306,roughness:.9}),mt=St(16777215),L=.035,Vt=-6e-4,gt=C=>(U,H)=>Wn(1-(Ct-H-C)*.16,.28,1),Ft=C=>ta(C.z)-Vt,wt=C=>ta(C.z)+Vt,Kt=rt(Ku({y0:()=>0,y1:Ft}),zt);rt(Ki({inset:L,y0:()=>L,y1:Ft,inside:!0,shade:gt(.8)}),se,$),rt(Ul({a:0,b:L,y:Ft}),lt);let Tt=new Ue,I=new Ue;Tt.position.set(0,ta(-jt/2),-jt/2),I.position.copy(Tt.position).negate(),Tt.add(I),Z.add(Tt);let E=new Ue;I.add(E);let X=rt(Ku({y0:wt,y1:()=>Ct,top:!0}),zt,I);rt(Ki({inset:L,y0:wt,y1:()=>Ct-L,inside:!0,capTop:!0,shade:(C,U)=>1-.12*(U-ta(C.z))}),se,E),rt(Ul({a:0,b:L,y:wt,up:!1}),lt,I);let st={fine:!0,skip:kp};rt(Ki({inset:.045,y0:()=>3,y1:Nl,...st}),mt,$),rt(Ki({inset:.075,y0:()=>3,y1:Nl,inside:!0,shade:gt(.4),...st}),se,$),rt(Ul({a:.045,b:.075,y:Nl,...st}),lt,$);let ft=C=>{C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_maps>",Yt.normal_fragment_maps.replace("mapN.xy *= normalScale;",`mapN.xy *= normalScale; { vec2 q = vNormalMapUv * vec2(${Zr.toFixed(2)}, ${Kr.toFixed(2)}) / .085; vec2 a = vec2(q.x + q.y, q.x - q.y) * 3.14159, g = cos(a) * pow(abs(sin(a)), vec2(5.)) * sign(sin(a)); float far = clamp(1.3 - length(fwidth(a)) * .45, 0., 1.); mapN.xy += vec2(g.x + g.y, g.x - g.y) * .34 * far; }`))},it=new qe({color:16185595,metalness:1,roughness:1,normalScale:new ot(1.25,1.25),envMapIntensity:2,side:He,vertexColors:!0}),Dt=it.clone();Dt.transparent=Dt.forceSinglePass=!0,it.onBeforeCompile=Dt.onBeforeCompile=ft,rt(Ki({inset:.085,y0:()=>.05,y1:Ju,fine:!0,shade:gt(.5)}),it,$);let Et=rt(Ki({inset:.085,y0:Ju,y1:()=>Ct-.3,fine:!0,capTop:!0}),Dt,$),Ot=Kp(q),ce=Ct-2.03,yt=(C,U)=>rt(Ki({inset:-.014,fine:!0,rows:U,...C}),Ot()),Lt=yt({y0:()=>ce-.05,y1:()=>Ct+.014,capTop:!0},12),Xt=yt({y0:()=>-.014,y1:()=>ce-.05,capBottom:!0},26),Qt=new qe({color:15330802,metalness:.7,roughness:.18,transparent:!0,opacity:.88,side:He,forceSinglePass:!0}),Ut=rt(Hp(ce,.13,-.02),Qt),he=rt(new gn(2.4,.13,24,1),Qt);he.visible=!1,Lt.renderOrder=Xt.renderOrder=3,Ut.renderOrder=he.renderOrder=4;let Ht=n0(new qe({roughness:1,metalness:1,bumpScale:1.4})),ye=new qe({roughness:1,color:14605526,normalScale:new ot(.32,.32)}),k=new qe({roughness:1}),Rt=new Ii(Qe,Qe,en,40,1),j=[],at=new Ii(Qe,Qe,5,40,1).translate(0,(en-5)/2,0);{let C=at.attributes.uv;for(let U=0;U<82;U++)C.setY(U,1-(1-C.getY(U))*(5/en));at.groups.length=2}[7,6,7].forEach((C,U)=>{for(let H=0;H<C;H++){let tt=rt(at,[Ht,ye,k],$);tt.home=Le((H-(C-1)/2)*Qe*2.006,.06+en/2,(1-U)*.652),tt.position.copy(tt.home),tt.row=U,tt.col=H,j.push(tt)}});let Pt=()=>{for(let C of j)C.rotation.set(0,f.faceOut?-Math.PI/2+Math.sin(C.row*5.1+C.col*2.3)*.14:C.row*1.7+C.col*2.1,0),C.homeQ=C.quaternion.clone()};Pt(),Kt.renderOrder=X.renderOrder=-1;let ct=null,Jt=Km(),Gt=i0(Ht,ye),nn=new uc(V),de=new hc(V),Ge=new Zl(V,A.cloud);V.add(Jt,Gt.group);let ne=new Ue;ne.visible=!1,ne.position.copy(fi),V.add(ne);let ga=new qe({vertexColors:!0,roughness:1,side:He}),xa=t0(),Nn=Array.from({length:13},(C,U)=>{let H=new le(xa,ga);return H.v=Le(),H.big=U<6,H.visible=!1,V.add(H),H}),Sn=(C,U)=>{oo(C[U]),C[U]=null};async function Di(){if(p()){if(!qt.uPlate.value||zt.custom){let[U,H]=nt||await Promise.all([wi("sheet-c",{aniso:8}),w.planes("sheet-f")]);nt=null,Sn(zt,"map"),oo(qt.uPlate.value),zt.map=U,qt.uPlate.value=H,zt.custom=!1,v.initTexture(U)}let C=f.id;Promise.all([P(),O||lf(M)]).then(()=>{if(zt.custom||f.id!==C)return;let U=new na(160,"bottom");U.draw(x,f);let H=Mn(U.color);v.copyTextureToTexture(H,zt.map,null,new ot(Mi.bottom.x*160,Mi.bottom.y*160)),H.dispose(),U.close(),ke()})}else{let C=await z(),U=new na(160);U.draw(x,f,C);let H=Mn(U.color),tt=w.merge(U.foil,U.relief);v.initTexture(H),U.close(),nt=null,Sn(zt,"map"),oo(qt.uPlate.value),zt.map=H,qt.uPlate.value=tt,zt.custom=!0}zt.needsUpdate=!0,qt.uFilm.value=zl.findIndex(C=>C[0]===x.film),qt.uAmt.value=x.amt*1.5,ke()}async function or(){if(y()){if(!Ht.map||Ht.custom){let[H,tt]=await Promise.all([wi("cig-c"),w.mask("cig-f")]);Sn(Ht,"map"),Sn(Ht,"metalnessMap"),Ht.map=H,Ht.metalnessMap=tt,Ht.custom=!1}}else{let H=await z(),tt=Yp(x,f,H);Sn(Ht,"map"),Sn(Ht,"metalnessMap"),Ht.map=Mn(tt.color),Ht.metalnessMap=w.cigmask(tt.foil),Ht.custom=!0}Ht.roughnessMap=Ht.bumpMap=Ht.metalnessMap,Ht.needsUpdate=!0,Gt.dress(k);let C=x.liner==="gold",U=(H,tt,vt,et,Mt=!0)=>{let te=Mn(Xp(f.motif,tt,vt,et),{srgb:Mt,up:!1});return te.repeat.set(H*1.4,H),te};Sn(it,"map"),Sn(mt,"map"),Sn(mt,"metalnessMap"),it.map=Dt.map=U(9,C?"#f0c878":"#f3f6fa",C?"#c99a45":f.liner||"#b4bfcd",.5),mt.map=U(11,x.base,f.frame,.9),mt.metalnessMap=mt.roughnessMap=U(11,"#00c800","#0038ff",1,!1),it.needsUpdate=Dt.needsUpdate=mt.needsUpdate=!0,Qt.color.set({gold:15781240,silver:15330802,red:13115436}[x.tape]),ke()}let Rs=null,is=l0(async()=>{let[[C,U],[H],[tt]]=await Promise.all([w.relief("foil-d"),w.relief("board-d"),w.relief("board-d"),Cs()]);H.repeat.set(Zr/3.41,Kr/3.41),tt.repeat.set(.26,.26);for(let et of[it,Dt])Object.assign(et,{normalMap:C,roughnessMap:U,envMapIntensity:.75});Object.assign(se,{roughness:1,metalness:1,normalMap:H,normalScale:new ot(.5,.5)}),Object.assign(mt,{roughness:1,metalness:1,normalMap:H,normalScale:new ot(.3,.3)}),ye.normalMap=tt,k.map=Mn(nf("leaf"),{up:!1});for(let et of[se,mt,it,Dt,ye,k])et.needsUpdate=!0;v.setRenderTarget(K.full);let vt=v.compileAsync(R,b);v.setRenderTarget(null),await vt,jn=!0,De(),ke()});async function Cs(){let[C,U,H,tt]=await Promise.all([ql(v,S,w,"env-m"),$m(w,f),wi("inside-c"),w.mask("inside-f"),or(),lf(M)]);ct?.drop(),Rs?.dispose(),Rs=C,it.envMap=Dt.envMap=C.texture,Sn(se,"map"),Sn(se,"metalnessMap"),se.map=H,se.metalnessMap=se.roughnessMap=tt,Sn(ye,"map"),ye.map=Mn(nf("filter",f.hollow),{up:!1});for(let et of[se,it,Dt,ye])et.needsUpdate=!0;ct=Zm(U,C.texture),ct.hit=(et,Mt)=>{if(et)return Ne.zipStop(Mt);J.flameGo&&(Tc(),Ne.snuff()),Ne.zipShut(Mt)},ct.group.visible=!1,V.add(ct.group),ne.traverse(et=>{et.geometry?.dispose(),et.material?.map?.dispose(),et.material?.dispose()});let vt=Sm(f,C.texture);ne.clear(),ne.add(vt),Object.assign(ne.userData,vt.userData),Ge.u.uTint.value.fromArray(f.set.smoke||[1,1,1]);for(let et of[U.map,U.crown,H,Ht.map])et&&(await v2(),v.initTexture(et))}async function va(C){if(C===f.id||!Si[C])return;await is(),ut=!0,De(),On(),xt&&($.attach(xt),xt=null),f=Si[C],sf(C),O=null,g(),zt.custom=Ht.custom=!0;let[U,H]=await Promise.all([ql(v,S,w),wi("cave",{mips:!1}),Di(),Cs()]);Y.dispose(),Y=U,R.environment=U.texture,K.dress(f.set,H),Pt();for(let Mt of j)$.attach(Mt),Mt.position.copy(Mt.home),Mt.quaternion.copy(Mt.homeQ),Mt.scale.set(1,1,1),Mt.geometry=at;let tt=m(),vt=tt.stage||0;j.forEach((Mt,te)=>{Mt.gone=vt===3&&te<(tt.gone||0),Mt.visible=!Mt.gone}),_a(vt),Ni(0),ae=0,Object.assign(Xe,{yaw:0,pitch:0}),Object.assign(oe,{yaw:-.42,pitch:vt>=2?.42:.13,zoom:1}),Object.assign(Be,oe),Tt.rotation.x=-W*2.15,lt.color.setScalar(.03+.93*W),$.visible=E.visible=W>0,Object.assign(an,vc()),v.setRenderTarget(K.full);let et=v.compileAsync(R,b);v.setRenderTarget(null),await et,ut=!1,On(),De(),ke()}let Be={yaw:-.42,pitch:.13,zoom:1},oe={...Be},Xe={yaw:0,pitch:0},an={h:0,w:0,x:0,y:0},T={t:0,b:0},F="pack",G=m().stage||0,W=0,B=0,dt=0,xt=null,ut=!1,Bt=!1,Zt=0,ie=0,Nt=!1,ae=0,Re=0,Me=0,Ze=0,fe={w:1,h:1},kt=Math.min(2,devicePixelRatio||1),xn=kt,ge=16.7,Fn=0,di=0,En=!1,Ui=!1,be=0,Jn=0,ss=0,ln=0,jn=!1,Qn=new Set,J={lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,puff:0,last:0,inS:null,outS:null,flameS:null,flame:0,flameGo:0,shown:!1,mouth:0,spit:0,off:Le(),offGo:Le(),tilt:0,spin:{x:0,y:0}},xc={yaw:0,pitch:0},ke=()=>{!Zt&&!Nt&&(clearTimeout(Jn),ie=0,Zt=requestAnimationFrame(Ff))},Ce=(C,U,H,tt=0)=>new Promise(vt=>{Qn.add({t:-tt,ms:t?Math.min(C,120):C,fn:U,done:()=>{H?.(),vt()}}),ke()}),fo=C=>Ce(C,()=>{}),vc=()=>{let C=Math.cos(Be.pitch);return F==="smoke"?J.lit||J.shown?{h:17.2,w:9.4,x:0,y:2.5}:{h:13.4,w:8.6,x:.3,y:2}:F==="lighter"?ct.open?{h:11.2,w:9,x:-.7,y:(Kn+Zn/2)*C+1.1}:{h:8.6,w:6.4,x:0,y:(Kn+Zn/2)*C}:xt?{h:11.4,w:6.7,x:0,y:.35}:{h:Ct*(1.24+W*.2),w:7.2,x:0,y:W*.55+Ze*.5}},yc=new on,m0=Le(1,0,0),po=Le(),Uf=()=>-en/2+Gt.S.burnt-Gt.S.ash,ar=C=>{let{reach:U=0,rim:H=0}=ne.visible?ne.userData:{},tt=Uf()-.2,vt=en/2,et=0;for(let Mt=0;Mt<=28;Mt++){po.set(0,tt+(vt-tt)*Mt/28,0).applyQuaternion(C.quaternion).add(C.position);let te=Math.hypot(po.x-ne.position.x,po.z-ne.position.z),pt=Wn((U+Qe+1.5-te)/1.5,0,1);et=Math.max(et,Kn+.06+Qe+(H?(H+.06)*pt*pt*(3-2*pt):0)-po.y)}C.position.y+=et},P2=C=>{let U=9,H=Uf();for(let tt=0;tt<12;tt++){let vt=tt*Math.PI/6;for(let[et,Mt]of[[Qe,0],[Qe*.6,-.16],[0,-.2]])U=Math.min(U,po.set(Math.cos(vt)*et,H+Mt,Math.sin(vt)*et).applyQuaternion(C.quaternion).y)}C.position.y=ne.position.y+ne.userData.floor-U},Nf=(C,U)=>{xt.quaternion.premultiply(yc.setFromAxisAngle(h0,C)).premultiply(yc.setFromAxisAngle(m0,U))};function Ff(C){if(Zt=0,Nt)return;let U=Math.min(40,ie?C-ie:16),H=U/1e3;ie=C;let tt=!1;for(let pt of[...Qn])pt.t+=U,pt.t>=0&&pt.fn(Math.min(1,pt.t/pt.ms)),pt.t>=pt.ms&&(Qn.delete(pt),pt.done()),tt=!0;if(xt&&!ut){let pt=J.spin;if(!Bt&&Math.abs(pt.x)+Math.abs(pt.y)>2e-5){Nf(pt.x*U,pt.y*U);let Wt=.9955**U;pt.x*=Wt,pt.y*=Wt,tt=!0}}else if(!Bt&&F!=="smoke"){oe.yaw+=Xe.yaw*U,oe.pitch+=Xe.pitch*U;let pt=.994**U;Xe.yaw*=pt,Xe.pitch*=pt}oe.pitch=Wn(oe.pitch,-1.25,1.42);let vt=1-Math.exp(-U/(Bt?28:95));for(let pt in Be){let Wt=oe[pt]-Be[pt];Math.abs(Wt)>4e-4?(Be[pt]+=Wt*vt,tt=!0):Be[pt]=oe[pt]}{let pt=(Math.abs(Be.yaw-xc.yaw)+Math.abs(Be.pitch-xc.pitch))*16.7/Math.max(U,4);Object.assign(xc,{yaw:Be.yaw,pitch:Be.pitch}),be=pt>be?be+(pt-be)*.7:be+(pt-be)*(1-Math.exp(-U/150)),bi.value=1/(1+(be/.022)**2),bi.value<.995?tt=!0:bi.value=1}if(Math.abs(B-W)+Math.abs(dt)>.006){tt=!0;for(let pt=Math.ceil(U/9),Wt=H/pt;pt--;){let Ee=W;dt+=(B?(1-W)*190-dt*17:-W*130-dt*9)*Wt,W+=dt*Wt,B&&Ee<1&&W>=1&&dt>.8&&Ne.lidStop(dt),W<0&&(W=0,dt<-.8&&Ne.lidShut(-dt),dt*=-.16)}}else W=B,dt=0;Tt.rotation.x=-W*2.15,lt.color.setScalar(.03+.93*Math.min(1,W*6)),$.visible=E.visible=W>.002||B>.5;{let pt=xt?1:0;Math.abs(pt-ln)>.002?(ln+=(pt-ln)*(1-Math.exp(-U/240)),tt=!0):ln=pt}let et=vc(),Mt=an.h?1-Math.exp(-U/260):1;for(let pt in an){let Wt=et[pt]-an[pt];Math.abs(Wt)>.002?(an[pt]+=Wt*Mt,tt=!0):an[pt]=et[pt]}Math.abs(Re-ae)>.002?(ae+=(Re-ae)*(1-Math.exp(-U/320)),tt=!0):ae=Re,ct?.group.visible&&ct.step(U)&&(tt=!0),x0(U,H)&&(tt=!0);let te=tt||Bt;ss++,Is(!te||ss%(F==="smoke"&&!ut?3:2)===0),te&&(Zt=requestAnimationFrame(Ff)),i.beat?.(C),ge+=(U-ge)*.1,++Fn>28&&(di?(ge>di*.93&&(En=!0,xn=kt,K.scale(1)),di=0,Fn=0):!En&&ge>20&&xn>kt*.75&&(di=ge,xn=Math.max(kt*.74,xn*.86),Fn=0,K.scale(xn/kt))),!Zt&&xn<kt?Jn=setTimeout(()=>{Zt||Nt||(K.scale(1),Is(),Ui=!0)},160):Zt&&Ui&&(Ui=!1,K.scale(xn/kt))}let Ke=Le(),mo=Le(),g0=new on,Ps=C=>V.worldToLocal(C);function Is(C=!0){R.environmentIntensity=.92-ae*.52,ct&&ct.lit(1-ae*.3),Q.intensity=232*(1-ae*.72),K.U.uDim.value=1-ae*.62,K.back.material.uniforms.uDim.value=1-ae*.5,N.visible=Me<.995,N.position.set(-15*Me-1.2*ln,Ze,-2*Me-9*ln),N.rotation.y=Be.yaw,F==="lighter"&&ct.group.rotation.set(0,Be.yaw,0);let U=K.U.uFoot.value,H=K.U.uTurn.value,tt=(Wt,Ee,pe,cn,Pe,Te,ze,An,vn)=>{U[Wt].set(pe,cn,Ee?Pe:0,Te),H[Wt].set(Math.cos(ze),Math.sin(ze),An,vn)},vt=ct?.group;tt(0,N.visible,N.position.x,N.position.z,It/2,jt/2,Be.yaw,.09,Ze),vt&&tt(1,vt.visible,vt.position.x,vt.position.z,rr/2,co/2,vt.rotation.y,.24,Math.max(0,vt.position.y-Zn/2-Kn)),tt(2,ne.visible,ne.position.x,ne.position.z,ne.userData.r,ne.userData.r,0,ne.userData.r,Math.max(0,ne.position.y-Kn)),K.U.uTall.value.set(Ct,ct?.open?3.6:Zn,1.1);let et=Math.max(80,fe.h-T.t-T.b),Mt=Math.max(an.h*fe.h/et,an.w*fe.h/fe.w)/(F==="smoke"?1:Be.zoom),te=Mt/(2*Math.tan(b.fov*Math.PI/360)),pt=(T.t-T.b)/2*Mt/fe.h;J.cm=Mt/fe.h,b.position.set(an.x,an.y+pt,te+1),b.lookAt(an.x,an.y+pt,0),b.updateMatrixWorld(),Jt.visible&&Jt.quaternion.copy(g0.setFromRotationMatrix(V.matrixWorld).invert()).multiply(b.quaternion),K.last.uniforms.uT.value=c(),Ge.u.uGlow.value=J.lit?Gt.S.heat:J.flame*.5,K.U.uFire.value.set(ht.position.x,ht.position.y-Kn,ht.position.z,J.flame*5),K.U.uEmber.value.set(_t.position.x,_t.position.y-Kn,_t.position.z,J.lit?Gt.S.heat*.5:0),K.render(b,Be.pitch,Kn,{mirror:C,hide:[bt,Ge.line,Ge.cloud,de.o,nn.o,...Gt.fluff],fog:Ge.cloud})}let _c=()=>{let C=e.clientWidth,U=e.clientHeight;if(!C||!U||Nt)return;fe={w:C,h:U};let H=e.getBoundingClientRect();T.t=Math.max(0,i.top.getBoundingClientRect().bottom-H.top),T.b=Math.max(0,H.bottom-n.getBoundingClientRect().top)+6;let tt=K.size(C,U,kt);b.aspect=C/U,b.updateProjectionMatrix(),tt&&_.classList.contains("on")&&Is(),ke()},Of=new ResizeObserver(_c);Of.observe(e),Of.observe(n);let Tn=()=>Math.random()-.5,ya=(C,U,H=.5,tt=.22)=>{for(let vt=0;vt<U;vt++)Ge.puff(C.x+Tn()*.2,C.y+Tn()*.1,C.z+Tn()*.2,Tn()*.8,1.1+Math.random()*.9,0,H*(.7+Math.random()*.6),H*3.2,1.6+Math.random()*1.1,tt)},Mc=(C,U,H,tt)=>{(!J[C]||J[C].dead)&&(J[C]?.stop(),J[C]=Sf(U)),J[C].set(H,tt)},go=(...C)=>{for(let U of C)J[U]?.stop(),J[U]=null};function x0(C,U){let H=!1,tt=c();if(J.flameGo&&Mc("flameS","flame",J.flame),J.flame+=(J.flameGo-J.flame)*(1-Math.exp(-C/(J.flameGo?90:45))),J.flameGo||J.flame>.01){H=!0,Jt.visible=!0,Ps(ct.wick(Ke)),Jt.position.copy(Ke),Jt.position.y-=.42;let et=Jt.material.uniforms;et.uT.value=tt,et.uOn.value=J.flame,ht.position.set(Ke.x,Ke.y+1.5,Ke.z+.12),ht.intensity=J.flame*(15+2.6*Math.sin(tt*13)+1.9*Math.sin(tt*29))}else Jt.visible=!1,ht.intensity=0;nn.step(C)&&(H=!0),de.step(C)&&(H=!0);let vt=Gt.S;if(Gt.group.visible){let et=J.lit&&J.hold&&J.breath<1&&!J.out&&!J.wait;if(J.lit){H=!0,vt.heat+=((et?1.15:.2+.05*Math.sin(tt*1.7))-vt.heat)*(1-Math.exp(-C/(et?330:700)));let Mt=(.0075+.115*Math.max(0,vt.heat-.25))*U;vt.burnt+=Mt,vt.ash+=Mt*.96,vt.ash>2.5&&Bf(!1),et?(J.breath+=U/3.6,Mc("inS","in",.45+.55*J.breath,.25+.75*J.breath)):J.inS&&go("inS"),!et&&J.breath>.04&&!J.out&&!J.wait&&(J.wait=.45),vt.burnt>=fc&&!ut&&yo(!0)}if(J.d+=((et?1:0)-J.d)*(1-Math.exp(-C/(et?380:520))),J.lit&&!ut){let Mt=Gt.group;Mt.position.lerpVectors(uo.p,a0.p,J.d),Mt.position.y+=Math.sin(tt*.9)*.05,Mt.position.x+=Math.sin(tt*.53)*.04,Mt.quaternion.slerpQuaternions(uo.q,a0.q,J.d);let te=1-Math.exp(-C/(Bt?70:380)),pt=J.off.x;J.off.lerp(J.offGo,te),Mt.position.add(J.off),J.tilt+=(Wn((J.off.x-pt)/Math.max(U,.004)*-.028,-.5,.5)-J.tilt)*(1-Math.exp(-C/140)),Mt.quaternion.premultiply(yc.setFromAxisAngle(I0,J.tilt)),ar(Mt)}if(Gt.update(tt),Gt.group.updateMatrixWorld(!0),Ps(Gt.coal(mo)),_t.position.set(mo.x,mo.y+.2,mo.z+.6),_t.intensity=J.lit||vt.crush?vt.heat*3.4:0,ne.userData.dust){let Mt=ne.userData.dust,te=J.dust||0;Mt.opacity+=(te-Mt.opacity)*Math.min(1,U*4)}J.shown&&(Ps(Gt.end(Ke)),Ke.lerp(mo,.55),Ge.trail(tt,Ke,J.lit?(1-J.d*.7)*(.86+.14*Math.sin(tt*2.3)):J.last))}else _t.intensity=0;if(J.wait&&(H=!0,J.wait-=U,J.wait<=0&&(J.wait=0,J.out=J.len=.7+J.breath*2.1,J.load=J.breath,J.mouth=Math.random()-.5)),J.out){H=!0,J.out=Math.max(0,J.out-U);let et=J.out/J.len,Mt=.25+.75*Math.sin(Math.min(1,et*1.15)*Math.PI)**.6;for(Mc("outS","out",Mt*(.45+.55*J.load),Mt),J.spit+=U*(6+5*J.load);J.spit>1;)J.spit--,Ge.puff(.55+J.mouth*.5+Tn()*.25,-3.1+Tn()*.2,5.4+Tn()*.5,(-.5+J.mouth*1.6+Tn()*3.2)*Mt,(5.2+Math.random()*3.4)*Mt,(-5-Math.random()*3)*Mt,1.5,5.6+Math.random()*3.6,4+Math.random()*2.2,(.24+.24*J.load)*Mt*(f.light||1));J.out||(J.breath=0,go("outS"))}Ge.step(C,tt)&&(H=!0);for(let et of Nn)et.visible&&!et.down&&(H=!0,et.v.y-=26*U,et.position.addScaledVector(et.v,U),et.rotation.x+=U*5,et.rotation.z+=U*3,et.position.y<Kn+ne.userData.floor+et.scale.x*.5&&et.v.y<0&&(et.down=!0,J.fell&&(J.fell=!1,Ne.ash()),et.v.set(0,0,0),et.position.y=Kn+ne.userData.floor+et.scale.x*.5,et.rotation.x-=U*5,et.rotation.z-=U*3));return H}function v0(C,U){J.fell=!1,J.dust=Math.min(1,(J.dust||0)+.3+U*.2);for(let H of Nn){let tt=Math.random()*6.283,vt=.22+Math.random()*.75,et=.15+Math.random()*.06;H.visible=!0,H.down=!1,H.rotation.set(Tn()*6,Tn()*6,Tn()*6),H.scale.setScalar((H.big?Wn(.07+U*.07,.07,.19):.034+Math.min(U,1)*.02)*(.6+Math.random()*.6)),H.position.set(C.x+Math.cos(tt)*.16,C.y+.06,C.z+Math.sin(tt)*.16),H.v.set(Math.cos(tt)*vt/et,13*et,Math.sin(tt)*vt/et)}}function Bf(C){let U=Gt.S,H=U.ash;if(!(H<.06)){J.fell=!C,J.dust=Math.min(1,(J.dust||0)+.28+H*.2),Ps(Gt.end(Ke));for(let[tt,vt]of Nn.entries()){vt.visible=!0,vt.down=!1,vt.rotation.set(Tn()*6,Tn()*6,Tn()*6),vt.scale.setScalar((vt.big?Wn(.08+H*.08,.08,.24):.034+Math.min(H,1)*.02)*(.65+Math.random()*.6)),Ps(Gt.coal(vt.position)).lerp(Ke,tt/Nn.length);let et=Math.sqrt(2*Math.max(1,vt.position.y-Kn)/26);vt.v.set((fi.x+(Math.random()-.5)*1.6-vt.position.x)/et,C?1.2:0,(fi.z+(Math.random()-.5)*1.4-vt.position.z)/et)}U.ash=.04}}let On=()=>{u[f.id]={cfg:Object.fromEntries([...Object.keys(f.LOOK),"code","lot","best"].map(C=>[C,x[C]])),stage:G,gone:j.filter(C=>C.gone).length},i.save({theme:f.id,packs:u})};function _a(C){G=C,Lt.visible=Xt.visible=Ut.visible=C<1,Et.visible=C<3,B=W=C>=2&&jn?1:0,dt=0,Ut.geometry.setDrawRange(0,1/0),Ze=0;for(let U of[Lt,Xt,Et])U.position.set(0,0,0),U.rotation.set(0,0,0),U.scale.set(1,1,1),U.material.uniforms?(U.material.uniforms.uCr.value=0,U.material.uniforms.uFade.value=1):U.material.opacity=1;De(),ke()}async function y0(){ut=!0,De(),Ne.tape();let C=jo(-.02,.09,!0),U=Ut.geometry.index.count,H=he.geometry.attributes.position,tt=C[C.length-1].u,vt=C[0].u,et=oe.yaw;he.visible=!0,await Ce(1150,pt=>{let Wt=Gn(pt),Ee=vt+(tt-vt)*Wt,pe=C.findIndex(Te=>Te.u>=Ee);pe<1&&(pe=1);let cn=C[pe];oe.yaw=et+Math.sin(pt*Math.PI)*.7,Ut.geometry.setDrawRange(Math.floor(U/6*Wt)*6,1/0);let Pe=.4+2*Math.min(1,pt*2);for(let Te=0;Te<=24;Te++){let ze=Te/24*Pe,An=ze*.55,vn=cn.x+cn.nx*ze*.9+cn.nz*Math.sin(An)*.45,Ds=cn.z+cn.nz*ze*.9-cn.nx*Math.sin(An)*.45,Ti=ce+Math.sin(ze*1.6+pt*9)*.09*ze;for(let _o of[0,1])H.setXYZ(Te+_o*25,vn,Ti+(_o?-.065:.065),Ds)}H.needsUpdate=!0,he.geometry.computeVertexNormals()}),he.visible=Ut.visible=!1,Ne.film();let Mt=Lt.material.uniforms,te=Xt.material.uniforms;await Promise.all([Ce(520,pt=>{Ze=Gn(pt)*2.4}),Ce(1e3,pt=>{let Wt=da(pt);Lt.position.set(Wt*1.4,Wt*3.6-pt*pt*1.2,Wt*1.5),Lt.rotation.z=-Wt*.5,Mt.uCr.value=Math.min(1,pt*1.5),Mt.uFade.value=1-Wn((pt-.55)/.45,0,1)}),Ce(1150,pt=>{let Wt=pt*pt*(3-2*pt);Xt.position.set(Wt*.5,-Math.min(Wt*5,2.4),Wt*3.4),Xt.rotation.x=Wt*.5,Xt.scale.y=1-Wt*.45,te.uCr.value=Math.min(1,pt*1.25),te.uFade.value=1-Wn((pt-.6)/.4,0,1)},null,320),Ce(1,()=>{},()=>Ne.film(),320)]),Lt.visible=Xt.visible=!1,G=1,Ce(420,pt=>{Ze=2.4*(1-Gn(pt))},()=>{Ze=0,Ne.put()}),ut=!1,De(),On()}let zf=C=>{B=C?1:0,dt=C?2.2:-2.2,C&&Ne.lidLift()};async function bc(C){C&&!jn&&(ut=!0,De(),await is(),ut=!1),zf(C),C&&(G=Math.max(2,G),oe.pitch=Wn(oe.pitch,.42,.7),oe.yaw=Math.round(oe.yaw/(2*Math.PI))*2*Math.PI-.42,Xe.yaw=Xe.pitch=0),De(),On(),ke()}async function _0(){ut=!0,De(),Ne.foil(),await Ce(640,C=>{let U=da(C);Et.rotation.set(U*1.25,0,-U*.25),Et.position.set(U*.8,U*.9+Math.sin(U*2.2)*1.5,U*3.2),Et.material.opacity=1-Math.max(0,C-.45)/.55}),Et.visible=!1,G=3,ut=!1,De(),On()}let wc={p:Le(.1,.25,6),q:new on().setFromEuler(new Ln(.12,Math.PI/2,-.56,"ZXY"))},M0=()=>Z.getWorldQuaternion(new on),b0=(C,U)=>{let H=C.home.clone();return H.y+=U,Z.localToWorld(H)};async function kf(C){ut=!0,De(),C.geometry=Rt,Ne.slide(),await Ce(420,vt=>{C.position.y=C.home.y+Gn(vt)*8.5}),bt.attach(C);let U=C.position.clone(),H=C.quaternion.clone(),tt=U.clone().lerp(wc.p,.5);tt.y+=1.4,tt.z+=1.5,await Ce(480,vt=>{let et=Gn(vt),Mt=1-et;C.position.set(0,0,0).addScaledVector(U,Mt*Mt).addScaledVector(tt,2*Mt*et).addScaledVector(wc.p,et*et),C.quaternion.slerpQuaternions(H,wc.q,et)}),xt=C,J.spin.x=.0016,J.spin.y=0,oe.zoom=1,C.gone=!0,Ni(.4),ut=!1,De(),On()}async function Hf(){let C=xt;xt=null,ut=!0,oe.zoom=1,Ni(0),De(),await Ce(200,()=>{});let U=C.position.clone(),H=C.quaternion.clone();await Ce(460,tt=>{let vt=Gn(tt);C.position.lerpVectors(U,b0(C,8.5),vt),C.quaternion.slerpQuaternions(H,M0().multiply(C.homeQ),vt)}),$.attach(C),C.quaternion.copy(C.homeQ),Ne.slideIn(),await Ce(300,tt=>{C.position.copy(C.home),C.position.y+=(1-Gn(tt))*8.5}),C.position.copy(C.home),C.geometry=at,C.gone=!1,ut=!1,De(),On()}function Sc(){xt=null;for(let C of j)$.attach(C),C.position.copy(C.home),C.quaternion.copy(C.homeQ),C.geometry=at,C.visible=!0,C.gone=!1;Object.assign(x,s0()),oe.pitch=.13,oe.yaw=-.42,oe.zoom=1,Ni(0),Di(),_a(0),On()}let Ni=C=>{Re=C};function w0(C=1){Ne.flint();let U=ct.wheel.rotation.z;Ce(130,H=>{ct.wheel.rotation.z=U+H*1.9}),ct.group.updateMatrixWorld(!0),nn.burst(Ps(ct.spark(Ke)),24,C),ya(Ke,1,.3,.16)}let Ec=async()=>{w0(),await fo(150),!(Nt||!ct.open)&&(Ne.whoomp(),J.flameGo=1,ke())},Tc=()=>{J.flameGo=0,go("flameS")},lr=C=>{ct.set(C?1:0),C&&Ne.zipLift(),De(),ke()},Vf=(C,U,H,tt=0,vt=0)=>Ce(H,et=>{let Mt=da(et);ct.group.position.lerpVectors(C,U,Mt),ct.group.rotation.set(.05,-.12,tt+(vt-tt)*Mt)});async function S0(C){if(ut)return;ut=!0,De(),await is(),C?(xt&&(ut=!1,await Hf(),ut=!0),F="lighter",ct.group.visible=!0,ct.snap(0),Ne.zipGlide(),oe.yaw=Be.yaw=-.42,oe.pitch=Be.pitch=.12,oe.zoom=1,Xe.yaw=Xe.pitch=0,Ni(.55)):(ct.open&&(lr(!1),await fo(260)),Ne.packGlide(),oe.yaw=-.42,oe.pitch=.13,Ni(0)),De();let U=Me;await Ce(620,H=>{let tt=Gn(H);Me=C?U+(1-U)*tt:1-tt,ct.group.position.set(C?13*(1-tt):13*tt,Kn+Zn/2,0)}),C||(ct.group.visible=!1,F="pack",B&&(oe.pitch=.42)),ut=!1,De()}let Gf=()=>f.emblem==="star"?"china":f.emblem==="shell"?"brass":"glass";async function E0(){ut=!0,F="smoke",De("light"),Ni(.7);let C=xt;xt=null,C.visible=!1;let U=Gt.group;U.visible=!0,C.updateWorldMatrix(!0,!1),V.matrixWorld.clone().invert().multiply(C.matrixWorld).decompose(U.position,U.quaternion,Ke),oe.pitch=_2,Xe.yaw=Xe.pitch=0;for(let et of Nn)et.visible=!1;Object.assign(Gt.S,{burnt:0,ash:0,lit:!1,heat:0,crush:0,bend:0,short:0}),J.dust=J.last=0,Object.assign(J,{lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,shown:!1,tilt:0}),J.off.set(0,0,0),J.offGo.set(0,0,0),oe.zoom=1,Ge.clear();let H=U.position.clone(),tt=U.quaternion.clone(),vt=Le(-1.02,-.2,-1.5);Ce(620,et=>{Me=Gn(et)}),Ce(760,et=>{let Mt=Gn(et);U.position.lerpVectors(H,o0.p,Mt),U.quaternion.slerpQuaternions(tt,o0.q,Mt)}),ct.group.visible=!0,ct.snap(0),ct.group.position.set(9,-1.5,0),await Vf(Le(9,-1.5,0),vt,820,-.35,0),!Nt&&(lr(!0),await fo(330),ut=!1,De("strike"))}async function T0(){if(ut=!0,De("light"),await Ec(),await fo(420),Nt)return;let C=Gt.S,U=Jt.material.uniforms;Ne.catchFire(),C.lit=!0;let H=Sf("in");await Ce(1700,te=>{H.set(.25+.65*Math.sin(te*Math.PI)**.7,.2+.5*Math.sin(te*Math.PI)),C.heat=.35+.95*Math.sin(Math.min(1,te*1.3)*Math.PI*.5)*(.85+.15*Math.sin(te*19)),C.burnt=.26*da(te),C.ash=C.burnt*.7,U.uLean.value=-.1+.32*Math.sin(te*Math.PI),Math.random()<.16&&(Ps(Gt.end(Ke)),ya(Ke,1,.34,.2))}),H.stop(),U.uLean.value=0,J.shown=!0,Ni(1);let tt=Gt.group;if(lr(!1),await fo(200),Nt)return;ne.visible=!0,Ne.dish(Gf());let vt=ct.group.position.clone();Vf(vt,Le(10,-2,1),700,0,-.4).then(()=>ct.group.visible=!1),Ce(900,te=>{ne.position.lerpVectors(Le(fi.x-11,fi.y,fi.z),fi,da(te))});let et=tt.position.clone(),Mt=tt.quaternion.clone();await Ce(900,te=>{let pt=Gn(te);tt.position.lerpVectors(et,uo.p,pt),tt.quaternion.slerpQuaternions(Mt,uo.q,pt),ar(tt)}),J.lit=!0,J.breath=.55,ut=!1,De()}async function A0(){if(ut)return;ut=!0,J.hold=!1,J.offGo.set(0,0,0),J.off.set(0,0,0);let C=Gt.group,U=C.position.clone(),H=C.quaternion.clone(),tt=Le(0,0,1),vt=new on,et=pa(Le(fi.x+.15,fi.y+2.15,fi.z+.1),Le(-.62,-.42,-.42),1.2),Mt=Le(0,1,0).applyQuaternion(et.q).multiplyScalar(-(Gt.S.burnt-Gt.S.ash));et.p.add(Mt),await Ce(260,Wt=>{let Ee=Gn(Wt);C.position.lerpVectors(U,et.p,Ee),C.quaternion.slerpQuaternions(H,et.q,Ee),ar(C)});let te=!1;Ne.tap(),await Ce(330,Wt=>{let Ee=Math.sin(Wt*Math.PI*4)*(1-Wt)*.075;C.quaternion.copy(et.q).premultiply(vt.setFromAxisAngle(tt,Ee)),ar(C),Wt>.2&&!te&&(te=!0,Bf(!0))});let pt=C.position.clone();await Ce(300,Wt=>{let Ee=Gn(Wt);C.position.lerpVectors(pt,uo.p,Ee),C.quaternion.slerpQuaternions(et.q,uo.q,Ee),ar(C)}),ut=!1,De()}let Ei=new le(new gn(1.5,1.1).rotateX(-Math.PI/2),new Pi({map:Mn(M2(),{up:!1}),transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Ei.renderOrder=3,Ei.visible=!1,V.add(Ei);let dn=Math.PI/180,R0=Le(),xo=Le(),vo=(C,U,H,tt,vt,et=0)=>{let Mt=Gt.group,te=Gt.S,pt=ne.position.y+ne.userData.floor;Mt.quaternion.copy(pa(xo.set(0,0,0),R0.set(-Math.cos(C)*Math.cos(U),-Math.sin(C),-Math.cos(C)*Math.sin(U)),H).q),Gt.settle(0),Gt.tipOf(xo).applyQuaternion(Mt.quaternion);let Wt=Math.min(Math.PI/2,C+te.bend);Mt.position.set(tt-xo.x,pt+Qe*Math.max(Math.cos(Wt),.12)*(1-.7*te.crush)+.03+et-xo.y,vt-xo.z),Gt.settle(pt)},C0=(C,U)=>{let H=[],tt=Le(),vt=new on,et=Gt.group,Mt=-en/2+Gt.S.burnt+.9;ne.traverse(Wt=>{if(!Wt.isMesh||Wt.geometry.type==="CircleGeometry")return;let Ee=Wt.geometry.attributes.position;for(let pe=0;pe<Ee.count;pe++)Ee.getY(pe)>.4&&Ee.getX(pe)>.3&&Ee.getZ(pe)>-.4&&H.push(Ee.getX(pe)+ne.position.x,Ee.getY(pe)+ne.position.y,Ee.getZ(pe)+ne.position.z)});let te=(Wt,Ee)=>{vo(Wt,Ee,0,C,U),vt.copy(et.quaternion).invert();for(let pe=0;pe<H.length;pe+=3)if(tt.set(H[pe]-et.position.x,H[pe+1]-et.position.y,H[pe+2]-et.position.z).applyQuaternion(vt),tt.y>Mt&&tt.y<en/2&&tt.x*tt.x+tt.z*tt.z<Qe*Qe)return!0;return!1},pt=[80*dn,18*dn];for(let Wt=10;Wt<=26;Wt+=4){let Ee=8*dn,pe=80*dn;if(!te(pt[0]-.5*dn,Wt*dn)){pe=pt[0];for(let cn=0;cn<9;cn++){let Pe=(Ee+pe)/2;te(Pe,Wt*dn)?Ee=Pe:pe=Pe}pt=[pe,Wt*dn]}}return{el:pt[0]+.8*dn,az:pt[1]}};async function yo(C){ut=!0,J.hold=!1,J.breath=0,De("stub");let U=Gt.group,H=Gt.S,tt=U.position.clone(),vt=U.quaternion.clone(),et=fi.x-.42,Mt=fi.z-.22,te=ne.position.y+ne.userData.floor,pt=H.burnt,Wt=H.ash,Ee=Math.max(H.heat,.3),pe=37*dn,cn=1.2,Pe={burnt:pt,ash:Wt,crush:0,bend:0,short:0};Object.assign(H,{burnt:pt+.12,ash:.03,crush:1,bend:.62,short:.26});let Te=C0(et,Mt),ze=Math.max(43*dn,Te.el+11*dn);Object.assign(H,Pe),vo(60*dn,pe,cn,et,Mt,1.5);let An=U.position.clone(),vn=U.quaternion.clone();U.position.copy(tt),U.quaternion.copy(vt),await Ce(540,xe=>{let yn=Gn(xe);U.position.lerpVectors(tt,An,yn),U.quaternion.slerpQuaternions(vt,vn,yn),ar(U)});let Ds=U.position.y-An.y,Ti=!1,_o=()=>{Ti=!0,Ne.stub(Gf()),Ke.set(et,te+.1,Mt),Wt>.06&&v0(Ke,Wt),de.spill(Ke,7,te),ya(Ke,3,.34,.26),Ei.position.set(et+.04,te+.012,Mt+.02),Ei.rotation.y=-pe,Ei.visible=!0,J.lit=!1,go("inS")};await Ce(190,xe=>{let yn=xe*xe,Rn=Wn((xe-.62)/.38,0,1);H.ash=Wt+(.03-Wt)*Rn,H.crush=.35*Rn,H.bend=.16*Rn,H.short=.07*Rn,H.heat=Ee+(.95-Ee)*Rn,vo((60-4*Rn)*dn,pe,cn,et,Mt,(1.5+Ds)*(1-yn)),xe>.7&&!Ti&&_o()}),Ti||_o();let Yf=0;await Ce(1050,xe=>{let yn=Math.sin(xe*Math.PI*5)*(1-.45*xe),Rn=Math.abs(Math.cos(xe*Math.PI*5)),qn=1-(1-xe)**1.8,k0=.035*(1-Rn)*(1-xe);H.crush=.35+.65*qn,H.bend=.16+.54*qn+.07*yn,H.short=.07+.19*qn+.03*Rn*(1-xe),H.burnt=pt+.12*qn,H.heat=.95*(1-xe)**2.4*(.75+.25*Rn),J.last=.62*(1-xe)+.16,vo(56*dn+(ze-56*dn)*qn+3.2*dn*(1-Rn)*(1-xe),pe+(Te.az-pe)*qn*.6+8.5*dn*yn,cn+.62*yn,et+.1*yn*Math.sin(pe)+.07*qn,Mt-.1*yn*Math.cos(pe)+.05*qn,k0),Ei.material.opacity=.75*qn;let Kf=Math.floor(xe*5+.5);Kf>Yf&&(Yf=Kf,Ke.set(et+Tn()*.2,te+.08,Mt+Tn()*.2),de.spill(Ke,3,te),ya(Ke,1,.26,.2*(1-xe)+.05))}),H.heat=0;let Rc=pe+(Te.az-pe)*.6,O0=et+.07,B0=Mt+.05,hr=ze,Mo=.9,$f=Rc,Zf=cn,I2=c();if(await Ce(760,xe=>{let yn=Math.min(.03,Math.max(.001,xe*760/1e3-(yo.t||0)));yo.t=xe*760/1e3;for(let qn=0;qn<3;qn++)Mo-=Math.cos(hr)*15*yn/3,hr+=Mo*yn/3,hr<Te.el&&(hr=Te.el,Mo=Math.abs(Mo)>.35?-Mo*.26:0);let Rn=Wn((ze-hr)/Math.max(.01,ze-Te.el),0,1);$f=Rc+(Te.az-Rc)*Rn,Zf=cn+.22*Rn,H.bend=.7-.08*Math.min(1,xe*3),H.short=.26,J.last=.16+.26*Math.sin(Math.min(1,xe*1.4)*Math.PI*.5),vo(xe<1?hr:Te.el,xe<1?$f:Te.az,Zf,O0,B0)}),yo.t=0,await Ce(C?1900:1500,xe=>{J.last=.42*(1-xe)**1.5}),J.last=0,Nt)return;Ni(0),Ne.packGlide();let z0=[ne,U,Ei,...Nn.filter(xe=>xe.visible)].map(xe=>[xe,xe.position.x]);await Ce(620,xe=>{let yn=Gn(xe);Me=1-yn;for(let[Rn,qn]of z0)Rn.position.x=qn-11*yn;de.dx=11*yn,de.step(0,1),Gt.settle(te)}),U.visible=ne.visible=Ei.visible=!1,Ei.material.opacity=0,de.clear();for(let xe of Nn)xe.visible=!1;J.shown=!1,Ge.clear(),F="pack",oe.pitch=.42,ut=!1,De(),On()}let ti=(C,U,H="")=>pi(C,null,H,U);function P0(){let C=ti("\u6309\u4F4F\u5438",null,"primary main");C.addEventListener("pointerdown",U=>{U.preventDefault();try{C.setPointerCapture(U.pointerId)}catch{}Ls(!0)});for(let U of["pointerup","pointercancel","lostpointercapture"])C.addEventListener(U,()=>Ls(!1));return C.addEventListener("keydown",U=>{(U.key===" "||U.key==="Enter")&&!U.repeat&&Ls(!0)}),C.addEventListener("keyup",()=>Ls(!1)),C.addEventListener("contextmenu",U=>U.preventDefault()),C}let Ls=C=>{C&&(ut||!J.lit)||(J.hold=C,ke())};function Ac(){if(ut)return;if(G===0)return y0();if(G===1||B<.5)return bc(!0);if(G===2)return _0();let C=j.find(U=>!U.gone);C?kf(C):Sc()}function De(C){let U=j.filter(et=>!et.gone).length,H="primary main",tt;F==="lighter"?tt=ct.open?[ti("\u5408\u4E0A",()=>lr(!1)),ti(J.flameGo?"\u7184\u706B":"\u6253\u706B",()=>{J.flameGo?(Tc(),Ne.snuff(),De(),ke()):Ec().then(()=>De())},H)]:[ti("\u5F00\u76D6",()=>lr(!0),H)]:F==="smoke"?tt=C==="strike"?[ti("\u6253\u706B",()=>{ut||T0()},H)]:C==="light"||!J.lit?[ti(C==="stub"?"\u6390\u706D":"\u70B9\u70DF",null,H)]:[ti("\u5F39\u7070",A0),P0(),ti("\u6390\u706D",()=>{ut||yo()})]:xt?tt=[ti("\u653E\u56DE",()=>{ut||Hf()}),ti("\u70B9\u70DF",()=>{ut||E0()},H)]:tt=[B>.5&&ti("\u5408\u4E0A",()=>{ut||bc(!1)}),ti(G===0?"\u62C6\u5851\u5C01":B<.5?"\u5F00\u76D6":G===2?"\u6495\u9521\u7EB8":U?"\u6765\u4E00\u6839":"\u6362\u4E00\u5305",Ac,H),G>0&&U>0&&ti("\u6362\u4E00\u5305",()=>{ut||Sc()})],n.replaceChildren(...tt.filter(Boolean));let vt=ut&&!(F==="smoke"&&J.lit);for(let et of n.children)et.disabled=vt;s.textContent=F==="lighter"?"\u6253\u706B\u673A":F==="smoke"||xt?"\u9999\u70DF":"\u70DF\u76D2",r.textContent=G===3&&F==="pack"&&!xt?U:"",o.hidden=a.hidden=F==="smoke",o.disabled=a.disabled=l.disabled=ut,a.hidden||=!!xt;{let et=F==="lighter";o.z!==et&&(o.z=et,o.replaceChildren(Pc(et?"close":"lighter")),o.setAttribute("aria-label",et?"\u5173\u4E0A":"\u6253\u706B\u673A"))}a.hidden||=F==="lighter",l.hidden=a.hidden}o.onclick=()=>S0(F!=="lighter");let I0=Le(0,0,1),Wf=new Rl,Fi=new Map,Je=null,cr=null,qf=(C,U)=>{let H=_.getBoundingClientRect();return Wf.setFromCamera(new ot((C.clientX-H.left)/H.width*2-1,1-(C.clientY-H.top)/H.height*2),b),Wf.intersectObjects(U,!1)[0]};_.addEventListener("pointerdown",C=>{try{_.setPointerCapture(C.pointerId)}catch{}if(Fi.set(C.pointerId,C),Fi.size===2&&F!=="smoke"){let[U,H]=[...Fi.values()];Je=null,cr={d:Math.hypot(U.clientX-H.clientX,U.clientY-H.clientY),zoom:oe.zoom};return}if(Je={lx:C.clientX,ly:C.clientY,x:C.clientX,y:C.clientY,t:performance.now(),moved:0},Bt=!0,Xe.yaw=Xe.pitch=J.spin.x=J.spin.y=0,F==="smoke"){let U=Je;U.o=J.off.clone(),U.timer=setTimeout(()=>{Je===U&&U.moved<10&&Ls(!0)},170)}ke()}),_.addEventListener("pointermove",C=>{if(!Fi.has(C.pointerId))return;if(Fi.set(C.pointerId,C),cr&&Fi.size===2){let[et,Mt]=[...Fi.values()];return oe.zoom=Wn(cr.zoom*Math.hypot(et.clientX-Mt.clientX,et.clientY-Mt.clientY)/cr.d,.7,xt?5:4),ke()}if(!Je)return;let U=C.clientX-Je.lx,H=C.clientY-Je.ly,tt=performance.now(),vt=Math.max(8,tt-(Je.pt||Je.t));if(Je.moved+=Math.abs(U)+Math.abs(H),Je.lx=C.clientX,Je.ly=C.clientY,Je.pt=tt,F==="smoke"){if(J.hold||Je.moved<10||ut)return;J.offGo.set(Wn(Je.o.x+(C.clientX-Je.x)*J.cm,-3.2,4.2),Wn(Je.o.y-(C.clientY-Je.y)*J.cm,-2.2,6.5),0);return}if(xt){if(ut)return;let et=.0115/Math.sqrt(Be.zoom);Nf(U*et,H*et),J.spin.x=J.spin.x*.6+U*et/vt*.4,J.spin.y=J.spin.y*.6+H*et/vt*.4;return}oe.yaw+=U*.0095,oe.pitch+=H*.0075,Xe.yaw=Xe.yaw*.6+U*.0095/vt*.4,Xe.pitch=Xe.pitch*.6+H*.0075/vt*.4});let Xf=C=>{if(Fi.delete(C.pointerId),cr){Fi.size<2&&(cr=Je=null,Bt=!1);return}if(!Je)return;let U=Je;if(Je=null,Bt=!1,F==="smoke")return clearTimeout(U.timer),J.offGo.set(0,0,0),Ls(!1);performance.now()-(U.pt||0)>80&&(Xe.yaw=Xe.pitch=J.spin.x=J.spin.y=0),U.moved<8&&performance.now()-U.t<500&&C.type==="pointerup"&&L0(C),ke()};_.addEventListener("pointerup",Xf),_.addEventListener("pointercancel",Xf),_.addEventListener("wheel",C=>{C.preventDefault(),oe.zoom=Wn(oe.zoom*Math.exp(-C.deltaY*.0012),.7,xt?5:4),ke()},{passive:!1});function L0(C){if(ut||xt)return;if(F==="lighter"){let H=qf(C,ct.parts);return H?H.object===ct.wheel&&ct.open&&!J.flameGo?Ec().then(()=>De()):lr(!ct.open):void 0}let U=qf(C,[Kt,X,...$.visible?j.filter(H=>!H.gone):[]]);if(U){if(G<3||B<.5)return Ac();j.includes(U.object)?kf(U.object):bc(!1)}}function D0(){let C=Pe=>Te=>{x[Pe]=Te,or(),On()},U=(Pe,Te)=>Jf(Te,()=>x[Pe],C(Pe)),H=Pe=>{oe.yaw=Pe-.2,oe.pitch=0,Xe.yaw=Xe.pitch=0,ke()},tt=Ie("div","chips");for(let[Pe,Te]of zl){let ze=pi(Te,null,"chip"+(x.film===Pe?" on":""),()=>{x.film=Pe;for(let vn of tt.children)vn.classList.toggle("on",vn===ze);et(),qt.uFilm.value=zl.findIndex(vn=>vn[0]===Pe);let An=oe.yaw;t||Ce(900,vn=>{oe.yaw=An+Math.sin(vn*Math.PI*2)*.3*(1-vn)},()=>{oe.yaw=An}),ke(),On()});tt.append(ze)}let vt=Object.assign(Ie("input","range no-drag"),{type:"range",min:0,max:1,step:.01,value:x.amt});vt.setAttribute("aria-label","\u8986\u819C\u5F3A\u5EA6");let et=()=>vt.hidden=x.film==="matte"||x.film==="gloss";et(),vt.oninput=()=>{x.amt=+vt.value,qt.uAmt.value=x.amt*1.5,ke(),On()};let Mt=Ie("div","cols");for(let[Pe,Te]of f.COLORS){let ze=Ie("button",x.base===Pe?"on":"");ze.type="button",ze.style.background=Pe,ze.setAttribute("aria-label",Te),ze.onclick=()=>{x.base=Pe;for(let An of Mt.children)An.classList.toggle("on",An===ze);Di(),or(),On()},Mt.append(ze)}let te=(Pe,Te,ze,An)=>{let vn=pi("\u6362\u4E00\u53E5",null,"sm",Ti=>{Ti.preventDefault(),x[ze]=(x[ze]+1)%5,Di(),H(An),On()}),Ds=Ic(Pe,()=>x[Te],Ti=>{x[Te]=Ti,vn.hidden=!Ti,Di(),H(An),On()});return vn.hidden=!x[Te],Ds.insertBefore(vn,Ds.lastChild),Ds},pt=Object.assign(Ie("input","range no-drag"),{type:"range",min:0,max:100,step:1,value:Ef(),disabled:!Tf()});pt.setAttribute("aria-label","\u97F3\u6548\u97F3\u91CF");let Wt=Ie("span",null,pt.value+"%"),Ee=Ie("label","set-row volume");Ee.append(Ie("span",null,"\u97F3\u91CF"),pt,Wt),pt.oninput=()=>{zm(pt.valueAsNumber),Wt.textContent=pt.value+"%"},pt.onchange=()=>{Ef()&&Ne.zipStop(6)};let pe=Ic("\u97F3\u6548",Tf,Pe=>{qm(Pe),pt.disabled=!Pe}),cn=[rs("\u8986\u819C",[ur(tt,vt)]),rs("\u76D2\u8272",[ur(Mt)]),rs("\u8B66\u793A\u6587",[te("\u6B63\u9762","warnF","nf",0),te("\u80CC\u9762","warnB","nb",Math.PI)]),rs("\u70DF\u5634",[ur(U("tip",[["theme","\u4E3B\u9898"],["cork","\u8F6F\u6728"],["white","\u767D"],["black","\u9ED1"]]))]),rs("\u9521\u7EB8",[ur(U("liner",[["silver","\u94F6"],["gold","\u91D1"]]))]),rs("\u62C6\u5C01\u5E26",[ur(U("tape",[["silver","\u94F6"],["gold","\u91D1"],["red","\u7EA2"]]))]),rs(null,[pe,Ee])];jf((Pe,Te)=>{Pe.append(...cn),requestAnimationFrame(()=>{T.b=Te.offsetHeight+8,ke()})},()=>_c())}a.onclick=()=>{ut||D0()},await Di();let U0=Math.min(20,m().gone||0);if(G===3)for(let C of j.slice(0,U0))C.gone=!0,C.visible=!1;_a(G),W=B=0,$.visible=E.visible=!1,_c(),an.h=0;{let C=vc();Object.assign(an,C)}Is(),_.classList.add("on"),setTimeout(()=>!Nt&&document.documentElement.classList.add("live"),1200),requestAnimationFrame(()=>requestAnimationFrame(()=>is().then(()=>{G>=2&&!B&&!ut&&(zf(!0),oe.pitch=.42,De(),ke())}))),_.addEventListener("webglcontextlost",C=>{C.preventDefault(),Nt=!0,document.documentElement.classList.remove("live"),i.lost()});let N0=()=>{Ls(!1),document.hidden?(go("inS","outS"),J.flameGo&&F==="lighter"&&(Tc(),De())):ke()};document.addEventListener("visibilitychange",N0),addEventListener("pageshow",ke);function F0(){if(p()&&x.film===f.LOOK.film)return null;let C=[{...Be},{...an},Tt.rotation.x,$.visible,E.visible,N.position.y];Object.assign(Be,{yaw:0,pitch:.02,zoom:1}),Tt.rotation.x=0,$.visible=E.visible=!1,Object.assign(an,{h:Ct*1.24,w:7.2,x:0,y:0}),Is(!1);let U=[[-It/2,Ct/2],[It/2,-Ct/2]].map(([tt,vt])=>{let et=Le(tt,vt,jt/2).applyMatrix4(N.matrixWorld).project(b);return[(et.x+1)/2*_.width,(1-et.y)/2*_.height]}),H=document.createElement("canvas");return H.width=Math.round(U[1][0]-U[0][0]),H.height=Math.round(U[1][1]-U[0][1]),H.getContext("2d").drawImage(_,U[0][0],U[0][1],H.width,H.height,0,0,H.width,H.height),Object.assign(Be,C[0]),Object.assign(an,C[1]),Tt.rotation.x=C[2],$.visible=C[3],E.visible=C[4],Is(),H.toDataURL("image/webp",.92)}return{change:va,look:F0,get theme(){return f.id},cfg:x,view:Be,goal:oe,cg:J,live:Gt,renderer:v,scene:R,set:K,cam:b,haze:Ge,runs:Qn,rest:is,draw:Is,wake:ke,setStage:_a,next:Ac,fresh:Sc,get zip(){return ct},get mode(){return F},get stage(){return G},get acting(){return ut},get ready(){return jn},get held(){return xt}}}var If=new Map,mc=i=>(If.has(i)||If.set(i,ji(ro(i)).then(t=>URL.createObjectURL(t))),If.get(i)),u0=i=>new Promise(t=>setTimeout(t,i)),b2=12.6/17,pc={w:.3207,h:.6911,y:.2172},w2=[5.8/5.5,9.1/8.8],Lf=()=>Promise.all(["shelf","shade",...Object.keys(Si).map(i=>"pack-"+i)].map(mc)),ma=null;addEventListener("popstate",()=>ma?.());async function f0(i){if(ma)return;let t=!0;ma=()=>{},await Lf();let e=Object.keys(Si),n=Ie("div","shelf"),s=Ie("div","wall"),r=Ie("div","wood"),o=pi(null,"close","icon glass"),a=Math.min(innerWidth,560),l=Math.round(a*b2),c=Math.ceil(e.length/2),h=Math.max(Math.round(l*.32),Math.round((innerHeight-c*l)*.46)),d={};o.setAttribute("aria-label","\u5173\u4E0A"),n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","\u9009\u70DF\u76D2"),s.style.width=a+"px",Object.assign(r.style,{height:Math.max(innerHeight,h*2+c*l)+"px",backgroundImage:`url(${await mc("shelf")})`,backgroundSize:`${a}px ${l}px`,backgroundPositionY:h+"px"}),s.append(r);for(let[x,g]of e.entries()){let p=Ie("button","slot"),y=new Image,v=Ie("div","pack"),_=new Image,S=new Image,w=Ie("b"),A=g===i.theme&&i.look();p.type="button",p.setAttribute("aria-label",Si[g].label),y.className="shade",y.src=await mc("shade"),_.src=S.src=A||await mc("pack-"+g);for(let z of[y,_,S])z.alt="",z.draggable=!1;let R=a*pc.w,b=l*pc.h,M=A?[1,1]:w2,P=(x%2?.2478:.2522)*a,O=(pc.y+pc.h/2)*l;Object.assign(p.style,{left:x%2*50+"%",top:h+(x>>1)*l+"px",height:l+"px"}),Object.assign(v.style,{width:R*M[0]+"px",height:b*M[1]+"px",left:P-R*M[0]/2+"px",top:O-b*M[1]/2+"px"}),w.style.fontSize=R*.3+"px",v.append(_,S,w),p.append(y,v),p.onclick=()=>m(g),s.append(p),d[g]={s:p,p:v,n:w}}let u=x=>n.animate([{opacity:1-x},{opacity:x}],{duration:320,easing:"ease-in-out",fill:"forwards"}).finished,f=x=>x.key==="Escape"&&!t&&history.back();addEventListener("keydown",f),o.onclick=()=>!t&&history.back(),ma=async()=>{if(t)return void history.pushState({shelf:1},"");t=!0,removeEventListener("keydown",f),n.style.pointerEvents="none",await u(0),n.remove(),ma=null},n.append(s,o),document.body.append(n),history.pushState({shelf:1},""),await Promise.all([...n.querySelectorAll("img")].map(x=>x.decode().catch(()=>{}))),await u(1),t=!1;async function m(x){if(t)return;t=!0;let g=d[x],p=await Vl(x).catch(()=>[]);Ne.pick();try{if(p.length){let y=0,v=0,_=!0,S=()=>{v=y-v<.004?y:v+(y-v)*.16,g.p.style.setProperty("--p",v*100+"%"),g.n.textContent=Math.round(v*100)+"%",_&&requestAnimationFrame(S)};S(),g.s.classList.add("wait"),n.classList.add("pull");try{for(await Gl(p,w=>y=w);v<1;)await u0(16);await u0(160)}finally{_=!1}g.s.classList.remove("wait")}await i.change(x),t=!1,Ne.put(),history.back()}catch(y){console.error(y),g.s.classList.remove("wait"),g.p.animate([0,-7,6,-4,3,0].map(v=>({translate:v+"px 0"})),360),t=!1}finally{n.classList.remove("pull")}}}var ns=i=>document.querySelector(i),S2=ns("#top"),E2=ns("#tools"),d0="sager.pack",T2=matchMedia("(prefers-reduced-motion: reduce)").matches,Df=(i,t)=>{let e=pi(null,i,"icon");return e.setAttribute("aria-label",t),e.disabled=!0,E2.append(e),e},p0=Df("shelf","\u9009\u70DF\u76D2"),A2=Df("lighter","\u6253\u706B\u673A"),R2=Df("palette","\u5916\u89C2");p0.onclick=()=>window.sager&&f0(window.sager);var gc={calm:T2,host:ns("#stage"),bar:ns("#bar"),top:S2,title:ns("#left h1"),count:ns("#count"),lighterB:A2,setB:R2,packB:p0,load:()=>{try{return JSON.parse(localStorage.getItem(d0))}catch{return null}},save:i=>{document.documentElement.dataset.theme=i.theme;try{localStorage.setItem(d0,JSON.stringify(i))}catch{}},lost:()=>{document.hidden?document.addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload()}};if(/[?&]fps/.test(location.search)){let i=document.createElement("div");i.id="fps",document.body.append(i);let t=[];gc.beat=e=>{for(t.push(e);e-t[0]>1e3;)t.shift();t.length>2&&(i.textContent=Math.round((t.length-1)*1e3/(e-t[0]))+" fps")}}navigator.serviceWorker?.register("sw.js").catch(()=>{});async function C2(){let i=gc.load()?.theme,t=await Vl(Si[i]?i:"queen");if(!t.length)return window.sager=await Pf(gc),setTimeout(()=>Lf().catch(()=>{}),1500),of().catch(()=>{});let e=document.createElement("div"),n=o=>{s=Math.max(s,o);let a=Math.floor(s*100)+"%";e.style.setProperty("--p",s*100+"%"),e.setAttribute("aria-valuenow",parseInt(a));for(let l of e.children)l.textContent=a},s=0;e.id="load",e.setAttribute("role","progressbar"),e.setAttribute("aria-label","\u4E0B\u8F7D"),e.append(document.createElement("b"),document.createElement("i")),n(0),ns("#ui").append(e),document.body.classList.add("loading"),await Gl(t,o=>n(o*.94));let r=await Pf(gc);n(.97),await Promise.all([r.rest().then(()=>{n(.99),window.sager=r}),Promise.race([Promise.all([of(),navigator.serviceWorker?.ready]).catch(()=>{}),new Promise(o=>setTimeout(o,4e3))])]),n(1),await new Promise(o=>setTimeout(o,260)),document.body.classList.remove("loading"),e.classList.add("off"),setTimeout(()=>e.remove(),500)}C2().catch(i=>{console.error(i),ns("#load")?.remove(),document.body.classList.remove("loading"),ns("#bar").replaceChildren(pi("\u91CD\u8BD5",null,"primary main",()=>location.reload()))});
