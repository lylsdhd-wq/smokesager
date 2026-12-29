/* three.js (MIT) https://threejs.org */
var Uv=Object.defineProperty;var Na=(n,t)=>{for(var e in t)Uv(n,e,{get:t[e],enumerable:!0})};var Re={"assets/sheet-c.webp":["0ee08bde",518696],"assets/sheet-f.webp":["8171773d",90102],"assets/env.webp":["3b97f376",42238],"assets/cave.webp":["f76df370",36596],"assets/film-d.webp":["9006158a",85354],"assets/arch.webp":["1d7723a4",248422],"assets/bg.webp":["4c482a6e",180396],"assets/board-d.webp":["7e1ef830",182112],"assets/cig-c.webp":["14a1323a",98332],"assets/cig-f.webp":["1068d319",48682],"assets/crown-c.webp":["4e9b023a",24076],"assets/crown-d.webp":["be44c629",76006],"assets/ds/ash-c.webp":["0b283591",63464],"assets/ds/ash-d.webp":["5494fe46",158818],"assets/ds/ash-h.webp":["a795a0d3",12798],"assets/ds/band.webp":["a4d7cd34",20084],"assets/ds/bead.webp":["b9166972",31778],"assets/ds/bt.bin":["42378a68",717528],"assets/ds/cave.webp":["cf9d3409",15068],"assets/ds/cig-c.webp":["5efbb1f8",37844],"assets/ds/cig-f.webp":["2792942a",2664],"assets/ds/env-m.webp":["dce83716",26612],"assets/ds/env.webp":["d22192bb",44168],"assets/ds/face.webp":["2d4084ae",32106],"assets/ds/front.webp":["f3a9cd07",233604],"assets/ds/hang.webp":["33b83f37",131812],"assets/ds/inside-c.webp":["8539aa24",238410],"assets/ds/inside-f.webp":["c9ecfac9",8628],"assets/ds/kojima.webp":["e482d994",34260],"assets/ds/logo.webp":["8cdb71d5",28436],"assets/ds/neck.webp":["2c5d6aa4",53288],"assets/ds/sheet-c.webp":["79148873",430682],"assets/ds/sheet-f.webp":["27113154",46936],"assets/ds/small.webp":["5aa8c269",35518],"assets/ds/tape.webp":["fb2ec91a",23658],"assets/ds/void.webp":["7417045a",32494],"assets/ds/zip-c.webp":["264fd623",17122],"assets/ds/zip-d.webp":["b4c840dd",58468],"assets/env-m.webp":["96fe1196",41778],"assets/foil-d.webp":["27ca79a6",67374],"assets/foley.wav":["ce1003c3",434092],"assets/inside-c.webp":["55adb3fb",73518],"assets/inside-f.webp":["6b1cc9ad",5628],"assets/kirby/cave.webp":["c93a7573",27956],"assets/kirby/cig-c.webp":["75f4d13f",52476],"assets/kirby/cig-f.webp":["2a475b93",22144],"assets/kirby/crowd.webp":["d369be2c",130264],"assets/kirby/env-m.webp":["1ecfff7a",41488],"assets/kirby/env.webp":["c8a19389",42418],"assets/kirby/face.webp":["abddd755",34030],"assets/kirby/inside-c.webp":["e92d80c6",74590],"assets/kirby/inside-f.webp":["46b8cd90",5846],"assets/kirby/logo-c.webp":["05e44ef9",68188],"assets/kirby/logo-fx.webp":["f9055eeb",9476],"assets/kirby/logo.webp":["2b80e7ee",19556],"assets/kirby/round.woff2":["f3289481",12920],"assets/kirby/sheet-c.webp":["7a5d51df",348846],"assets/kirby/sheet-f.webp":["d4bc045d",29216],"assets/kirby/zip-c.webp":["877d2af2",58010],"assets/kirby/zip-d.webp":["98fcb116",214672],"assets/logo.webp":["f6f183f7",24312],"assets/pack-ds.webp":["8a1ebbdd",81638],"assets/pack-kirby.webp":["6fdf5c38",57822],"assets/pack-queen.webp":["e46bb191",102410],"assets/pack-ryu.webp":["c6691227",135040],"assets/pack-snake.webp":["47da5bbd",85706],"assets/queen-fx.webp":["8e21f2a9",111380],"assets/queen.webp":["09a4387d",582276],"assets/ryu/cave.webp":["96de4906",33140],"assets/ryu/cig-c.webp":["7d565af0",142158],"assets/ryu/cig-f.webp":["74801e3b",127622],"assets/ryu/env-m.webp":["dce83716",26612],"assets/ryu/env.webp":["d22192bb",44168],"assets/ryu/foot.webp":["e976644d",41680],"assets/ryu/inside-c.webp":["4bf3fc29",74458],"assets/ryu/inside-f.webp":["1f393299",5720],"assets/ryu/kick.webp":["7e69d109",29114],"assets/ryu/line.webp":["a275c0d1",179278],"assets/ryu/logo.webp":["2fcc21ff",24710],"assets/ryu/pin-c.webp":["0f1f4117",45794],"assets/ryu/pin-d.webp":["8b473345",124474],"assets/ryu/sheet-c.webp":["f806e7d4",441132],"assets/ryu/sheet-f.webp":["dc981cc8",12398],"assets/ryu/wrap.webp":["cb939293",407190],"assets/ryu/zip-c.webp":["fe10c472",151764],"assets/ryu/zip-d.webp":["f0e78965",396954],"assets/ryu/zip-h.webp":["c1371de6",50612],"assets/shade.webp":["b9f1ba2b",32512],"assets/shelf.webp":["99c5fce7",23886],"assets/sign.webp":["a3ef3b89",33298],"assets/snake/camo.webp":["e8055603",28992],"assets/snake/cave.webp":["e985fd8e",33436],"assets/snake/cig-c.webp":["22786d41",144060],"assets/snake/cig-f.webp":["4cc076b8",16856],"assets/snake/duo.webp":["229340d5",229568],"assets/snake/env-m.webp":["d41d71ff",38986],"assets/snake/env.webp":["a39333f1",39350],"assets/snake/face.webp":["483f6cf9",239060],"assets/snake/inside-c.webp":["9f83aa00",71888],"assets/snake/inside-f.webp":["5e6ba10e",6194],"assets/snake/logo-c.webp":["0c35a5e7",102300],"assets/snake/logo.webp":["a54d6c4a",25216],"assets/snake/sheet-c.webp":["227e391b",518902],"assets/snake/sheet-f.webp":["f4b8ea2f",38418],"assets/snake/slab.woff2":["483ed317",11356],"assets/snake/strokes.webp":["b1d55f3b",23852],"assets/snake/three.webp":["bcd77e7f",2192],"assets/snake/zip-c.webp":["01afb6e6",64092],"assets/snake/zip-d.webp":["7cc15572",237766],"assets/steel-d.webp":["e2309ffa",87232],"assets/zip-c.webp":["ad1fa5c6",239994],"assets/zip-d.webp":["248add51",789108],"fonts/code.woff2":["f7ef3d51",7828],"fonts/gothic.woff2":["ccaed14b",98672],"fonts/num.woff2":["d855ed6d",5760],"fonts/title.woff2":["3ca4c58a",23588],"app.css":["f7cc5555",22636]};var We=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},Fv={shelf:[11.98,11.98,24,'<path d="M4 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm10 0a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1zM4 15a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm10 0a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/>'],lighter:[11.95,12,24.49,'<path d="M12 10.941c2.333-3.308.167-7.823-1-8.941c0 3.395-2.235 5.299-3.667 6.706C5.903 10.114 5 12 5 14.294C5 17.998 8.134 21 12 21s7-3.002 7-6.706c0-1.712-1.232-4.403-2.333-5.588c-2.084 3.353-3.257 3.353-4.667 2.235"/>'],look:[11.85,12.1,25.81,'<path d="M3 21v-4a4 4 0 1 1 4 4z"/><path d="M21 3A16 16 0 0 0 8.2 13.2M21 3a16 16 0 0 1-10.2 12.8"/><path d="M10.6 9a9 9 0 0 1 4.4 4.4"/>'],back:[11.5,12,20.51,'<path d="M5 12h14M5 12l6 6m-6-6l6-6"/>'],ash:[12.2,12.55,24.49,'<path d="M8 13V4.5a1.5 1.5 0 0 1 3 0V12m0-.5v-2a1.5 1.5 0 1 1 3 0V12m0-1.5a1.5 1.5 0 0 1 3 0V12"/><path d="M17 11.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.7L7 19q-.468-.718-3.286-5.728a1.5 1.5 0 0 1 .536-2.022a1.87 1.87 0 0 1 2.28.28L8 13"/>'],off:[12,12,21.82,'<path d="M18 6L6 18M6 6l12 12"/>'],swap:[12.2,11.8,24,'<path d="M19.933 13.041a8 8 0 1 1-9.925-8.788c3.899-1 7.935 1.007 9.425 4.747"/><path d="M20 4v5h-5"/>'],sound:[10.4,12,22.86,'<path d="M15 8a5 5 0 0 1 0 8m-9-1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2l3.5-4.5A.8.8 0 0 1 11 5v14a.8.8 0 0 1-1.5.5z"/>'],mute:[10.4,12,22.86,'<path d="M6 15H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2l3.5-4.5A.8.8 0 0 1 11 5v14a.8.8 0 0 1-1.5.5zm10-5l4 4m0-4l-4 4"/>']},Ov=n=>{let[t,e,i,s]=Fv[n],r=document.createElement("template");return r.innerHTML=`<svg class="ic ic-${n}" viewBox="${t-i/2} ${e-i/2} ${i} ${i}" overflow="visible" fill="none" stroke="currentColor" stroke-width="${i*.068}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,r.content.firstChild};function Go(n,t,e){if(n.setAttribute("aria-label",e),n.face===t)return;let i=n.querySelector(".ic:not(.out)"),s=Ov(t);i&&(i.classList.add("out"),setTimeout(()=>i.remove(),220),n.face&&s.classList.add("in")),n.face=t,n.append(s)}function ji(n,t,e,i){let s=We("button","key "+n);return s.type="button",t&&Go(s,t,e),i&&s.addEventListener("click",i),s}document.addEventListener("pointerdown",n=>{let t=n.target.closest?.("button");if(!t||t.disabled)return;t.classList.add("is-pressed"),navigator.vibrate?.(6);let e=performance.now(),i=()=>{setTimeout(()=>t.classList.remove("is-pressed"),Math.max(0,120-(performance.now()-e))),removeEventListener("pointerup",i),removeEventListener("pointercancel",i)};addEventListener("pointerup",i),addEventListener("pointercancel",i)});var Ir=(n,...t)=>{let e=We("div","row");return e.append(We("span","name",n),...t),e},up=(n,t)=>(e,i,s)=>{let r=We("div",n),a=()=>e.forEach(([o],l)=>{let c=o===i();r.children[l].classList.toggle("on",c),r.children[l].setAttribute("aria-pressed",String(c))});for(let[o,l,c]of e){let u=t(l,c||o);u.type="button",u.onclick=()=>(s(o),a()),r.append(u)}return a(),r},hp=up("words",n=>We("button",null,n)),Fa=up("dots",(n,t)=>{let e=We("button");return e.setAttribute("aria-label",n),e.style.setProperty("--c",t),e}),mu=(n,t,e,i)=>{let s=Object.assign(We("input","range no-drag"),{type:"range",min:0,max:t,step:t/100,value:e}),r=()=>s.style.setProperty("--v",s.value/t*100+"%");return s.setAttribute("aria-label",n),s.put=a=>{s.value=a,r()},s.oninput=()=>{r(),i(+s.value)},r(),s},Vo=null;function fp(n,t){if(Vo)return;let e=We("div","sheet-wrap"),i=We("div","sheet"),s=We("div","sheet-head"),r=We("button","grab"),a=We("div","sheet-body");i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),r.type="button",r.setAttribute("aria-label","\u6536\u8D77");let o=()=>history.back();r.onclick=o,s.append(r),i.append(s,a),e.append(i),n(a,i),document.body.append(e),history.pushState({sheet:1},""),document.body.classList.add("sheeted"),Vo=()=>{Vo=null,document.body.classList.remove("sheeted"),e.classList.remove("on"),e.style.pointerEvents="none",t?.(),setTimeout(()=>e.remove(),440)},e.addEventListener("click",d=>d.target===e&&o()),i.addEventListener("keydown",d=>d.key==="Escape"&&o()),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("on")));let l=0,c=0,u=0,f=!1,h=!1;i.addEventListener("touchstart",d=>{h=d.touches.length>1||!!d.target.closest(".no-drag")||!s.contains(d.target)&&a.scrollTop>0,l=d.touches[0].clientY,c=performance.now(),u=0,f=!1},{passive:!0}),i.addEventListener("touchmove",d=>{h||(u=d.touches[0].clientY-l,!f&&u>6&&(f=!0,i.style.transition="none"),f&&(d.cancelable&&d.preventDefault(),i.style.transform=`translate3d(0, ${Math.max(0,u)}px, 0)`))},{passive:!1}),i.addEventListener("touchend",()=>{f&&(i.style.transition=i.style.transform="",(u>90||u/(performance.now()-c)>.6)&&o())})}addEventListener("popstate",()=>Vo?.());var Bv=0,dp=1,zv=2;var C0=1,kv=2,ss=3,Ds=0,si=1,Oe=2,Gi=0,$r=1,El=2,pp=3,mp=4,ds=5,rr=100,Hv=101,Vv=102,Gv=103,Wv=104,qv=200,ps=201,Xv=202,Yv=203,ju=204,Ci=205,Zv=206,$v=207,Kv=208,Jv=209,jv=210,Qv=211,tx=212,ex=213,nx=214,Qu=0,th=1,eh=2,Qr=3,nh=4,ih=5,sh=6,rh=7,P0=0,ix=1,sx=2,Ls=0,rx=1,ax=2,ox=3,lx=4,cx=5,ux=6,hx=7;var I0=300,ta=301,ea=302,ja=303,ah=304,Ql=306,wi=1e3,lr=1001,Qa=1002,$n=1003,fx=1004;var Wo=1005;var sn=1006,gu=1007;var Ri=1008;var ri=1009,L0=1010,D0=1011,to=1012,bf=1013,cr=1014,Vi=1015,ms=1016,wf=1017,Sf=1018,na=1020,U0=35902,N0=1021,F0=1022,Zn=1023,O0=1024,B0=1025,Kr=1026,ia=1027,Ef=1028,Tf=1029,z0=1030,Af=1031;var Rf=1033,_l=33776,Ml=33777,bl=33778,wl=33779,oh=35840,lh=35841,ch=35842,uh=35843,hh=36196,fh=37492,dh=37496,ph=37808,mh=37809,gh=37810,vh=37811,xh=37812,yh=37813,_h=37814,Mh=37815,bh=37816,wh=37817,Sh=37818,Eh=37819,Th=37820,Ah=37821,Sl=36492,Rh=36494,Ch=36495,k0=36283,Ph=36284,Ih=36285,Lh=36286;var Tl=2300,Dh=2301,vu=2302,gp=2400,vp=2401,xp=2402;var dx=3200,px=3201;var H0=0,mx=1,Is="",Yn="srgb",fa="srgb-linear",tc="linear",ke="srgb";var Lr=7680;var yp=519,gx=512,vx=513,xx=514,V0=515,yx=516,_x=517,Mx=518,bx=519,_p=35044,da=35048;var Mp="300 es",as=2e3,Al=2001,Us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xu=Math.PI/180,Uh=180/Math.PI;function pa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function Sn(n,t,e){return Math.max(t,Math.min(e,n))}function wx(n,t){return(n%t+t)%t}function yu(n,t,e){return(1-e)*n+e*t}function Oa(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ii(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var at=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],x=s[0],p=s[3],g=s[6],_=s[1],v=s[4],y=s[7],S=s[2],M=s[5],E=s[8];return r[0]=a*x+o*_+l*S,r[3]=a*p+o*v+l*M,r[6]=a*g+o*y+l*E,r[1]=c*x+u*_+f*S,r[4]=c*p+u*v+f*M,r[7]=c*g+u*y+f*E,r[2]=h*x+d*_+m*S,r[5]=h*p+d*v+m*M,r[8]=h*g+d*y+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*f+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_u.makeScale(t,e)),this}rotate(t){return this.premultiply(_u.makeRotation(-t)),this}translate(t,e){return this.premultiply(_u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_u=new pe;function G0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Rl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sx(){let n=Rl("canvas");return n.style.display="block",n}var bp={};function Xa(n){n in bp||(bp[n]=!0,console.warn(n))}function Ex(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Tx(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ax(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Le={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ke&&(n.r=os(n.r),n.g=os(n.g),n.b=os(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ke&&(n.r=Jr(n.r),n.g=Jr(n.g),n.b=Jr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Is?tc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wp=[.64,.33,.3,.6,.15,.06],Sp=[.2126,.7152,.0722],Ep=[.3127,.329],Tp=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ap=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Le.define({[fa]:{primaries:wp,whitePoint:Ep,transfer:tc,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:Sp,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:wp,whitePoint:Ep,transfer:ke,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:Sp,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}});var Dr,Nh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Dr===void 0&&(Dr=Rl("canvas")),Dr.width=t.width,Dr.height=t.height;let i=Dr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Dr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(os(e[i]/255)*255):e[i]=os(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rx=0,Cl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=pa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mu(s[a].image)):r.push(Mu(s[a]))}else r=Mu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cx=0,Cn=class n extends Us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=lr,s=lr,r=sn,a=Ri,o=Zn,l=ri,c=n.DEFAULT_ANISOTROPY,u=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=pa(),this.name="",this.source=new Cl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==I0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case lr:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case lr:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=I0;Cn.DEFAULT_ANISOTROPY=1;var me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,S=(g+1)/2,M=(u+h)/4,E=(f+x)/4,R=(m+p)/4;return v>y&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=E/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=R/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=E/r,s=R/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fh=class extends Us{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Cl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Fh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pl=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oh=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=h,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==h||c!==d||u!==m){let p=1-o,g=l*h+c*d+u*m+f*x,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let S=Math.sqrt(v),M=Math.atan2(S,g*_);p=Math.sin(p*M)/S,o=Math.sin(o*M)/S}let y=o*_;if(l=l*p+h*y,c=c*p+d*y,u=u*p+m*y,f=f*p+x*y,p===1-o){let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-c*h,t[e+1]=l*m+u*h+c*f-o*d,t[e+2]=c*m+u*d+o*h-l*f,t[e+3]=u*m-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Sn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bu.copy(this).projectOnVector(t),this.sub(bu)}reflect(t){return this.sub(bu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new U,Rp=new dn,ls=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ba),Xo.subVectors(this.max,Ba),Ur.subVectors(t.a,Ba),Nr.subVectors(t.b,Ba),Fr.subVectors(t.c,Ba),Es.subVectors(Nr,Ur),Ts.subVectors(Fr,Nr),js.subVectors(Ur,Fr);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-js.z,js.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,js.z,0,-js.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-js.y,js.x,0];return!wu(e,Ur,Nr,Fr,Xo)||(e=[1,0,0,0,1,0,0,0,1],!wu(e,Ur,Nr,Fr,Xo))?!1:(Yo.crossVectors(Es,Ts),e=[Yo.x,Yo.y,Yo.z],wu(e,Ur,Nr,Fr,Xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qi=[new U,new U,new U,new U,new U,new U,new U,new U],Ei=new U,qo=new ls,Ur=new U,Nr=new U,Fr=new U,Es=new U,Ts=new U,js=new U,Ba=new U,Xo=new U,Yo=new U,Qs=new U;function wu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qs.fromArray(n,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),u=i.dot(Qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Px=new ls,za=new U,Su=new U,cs=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Px.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;za.subVectors(t,this.center);let e=za.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(za.copy(t.center).add(Su)),this.expandByPoint(za.copy(t.center).sub(Su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ts=new U,Eu=new U,Zo=new U,As=new U,Tu=new U,$o=new U,Au=new U,sa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Eu.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),As.copy(this.origin).sub(Eu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zo),o=As.dot(this.direction),l=-As.dot(Zo),c=As.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Eu).addScaledVector(Zo,h),d}intersectSphere(t,e){ts.subVectors(t.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,i,s,r){Tu.subVectors(e,t),$o.subVectors(i,t),Au.crossVectors(Tu,$o);let a=this.direction.dot(Au),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;As.subVectors(this.origin,t);let l=o*this.direction.dot($o.crossVectors(As,$o));if(l<0)return null;let c=o*this.direction.dot(Tu.cross(As));if(c<0||l+c>a)return null;let u=-o*As.dot(Au);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class n{constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,m,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,x,p)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,m=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,m=c*u,x=c*f;e[0]=h+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,m=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,m=o*u,x=o*f;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+m,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ix,t,Lx)}lookAt(t,e,i){let s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Rs.crossVectors(i,fi),Rs.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Rs.crossVectors(i,fi)),Rs.normalize(),Ko.crossVectors(fi,Rs),s[0]=Rs.x,s[4]=Ko.x,s[8]=fi.x,s[1]=Rs.y,s[5]=Ko.y,s[9]=fi.y,s[2]=Rs.z,s[6]=Ko.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],_=i[3],v=i[7],y=i[11],S=i[15],M=s[0],E=s[4],R=s[8],b=s[12],w=s[1],I=s[5],F=s[9],N=s[13],z=s[2],q=s[6],G=s[10],et=s[14],X=s[3],O=s[7],Y=s[11],K=s[15];return r[0]=a*M+o*w+l*z+c*X,r[4]=a*E+o*I+l*q+c*O,r[8]=a*R+o*F+l*G+c*Y,r[12]=a*b+o*N+l*et+c*K,r[1]=u*M+f*w+h*z+d*X,r[5]=u*E+f*I+h*q+d*O,r[9]=u*R+f*F+h*G+d*Y,r[13]=u*b+f*N+h*et+d*K,r[2]=m*M+x*w+p*z+g*X,r[6]=m*E+x*I+p*q+g*O,r[10]=m*R+x*F+p*G+g*Y,r[14]=m*b+x*N+p*et+g*K,r[3]=_*M+v*w+y*z+S*X,r[7]=_*E+v*I+y*q+S*O,r[11]=_*R+v*F+y*G+S*Y,r[15]=_*b+v*N+y*et+S*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*l*f-s*c*f-r*o*h+i*c*h+s*o*d-i*l*d)+x*(+e*l*d-e*c*h+r*a*h-s*a*d+s*c*u-r*l*u)+p*(+e*c*f-e*o*d-r*a*f+i*a*d+r*o*u-i*c*u)+g*(-s*o*u-e*l*f+e*o*h+s*a*f-i*a*h+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=f*p*c-x*h*c+x*l*d-o*p*d-f*l*g+o*h*g,v=m*h*c-u*p*c-m*l*d+a*p*d+u*l*g-a*h*g,y=u*x*c-m*f*c+m*o*d-a*x*d-u*o*g+a*f*g,S=m*f*l-u*x*l-m*o*h+a*x*h+u*o*p-a*f*p,M=e*_+i*v+s*y+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=_*E,t[1]=(x*h*r-f*p*r-x*s*d+i*p*d+f*s*g-i*h*g)*E,t[2]=(o*p*r-x*l*r+x*s*c-i*p*c-o*s*g+i*l*g)*E,t[3]=(f*l*r-o*h*r-f*s*c+i*h*c+o*s*d-i*l*d)*E,t[4]=v*E,t[5]=(u*p*r-m*h*r+m*s*d-e*p*d-u*s*g+e*h*g)*E,t[6]=(m*l*r-a*p*r-m*s*c+e*p*c+a*s*g-e*l*g)*E,t[7]=(a*h*r-u*l*r+u*s*c-e*h*c-a*s*d+e*l*d)*E,t[8]=y*E,t[9]=(m*f*r-u*x*r-m*i*d+e*x*d+u*i*g-e*f*g)*E,t[10]=(a*x*r-m*o*r+m*i*c-e*x*c-a*i*g+e*o*g)*E,t[11]=(u*o*r-a*f*r-u*i*c+e*f*c+a*i*d-e*o*d)*E,t[12]=S*E,t[13]=(u*x*s-m*f*s+m*i*h-e*x*h-u*i*p+e*f*p)*E,t[14]=(m*o*s-a*x*s-m*i*l+e*x*l+a*i*p-e*o*p)*E,t[15]=(a*f*s-u*o*s+u*i*l-e*f*l-a*i*h+e*o*h)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,x=a*u,p=a*f,g=o*f,_=l*c,v=l*u,y=l*f,S=i.x,M=i.y,E=i.z;return s[0]=(1-(x+g))*S,s[1]=(d+y)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(h+g))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(m+v)*E,s[9]=(p-_)*E,s[10]=(1-(h+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),o=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ti.copy(this);let c=1/r,u=1/a,f=1/o;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=f,Ti.elements[9]*=f,Ti.elements[10]*=f,e.setFromRotationMatrix(Ti),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=as){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s),d,m;if(o===as)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Al)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=as){let l=this.elements,c=1/(e-t),u=1/(i-s),f=1/(a-r),h=(e+t)*c,d=(i+s)*u,m,x;if(o===as)m=(a+r)*f,x=-2*f;else if(o===Al)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Or=new U,Ti=new ye,Ix=new U(0,0,0),Lx=new U(1,1,1),Rs=new U,Ko=new U,fi=new U,Cp=new ye,Pp=new dn,kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Sn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pp.setFromEuler(this),this.setFromQuaternion(Pp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dx=0,Ip=new U,Br=new dn,es=new ye,Jo=new U,ka=new U,Ux=new U,Nx=new dn,Lp=new U(1,0,0),Dp=new U(0,1,0),Up=new U(0,0,1),Np={type:"added"},Fx={type:"removed"},zr={type:"childadded",child:null},Ru={type:"childremoved",child:null},ai=class n extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new kn,i=new dn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new pe}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Lp,t)}rotateY(t){return this.rotateOnAxis(Dp,t)}rotateZ(t){return this.rotateOnAxis(Up,t)}translateOnAxis(t,e){return Ip.copy(t).applyQuaternion(this.quaternion),this.position.add(Ip.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lp,t)}translateY(t){return this.translateOnAxis(Dp,t)}translateZ(t){return this.translateOnAxis(Up,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jo.copy(t):Jo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(ka,Jo,this.up):es.lookAt(Jo,ka,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(es),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Np),zr.child=t,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fx),Ru.child=t,this.dispatchEvent(Ru),Ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Np),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,Ux),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Nx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ai.DEFAULT_UP=new U(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new U,ns=new U,Cu=new U,is=new U,kr=new U,Hr=new U,Fp=new U,Pu=new U,Iu=new U,Lu=new U,Du=new me,Uu=new me,Nu=new me,ar=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ai.subVectors(s,e),ns.subVectors(i,e),Cu.subVectors(t,e);let a=Ai.dot(Ai),o=Ai.dot(ns),l=Ai.dot(Cu),c=ns.dot(ns),u=ns.dot(Cu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Du.setScalar(0),Uu.setScalar(0),Nu.setScalar(0),Du.fromBufferAttribute(t,e),Uu.fromBufferAttribute(t,i),Nu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Du,r.x),a.addScaledVector(Uu,r.y),a.addScaledVector(Nu,r.z),a}static isFrontFacing(t,e,i,s){return Ai.subVectors(i,e),ns.subVectors(t,e),Ai.cross(ns).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ai.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;kr.subVectors(s,i),Hr.subVectors(r,i),Pu.subVectors(t,i);let l=kr.dot(Pu),c=Hr.dot(Pu);if(l<=0&&c<=0)return e.copy(i);Iu.subVectors(t,s);let u=kr.dot(Iu),f=Hr.dot(Iu);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(kr,a);Lu.subVectors(t,r);let d=kr.dot(Lu),m=Hr.dot(Lu);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Hr,o);let p=u*m-d*f;if(p<=0&&f-u>=0&&d-m>=0)return Fp.subVectors(r,s),o=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(Fp,o);let g=1/(p+x+h);return a=x*g,o=h*g,e.copy(i).addScaledVector(kr,a).addScaledVector(Hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Fu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=wx(t,1),e=Sn(e,0,1),i=Sn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Fu(a,r,t+1/3),this.g=Fu(a,r,t),this.b=Fu(a,r,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,e=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let i=W0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return Le.fromWorkingColorSpace(Bn.copy(this),t),Math.round(Sn(Bn.r*255,0,255))*65536+Math.round(Sn(Bn.g*255,0,255))*256+Math.round(Sn(Bn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(Bn.copy(this),e);let i=Bn.r,s=Bn.g,r=Bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=Yn){Le.fromWorkingColorSpace(Bn.copy(this),t);let e=Bn.r,i=Bn.g,s=Bn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(jo);let i=yu(Cs.h,jo.h,e),s=yu(Cs.s,jo.s,e),r=yu(Cs.l,jo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new ae;ae.NAMES=W0;var Ox=0,us=class extends Us{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=pa(),this.name="",this.blending=$r,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ju,this.blendDst=Ci,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==Ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ju&&(i.blendSrc=this.blendSrc),this.blendDst!==Ci&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},oi=class extends us{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=P0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fn=new U,Qo=new at,$e=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_p,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Oa(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ii(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oa(e,this.array)),e}setX(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oa(e,this.array)),e}setY(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oa(e,this.array)),e}setW(t,e){return this.normalized&&(e=ii(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),i=ii(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),i=ii(i,this.array),s=ii(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ii(e,this.array),i=ii(i,this.array),s=ii(s,this.array),r=ii(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_p&&(t.usage=this.usage),t}};var Il=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ll=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yt=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},Bx=0,bi=new ye,Ou=new ai,Vr=new U,di=new ls,Ha=new ls,wn=new U,ge=class n extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?Ll:Il)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Ou.lookAt(t),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(di.min,Ha.min),di.expandByPoint(wn),wn.addVectors(di.max,Ha.max),di.expandByPoint(wn)):(di.expandByPoint(Ha.min),di.expandByPoint(Ha.max))}di.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wn.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(t,c),wn.add(Vr)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new U,l[R]=new U;let c=new U,u=new U,f=new U,h=new at,d=new at,m=new at,x=new U,p=new U;function g(R,b,w){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),h.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),u.sub(c),f.sub(c),d.sub(h),m.sub(h);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(I),p.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(I),o[R].add(x),o[b].add(x),o[w].add(x),l[R].add(p),l[b].add(p),l[w].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,b=_.length;R<b;++R){let w=_[R],I=w.start,F=w.count;for(let N=I,z=I+F;N<z;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new U,y=new U,S=new U,M=new U;function E(R){S.fromBufferAttribute(s,R),M.copy(S);let b=o[R];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(M,b);let I=y.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,b=_.length;R<b;++R){let w=_[R],I=w.start,F=w.count;for(let N=I,z=I+F;N<z;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,f=new U;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new $e(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Op=new ye,tr=new sa,tl=new cs,Bp=new U,el=new U,nl=new U,il=new U,Bu=new U,sl=new U,zp=new U,rl=new U,oe=class extends ai{constructor(t=new ge,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Bu.fromBufferAttribute(f,t),a?sl.addScaledVector(Bu,u):sl.addScaledVector(Bu.sub(e),u))}e.add(sl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(tl.containsPoint(tr.origin)===!1&&(tr.intersectSphere(tl,Bp)===null||tr.origin.distanceToSquared(Bp)>(t.far-t.near)**2))&&(Op.copy(r).invert(),tr.copy(t.ray).applyMatrix4(Op),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let p=h[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,S=v;y<S;y+=3){let M=o.getX(y),E=o.getX(y+1),R=o.getX(y+2);s=al(this,g,t,i,c,u,f,M,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),v=o.getX(p+1),y=o.getX(p+2);s=al(this,a,t,i,c,u,f,_,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let p=h[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,S=v;y<S;y+=3){let M=y,E=y+1,R=y+2;s=al(this,g,t,i,c,u,f,M,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,v=p+1,y=p+2;s=al(this,a,t,i,c,u,f,_,v,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function zx(n,t,e,i,s,r,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ds,o),l===null)return null;rl.copy(o),rl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(rl);return c<e.near||c>e.far?null:{distance:c,point:rl.clone(),object:n}}function al(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,el),n.getVertexPosition(l,nl),n.getVertexPosition(c,il);let u=zx(n,t,e,i,el,nl,il,zp);if(u){let f=new U;ar.getBarycoord(zp,el,nl,il,f),s&&(u.uv=ar.getInterpolatedAttribute(s,o,l,c,f,new at)),r&&(u.uv1=ar.getInterpolatedAttribute(r,o,l,c,f,new at)),a&&(u.normal=ar.getInterpolatedAttribute(a,o,l,c,f,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};ar.getNormal(el,nl,il,h.normal),u.face=h,u.barycoord=f}return u}var no=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(f,2));function m(x,p,g,_,v,y,S,M,E,R,b){let w=y/E,I=S/R,F=y/2,N=S/2,z=M/2,q=E+1,G=R+1,et=0,X=0,O=new U;for(let Y=0;Y<G;Y++){let K=Y*I-N;for(let ut=0;ut<q;ut++){let Wt=ut*w-F;O[x]=Wt*_,O[p]=K*v,O[g]=z,c.push(O.x,O.y,O.z),O[x]=0,O[p]=0,O[g]=M>0?1:-1,u.push(O.x,O.y,O.z),f.push(ut/E),f.push(1-Y/R),et+=1}}for(let Y=0;Y<R;Y++)for(let K=0;K<E;K++){let ut=h+K+q*Y,Wt=h+K+q*(Y+1),$=h+(K+1)+q*(Y+1),ot=h+(K+1)+q*Y;l.push(ut,Wt,ot),l.push(Wt,$,ot),X+=6}o.addGroup(d,X,b),d+=X,h+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ra(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Xn(n){let t={};for(let e=0;e<n.length;e++){let i=ra(n[e]);for(let s in i)t[s]=i[s]}return t}function kx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function q0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Hx={clone:ra,merge:Xn},Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends us{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=Gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ra(t.uniforms),this.uniformsGroups=kx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Dl=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=as}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ps=new U,kp=new at,Hp=new at,zn=class extends Dl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uh*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,kp,Hp),e.subVectors(Hp,kp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gr=-90,Wr=1,Bh=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(Gr,Wr,t,e);s.layers=this.layers,this.add(s);let r=new zn(Gr,Wr,t,e);r.layers=this.layers,this.add(r);let a=new zn(Gr,Wr,t,e);a.layers=this.layers,this.add(a);let o=new zn(Gr,Wr,t,e);o.layers=this.layers,this.add(o);let l=new zn(Gr,Wr,t,e);l.layers=this.layers,this.add(l);let c=new zn(Gr,Wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===as)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Al)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ul=class extends Cn{constructor(t,e,i,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ta,super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zh=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ul(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new no(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Gi});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=sn),new Bh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},zu=new U,Wx=new U,qx=new pe,rs=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=zu.subVectors(i,e).cross(Wx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(zu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qx.getNormalMatrix(t),s=this.coplanarPoint(zu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new cs,ol=new U,io=class{constructor(t=new rs,e=new rs,i=new rs,s=new rs,r=new rs,a=new rs){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=as){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],m=s[9],x=s[10],p=s[11],g=s[12],_=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,h-c,p-d,y-g).normalize(),i[1].setComponents(l+r,h+c,p+d,y+g).normalize(),i[2].setComponents(l+a,h+u,p+m,y+_).normalize(),i[3].setComponents(l-a,h-u,p-m,y-_).normalize(),i[4].setComponents(l-o,h-f,p-x,y-v).normalize(),e===as)i[5].setComponents(l+o,h+f,p+x,y+v).normalize();else if(e===Al)i[5].setComponents(o,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ol.x=s.normal.x>0?t.max.x:t.min.x,ol.y=s.normal.y>0?t.max.y:t.min.y,ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function X0(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Xx(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rn=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let _=g*h-a;for(let v=0;v<c;v++){let y=v*f-r;m.push(y,-_,0),x.push(0,0,1),p.push(v/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let v=_+c*g,y=_+c*(g+1),S=_+1+c*(g+1),M=_+1+c*g;d.push(v,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zx=`#ifdef USE_ALPHAHASH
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
#endif`,$x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qx=`#ifdef USE_AOMAP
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
#endif`,t1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,n1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g1=`#define PI 3.141592653589793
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
} // validated`,v1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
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
}`,N1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W1=`PhysicalMaterial material;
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
#endif`,q1=`struct PhysicalMaterial {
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
}`,X1=`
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ny=`#if defined( USE_POINTS_UV )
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
#endif`,iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ry=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ay=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`#ifdef USE_MORPHTARGETS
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
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,my=`#ifdef USE_NORMALMAP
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
#endif`,gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,My=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iy=`float getShadowMask() {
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
}`,Ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Uy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,By=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yy=`uniform sampler2D t2D;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`#include <common>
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
}`,Qy=`#if DEPTH_PACKING == 3200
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
}`,t_=`#define DISTANCE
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
}`,e_=`#define DISTANCE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`uniform float scale;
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define LAMBERT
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
}`,u_=`#define MATCAP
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
}`,h_=`#define MATCAP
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
}`,f_=`#define NORMAL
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
}`,d_=`#define NORMAL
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
}`,p_=`#define PHONG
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
}`,m_=`#define PHONG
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
}`,g_=`#define STANDARD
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
}`,v_=`#define STANDARD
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
}`,x_=`#define TOON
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
}`,y_=`#define TOON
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
}`,__=`uniform float size;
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
}`,M_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,w_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,E_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Yx,alphahash_pars_fragment:Zx,alphamap_fragment:$x,alphamap_pars_fragment:Kx,alphatest_fragment:Jx,alphatest_pars_fragment:jx,aomap_fragment:Qx,aomap_pars_fragment:t1,batching_pars_vertex:e1,batching_vertex:n1,begin_vertex:i1,beginnormal_vertex:s1,bsdfs:r1,iridescence_fragment:a1,bumpmap_pars_fragment:o1,clipping_planes_fragment:l1,clipping_planes_pars_fragment:c1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:h1,color_fragment:f1,color_pars_fragment:d1,color_pars_vertex:p1,color_vertex:m1,common:g1,cube_uv_reflection_fragment:v1,defaultnormal_vertex:x1,displacementmap_pars_vertex:y1,displacementmap_vertex:_1,emissivemap_fragment:M1,emissivemap_pars_fragment:b1,colorspace_fragment:w1,colorspace_pars_fragment:S1,envmap_fragment:E1,envmap_common_pars_fragment:T1,envmap_pars_fragment:A1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:z1,envmap_vertex:C1,fog_vertex:P1,fog_pars_vertex:I1,fog_fragment:L1,fog_pars_fragment:D1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:N1,lights_lambert_fragment:F1,lights_lambert_pars_fragment:O1,lights_pars_begin:B1,lights_toon_fragment:k1,lights_toon_pars_fragment:H1,lights_phong_fragment:V1,lights_phong_pars_fragment:G1,lights_physical_fragment:W1,lights_physical_pars_fragment:q1,lights_fragment_begin:X1,lights_fragment_maps:Y1,lights_fragment_end:Z1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:J1,logdepthbuf_vertex:j1,map_fragment:Q1,map_pars_fragment:ty,map_particle_fragment:ey,map_particle_pars_fragment:ny,metalnessmap_fragment:iy,metalnessmap_pars_fragment:sy,morphinstance_vertex:ry,morphcolor_vertex:ay,morphnormal_vertex:oy,morphtarget_pars_vertex:ly,morphtarget_vertex:cy,normal_fragment_begin:uy,normal_fragment_maps:hy,normal_pars_fragment:fy,normal_pars_vertex:dy,normal_vertex:py,normalmap_pars_fragment:my,clearcoat_normal_fragment_begin:gy,clearcoat_normal_fragment_maps:vy,clearcoat_pars_fragment:xy,iridescence_pars_fragment:yy,opaque_fragment:_y,packing:My,premultiplied_alpha_fragment:by,project_vertex:wy,dithering_fragment:Sy,dithering_pars_fragment:Ey,roughnessmap_fragment:Ty,roughnessmap_pars_fragment:Ay,shadowmap_pars_fragment:Ry,shadowmap_pars_vertex:Cy,shadowmap_vertex:Py,shadowmask_pars_fragment:Iy,skinbase_vertex:Ly,skinning_pars_vertex:Dy,skinning_vertex:Uy,skinnormal_vertex:Ny,specularmap_fragment:Fy,specularmap_pars_fragment:Oy,tonemapping_fragment:By,tonemapping_pars_fragment:zy,transmission_fragment:ky,transmission_pars_fragment:Hy,uv_pars_fragment:Vy,uv_pars_vertex:Gy,uv_vertex:Wy,worldpos_vertex:qy,background_vert:Xy,background_frag:Yy,backgroundCube_vert:Zy,backgroundCube_frag:$y,cube_vert:Ky,cube_frag:Jy,depth_vert:jy,depth_frag:Qy,distanceRGBA_vert:t_,distanceRGBA_frag:e_,equirect_vert:n_,equirect_frag:i_,linedashed_vert:s_,linedashed_frag:r_,meshbasic_vert:a_,meshbasic_frag:o_,meshlambert_vert:l_,meshlambert_frag:c_,meshmatcap_vert:u_,meshmatcap_frag:h_,meshnormal_vert:f_,meshnormal_frag:d_,meshphong_vert:p_,meshphong_frag:m_,meshphysical_vert:g_,meshphysical_frag:v_,meshtoon_vert:x_,meshtoon_frag:y_,points_vert:__,points_frag:M_,shadow_vert:b_,shadow_frag:w_,sprite_vert:S_,sprite_frag:E_},Ut={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Hi={basic:{uniforms:Xn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Xn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Xn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Xn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Xn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Xn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Xn([Ut.points,Ut.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Xn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Xn([Ut.common,Ut.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Xn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Xn([Ut.sprite,Ut.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Xn([Ut.common,Ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Xn([Ut.lights,Ut.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Hi.physical={uniforms:Xn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var ll={r:0,b:0,g:0},nr=new kn,T_=new ye;function A_(n,t,e,i,s,r,a){let o=new ae(0),l=r===!0?0:1,c,u,f=null,h=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=m(_);y===null?g(o,l):y&&y.isColor&&(g(y,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Ql)?(u===void 0&&(u=new oe(new no(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ra(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),nr.copy(v.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(nr)),u.material.toneMapped=Le.getTransfer(y.colorSpace)!==ke,(f!==y||h!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new oe(new rn(2,2),new Ke({name:"BackgroundMaterial",uniforms:ra(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Le.getTransfer(y.colorSpace)!==ke,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,v){_.getRGB(ll,q0(n)),i.buffers.color.setClear(ll.r,ll.g,ll.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),l=v,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,g(o,l)},render:x,addToRenderList:p}}function R_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(w,I,F,N,z){let q=!1,G=f(N,F,I);r!==G&&(r=G,c(r.object)),q=d(w,N,F,z),q&&m(w,N,F,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(w,I,F,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function f(w,I,F){let N=F.wireframe===!0,z=i[w.id];z===void 0&&(z={},i[w.id]=z);let q=z[I.id];q===void 0&&(q={},z[I.id]=q);let G=q[N];return G===void 0&&(G=h(l()),q[N]=G),G}function h(w){let I=[],F=[],N=[];for(let z=0;z<e;z++)I[z]=0,F[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:N,object:w,attributes:{},index:null}}function d(w,I,F,N){let z=r.attributes,q=I.attributes,G=0,et=F.getAttributes();for(let X in et)if(et[X].location>=0){let Y=z[X],K=q[X];if(K===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),Y===void 0||Y.attribute!==K||K&&Y.data!==K.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function m(w,I,F,N){let z={},q=I.attributes,G=0,et=F.getAttributes();for(let X in et)if(et[X].location>=0){let Y=q[X];Y===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor));let K={};K.attribute=Y,Y&&Y.data&&(K.data=Y.data),z[X]=K,G++}r.attributes=z,r.attributesNum=G,r.index=N}function x(){let w=r.newAttributes;for(let I=0,F=w.length;I<F;I++)w[I]=0}function p(w){g(w,0)}function g(w,I){let F=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;F[w]=1,N[w]===0&&(n.enableVertexAttribArray(w),N[w]=1),z[w]!==I&&(n.vertexAttribDivisor(w,I),z[w]=I)}function _(){let w=r.newAttributes,I=r.enabledAttributes;for(let F=0,N=I.length;F<N;F++)I[F]!==w[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function v(w,I,F,N,z,q,G){G===!0?n.vertexAttribIPointer(w,I,F,z,q):n.vertexAttribPointer(w,I,F,N,z,q)}function y(w,I,F,N){x();let z=N.attributes,q=F.getAttributes(),G=I.defaultAttributeValues;for(let et in q){let X=q[et];if(X.location>=0){let O=z[et];if(O===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){let Y=O.normalized,K=O.itemSize,ut=t.get(O);if(ut===void 0)continue;let Wt=ut.buffer,$=ut.type,ot=ut.bytesPerElement,Mt=$===n.INT||$===n.UNSIGNED_INT||O.gpuType===bf;if(O.isInterleavedBufferAttribute){let k=O.data,it=k.stride,xt=O.offset;if(k.isInstancedInterleavedBuffer){for(let pt=0;pt<X.locationSize;pt++)g(X.location+pt,k.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let pt=0;pt<X.locationSize;pt++)p(X.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let pt=0;pt<X.locationSize;pt++)v(X.location+pt,K/X.locationSize,$,Y,it*ot,(xt+K/X.locationSize*pt)*ot,Mt)}else{if(O.isInstancedBufferAttribute){for(let k=0;k<X.locationSize;k++)g(X.location+k,O.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let k=0;k<X.locationSize;k++)p(X.location+k);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let k=0;k<X.locationSize;k++)v(X.location+k,K/X.locationSize,$,Y,K*ot,K/X.locationSize*k*ot,Mt)}}else if(G!==void 0){let Y=G[et];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(X.location,Y);break;case 3:n.vertexAttrib3fv(X.location,Y);break;case 4:n.vertexAttrib4fv(X.location,Y);break;default:n.vertexAttrib1fv(X.location,Y)}}}}_()}function S(){R();for(let w in i){let I=i[w];for(let F in I){let N=I[F];for(let z in N)u(N[z].object),delete N[z];delete I[F]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let I=i[w.id];for(let F in I){let N=I[F];for(let z in N)u(N[z].object),delete N[z];delete I[F]}delete i[w.id]}function E(w){for(let I in i){let F=i[I];if(F[w.id]===void 0)continue;let N=F[w.id];for(let z in N)u(N[z].object),delete N[z];delete F[w.id]}}function R(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function C_(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];e.update(d,i,1)}function l(c,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x]*h[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function P_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Zn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ri&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Vi&&!R)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:M}}function I_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new rs,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,v=_*4,y=g.clippingState||null;l.value=y,y=u(m,h,v,d);for(let S=0;S!==v;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(f[v]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function L_(n){let t=new WeakMap;function e(a,o){return o===ja?a.mapping=ta:o===ah&&(a.mapping=ea),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ja||o===ah)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new zh(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var so=class extends Dl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yr=4,Vp=[.125,.215,.35,.446,.526,.582],or=20,ku=new so,Gp=new ae,Hu=null,Vu=0,Gu=0,Wu=!1,sr=(1+Math.sqrt(5))/2,qr=1/sr,Wp=[new U(-sr,qr,0),new U(sr,qr,0),new U(-qr,0,sr),new U(qr,0,sr),new U(0,sr,-qr),new U(0,sr,qr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],aa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hu,Vu,Gu),this._renderer.xr.enabled=Wu,t.scissorTest=!1,cl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ta||t.mapping===ea?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:ms,format:Zn,colorSpace:fa,depthBuffer:!1},s=qp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D_(r)),this._blurMaterial=U_(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,ku)}_sceneToCubeUV(t,e,i,s){let o=new zn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Gp),u.toneMapping=Ls,u.autoClear=!1;let d=new oi({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1}),m=new oe(new no,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(Gp),x=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):_===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let v=this._cubeSize;cl(s,_*v,g>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ta||t.mapping===ea;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;cl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ku)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wp[(s-r-1)%Wp.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new oe(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*or-1),x=r/m,p=isFinite(r)?1+Math.floor(u*x):or;p>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${or}`);let g=[],_=0;for(let E=0;E<or;++E){let R=E/x,b=Math.exp(-R*R/2);g.push(b),E===0?_+=b:E<p&&(_+=2*b)}for(let E=0;E<g.length;E++)g[E]=g[E]/_;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=g,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=m,h.mipInt.value=v-i;let y=this._sizeLods[s],S=3*y*(s>v-Yr?s-v+Yr:0),M=4*(this._cubeSize-y);cl(e,S,M,3*y,2*y),l.setRenderTarget(e),l.render(f,ku)}};function D_(n){let t=[],e=[],i=[],s=n,r=n-Yr+1+Vp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Yr?l=Vp[a-n+Yr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,x=3,p=2,g=1,_=new Float32Array(x*m*d),v=new Float32Array(p*m*d),y=new Float32Array(g*m*d);for(let M=0;M<d;M++){let E=M%3*2/3-1,R=M>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(b,x*m*M),v.set(h,p*m*M);let w=[M,M,M,M,M,M];y.set(w,g*m*M)}let S=new ge;S.setAttribute("position",new $e(_,x)),S.setAttribute("uv",new $e(v,p)),S.setAttribute("faceIndex",new $e(y,g)),t.push(S),s>Yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qp(n,t,e){let i=new pi(n,t,e);return i.texture.mapping=Ql,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function U_(n,t,e){let i=new Float32Array(or),s=new U(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Xp(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cf(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Yp(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Cf(){return`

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
	`}function N_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ja||l===ah,u=l===ta||l===ea;if(c||u){let f=t.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new aa(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new aa(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function F_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function O_(n,t,e,i){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);for(let m in h.morphAttributes){let x=h.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)t.remove(x[p])}h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let m in h)t.update(h[m],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let x=d[m];for(let p=0,g=x.length;p<g;p++)t.update(x[p],n.ARRAY_BUFFER)}}function c(f){let h=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let S=_[v+0],M=_[v+1],E=_[v+2];h.push(S,M,M,E,E,S)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let S=v+0,M=v+1,E=v+2;h.push(S,M,M,E,E,S)}}else return;let p=new(G0(h)?Ll:Il)(h,1);p.version=x;let g=r.get(f);g&&t.remove(g),r.set(f,p)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function B_(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,h*a,m),e.update(d,i,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];e.update(p,i,1)}function f(h,d,m,x){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)c(h[g]/a,d[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,x,0,m);let g=0;for(let _=0;_<m;_++)g+=d[_]*x[_];e.update(g,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function z_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function k_(n,t,e){let i=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let b=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*f),E=new Pl(M,y,S,f);E.type=Vi,E.needsUpdate=!0;let R=v*4;for(let w=0;w<f;w++){let I=p[w],F=g[w],N=_[w],z=y*S*4*w;for(let q=0;q<I.count;q++){let G=q*R;d===!0&&(s.fromBufferAttribute(I,q),M[z+G+0]=s.x,M[z+G+1]=s.y,M[z+G+2]=s.z,M[z+G+3]=0),m===!0&&(s.fromBufferAttribute(F,q),M[z+G+4]=s.x,M[z+G+5]=s.y,M[z+G+6]=s.z,M[z+G+7]=0),x===!0&&(s.fromBufferAttribute(N,q),M[z+G+8]=s.x,M[z+G+9]=s.y,M[z+G+10]=s.z,M[z+G+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:E,size:new at(y,S)},i.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function H_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Nl=class extends Cn{constructor(t,e,i,s,r,a,o,l,c,u=Kr){if(u!==Kr&&u!==ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Kr&&(i=cr),i===void 0&&u===ia&&(i=na),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$n,this.minFilter=l!==void 0?l:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Y0=new Cn,Zp=new Nl(1,1),Z0=new Pl,$0=new Oh,K0=new Ul,$p=[],Kp=[],Jp=new Float32Array(16),jp=new Float32Array(9),Qp=new Float32Array(4);function ma(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$p[s];if(r===void 0&&(r=new Float32Array(s),$p[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ec(n,t){let e=Kp[t];e===void 0&&(e=new Int32Array(t),Kp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function V_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),vn(e,t)}}function W_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),vn(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),vn(e,t)}}function X_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,i))return;Qp.set(i),n.uniformMatrix2fv(this.addr,!1,Qp),vn(e,i)}}function Y_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,i))return;jp.set(i),n.uniformMatrix3fv(this.addr,!1,jp),vn(e,i)}}function Z_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(gn(e,i))return;Jp.set(i),n.uniformMatrix4fv(this.addr,!1,Jp),vn(e,i)}}function $_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),vn(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),vn(e,t)}}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),vn(e,t)}}function Q_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function tM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),vn(e,t)}}function eM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),vn(e,t)}}function nM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),vn(e,t)}}function iM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zp.compareFunction=V0,r=Zp):r=Y0,e.setTexture2D(t||r,s)}function sM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||$0,s)}function rM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||K0,s)}function aM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Z0,s)}function oM(n){switch(n){case 5126:return V_;case 35664:return G_;case 35665:return W_;case 35666:return q_;case 35674:return X_;case 35675:return Y_;case 35676:return Z_;case 5124:case 35670:return $_;case 35667:case 35671:return K_;case 35668:case 35672:return J_;case 35669:case 35673:return j_;case 5125:return Q_;case 36294:return tM;case 36295:return eM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return aM}}function lM(n,t){n.uniform1fv(this.addr,t)}function cM(n,t){let e=ma(t,this.size,2);n.uniform2fv(this.addr,e)}function uM(n,t){let e=ma(t,this.size,3);n.uniform3fv(this.addr,e)}function hM(n,t){let e=ma(t,this.size,4);n.uniform4fv(this.addr,e)}function fM(n,t){let e=ma(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function dM(n,t){let e=ma(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function pM(n,t){let e=ma(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function mM(n,t){n.uniform1iv(this.addr,t)}function gM(n,t){n.uniform2iv(this.addr,t)}function vM(n,t){n.uniform3iv(this.addr,t)}function xM(n,t){n.uniform4iv(this.addr,t)}function yM(n,t){n.uniform1uiv(this.addr,t)}function _M(n,t){n.uniform2uiv(this.addr,t)}function MM(n,t){n.uniform3uiv(this.addr,t)}function bM(n,t){n.uniform4uiv(this.addr,t)}function wM(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Y0,r[a])}function SM(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$0,r[a])}function EM(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||K0,r[a])}function TM(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Z0,r[a])}function AM(n){switch(n){case 5126:return lM;case 35664:return cM;case 35665:return uM;case 35666:return hM;case 35674:return fM;case 35675:return dM;case 35676:return pM;case 5124:case 35670:return mM;case 35667:case 35671:return gM;case 35668:case 35672:return vM;case 35669:case 35673:return xM;case 5125:return yM;case 36294:return _M;case 36295:return MM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return TM}}var kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=oM(e.type)}},Hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=AM(e.type)}},Vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},qu=/(\w+)(\])?(\[|\.)?/g;function t0(n,t){n.seq.push(t),n.map[t.id]=t}function RM(n,t,e){let i=n.name,s=i.length;for(qu.lastIndex=0;;){let r=qu.exec(i),a=qu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){t0(e,c===void 0?new kh(o,n,t):new Hh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Vh(o),t0(e,f)),e=f}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);RM(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function e0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var CM=37297,PM=0;function IM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var n0=new pe;function LM(n){Le._getMatrix(n0,Le.workingColorSpace,n);let t=`mat3( ${n0.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case tc:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function i0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+IM(n.getShaderSource(t),a)}else return s}function DM(n,t){let e=LM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function UM(n,t){let e;switch(t){case rx:e="Linear";break;case ax:e="Reinhard";break;case ox:e="Cineon";break;case lx:e="ACESFilmic";break;case ux:e="AgX";break;case hx:e="Neutral";break;case cx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new U;function NM(){Le.getLuminanceCoefficients(ul);let n=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function OM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function BM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ya(n){return n!==""}function s0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function r0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(n){return n.replace(zM,HM)}var kM=new Map;function HM(n,t){let e=jt[t];if(e===void 0){let i=kM.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gh(e)}var VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(n){return n.replace(VM,GM)}function GM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function o0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function WM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===C0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kv?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ss&&(t="SHADOWMAP_TYPE_VSM"),t}function qM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ta:case ea:t="ENVMAP_TYPE_CUBE";break;case Ql:t="ENVMAP_TYPE_CUBE_UV";break}return t}function XM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ea&&(t="ENVMAP_MODE_REFRACTION"),t}function YM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case P0:t="ENVMAP_BLENDING_MULTIPLY";break;case ix:t="ENVMAP_BLENDING_MIX";break;case sx:t="ENVMAP_BLENDING_ADD";break}return t}function ZM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $M(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=WM(e),c=qM(e),u=XM(e),f=YM(e),h=ZM(e),d=FM(e),m=OM(r),x=s.createProgram(),p,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ya).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ya).join(`
`),g.length>0&&(g+=`
`)):(p=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),g=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ls?UM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,DM("linearToOutputTexel",e.outputColorSpace),NM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ya).join(`
`)),a=Gh(a),a=s0(a,e),a=r0(a,e),o=Gh(o),o=s0(o,e),o=r0(o,e),a=a0(a),o=a0(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+p+a,y=_+g+o,S=e0(s,s.VERTEX_SHADER,v),M=e0(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(S).trim(),z=s.getShaderInfoLog(M).trim(),q=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,M);else{let et=i0(s,S,"vertex"),X=i0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+et+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||z==="")&&(G=!1);G&&(I.diagnostics={runnable:q,programLog:F,vertexShader:{log:N,prefix:p},fragmentShader:{log:z,prefix:g}})}s.deleteShader(S),s.deleteShader(M),R=new jr(s,x),b=BM(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,CM)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=PM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var KM=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qh(t),e.set(t,i)),i}},qh=class{constructor(t){this.id=KM++,this.code=t,this.usedTimes=0}};function JM(n,t,e,i,s,r,a){let o=new eo,l=new Wh,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,w,I,F,N){let z=F.fog,q=N.geometry,G=b.isMeshStandardMaterial?F.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),X=et&&et.mapping===Ql?et.image.height:null,O=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let Y=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,K=Y!==void 0?Y.length:0,ut=0;q.morphAttributes.position!==void 0&&(ut=1),q.morphAttributes.normal!==void 0&&(ut=2),q.morphAttributes.color!==void 0&&(ut=3);let Wt,$,ot,Mt;if(O){let Pe=Hi[O];Wt=Pe.vertexShader,$=Pe.fragmentShader}else Wt=b.vertexShader,$=b.fragmentShader,l.update(b),ot=l.getVertexShaderID(b),Mt=l.getFragmentShaderID(b);let k=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),xt=N.isInstancedMesh===!0,pt=N.isBatchedMesh===!0,Pt=!!b.map,st=!!b.matcap,ft=!!et,L=!!b.aoMap,Ht=!!b.lightMap,gt=!!b.bumpMap,Ot=!!b.normalMap,bt=!!b.displacementMap,ne=!!b.emissiveMap,Vt=!!b.metalnessMap,P=!!b.roughnessMap,T=b.anisotropy>0,Z=b.clearcoat>0,rt=b.dispersion>0,mt=b.iridescence>0,lt=b.sheen>0,zt=b.transmission>0,Et=T&&!!b.anisotropyMap,Nt=Z&&!!b.clearcoatMap,xe=Z&&!!b.clearcoatNormalMap,yt=Z&&!!b.clearcoatRoughnessMap,qt=mt&&!!b.iridescenceMap,Jt=mt&&!!b.iridescenceThicknessMap,Qt=lt&&!!b.sheenColorMap,Gt=lt&&!!b.sheenRoughnessMap,_e=!!b.specularMap,he=!!b.specularColorMap,Ce=!!b.specularIntensityMap,H=zt&&!!b.transmissionMap,Tt=zt&&!!b.thicknessMap,j=!!b.gradientMap,ct=!!b.alphaMap,Ct=b.alphaTest>0,Dt=!!b.alphaHash,le=!!b.extensions,Ye=Ls;b.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ye=n.toneMapping);let _n={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:Wt,fragmentShader:$,defines:b.defines,customVertexShaderID:ot,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:pt,batchingColor:pt&&N._colorsTexture!==null,instancing:xt,instancingColor:xt&&N.instanceColor!==null,instancingMorph:xt&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:fa,alphaToCoverage:!!b.alphaToCoverage,map:Pt,matcap:st,envMap:ft,envMapMode:ft&&et.mapping,envMapCubeUVHeight:X,aoMap:L,lightMap:Ht,bumpMap:gt,normalMap:Ot,displacementMap:h&&bt,emissiveMap:ne,normalMapObjectSpace:Ot&&b.normalMapType===mx,normalMapTangentSpace:Ot&&b.normalMapType===H0,metalnessMap:Vt,roughnessMap:P,anisotropy:T,anisotropyMap:Et,clearcoat:Z,clearcoatMap:Nt,clearcoatNormalMap:xe,clearcoatRoughnessMap:yt,dispersion:rt,iridescence:mt,iridescenceMap:qt,iridescenceThicknessMap:Jt,sheen:lt,sheenColorMap:Qt,sheenRoughnessMap:Gt,specularMap:_e,specularColorMap:he,specularIntensityMap:Ce,transmission:zt,transmissionMap:H,thicknessMap:Tt,gradientMap:j,opaque:b.transparent===!1&&b.blending===$r&&b.alphaToCoverage===!1,alphaMap:ct,alphaTest:Ct,alphaHash:Dt,combine:b.combine,mapUv:Pt&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Ht&&x(b.lightMap.channel),bumpMapUv:gt&&x(b.bumpMap.channel),normalMapUv:Ot&&x(b.normalMap.channel),displacementMapUv:bt&&x(b.displacementMap.channel),emissiveMapUv:ne&&x(b.emissiveMap.channel),metalnessMapUv:Vt&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:Et&&x(b.anisotropyMap.channel),clearcoatMapUv:Nt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(b.sheenRoughnessMap.channel),specularMapUv:_e&&x(b.specularMap.channel),specularColorMapUv:he&&x(b.specularColorMap.channel),specularIntensityMapUv:Ce&&x(b.specularIntensityMap.channel),transmissionMapUv:H&&x(b.transmissionMap.channel),thicknessMapUv:Tt&&x(b.thicknessMap.channel),alphaMapUv:ct&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ot||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(Pt||ct),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:it,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ut,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Pt&&b.map.isVideoTexture===!0&&Le.getTransfer(b.map.colorSpace)===ke,decodeVideoTextureEmissive:ne&&b.emissiveMap.isVideoTexture===!0&&Le.getTransfer(b.emissiveMap.colorSpace)===ke,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===si,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:le&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&b.extensions.multiDraw===!0||pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _n.vertexUv1s=c.has(1),_n.vertexUv2s=c.has(2),_n.vertexUv3s=c.has(3),c.clear(),_n}function g(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)w.push(I),w.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(_(w,b),v(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let w=m[b.type],I;if(w){let F=Hi[w];I=Hx.clone(F.uniforms)}else I=b.uniforms;return I}function S(b,w){let I;for(let F=0,N=u.length;F<N;F++){let z=u[F];if(z.cacheKey===w){I=z,++I.usedTimes;break}}return I===void 0&&(I=new $M(n,w,b,r),u.push(I)),I}function M(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:R}}function jM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function QM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function l0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function c0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,h,d,m,x,p){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:h,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:p},n[t]=g):(g.id=f.id,g.object=f,g.geometry=h,g.material=d,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=x,g.group=p),t++,g}function o(f,h,d,m,x,p){let g=a(f,h,d,m,x,p);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(f,h,d,m,x,p){let g=a(f,h,d,m,x,p);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(f,h){e.length>1&&e.sort(f||QM),i.length>1&&i.sort(h||l0),s.length>1&&s.sort(h||l0)}function u(){for(let f=t,h=n.length;f<h;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function t2(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new c0,n.set(i,[a])):s>=r.length?(a=new c0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function e2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ae};break;case"SpotLight":e={position:new U,direction:new U,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function n2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var i2=0;function s2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function r2(n){let t=new e2,e=n2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new ye,a=new ye;function o(c){let u=0,f=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,_=0,v=0,y=0,S=0,M=0,E=0;c.sort(s2);for(let b=0,w=c.length;b<w;b++){let I=c[b],F=I.color,N=I.intensity,z=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=F.r*N,f+=F.g*N,h+=F.b*N;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],N);E++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let et=I.shadow,X=e.get(I);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=I.shadow.matrix,_++}i.directional[d]=G,d++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(F).multiplyScalar(N),G.distance=z,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[x]=G;let et=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,et.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[x]=et.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=q,y++}x++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(F).multiplyScalar(N),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=G,p++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let et=I.shadow,X=e.get(I);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,X.shadowCameraNear=et.camera.near,X.shadowCameraFar=et.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=I.shadow.matrix,v++}i.point[m]=G,m++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(N),G.groundColor.copy(I.groundColor).multiplyScalar(N),i.hemi[g]=G,g++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==g||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==S||R.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=g,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=S,R.numLightProbes=E,i.version=i2++)}function l(c,u){let f=0,h=0,d=0,m=0,x=0,p=u.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){let v=c[g];if(v.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function u0(n){let t=new r2(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function a2(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new u0(n),t.set(s,[o])):r>=a.length?(o=new u0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xh=class extends us{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yh=class extends us{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},o2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l2=`uniform sampler2D shadow_pass;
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
}`;function c2(n,t,e){let i=new io,s=new at,r=new at,a=new me,o=new Xh({depthPacking:px}),l=new Yh,c={},u=e.maxTextureSize,f={[Ds]:si,[si]:Ds,[Oe]:Oe},h=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:o2,fragmentShader:l2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new ge;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=C0;let g=this.type;this.render=function(M,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Gi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=g!==ss&&this.type===ss,z=g===ss&&this.type!==ss;for(let q=0,G=M.length;q<G;q++){let et=M[q],X=et.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let O=X.getFrameExtents();if(s.multiply(O),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,X.mapSize.y=r.y)),X.map===null||N===!0||z===!0){let K=this.type!==ss?{minFilter:$n,magFilter:$n}:{};X.map!==null&&X.map.dispose(),X.map=new pi(s.x,s.y,K),X.map.texture.name=et.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let Y=X.getViewportCount();for(let K=0;K<Y;K++){let ut=X.getViewport(K);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),F.viewport(a),X.updateMatrices(et,K),i=X.getFrustum(),y(E,R,X.camera,et,this.type)}X.isPointLightShadow!==!0&&this.type===ss&&_(X,R),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(b,w,I)};function _(M,E){let R=t.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new pi(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,R,h,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,R,d,x,null)}function v(M,E,R,b){let w=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)w=I;else if(w=R.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=w.uuid,N=E.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let q=z[N];q===void 0&&(q=w.clone(),z[N]=q,E.addEventListener("dispose",S)),w=q}if(w.visible=E.visible,w.wireframe=E.wireframe,b===ss?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:f[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=n.properties.get(w);F.light=R}return w}function y(M,E,R,b,w){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===ss)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let N=t.update(M),z=M.material;if(Array.isArray(z)){let q=N.groups;for(let G=0,et=q.length;G<et;G++){let X=q[G],O=z[X.materialIndex];if(O&&O.visible){let Y=v(M,O,b,w);M.onBeforeShadow(n,M,E,R,N,Y,X),n.renderBufferDirect(R,null,N,Y,M,X),M.onAfterShadow(n,M,E,R,N,Y,X)}}}else if(z.visible){let q=v(M,z,b,w);M.onBeforeShadow(n,M,E,R,N,q,null),n.renderBufferDirect(R,null,N,q,M,null),M.onAfterShadow(n,M,E,R,N,q,null)}}let F=M.children;for(let N=0,z=F.length;N<z;N++)y(F[N],E,R,b,w)}function S(M){M.target.removeEventListener("dispose",S);for(let R in c){let b=c[R],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var u2={[Qu]:th,[eh]:sh,[nh]:rh,[Qr]:ih,[th]:Qu,[sh]:eh,[rh]:nh,[ih]:Qr};function h2(n,t){function e(){let H=!1,Tt=new me,j=null,ct=new me(0,0,0,0);return{setMask:function(Ct){j!==Ct&&!H&&(n.colorMask(Ct,Ct,Ct,Ct),j=Ct)},setLocked:function(Ct){H=Ct},setClear:function(Ct,Dt,le,Ye,_n){_n===!0&&(Ct*=Ye,Dt*=Ye,le*=Ye),Tt.set(Ct,Dt,le,Ye),ct.equals(Tt)===!1&&(n.clearColor(Ct,Dt,le,Ye),ct.copy(Tt))},reset:function(){H=!1,j=null,ct.set(-1,0,0,0)}}}function i(){let H=!1,Tt=!1,j=null,ct=null,Ct=null;return{setReversed:function(Dt){if(Tt!==Dt){let le=t.get("EXT_clip_control");Tt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT);let Ye=Ct;Ct=null,this.setClear(Ye)}Tt=Dt},getReversed:function(){return Tt},setTest:function(Dt){Dt?k(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(Dt){j!==Dt&&!H&&(n.depthMask(Dt),j=Dt)},setFunc:function(Dt){if(Tt&&(Dt=u2[Dt]),ct!==Dt){switch(Dt){case Qu:n.depthFunc(n.NEVER);break;case th:n.depthFunc(n.ALWAYS);break;case eh:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case nh:n.depthFunc(n.EQUAL);break;case ih:n.depthFunc(n.GEQUAL);break;case sh:n.depthFunc(n.GREATER);break;case rh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=Dt}},setLocked:function(Dt){H=Dt},setClear:function(Dt){Ct!==Dt&&(Tt&&(Dt=1-Dt),n.clearDepth(Dt),Ct=Dt)},reset:function(){H=!1,j=null,ct=null,Ct=null,Tt=!1}}}function s(){let H=!1,Tt=null,j=null,ct=null,Ct=null,Dt=null,le=null,Ye=null,_n=null;return{setTest:function(Pe){H||(Pe?k(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(Pe){Tt!==Pe&&!H&&(n.stencilMask(Pe),Tt=Pe)},setFunc:function(Pe,Je,vi){(j!==Pe||ct!==Je||Ct!==vi)&&(n.stencilFunc(Pe,Je,vi),j=Pe,ct=Je,Ct=vi)},setOp:function(Pe,Je,vi){(Dt!==Pe||le!==Je||Ye!==vi)&&(n.stencilOp(Pe,Je,vi),Dt=Pe,le=Je,Ye=vi)},setLocked:function(Pe){H=Pe},setClear:function(Pe){_n!==Pe&&(n.clearStencil(Pe),_n=Pe)},reset:function(){H=!1,Tt=null,j=null,ct=null,Ct=null,Dt=null,le=null,Ye=null,_n=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],m=null,x=!1,p=null,g=null,_=null,v=null,y=null,S=null,M=null,E=new ae(0,0,0),R=0,b=!1,w=null,I=null,F=null,N=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=et>=2);let O=null,Y={},K=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),Wt=new me().fromArray(K),$=new me().fromArray(ut);function ot(H,Tt,j,ct){let Ct=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(H,Dt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<j;le++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(Tt+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Dt}let Mt={};Mt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(n.DEPTH_TEST),a.setFunc(Qr),gt(!1),Ot(dp),k(n.CULL_FACE),L(Gi);function k(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function it(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function xt(H,Tt){return f[H]!==Tt?(n.bindFramebuffer(H,Tt),f[H]=Tt,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Tt),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function pt(H,Tt){let j=d,ct=!1;if(H){j=h.get(Tt),j===void 0&&(j=[],h.set(Tt,j));let Ct=H.textures;if(j.length!==Ct.length||j[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,le=Ct.length;Dt<le;Dt++)j[Dt]=n.COLOR_ATTACHMENT0+Dt;j.length=Ct.length,ct=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,ct=!0);ct&&n.drawBuffers(j)}function Pt(H){return m!==H?(n.useProgram(H),m=H,!0):!1}let st={[rr]:n.FUNC_ADD,[Hv]:n.FUNC_SUBTRACT,[Vv]:n.FUNC_REVERSE_SUBTRACT};st[Gv]=n.MIN,st[Wv]=n.MAX;let ft={[qv]:n.ZERO,[ps]:n.ONE,[Xv]:n.SRC_COLOR,[ju]:n.SRC_ALPHA,[jv]:n.SRC_ALPHA_SATURATE,[Kv]:n.DST_COLOR,[Zv]:n.DST_ALPHA,[Yv]:n.ONE_MINUS_SRC_COLOR,[Ci]:n.ONE_MINUS_SRC_ALPHA,[Jv]:n.ONE_MINUS_DST_COLOR,[$v]:n.ONE_MINUS_DST_ALPHA,[Qv]:n.CONSTANT_COLOR,[tx]:n.ONE_MINUS_CONSTANT_COLOR,[ex]:n.CONSTANT_ALPHA,[nx]:n.ONE_MINUS_CONSTANT_ALPHA};function L(H,Tt,j,ct,Ct,Dt,le,Ye,_n,Pe){if(H===Gi){x===!0&&(it(n.BLEND),x=!1);return}if(x===!1&&(k(n.BLEND),x=!0),H!==ds){if(H!==p||Pe!==b){if((g!==rr||y!==rr)&&(n.blendEquation(n.FUNC_ADD),g=rr,y=rr),Pe)switch(H){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFunc(n.ONE,n.ONE);break;case pp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,v=null,S=null,M=null,E.set(0,0,0),R=0,p=H,b=Pe}return}Ct=Ct||Tt,Dt=Dt||j,le=le||ct,(Tt!==g||Ct!==y)&&(n.blendEquationSeparate(st[Tt],st[Ct]),g=Tt,y=Ct),(j!==_||ct!==v||Dt!==S||le!==M)&&(n.blendFuncSeparate(ft[j],ft[ct],ft[Dt],ft[le]),_=j,v=ct,S=Dt,M=le),(Ye.equals(E)===!1||_n!==R)&&(n.blendColor(Ye.r,Ye.g,Ye.b,_n),E.copy(Ye),R=_n),p=H,b=!1}function Ht(H,Tt){H.side===Oe?it(n.CULL_FACE):k(n.CULL_FACE);let j=H.side===si;Tt&&(j=!j),gt(j),H.blending===$r&&H.transparent===!1?L(Gi):L(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let ct=H.stencilWrite;o.setTest(ct),ct&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ne(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(H){w!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),w=H)}function Ot(H){H!==Bv?(k(n.CULL_FACE),H!==I&&(H===dp?n.cullFace(n.BACK):H===zv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),I=H}function bt(H){H!==F&&(G&&n.lineWidth(H),F=H)}function ne(H,Tt,j){H?(k(n.POLYGON_OFFSET_FILL),(N!==Tt||z!==j)&&(n.polygonOffset(Tt,j),N=Tt,z=j)):it(n.POLYGON_OFFSET_FILL)}function Vt(H){H?k(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function P(H){H===void 0&&(H=n.TEXTURE0+q-1),O!==H&&(n.activeTexture(H),O=H)}function T(H,Tt,j){j===void 0&&(O===null?j=n.TEXTURE0+q-1:j=O);let ct=Y[j];ct===void 0&&(ct={type:void 0,texture:void 0},Y[j]=ct),(ct.type!==H||ct.texture!==Tt)&&(O!==j&&(n.activeTexture(j),O=j),n.bindTexture(H,Tt||Mt[H]),ct.type=H,ct.texture=Tt)}function Z(){let H=Y[O];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function rt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qt(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Jt(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(H){Wt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Wt.copy(H))}function Gt(H){$.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),$.copy(H))}function _e(H,Tt){let j=c.get(Tt);j===void 0&&(j=new WeakMap,c.set(Tt,j));let ct=j.get(H);ct===void 0&&(ct=n.getUniformBlockIndex(Tt,H.name),j.set(H,ct))}function he(H,Tt){let ct=c.get(Tt).get(H);l.get(Tt)!==ct&&(n.uniformBlockBinding(Tt,ct,H.__bindingPointIndex),l.set(Tt,ct))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},O=null,Y={},f={},h=new WeakMap,d=[],m=null,x=!1,p=null,g=null,_=null,v=null,y=null,S=null,M=null,E=new ae(0,0,0),R=0,b=!1,w=null,I=null,F=null,N=null,z=null,Wt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:it,bindFramebuffer:xt,drawBuffers:pt,useProgram:Pt,setBlending:L,setMaterial:Ht,setFlipSided:gt,setCullFace:Ot,setLineWidth:bt,setPolygonOffset:ne,setScissorTest:Vt,activeTexture:P,bindTexture:T,unbindTexture:Z,compressedTexImage2D:rt,compressedTexImage3D:mt,texImage2D:qt,texImage3D:Jt,updateUBOMapping:_e,uniformBlockBinding:he,texStorage2D:xe,texStorage3D:yt,texSubImage2D:lt,texSubImage3D:zt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Nt,scissor:Qt,viewport:Gt,reset:Ce}}function h0(n,t,e,i){let s=f2(i);switch(e){case N0:return n*t;case O0:return n*t;case B0:return n*t*2;case Ef:return n*t/s.components*s.byteLength;case Tf:return n*t/s.components*s.byteLength;case z0:return n*t*2/s.components*s.byteLength;case Af:return n*t*2/s.components*s.byteLength;case F0:return n*t*3/s.components*s.byteLength;case Zn:return n*t*4/s.components*s.byteLength;case Rf:return n*t*4/s.components*s.byteLength;case _l:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bl:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lh:case uh:return Math.max(n,16)*Math.max(t,8)/4;case oh:case ch:return Math.max(n,8)*Math.max(t,8)/2;case hh:case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case wh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sl:case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*16;case k0:case Ph:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ih:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function f2(n){switch(n){case ri:case L0:return{byteLength:1,components:1};case to:case D0:case ms:return{byteLength:2,components:1};case wf:case Sf:return{byteLength:2,components:4};case cr:case bf:case Vi:return{byteLength:4,components:1};case U0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function d2(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):Rl("canvas")}function x(P,T,Z){let rt=1,mt=Vt(P);if((mt.width>Z||mt.height>Z)&&(rt=Z/Math.max(mt.width,mt.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let lt=Math.floor(rt*mt.width),zt=Math.floor(rt*mt.height);f===void 0&&(f=m(lt,zt));let Et=T?m(lt,zt):f;return Et.width=lt,Et.height=zt,Et.getContext("2d").drawImage(P,0,0,lt,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+lt+"x"+zt+")."),Et}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),P;return P}function p(P){return P.generateMipmaps}function g(P){n.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,T,Z,rt,mt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt=T;if(T===n.RED&&(Z===n.FLOAT&&(lt=n.R32F),Z===n.HALF_FLOAT&&(lt=n.R16F),Z===n.UNSIGNED_BYTE&&(lt=n.R8)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(lt=n.R8UI),Z===n.UNSIGNED_SHORT&&(lt=n.R16UI),Z===n.UNSIGNED_INT&&(lt=n.R32UI),Z===n.BYTE&&(lt=n.R8I),Z===n.SHORT&&(lt=n.R16I),Z===n.INT&&(lt=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(lt=n.RG32F),Z===n.HALF_FLOAT&&(lt=n.RG16F),Z===n.UNSIGNED_BYTE&&(lt=n.RG8)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(lt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(lt=n.RG16UI),Z===n.UNSIGNED_INT&&(lt=n.RG32UI),Z===n.BYTE&&(lt=n.RG8I),Z===n.SHORT&&(lt=n.RG16I),Z===n.INT&&(lt=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),Z===n.UNSIGNED_INT&&(lt=n.RGB32UI),Z===n.BYTE&&(lt=n.RGB8I),Z===n.SHORT&&(lt=n.RGB16I),Z===n.INT&&(lt=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(lt=n.RGBA32UI),Z===n.BYTE&&(lt=n.RGBA8I),Z===n.SHORT&&(lt=n.RGBA16I),Z===n.INT&&(lt=n.RGBA32I)),T===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),T===n.RGBA){let zt=mt?tc:Le.getTransfer(rt);Z===n.FLOAT&&(lt=n.RGBA32F),Z===n.HALF_FLOAT&&(lt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(lt=zt===ke?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(P,T){let Z;return P?T===null||T===cr||T===na?Z=n.DEPTH24_STENCIL8:T===Vi?Z=n.DEPTH32F_STENCIL8:T===to&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cr||T===na?Z=n.DEPTH_COMPONENT24:T===Vi?Z=n.DEPTH_COMPONENT32F:T===to&&(Z=n.DEPTH_COMPONENT16),Z}function S(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==$n&&P.minFilter!==sn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function M(P){let T=P.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&u.delete(T)}function E(P){let T=P.target;T.removeEventListener("dispose",E),w(T)}function R(P){let T=i.get(P);if(T.__webglInit===void 0)return;let Z=P.source,rt=h.get(Z);if(rt){let mt=rt[T.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&b(P),Object.keys(rt).length===0&&h.delete(Z)}i.remove(P)}function b(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let Z=P.source,rt=h.get(Z);delete rt[T.__cacheKey],a.memory.textures--}function w(P){let T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let mt=0;mt<T.__webglFramebuffer[rt].length;mt++)n.deleteFramebuffer(T.__webglFramebuffer[rt][mt]);else n.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)n.deleteFramebuffer(T.__webglFramebuffer[rt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Z=P.textures;for(let rt=0,mt=Z.length;rt<mt;rt++){let lt=i.get(Z[rt]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(Z[rt])}i.remove(P)}let I=0;function F(){I=0}function N(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function q(P,T){let Z=i.get(P);if(P.isVideoTexture&&bt(P),P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){let rt=P.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Z,P,T);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function G(P,T){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){$(Z,P,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function et(P,T){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){$(Z,P,T);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function X(P,T){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){ot(Z,P,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}let O={[wi]:n.REPEAT,[lr]:n.CLAMP_TO_EDGE,[Qa]:n.MIRRORED_REPEAT},Y={[$n]:n.NEAREST,[fx]:n.NEAREST_MIPMAP_NEAREST,[Wo]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[gu]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},K={[gx]:n.NEVER,[bx]:n.ALWAYS,[vx]:n.LESS,[V0]:n.LEQUAL,[xx]:n.EQUAL,[Mx]:n.GEQUAL,[yx]:n.GREATER,[_x]:n.NOTEQUAL};function ut(P,T){if(T.type===Vi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===sn||T.magFilter===gu||T.magFilter===Wo||T.magFilter===Ri||T.minFilter===sn||T.minFilter===gu||T.minFilter===Wo||T.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,O[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,O[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,O[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Y[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$n||T.minFilter!==Wo&&T.minFilter!==Ri||T.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Wt(P,T){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",M));let rt=T.source,mt=h.get(rt);mt===void 0&&(mt={},h.set(rt,mt));let lt=z(T);if(lt!==P.__cacheKey){mt[lt]===void 0&&(mt[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),mt[lt].usedTimes++;let zt=mt[P.__cacheKey];zt!==void 0&&(mt[P.__cacheKey].usedTimes--,zt.usedTimes===0&&b(T)),P.__cacheKey=lt,P.__webglTexture=mt[lt].texture}return Z}function $(P,T,Z){let rt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=n.TEXTURE_3D);let mt=Wt(P,T),lt=T.source;e.bindTexture(rt,P.__webglTexture,n.TEXTURE0+Z);let zt=i.get(lt);if(lt.version!==zt.__version||mt===!0){e.activeTexture(n.TEXTURE0+Z);let Et=Le.getPrimaries(Le.workingColorSpace),Nt=T.colorSpace===Is?null:Le.getPrimaries(T.colorSpace),xe=T.colorSpace===Is||Et===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let yt=x(T.image,!1,s.maxTextureSize);yt=ne(T,yt);let qt=r.convert(T.format,T.colorSpace),Jt=r.convert(T.type),Qt=v(T.internalFormat,qt,Jt,T.colorSpace,T.isVideoTexture);ut(rt,T);let Gt,_e=T.mipmaps,he=T.isVideoTexture!==!0,Ce=zt.__version===void 0||mt===!0,H=lt.dataReady,Tt=S(T,yt);if(T.isDepthTexture)Qt=y(T.format===ia,T.type),Ce&&(he?e.texStorage2D(n.TEXTURE_2D,1,Qt,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,Qt,yt.width,yt.height,0,qt,Jt,null));else if(T.isDataTexture)if(_e.length>0){he&&Ce&&e.texStorage2D(n.TEXTURE_2D,Tt,Qt,_e[0].width,_e[0].height);for(let j=0,ct=_e.length;j<ct;j++)Gt=_e[j],he?H&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Gt.width,Gt.height,qt,Jt,Gt.data):e.texImage2D(n.TEXTURE_2D,j,Qt,Gt.width,Gt.height,0,qt,Jt,Gt.data);T.generateMipmaps=!1}else he?(Ce&&e.texStorage2D(n.TEXTURE_2D,Tt,Qt,yt.width,yt.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt.width,yt.height,qt,Jt,yt.data)):e.texImage2D(n.TEXTURE_2D,0,Qt,yt.width,yt.height,0,qt,Jt,yt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Qt,_e[0].width,_e[0].height,yt.depth);for(let j=0,ct=_e.length;j<ct;j++)if(Gt=_e[j],T.format!==Zn)if(qt!==null)if(he){if(H)if(T.layerUpdates.size>0){let Ct=h0(Gt.width,Gt.height,T.format,T.type);for(let Dt of T.layerUpdates){let le=Gt.data.subarray(Dt*Ct/Gt.data.BYTES_PER_ELEMENT,(Dt+1)*Ct/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Dt,Gt.width,Gt.height,1,qt,le)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Gt.width,Gt.height,yt.depth,qt,Gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Qt,Gt.width,Gt.height,yt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Gt.width,Gt.height,yt.depth,qt,Jt,Gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,Qt,Gt.width,Gt.height,yt.depth,0,qt,Jt,Gt.data)}else{he&&Ce&&e.texStorage2D(n.TEXTURE_2D,Tt,Qt,_e[0].width,_e[0].height);for(let j=0,ct=_e.length;j<ct;j++)Gt=_e[j],T.format!==Zn?qt!==null?he?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Gt.width,Gt.height,qt,Gt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,Qt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?H&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Gt.width,Gt.height,qt,Jt,Gt.data):e.texImage2D(n.TEXTURE_2D,j,Qt,Gt.width,Gt.height,0,qt,Jt,Gt.data)}else if(T.isDataArrayTexture)if(he){if(Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Qt,yt.width,yt.height,yt.depth),H)if(T.layerUpdates.size>0){let j=h0(yt.width,yt.height,T.format,T.type);for(let ct of T.layerUpdates){let Ct=yt.data.subarray(ct*j/yt.data.BYTES_PER_ELEMENT,(ct+1)*j/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,yt.width,yt.height,1,qt,Jt,Ct)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,qt,Jt,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Qt,yt.width,yt.height,yt.depth,0,qt,Jt,yt.data);else if(T.isData3DTexture)he?(Ce&&e.texStorage3D(n.TEXTURE_3D,Tt,Qt,yt.width,yt.height,yt.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,qt,Jt,yt.data)):e.texImage3D(n.TEXTURE_3D,0,Qt,yt.width,yt.height,yt.depth,0,qt,Jt,yt.data);else if(T.isFramebufferTexture){if(Ce)if(he)e.texStorage2D(n.TEXTURE_2D,Tt,Qt,yt.width,yt.height);else{let j=yt.width,ct=yt.height;for(let Ct=0;Ct<Tt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Qt,j,ct,0,qt,Jt,null),j>>=1,ct>>=1}}else if(_e.length>0){if(he&&Ce){let j=Vt(_e[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Qt,j.width,j.height)}for(let j=0,ct=_e.length;j<ct;j++)Gt=_e[j],he?H&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,qt,Jt,Gt):e.texImage2D(n.TEXTURE_2D,j,Qt,qt,Jt,Gt);T.generateMipmaps=!1}else if(he){if(Ce){let j=Vt(yt);e.texStorage2D(n.TEXTURE_2D,Tt,Qt,j.width,j.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,qt,Jt,yt)}else e.texImage2D(n.TEXTURE_2D,0,Qt,qt,Jt,yt);p(T)&&g(rt),zt.__version=lt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ot(P,T,Z){if(T.image.length!==6)return;let rt=Wt(P,T),mt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Z);let lt=i.get(mt);if(mt.version!==lt.__version||rt===!0){e.activeTexture(n.TEXTURE0+Z);let zt=Le.getPrimaries(Le.workingColorSpace),Et=T.colorSpace===Is?null:Le.getPrimaries(T.colorSpace),Nt=T.colorSpace===Is||zt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let xe=T.isCompressedTexture||T.image[0].isCompressedTexture,yt=T.image[0]&&T.image[0].isDataTexture,qt=[];for(let ct=0;ct<6;ct++)!xe&&!yt?qt[ct]=x(T.image[ct],!0,s.maxCubemapSize):qt[ct]=yt?T.image[ct].image:T.image[ct],qt[ct]=ne(T,qt[ct]);let Jt=qt[0],Qt=r.convert(T.format,T.colorSpace),Gt=r.convert(T.type),_e=v(T.internalFormat,Qt,Gt,T.colorSpace),he=T.isVideoTexture!==!0,Ce=lt.__version===void 0||rt===!0,H=mt.dataReady,Tt=S(T,Jt);ut(n.TEXTURE_CUBE_MAP,T);let j;if(xe){he&&Ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,_e,Jt.width,Jt.height);for(let ct=0;ct<6;ct++){j=qt[ct].mipmaps;for(let Ct=0;Ct<j.length;Ct++){let Dt=j[Ct];T.format!==Zn?Qt!==null?he?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct,0,0,Dt.width,Dt.height,Qt,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct,_e,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct,0,0,Dt.width,Dt.height,Qt,Gt,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct,_e,Dt.width,Dt.height,0,Qt,Gt,Dt.data)}}}else{if(j=T.mipmaps,he&&Ce){j.length>0&&Tt++;let ct=Vt(qt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,_e,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(yt){he?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,qt[ct].width,qt[ct].height,Qt,Gt,qt[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,_e,qt[ct].width,qt[ct].height,0,Qt,Gt,qt[ct].data);for(let Ct=0;Ct<j.length;Ct++){let le=j[Ct].image[ct].image;he?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct+1,0,0,le.width,le.height,Qt,Gt,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct+1,_e,le.width,le.height,0,Qt,Gt,le.data)}}else{he?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Qt,Gt,qt[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,_e,Qt,Gt,qt[ct]);for(let Ct=0;Ct<j.length;Ct++){let Dt=j[Ct];he?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct+1,0,0,Qt,Gt,Dt.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct+1,_e,Qt,Gt,Dt.image[ct])}}}p(T)&&g(n.TEXTURE_CUBE_MAP),lt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Mt(P,T,Z,rt,mt,lt){let zt=r.convert(Z.format,Z.colorSpace),Et=r.convert(Z.type),Nt=v(Z.internalFormat,zt,Et,Z.colorSpace),xe=i.get(T),yt=i.get(Z);if(yt.__renderTarget=T,!xe.__hasExternalTextures){let qt=Math.max(1,T.width>>lt),Jt=Math.max(1,T.height>>lt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,lt,Nt,qt,Jt,T.depth,0,zt,Et,null):e.texImage2D(mt,lt,Nt,qt,Jt,0,zt,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,mt,yt.__webglTexture,0,gt(T)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,mt,yt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function k(P,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let rt=T.depthTexture,mt=rt&&rt.isDepthTexture?rt.type:null,lt=y(T.stencilBuffer,mt),zt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=gt(T);Ot(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,lt,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,lt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,lt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,P)}else{let rt=T.textures;for(let mt=0;mt<rt.length;mt++){let lt=rt[mt],zt=r.convert(lt.format,lt.colorSpace),Et=r.convert(lt.type),Nt=v(lt.internalFormat,zt,Et,lt.colorSpace),xe=gt(T);Z&&Ot(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,Nt,T.width,T.height):Ot(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,Nt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=i.get(T.depthTexture);rt.__renderTarget=T,(!rt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);let mt=rt.__webglTexture,lt=gt(T);if(T.depthTexture.format===Kr)Ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0);else if(T.depthTexture.format===ia)Ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function xt(P){let T=i.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",mt)};rt.addEventListener("dispose",mt),T.__depthDisposeCallback=mt}T.__boundDepthTexture=rt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");it(T.__webglFramebuffer,P)}else if(Z){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=n.createRenderbuffer(),k(T.__webglDepthbuffer[rt],P,!1);else{let mt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),k(T.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(P,T,Z){let rt=i.get(P);T!==void 0&&Mt(rt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&xt(P)}function Pt(P){let T=P.texture,Z=i.get(P),rt=i.get(T);P.addEventListener("dispose",E);let mt=P.textures,lt=P.isWebGLCubeRenderTarget===!0,zt=mt.length>1;if(zt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=T.version,a.memory.textures++),lt){Z.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[Et]=[];for(let Nt=0;Nt<T.mipmaps.length;Nt++)Z.__webglFramebuffer[Et][Nt]=n.createFramebuffer()}else Z.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Et=0;Et<T.mipmaps.length;Et++)Z.__webglFramebuffer[Et]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(zt)for(let Et=0,Nt=mt.length;Et<Nt;Et++){let xe=i.get(mt[Et]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Ot(P)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Et=0;Et<mt.length;Et++){let Nt=mt[Et];Z.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Et]);let xe=r.convert(Nt.format,Nt.colorSpace),yt=r.convert(Nt.type),qt=v(Nt.internalFormat,xe,yt,Nt.colorSpace,P.isXRRenderTarget===!0),Jt=gt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,qt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),k(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),ut(n.TEXTURE_CUBE_MAP,T);for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0)for(let Nt=0;Nt<T.mipmaps.length;Nt++)Mt(Z.__webglFramebuffer[Et][Nt],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt);else Mt(Z.__webglFramebuffer[Et],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);p(T)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let Et=0,Nt=mt.length;Et<Nt;Et++){let xe=mt[Et],yt=i.get(xe);e.bindTexture(n.TEXTURE_2D,yt.__webglTexture),ut(n.TEXTURE_2D,xe),Mt(Z.__webglFramebuffer,P,xe,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,0),p(xe)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Et=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,rt.__webglTexture),ut(Et,T),T.mipmaps&&T.mipmaps.length>0)for(let Nt=0;Nt<T.mipmaps.length;Nt++)Mt(Z.__webglFramebuffer[Nt],P,T,n.COLOR_ATTACHMENT0,Et,Nt);else Mt(Z.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,Et,0);p(T)&&g(Et),e.unbindTexture()}P.depthBuffer&&xt(P)}function st(P){let T=P.textures;for(let Z=0,rt=T.length;Z<rt;Z++){let mt=T[Z];if(p(mt)){let lt=_(P),zt=i.get(mt).__webglTexture;e.bindTexture(lt,zt),g(lt),e.unbindTexture()}}}let ft=[],L=[];function Ht(P){if(P.samples>0){if(Ot(P)===!1){let T=P.textures,Z=P.width,rt=P.height,mt=n.COLOR_BUFFER_BIT,lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(P),Et=T.length>1;if(Et)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);let xe=i.get(T[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,mt,n.NEAREST),l===!0&&(ft.length=0,L.length=0,ft.push(n.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ft.push(lt),L.push(lt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Nt]);let xe=i.get(T[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,xe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function gt(P){return Math.min(s.maxSamples,P.samples)}function Ot(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function bt(P){let T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ne(P,T){let Z=P.colorSpace,rt=P.format,mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==fa&&Z!==Is&&(Le.getTransfer(Z)===ke?(rt!==Zn||mt!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=X,this.rebindTextures=pt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ot}function p2(n,t){function e(i,s=Is){let r,a=Le.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===wf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===U0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===L0)return n.BYTE;if(i===D0)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===bf)return n.INT;if(i===cr)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===ms)return n.HALF_FLOAT;if(i===N0)return n.ALPHA;if(i===F0)return n.RGB;if(i===Zn)return n.RGBA;if(i===O0)return n.LUMINANCE;if(i===B0)return n.LUMINANCE_ALPHA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===ia)return n.DEPTH_STENCIL;if(i===Ef)return n.RED;if(i===Tf)return n.RED_INTEGER;if(i===z0)return n.RG;if(i===Af)return n.RG_INTEGER;if(i===Rf)return n.RGBA_INTEGER;if(i===_l||i===Ml||i===bl||i===wl)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oh||i===lh||i===ch||i===uh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===fh||i===dh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hh||i===fh)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ph||i===mh||i===gh||i===vh||i===xh||i===yh||i===_h||i===Mh||i===bh||i===wh||i===Sh||i===Eh||i===Th||i===Ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ph)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===Rh||i===Ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sl)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===k0||i===Ph||i===Ih||i===Lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Zh=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},De=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},m2={type:"move"},Za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},g2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v2=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ke({vertexShader:g2,fragmentShader:v2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends Us{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,x=new $h,p=e.getContextAttributes(),g=null,_=null,v=[],y=[],S=new at,M=null,E=new zn;E.viewport=new me;let R=new zn;R.viewport=new me;let b=[E,R],w=new Zh,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=v[$];return ot===void 0&&(ot=new Za,v[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=v[$];return ot===void 0&&(ot=new Za,v[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=v[$];return ot===void 0&&(ot=new Za,v[$]=ot),ot.getHandSpace()};function N($){let ot=y.indexOf($.inputSource);if(ot===-1)return;let Mt=v[ot];Mt!==void 0&&(Mt.update($.inputSource,$.frame,c||a),Mt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let $=0;$<v.length;$++){let ot=y[$];ot!==null&&(y[$]=null,v[$].disconnect(ot))}I=null,F=null,x.reset(),t.setRenderTarget(g),d=null,h=null,f=null,s=null,_=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let ot={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new pi(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let ot=null,Mt=null,k=null;p.depth&&(k=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=p.stencil?ia:Kr,Mt=p.stencil?na:cr);let it={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(it),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new pi(h.textureWidth,h.textureHeight,{format:Zn,type:ri,depthTexture:new Nl(h.textureWidth,h.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q($){for(let ot=0;ot<$.removed.length;ot++){let Mt=$.removed[ot],k=y.indexOf(Mt);k>=0&&(y[k]=null,v[k].disconnect(Mt))}for(let ot=0;ot<$.added.length;ot++){let Mt=$.added[ot],k=y.indexOf(Mt);if(k===-1){for(let xt=0;xt<v.length;xt++)if(xt>=y.length){y.push(Mt),k=xt;break}else if(y[xt]===null){y[xt]=Mt,k=xt;break}if(k===-1)break}let it=v[k];it&&it.connect(Mt)}}let G=new U,et=new U;function X($,ot,Mt){G.setFromMatrixPosition(ot.matrixWorld),et.setFromMatrixPosition(Mt.matrixWorld);let k=G.distanceTo(et),it=ot.projectionMatrix.elements,xt=Mt.projectionMatrix.elements,pt=it[14]/(it[10]-1),Pt=it[14]/(it[10]+1),st=(it[9]+1)/it[5],ft=(it[9]-1)/it[5],L=(it[8]-1)/it[0],Ht=(xt[8]+1)/xt[0],gt=pt*L,Ot=pt*Ht,bt=k/(-L+Ht),ne=bt*-L;if(ot.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ne),$.translateZ(bt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),it[10]===-1)$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Vt=pt+bt,P=Pt+bt,T=gt-ne,Z=Ot+(k-ne),rt=st*Pt/P*Vt,mt=ft*Pt/P*Vt;$.projectionMatrix.makePerspective(T,Z,rt,mt,Vt,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function O($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ot=$.near,Mt=$.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),w.near=R.near=E.near=ot,w.far=R.far=E.far=Mt,(I!==w.near||F!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,F=w.far),E.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,w.layers.mask=E.layers.mask|R.layers.mask;let k=$.parent,it=w.cameras;O(w,k);for(let xt=0;xt<it.length;xt++)O(it[xt],k);it.length===2?X(w,E,R):w.projectionMatrix.copy(E.projectionMatrix),Y($,w,k)};function Y($,ot,Mt){Mt===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(Mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Uh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let K=null;function ut($,ot){if(u=ot.getViewerPose(c||a),m=ot,u!==null){let Mt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let k=!1;Mt.length!==w.cameras.length&&(w.cameras.length=0,k=!0);for(let xt=0;xt<Mt.length;xt++){let pt=Mt[xt],Pt=null;if(d!==null)Pt=d.getViewport(pt);else{let ft=f.getViewSubImage(h,pt);Pt=ft.viewport,xt===0&&(t.setRenderTargetTextures(_,ft.colorTexture,h.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(_))}let st=b[xt];st===void 0&&(st=new zn,st.layers.enable(xt),st.viewport=new me,b[xt]=st),st.matrix.fromArray(pt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(pt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),xt===0&&(w.matrix.copy(st.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),k===!0&&w.cameras.push(st)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")){let xt=f.getDepthInformation(Mt[0]);xt&&xt.isValid&&xt.texture&&x.init(t,xt,s.renderState)}}for(let Mt=0;Mt<v.length;Mt++){let k=y[Mt],it=v[Mt];k!==null&&it!==void 0&&it.update(k,ot,c||a)}K&&K($,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),m=null}let Wt=new X0;Wt.setAnimationLoop(ut),this.setAnimationLoop=function($){K=$},this.dispose=function(){}}},ir=new kn,x2=new ye;function y2(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,q0(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,v,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===si&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===si&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,y=_.envMapRotation;v&&(p.envMap.value=v,ir.copy(y),ir.x*=-1,ir.y*=-1,ir.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),p.envMapRotation.value.setFromMatrix4(x2.makeRotationFromEuler(ir)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===si&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _2(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(m(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",p));let S=v.program;i.updateUBOMapping(_,S);let M=t.render.frame;r[_.id]!==M&&(h(_),r[_.id]=M)}function u(_){let v=f();_.__bindingPointIndex=v;let y=n.createBuffer(),S=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let v=s[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,E=y.length;M<E;M++){let R=Array.isArray(y[M])?y[M]:[y[M]];for(let b=0,w=R.length;b<w;b++){let I=R[b];if(d(I,M,b,S)===!0){let F=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],z=0;for(let q=0;q<N.length;q++){let G=N[q],et=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,F+z,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,z),z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,S){let M=_.value,E=v+"_"+y;if(S[E]===void 0)return typeof M=="number"||typeof M=="boolean"?S[E]=M:S[E]=M.clone(),!0;{let R=S[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return S[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function m(_){let v=_.uniforms,y=0,S=16;for(let E=0,R=v.length;E<R;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,I=b.length;w<I;w++){let F=b[w],N=Array.isArray(F.value)?F.value:[F.value];for(let z=0,q=N.length;z<q;z++){let G=N[z],et=x(G),X=y%S,O=X%et.boundary,Y=X+O;y+=O,Y!==0&&S-Y<et.storage&&(y+=S-Y),F.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=et.storage}}}let M=y%S;return M>0&&(y+=S-M),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Fl=class{constructor(t={}){let{canvas:e=Sx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),x=new Int32Array(4),p=null,g=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=Ls,this.toneMappingExposure=1;let y=this,S=!1,M=0,E=0,R=null,b=-1,w=null,I=new me,F=new me,N=null,z=new ae(0),q=0,G=e.width,et=e.height,X=1,O=null,Y=null,K=new me(0,0,G,et),ut=new me(0,0,G,et),Wt=!1,$=new io,ot=!1,Mt=!1,k=new ye,it=new ye,xt=new U,pt=new me,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ft(){return R===null?X:1}let L=i;function Ht(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),L===null){let V="webgl2";if(L=Ht(V,C),L===null)throw Ht(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let gt,Ot,bt,ne,Vt,P,T,Z,rt,mt,lt,zt,Et,Nt,xe,yt,qt,Jt,Qt,Gt,_e,he,Ce,H;function Tt(){gt=new F_(L),gt.init(),he=new p2(L,gt),Ot=new P_(L,gt,t,he),bt=new h2(L,gt),Ot.reverseDepthBuffer&&h&&bt.buffers.depth.setReversed(!0),ne=new z_(L),Vt=new jM,P=new d2(L,gt,bt,Vt,Ot,he,ne),T=new L_(y),Z=new N_(y),rt=new Xx(L),Ce=new R_(L,rt),mt=new O_(L,rt,ne,Ce),lt=new H_(L,mt,rt,ne),Qt=new k_(L,Ot,P),yt=new I_(Vt),zt=new JM(y,T,Z,gt,Ot,Ce,yt),Et=new y2(y,Vt),Nt=new t2,xe=new a2(gt),Jt=new A_(y,T,Z,bt,lt,d,l),qt=new c2(y,lt,Ot),H=new _2(L,ne,Ot,bt),Gt=new C_(L,gt,ne),_e=new B_(L,gt,ne),ne.programs=zt.programs,y.capabilities=Ot,y.extensions=gt,y.properties=Vt,y.renderLists=Nt,y.shadowMap=qt,y.state=bt,y.info=ne}Tt();let j=new Kh(y,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=gt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=gt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(C){C!==void 0&&(X=C,this.setSize(G,et,!1))},this.getSize=function(C){return C.set(G,et)},this.setSize=function(C,V,Q=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,et=V,e.width=Math.floor(C*X),e.height=Math.floor(V*X),Q===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(G*X,et*X).floor()},this.setDrawingBufferSize=function(C,V,Q){G=C,et=V,X=Q,e.width=Math.floor(C*Q),e.height=Math.floor(V*Q),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,V,Q,tt){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,V,Q,tt),bt.viewport(I.copy(K).multiplyScalar(X).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,V,Q,tt){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,V,Q,tt),bt.scissor(F.copy(ut).multiplyScalar(X).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){bt.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(C=!0,V=!0,Q=!0){let tt=0;if(C){let W=!1;if(R!==null){let _t=R.texture.format;W=_t===Rf||_t===Af||_t===Tf}if(W){let _t=R.texture.type,Ft=_t===ri||_t===cr||_t===to||_t===na||_t===wf||_t===Sf,Kt=Jt.getClearColor(),Rt=Jt.getClearAlpha(),St=Kt.r,Zt=Kt.g,Lt=Kt.b;Ft?(m[0]=St,m[1]=Zt,m[2]=Lt,m[3]=Rt,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=St,x[1]=Zt,x[2]=Lt,x[3]=Rt,L.clearBufferiv(L.COLOR,0,x))}else tt|=L.COLOR_BUFFER_BIT}V&&(tt|=L.DEPTH_BUFFER_BIT),Q&&(tt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Nt.dispose(),xe.dispose(),Vt.dispose(),T.dispose(),Z.dispose(),lt.dispose(),Ce.dispose(),H.dispose(),zt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ys),j.removeEventListener("sessionend",br),Fi.stop()};function ct(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=ne.autoReset,V=qt.enabled,Q=qt.autoUpdate,tt=qt.needsUpdate,W=qt.type;Tt(),ne.autoReset=C,qt.enabled=V,qt.autoUpdate=Q,qt.needsUpdate=tt,qt.type=W}function Dt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function le(C){let V=C.target;V.removeEventListener("dispose",le),Ye(V)}function Ye(C){_n(C),Vt.remove(C)}function _n(C){let V=Vt.get(C).programs;V!==void 0&&(V.forEach(function(Q){zt.releaseProgram(Q)}),C.isShaderMaterial&&zt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,Q,tt,W,_t){V===null&&(V=Pt);let Ft=W.isMesh&&W.matrixWorld.determinant()<0,Kt=tu(C,V,Q,tt,W);bt.setMaterial(tt,Ft);let Rt=Q.index,St=1;if(tt.wireframe===!0){if(Rt=mt.getWireframeAttribute(Q),Rt===void 0)return;St=2}let Zt=Q.drawRange,Lt=Q.attributes.position,fe=Zt.start*St,ie=(Zt.start+Zt.count)*St;_t!==null&&(fe=Math.max(fe,_t.start*St),ie=Math.min(ie,(_t.start+_t.count)*St)),Rt!==null?(fe=Math.max(fe,0),ie=Math.min(ie,Rt.count)):Lt!=null&&(fe=Math.max(fe,0),ie=Math.min(ie,Lt.count));let de=ie-fe;if(de<0||de===1/0)return;Ce.setup(W,tt,Kt,Q,Rt);let Te,ue=Gt;if(Rt!==null&&(Te=rt.get(Rt),ue=_e,ue.setIndex(Te)),W.isMesh)tt.wireframe===!0?(bt.setLineWidth(tt.wireframeLinewidth*ft()),ue.setMode(L.LINES)):ue.setMode(L.TRIANGLES);else if(W.isLine){let kt=tt.linewidth;kt===void 0&&(kt=1),bt.setLineWidth(kt*ft()),W.isLineSegments?ue.setMode(L.LINES):W.isLineLoop?ue.setMode(L.LINE_LOOP):ue.setMode(L.LINE_STRIP)}else W.isPoints?ue.setMode(L.POINTS):W.isSprite&&ue.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ue.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))ue.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let kt=W._multiDrawStarts,we=W._multiDrawCounts,Bt=W._multiDrawCount,je=Rt?rt.get(Rt).bytesPerElement:1,jn=Vt.get(tt).currentProgram.getUniforms();for(let Mn=0;Mn<Bt;Mn++)jn.setValue(L,"_gl_DrawID",Mn),ue.render(kt[Mn]/je,we[Mn])}else if(W.isInstancedMesh)ue.renderInstances(fe,de,W.count);else if(Q.isInstancedBufferGeometry){let kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,we=Math.min(Q.instanceCount,kt);ue.renderInstances(fe,de,we)}else ue.render(fe,de)};function Pe(C,V,Q){C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=si,C.needsUpdate=!0,yi(C,V,Q),C.side=Ds,C.needsUpdate=!0,yi(C,V,Q),C.side=Oe):yi(C,V,Q)}this.compile=function(C,V,Q=null){Q===null&&(Q=C),g=xe.get(Q),g.init(V),v.push(g),Q.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),C!==Q&&C.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let tt=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _t=W.material;if(_t)if(Array.isArray(_t))for(let Ft=0;Ft<_t.length;Ft++){let Kt=_t[Ft];Pe(Kt,Q,W),tt.add(Kt)}else Pe(_t,Q,W),tt.add(_t)}),v.pop(),g=null,tt},this.compileAsync=function(C,V,Q=null){let tt=this.compile(C,V,Q);return new Promise(W=>{function _t(){if(tt.forEach(function(Ft){Vt.get(Ft).currentProgram.isReady()&&tt.delete(Ft)}),tt.size===0){W(C);return}setTimeout(_t,10)}gt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Je=null;function vi(C){Je&&Je(C)}function Ys(){Fi.stop()}function br(){Fi.start()}let Fi=new X0;Fi.setAnimationLoop(vi),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(C){Je=C,j.setAnimationLoop(C),C===null?Fi.stop():Fi.start()},j.addEventListener("sessionstart",Ys),j.addEventListener("sessionend",br),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(V),V=j.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,V,R),g=xe.get(C,v.length),g.init(V),v.push(g),it.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),$.setFromProjectionMatrix(it),Mt=this.localClippingEnabled,ot=yt.init(this.clippingPlanes,Mt),p=Nt.get(C,_.length),p.init(),_.push(p),j.enabled===!0&&j.isPresenting===!0){let _t=y.xr.getDepthSensingMesh();_t!==null&&wr(_t,V,-1/0,y.sortObjects)}wr(C,V,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(O,Y),st=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,st&&Jt.addToRenderList(p,C),this.info.render.frame++,ot===!0&&yt.beginShadows();let Q=g.state.shadowsArray;qt.render(Q,C,V),ot===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=p.opaque,W=p.transmissive;if(g.setupLights(),V.isArrayCamera){let _t=V.cameras;if(W.length>0)for(let Ft=0,Kt=_t.length;Ft<Kt;Ft++){let Rt=_t[Ft];xi(tt,W,C,Rt)}st&&Jt.render(C);for(let Ft=0,Kt=_t.length;Ft<Kt;Ft++){let Rt=_t[Ft];ce(p,C,Rt,Rt.viewport)}}else W.length>0&&xi(tt,W,C,V),st&&Jt.render(C),ce(p,C,V);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(y,C,V),Ce.resetDefaultState(),b=-1,w=null,v.pop(),v.length>0?(g=v[v.length-1],ot===!0&&yt.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function wr(C,V,Q,tt){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$.intersectsSprite(C)){tt&&pt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(it);let Ft=lt.update(C),Kt=C.material;Kt.visible&&p.push(C,Ft,Kt,Q,pt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$.intersectsObject(C))){let Ft=lt.update(C),Kt=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),pt.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),pt.copy(Ft.boundingSphere.center)),pt.applyMatrix4(C.matrixWorld).applyMatrix4(it)),Array.isArray(Kt)){let Rt=Ft.groups;for(let St=0,Zt=Rt.length;St<Zt;St++){let Lt=Rt[St],fe=Kt[Lt.materialIndex];fe&&fe.visible&&p.push(C,Ft,fe,Q,pt.z,Lt)}}else Kt.visible&&p.push(C,Ft,Kt,Q,pt.z,null)}}let _t=C.children;for(let Ft=0,Kt=_t.length;Ft<Kt;Ft++)wr(_t[Ft],V,Q,tt)}function ce(C,V,Q,tt){let W=C.opaque,_t=C.transmissive,Ft=C.transparent;g.setupLightsView(Q),ot===!0&&yt.setGlobalState(y.clippingPlanes,Q),tt&&bt.viewport(I.copy(tt)),W.length>0&&se(W,V,Q),_t.length>0&&se(_t,V,Q),Ft.length>0&&se(Ft,V,Q),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function xi(C,V,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[tt.id]===void 0&&(g.state.transmissionRenderTarget[tt.id]=new pi(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?ms:ri,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));let _t=g.state.transmissionRenderTarget[tt.id],Ft=tt.viewport||I;_t.setSize(Ft.z,Ft.w);let Kt=y.getRenderTarget();y.setRenderTarget(_t),y.getClearColor(z),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),st&&Jt.render(Q);let Rt=y.toneMapping;y.toneMapping=Ls;let St=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),g.setupLightsView(tt),ot===!0&&yt.setGlobalState(y.clippingPlanes,tt),se(C,Q,tt),P.updateMultisampleRenderTarget(_t),P.updateRenderTargetMipmap(_t),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Lt=0,fe=V.length;Lt<fe;Lt++){let ie=V[Lt],de=ie.object,Te=ie.geometry,ue=ie.material,kt=ie.group;if(ue.side===Oe&&de.layers.test(tt.layers)){let we=ue.side;ue.side=si,ue.needsUpdate=!0,Sr(de,Q,tt,Te,ue,kt),ue.side=we,ue.needsUpdate=!0,Zt=!0}}Zt===!0&&(P.updateMultisampleRenderTarget(_t),P.updateRenderTargetMipmap(_t))}y.setRenderTarget(Kt),y.setClearColor(z,q),St!==void 0&&(tt.viewport=St),y.toneMapping=Rt}function se(C,V,Q){let tt=V.isScene===!0?V.overrideMaterial:null;for(let W=0,_t=C.length;W<_t;W++){let Ft=C[W],Kt=Ft.object,Rt=Ft.geometry,St=tt===null?Ft.material:tt,Zt=Ft.group;Kt.layers.test(Q.layers)&&Sr(Kt,V,Q,Rt,St,Zt)}}function Sr(C,V,Q,tt,W,_t){C.onBeforeRender(y,V,Q,tt,W,_t),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(y,V,Q,tt,C,_t),W.transparent===!0&&W.side===Oe&&W.forceSinglePass===!1?(W.side=si,W.needsUpdate=!0,y.renderBufferDirect(Q,V,tt,W,C,_t),W.side=Ds,W.needsUpdate=!0,y.renderBufferDirect(Q,V,tt,W,C,_t),W.side=Oe):y.renderBufferDirect(Q,V,tt,W,C,_t),C.onAfterRender(y,V,Q,tt,W,_t)}function yi(C,V,Q){V.isScene!==!0&&(V=Pt);let tt=Vt.get(C),W=g.state.lights,_t=g.state.shadowsArray,Ft=W.state.version,Kt=zt.getParameters(C,W.state,_t,V,Q),Rt=zt.getProgramCacheKey(Kt),St=tt.programs;tt.environment=C.isMeshStandardMaterial?V.environment:null,tt.fog=V.fog,tt.envMap=(C.isMeshStandardMaterial?Z:T).get(C.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,St===void 0&&(C.addEventListener("dispose",le),St=new Map,tt.programs=St);let Zt=St.get(Rt);if(Zt!==void 0){if(tt.currentProgram===Zt&&tt.lightsStateVersion===Ft)return ve(C,Kt),Zt}else Kt.uniforms=zt.getUniforms(C),C.onBeforeCompile(Kt,y),Zt=zt.acquireProgram(Kt,Rt),St.set(Rt,Zt),tt.uniforms=Kt.uniforms;let Lt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Lt.clippingPlanes=yt.uniform),ve(C,Kt),tt.needsLights=Ki(C),tt.lightsStateVersion=Ft,tt.needsLights&&(Lt.ambientLightColor.value=W.state.ambient,Lt.lightProbe.value=W.state.probe,Lt.directionalLights.value=W.state.directional,Lt.directionalLightShadows.value=W.state.directionalShadow,Lt.spotLights.value=W.state.spot,Lt.spotLightShadows.value=W.state.spotShadow,Lt.rectAreaLights.value=W.state.rectArea,Lt.ltc_1.value=W.state.rectAreaLTC1,Lt.ltc_2.value=W.state.rectAreaLTC2,Lt.pointLights.value=W.state.point,Lt.pointLightShadows.value=W.state.pointShadow,Lt.hemisphereLights.value=W.state.hemi,Lt.directionalShadowMap.value=W.state.directionalShadowMap,Lt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Lt.spotShadowMap.value=W.state.spotShadowMap,Lt.spotLightMatrix.value=W.state.spotLightMatrix,Lt.spotLightMap.value=W.state.spotLightMap,Lt.pointShadowMap.value=W.state.pointShadowMap,Lt.pointShadowMatrix.value=W.state.pointShadowMatrix),tt.currentProgram=Zt,tt.uniformsList=null,Zt}function qe(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=jr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function ve(C,V){let Q=Vt.get(C);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function tu(C,V,Q,tt,W){V.isScene!==!0&&(V=Pt),P.resetTextureUnits();let _t=V.fog,Ft=tt.isMeshStandardMaterial?V.environment:null,Kt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fa,Rt=(tt.isMeshStandardMaterial?Z:T).get(tt.envMap||Ft),St=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Zt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Lt=!!Q.morphAttributes.position,fe=!!Q.morphAttributes.normal,ie=!!Q.morphAttributes.color,de=Ls;tt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(de=y.toneMapping);let Te=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ue=Te!==void 0?Te.length:0,kt=Vt.get(tt),we=g.state.lights;if(ot===!0&&(Mt===!0||C!==w)){let hn=C===w&&tt.id===b;yt.setState(tt,C,hn)}let Bt=!1;tt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==we.state.version||kt.outputColorSpace!==Kt||W.isBatchedMesh&&kt.batching===!1||!W.isBatchedMesh&&kt.batching===!0||W.isBatchedMesh&&kt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&kt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&kt.instancing===!1||!W.isInstancedMesh&&kt.instancing===!0||W.isSkinnedMesh&&kt.skinning===!1||!W.isSkinnedMesh&&kt.skinning===!0||W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null||kt.envMap!==Rt||tt.fog===!0&&kt.fog!==_t||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==yt.numPlanes||kt.numIntersection!==yt.numIntersection)||kt.vertexAlphas!==St||kt.vertexTangents!==Zt||kt.morphTargets!==Lt||kt.morphNormals!==fe||kt.morphColors!==ie||kt.toneMapping!==de||kt.morphTargetsCount!==ue)&&(Bt=!0):(Bt=!0,kt.__version=tt.version);let je=kt.currentProgram;Bt===!0&&(je=yi(tt,V,W));let jn=!1,Mn=!1,mn=!1,Me=je.getUniforms(),Wn=kt.uniforms;if(bt.useProgram(je.program)&&(jn=!0,Mn=!0,mn=!0),tt.id!==b&&(b=tt.id,Mn=!0),jn||w!==C){bt.buffers.depth.getReversed()?(k.copy(C.projectionMatrix),Tx(k),Ax(k),Me.setValue(L,"projectionMatrix",k)):Me.setValue(L,"projectionMatrix",C.projectionMatrix),Me.setValue(L,"viewMatrix",C.matrixWorldInverse);let Dn=Me.map.cameraPosition;Dn!==void 0&&Dn.setValue(L,xt.setFromMatrixPosition(C.matrixWorld)),Ot.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Me.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Mn=!0,mn=!0)}if(W.isSkinnedMesh){Me.setOptional(L,W,"bindMatrix"),Me.setOptional(L,W,"bindMatrixInverse");let hn=W.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Me.setValue(L,"boneTexture",hn.boneTexture,P))}W.isBatchedMesh&&(Me.setOptional(L,W,"batchingTexture"),Me.setValue(L,"batchingTexture",W._matricesTexture,P),Me.setOptional(L,W,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",W._indirectTexture,P),Me.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",W._colorsTexture,P));let hi=Q.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&Qt.update(W,Q,je),(Mn||kt.receiveShadow!==W.receiveShadow)&&(kt.receiveShadow=W.receiveShadow,Me.setValue(L,"receiveShadow",W.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Wn.envMap.value=Rt,Wn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&V.environment!==null&&(Wn.envMapIntensity.value=V.environmentIntensity),Mn&&(Me.setValue(L,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&eu(Wn,mn),_t&&tt.fog===!0&&Et.refreshFogUniforms(Wn,_t),Et.refreshMaterialUniforms(Wn,tt,X,et,g.state.transmissionRenderTarget[C.id]),jr.upload(L,qe(kt),Wn,P)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(jr.upload(L,qe(kt),Wn,P),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Me.setValue(L,"center",W.center),Me.setValue(L,"modelViewMatrix",W.modelViewMatrix),Me.setValue(L,"normalMatrix",W.normalMatrix),Me.setValue(L,"modelMatrix",W.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let hn=tt.uniformsGroups;for(let Dn=0,Tn=hn.length;Dn<Tn;Dn++){let Oi=hn[Dn];H.update(Oi,je),H.bind(Oi,je)}}return je}function eu(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Ki(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,V,Q){Vt.get(C.texture).__webglTexture=V,Vt.get(C.depthTexture).__webglTexture=Q;let tt=Vt.get(C);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let Q=Vt.get(C);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,Q=0){R=C,M=V,E=Q;let tt=!0,W=null,_t=!1,Ft=!1;if(C){let Rt=Vt.get(C);if(Rt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(L.FRAMEBUFFER,null),tt=!1;else if(Rt.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Rt.__hasExternalTextures)P.rebindTextures(C,Vt.get(C.texture).__webglTexture,Vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Lt=C.depthTexture;if(Rt.__boundDepthTexture!==Lt){if(Lt!==null&&Vt.has(Lt)&&(C.width!==Lt.image.width||C.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let St=C.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(Ft=!0);let Zt=Vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[V])?W=Zt[V][Q]:W=Zt[V],_t=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?W=Vt.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?W=Zt[Q]:W=Zt,I.copy(C.viewport),F.copy(C.scissor),N=C.scissorTest}else I.copy(K).multiplyScalar(X).floor(),F.copy(ut).multiplyScalar(X).floor(),N=Wt;if(bt.bindFramebuffer(L.FRAMEBUFFER,W)&&tt&&bt.drawBuffers(C,W),bt.viewport(I),bt.scissor(F),bt.setScissorTest(N),_t){let Rt=Vt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,Q)}else if(Ft){let Rt=Vt.get(C.texture),St=V||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.__webglTexture,Q||0,St)}b=-1},this.readRenderTargetPixels=function(C,V,Q,tt,W,_t,Ft){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Kt=Kt[Ft]),Kt){bt.bindFramebuffer(L.FRAMEBUFFER,Kt);try{let Rt=C.texture,St=Rt.format,Zt=Rt.type;if(!Ot.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-tt&&Q>=0&&Q<=C.height-W&&L.readPixels(V,Q,tt,W,he.convert(St),he.convert(Zt),_t)}finally{let Rt=R!==null?Vt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(L.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(C,V,Q,tt,W,_t,Ft){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Kt=Kt[Ft]),Kt){let Rt=C.texture,St=Rt.format,Zt=Rt.type;if(!Ot.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-tt&&Q>=0&&Q<=C.height-W){bt.bindFramebuffer(L.FRAMEBUFFER,Kt);let Lt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),L.readPixels(V,Q,tt,W,he.convert(St),he.convert(Zt),0);let fe=R!==null?Vt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(L.FRAMEBUFFER,fe);let ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ex(L,ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.deleteBuffer(Lt),L.deleteSync(ie),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,Q=0){C.isTexture!==!0&&(Xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let tt=Math.pow(2,-Q),W=Math.floor(C.image.width*tt),_t=Math.floor(C.image.height*tt),Ft=V!==null?V.x:0,Kt=V!==null?V.y:0;P.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,Ft,Kt,W,_t),bt.unbindTexture()},this.copyTextureToTexture=function(C,V,Q=null,tt=null,W=0){C.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,C=arguments[1],V=arguments[2],W=arguments[3]||0,Q=null);let _t,Ft,Kt,Rt,St,Zt,Lt,fe,ie,de=C.isCompressedTexture?C.mipmaps[W]:C.image;Q!==null?(_t=Q.max.x-Q.min.x,Ft=Q.max.y-Q.min.y,Kt=Q.isBox3?Q.max.z-Q.min.z:1,Rt=Q.min.x,St=Q.min.y,Zt=Q.isBox3?Q.min.z:0):(_t=de.width,Ft=de.height,Kt=de.depth||1,Rt=0,St=0,Zt=0),tt!==null?(Lt=tt.x,fe=tt.y,ie=tt.z):(Lt=0,fe=0,ie=0);let Te=he.convert(V.format),ue=he.convert(V.type),kt;V.isData3DTexture?(P.setTexture3D(V,0),kt=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),kt=L.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let we=L.getParameter(L.UNPACK_ROW_LENGTH),Bt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),je=L.getParameter(L.UNPACK_SKIP_PIXELS),jn=L.getParameter(L.UNPACK_SKIP_ROWS),Mn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,de.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),L.pixelStorei(L.UNPACK_SKIP_ROWS,St),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Zt);let mn=C.isDataArrayTexture||C.isData3DTexture,Me=V.isDataArrayTexture||V.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Wn=Vt.get(C),hi=Vt.get(V),hn=Vt.get(Wn.__renderTarget),Dn=Vt.get(hi.__renderTarget);bt.bindFramebuffer(L.READ_FRAMEBUFFER,hn.__webglFramebuffer),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Tn=0;Tn<Kt;Tn++)mn&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.get(C).__webglTexture,W,Zt+Tn),C.isDepthTexture?(Me&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.get(V).__webglTexture,W,ie+Tn),L.blitFramebuffer(Rt,St,_t,Ft,Lt,fe,_t,Ft,L.DEPTH_BUFFER_BIT,L.NEAREST)):Me?L.copyTexSubImage3D(kt,W,Lt,fe,ie+Tn,Rt,St,_t,Ft):L.copyTexSubImage2D(kt,W,Lt,fe,ie+Tn,Rt,St,_t,Ft);bt.bindFramebuffer(L.READ_FRAMEBUFFER,null),bt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Me?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(kt,W,Lt,fe,ie,_t,Ft,Kt,Te,ue,de.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,W,Lt,fe,ie,_t,Ft,Kt,Te,de.data):L.texSubImage3D(kt,W,Lt,fe,ie,_t,Ft,Kt,Te,ue,de):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,W,Lt,fe,_t,Ft,Te,ue,de.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,W,Lt,fe,de.width,de.height,Te,de.data):L.texSubImage2D(L.TEXTURE_2D,W,Lt,fe,_t,Ft,Te,ue,de);L.pixelStorei(L.UNPACK_ROW_LENGTH,we),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,je),L.pixelStorei(L.UNPACK_SKIP_ROWS,jn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Mn),W===0&&V.generateMipmaps&&L.generateMipmap(kt),bt.unbindTexture()},this.copyTextureToTexture3D=function(C,V,Q=null,tt=null,W=0){return C.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,C=arguments[2],V=arguments[3],W=arguments[4]||0),Xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,Q,tt,W)},this.initRenderTarget=function(C){Vt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,bt.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var oa=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ur=class extends Cn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=$n,u=$n,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends $e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new ye,f0=new ye,hl=[],d0=new ls,M2=new ye,Va=new oe,Ga=new cs,Ol=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,M2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),d0.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(d0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xr),Ga.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(i),t.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),f0.multiplyMatrices(i,Xr),Va.matrixWorld=f0,Va.raycast(t,hl);for(let a=0,o=hl.length;a<o;a++){let l=hl[a];l.instanceId=r,l.object=this,e.push(l)}hl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,Ef,Vi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ro=class extends us{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bl=new U,zl=new U,p0=new ye,Wa=new sa,fl=new cs,Xu=new U,m0=new U,Jh=class extends ai{constructor(t=new ge,e=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Bl.fromBufferAttribute(e,s-1),zl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Bl.distanceTo(zl);t.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,t.ray.intersectsSphere(fl)===!1)return;p0.copy(s).invert(),Wa.copy(t.ray).applyMatrix4(p0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){let g=u.getX(x),_=u.getX(x+1),v=dl(this,t,Wa,l,g,_);v&&e.push(v)}if(this.isLineLoop){let x=u.getX(m-1),p=u.getX(d),g=dl(this,t,Wa,l,x,p);g&&e.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){let g=dl(this,t,Wa,l,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=dl(this,t,Wa,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dl(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Bl.fromBufferAttribute(a,s),zl.fromBufferAttribute(a,r),e.distanceSqToSegment(Bl,zl,Xu,m0)>i)return;Xu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Xu);if(!(l<t.near||l>t.far))return{distance:l,point:m0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var g0=new U,v0=new U,kl=class extends Jh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)g0.fromBufferAttribute(e,s),v0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+g0.distanceTo(v0);t.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jh=class extends us{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},x0=new ye,Qh=new sa,pl=new cs,ml=new U,ao=class extends ai{constructor(t=new ge,e=new jh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;x0.copy(s).invert(),Qh.copy(t.ray).applyMatrix4(x0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,x=d;m<x;m++){let p=c.getX(m);ml.fromBufferAttribute(f,p),y0(ml,p,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,x=d;m<x;m++)ml.fromBufferAttribute(f,m),y0(ml,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function y0(n,t,e,i,s,r,a){let o=Qh.distanceSqToPoint(n);if(o<e){let l=new U;Qh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hl=class extends Cn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new U,s=[],r=[],a=[],o=new U,l=new ye;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Sn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Sn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oo=class extends Si{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tf=class extends oo{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var gl=new U,Yu=new Pf,Zu=new Pf,$u=new Pf,Ns=class extends Si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(gl.subVectors(s[0],s[1]).add(s[0]),c=gl);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(gl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Yu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,x,p),Zu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,x,p),$u.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(Yu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Zu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),$u.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Yu.calc(l),Zu.calc(l),$u.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _0(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function b2(n,t){let e=1-n;return e*e*t}function w2(n,t){return 2*(1-n)*n*t}function S2(n,t){return n*n*t}function $a(n,t,e,i){return b2(n,t)+w2(n,e)+S2(n,i)}function E2(n,t){let e=1-n;return e*e*e*t}function T2(n,t){let e=1-n;return 3*e*e*n*t}function A2(n,t){return 3*(1-n)*n*n*t}function R2(n,t){return n*n*n*t}function Ka(n,t,e,i,s){return E2(n,t)+T2(n,e)+A2(n,i)+R2(n,s)}var Vl=class extends Si{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ka(t,s.x,r.x,a.x,o.x),Ka(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ef=class extends Si{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ka(t,s.x,r.x,a.x,o.x),Ka(t,s.y,r.y,a.y,o.y),Ka(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends Si{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nf=class extends Si{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Si{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Si{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set($a(t,s.x,r.x,a.x),$a(t,s.y,r.y,a.y),$a(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(_0(o,l.x,c.x,u.x,f.x),_0(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:tf,CatmullRomCurve3:Ns,CubicBezierCurve:Vl,CubicBezierCurve3:ef,EllipseCurve:oo,LineCurve:Gl,LineCurve3:nf,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:ql,SplineCurve:Xl}),sf=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Yl[s.type]().fromJSON(s))}return this}},la=class extends sf{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Gl(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Wl(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Vl(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Xl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new oo(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fs=class n extends ge{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Sn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new U,h=new at,d=new U,m=new U,x=new U,p=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=e;_++){let v=i+_*u*s,y=Math.sin(v),S=Math.cos(v);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*S,a.push(f.x,f.y,f.z),h.x=_/e,h.y=M/(t.length-1),o.push(h.x,h.y);let E=l[3*M+0]*y,R=l[3*M+1],b=l[3*M+0]*S;c.push(E,R,b)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,S=y,M=y+t.length,E=y+t.length+1,R=y+1;r.push(S,M,R),r.push(E,R,M)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Fs=class n extends ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,u=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mi=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,x=[],p=i/2,g=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(d,2));function _(){let y=new U,S=new U,M=0,E=(e-t)/i;for(let R=0;R<=r;R++){let b=[],w=R/r,I=w*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,z=N*l+o,q=Math.sin(z),G=Math.cos(z);S.x=I*q,S.y=-w*i+p,S.z=I*G,f.push(S.x,S.y,S.z),y.set(q,E,G).normalize(),h.push(y.x,y.y,y.z),d.push(N,1-w),b.push(m++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let w=x[b][R],I=x[b+1][R],F=x[b+1][R+1],N=x[b][R+1];(t>0||b!==0)&&(u.push(w,I,N),M+=3),(e>0||b!==r-1)&&(u.push(I,F,N),M+=3)}c.addGroup(g,M,0),g+=M}function v(y){let S=m,M=new at,E=new U,R=0,b=y===!0?t:e,w=y===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,p*w,0),h.push(0,w,0),d.push(.5,.5),m++;let I=m;for(let F=0;F<=s;F++){let z=F/s*l+o,q=Math.cos(z),G=Math.sin(z);E.x=b*G,E.y=p*w,E.z=b*q,f.push(E.x,E.y,E.z),h.push(0,w,0),M.x=q*.5+.5,M.y=G*.5*w+.5,d.push(M.x,M.y),m++}for(let F=0;F<s;F++){let N=S+F,z=I+F;y===!0?u.push(z,z+1,N):u.push(z+1,z,N),R+=3}c.addGroup(g,R,y===!0?1:2),g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rf=class n extends ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new U,y=new U,S=new U;for(let M=0;M<e.length;M+=3)d(e[M+0],v),d(e[M+1],y),d(e[M+2],S),l(v,y,S,_)}function l(_,v,y,S){let M=S+1,E=[];for(let R=0;R<=M;R++){E[R]=[];let b=_.clone().lerp(y,R/M),w=v.clone().lerp(y,R/M),I=M-R;for(let F=0;F<=I;F++)F===0&&R===M?E[R][F]=b:E[R][F]=b.clone().lerp(w,F/I)}for(let R=0;R<M;R++)for(let b=0;b<2*(M-R)-1;b++){let w=Math.floor(b/2);b%2===0?(h(E[R][w+1]),h(E[R+1][w]),h(E[R][w])):(h(E[R][w+1]),h(E[R+1][w+1]),h(E[R+1][w]))}}function c(_){let v=new U;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function u(){let _=new U;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=p(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;a.push(y,1-S)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){let v=a[_+0],y=a[_+2],S=a[_+4],M=Math.max(v,y,S),E=Math.min(v,y,S);M>.9&&E<.1&&(v<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let _=new U,v=new U,y=new U,S=new U,M=new at,E=new at,R=new at;for(let b=0,w=0;b<r.length;b+=9,w+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),M.set(a[w+0],a[w+1]),E.set(a[w+2],a[w+3]),R.set(a[w+4],a[w+5]),S.copy(_).add(v).add(y).divideScalar(3);let I=p(S);x(M,w+0,_,I),x(E,w+2,v,I),x(R,w+4,y,I)}}function x(_,v,y,S){S<0&&_.x===1&&(a[v]=_.x-1),y.x===0&&y.z===0&&(a[v]=S/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var lo=class extends la{constructor(t){super(t),this.uuid=pa(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}},C2={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=J0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,f,h,d;if(i&&(r=U2(n,t,r,e)),n.length>80*e){o=c=n[0],l=u=n[1];for(let m=e;m<s;m+=e)f=n[m],h=n[m+1],f<o&&(o=f),h<l&&(l=h),f>c&&(c=f),h>u&&(u=h);d=Math.max(c-o,u-l),d=d!==0?32767/d:0}return co(r,a,e,o,l,d,0),a}};function J0(n,t,e,i,s){let r,a;if(s===q2(n,t,e,i)>0)for(r=t;r<e;r+=i)a=M0(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=M0(r,n[r],n[r+1],a);return a&&nc(a,a.next)&&(ho(a),a=a.next),a}function hr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(nc(e,e.next)||Qe(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function co(n,t,e,i,s,r,a){if(!n)return;!a&&r&&z2(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?I2(n,i,s,r):P2(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ho(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=L2(hr(n),t,e),co(n,t,e,i,s,r,2)):a===2&&D2(n,t,e,i,s,r):co(hr(n),t,e,i,s,r,1);break}}}function P2(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,h=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&Zr(s,o,r,l,a,c,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function I2(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=o<l?o<c?o:c:l<c?l:c,m=u<f?u<h?u:h:f<h?f:h,x=o>l?o>c?o:c:l>c?l:c,p=u>f?u>h?u:h:f>h?f:h,g=af(d,m,t,e,i),_=af(x,p,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&Zr(o,u,l,f,c,h,v.x,v.y)&&Qe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Zr(o,u,l,f,c,h,y.x,y.y)&&Qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&Zr(o,u,l,f,c,h,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Zr(o,u,l,f,c,h,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function L2(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!nc(s,r)&&j0(s,i,i.next,r)&&uo(s,r)&&uo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ho(i),ho(i.next),i=n=r),i=i.next}while(i!==n);return hr(i)}function D2(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&V2(a,o)){let l=Q0(a,o);a=hr(a,a.next),l=hr(l,l.next),co(a,t,e,i,s,r,0),co(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function U2(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=J0(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(H2(c));for(s.sort(N2),r=0;r<s.length;r++)e=F2(s[r],e);return e}function N2(n,t){return n.x-t.x}function F2(n,t){let e=O2(n,t);if(!e)return t;let i=Q0(e,n);return hr(i,i.next),hr(e,e.next)}function O2(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Zr(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),uo(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&B2(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function B2(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function z2(n,t,e,i){let s=n;do s.z===0&&(s.z=af(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,k2(s)}function k2(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function af(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function H2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Zr(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function V2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!G2(n,t)&&(uo(n,t)&&uo(t,n)&&W2(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||nc(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function nc(n,t){return n.x===t.x&&n.y===t.y}function j0(n,t,e,i){let s=xl(Qe(n,t,e)),r=xl(Qe(n,t,i)),a=xl(Qe(e,i,n)),o=xl(Qe(e,i,t));return!!(s!==r&&a!==o||s===0&&vl(n,e,t)||r===0&&vl(n,i,t)||a===0&&vl(e,n,i)||o===0&&vl(e,t,i))}function vl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xl(n){return n>0?1:n<0?-1:0}function G2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&j0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function uo(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function W2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Q0(n,t){let e=new of(n.i,n.x,n.y),i=new of(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function M0(n,t,e,i){let s=new of(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function of(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function q2(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ja=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];b0(t),w0(i,t);let a=t.length;e.forEach(b0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,w0(i,e[l]);let o=C2.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function b0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function w0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Zl=class n extends ge{constructor(t=new lo([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:X2,v,y=!1,S,M,E,R;g&&(v=g.getSpacedPoints(u),y=!0,h=!1,S=g.computeFrenetFrames(u,!1),M=new U,E=new U,R=new U),h||(p=0,d=0,m=0,x=0);let b=o.extractPoints(c),w=b.shape,I=b.holes;if(!Ja.isClockWise(w)){w=w.reverse();for(let st=0,ft=I.length;st<ft;st++){let L=I[st];Ja.isClockWise(L)&&(I[st]=L.reverse())}}let N=Ja.triangulateShape(w,I),z=w;for(let st=0,ft=I.length;st<ft;st++){let L=I[st];w=w.concat(L)}function q(st,ft,L){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ft,L)}let G=w.length,et=N.length;function X(st,ft,L){let Ht,gt,Ot,bt=st.x-ft.x,ne=st.y-ft.y,Vt=L.x-st.x,P=L.y-st.y,T=bt*bt+ne*ne,Z=bt*P-ne*Vt;if(Math.abs(Z)>Number.EPSILON){let rt=Math.sqrt(T),mt=Math.sqrt(Vt*Vt+P*P),lt=ft.x-ne/rt,zt=ft.y+bt/rt,Et=L.x-P/mt,Nt=L.y+Vt/mt,xe=((Et-lt)*P-(Nt-zt)*Vt)/(bt*P-ne*Vt);Ht=lt+bt*xe-st.x,gt=zt+ne*xe-st.y;let yt=Ht*Ht+gt*gt;if(yt<=2)return new at(Ht,gt);Ot=Math.sqrt(yt/2)}else{let rt=!1;bt>Number.EPSILON?Vt>Number.EPSILON&&(rt=!0):bt<-Number.EPSILON?Vt<-Number.EPSILON&&(rt=!0):Math.sign(ne)===Math.sign(P)&&(rt=!0),rt?(Ht=-ne,gt=bt,Ot=Math.sqrt(T)):(Ht=bt,gt=ne,Ot=Math.sqrt(T/2))}return new at(Ht/Ot,gt/Ot)}let O=[];for(let st=0,ft=z.length,L=ft-1,Ht=st+1;st<ft;st++,L++,Ht++)L===ft&&(L=0),Ht===ft&&(Ht=0),O[st]=X(z[st],z[L],z[Ht]);let Y=[],K,ut=O.concat();for(let st=0,ft=I.length;st<ft;st++){let L=I[st];K=[];for(let Ht=0,gt=L.length,Ot=gt-1,bt=Ht+1;Ht<gt;Ht++,Ot++,bt++)Ot===gt&&(Ot=0),bt===gt&&(bt=0),K[Ht]=X(L[Ht],L[Ot],L[bt]);Y.push(K),ut=ut.concat(K)}for(let st=0;st<p;st++){let ft=st/p,L=d*Math.cos(ft*Math.PI/2),Ht=m*Math.sin(ft*Math.PI/2)+x;for(let gt=0,Ot=z.length;gt<Ot;gt++){let bt=q(z[gt],O[gt],Ht);k(bt.x,bt.y,-L)}for(let gt=0,Ot=I.length;gt<Ot;gt++){let bt=I[gt];K=Y[gt];for(let ne=0,Vt=bt.length;ne<Vt;ne++){let P=q(bt[ne],K[ne],Ht);k(P.x,P.y,-L)}}}let Wt=m+x;for(let st=0;st<G;st++){let ft=h?q(w[st],ut[st],Wt):w[st];y?(E.copy(S.normals[0]).multiplyScalar(ft.x),M.copy(S.binormals[0]).multiplyScalar(ft.y),R.copy(v[0]).add(E).add(M),k(R.x,R.y,R.z)):k(ft.x,ft.y,0)}for(let st=1;st<=u;st++)for(let ft=0;ft<G;ft++){let L=h?q(w[ft],ut[ft],Wt):w[ft];y?(E.copy(S.normals[st]).multiplyScalar(L.x),M.copy(S.binormals[st]).multiplyScalar(L.y),R.copy(v[st]).add(E).add(M),k(R.x,R.y,R.z)):k(L.x,L.y,f/u*st)}for(let st=p-1;st>=0;st--){let ft=st/p,L=d*Math.cos(ft*Math.PI/2),Ht=m*Math.sin(ft*Math.PI/2)+x;for(let gt=0,Ot=z.length;gt<Ot;gt++){let bt=q(z[gt],O[gt],Ht);k(bt.x,bt.y,f+L)}for(let gt=0,Ot=I.length;gt<Ot;gt++){let bt=I[gt];K=Y[gt];for(let ne=0,Vt=bt.length;ne<Vt;ne++){let P=q(bt[ne],K[ne],Ht);y?k(P.x,P.y+v[u-1].y,v[u-1].x+L):k(P.x,P.y,f+L)}}}$(),ot();function $(){let st=s.length/3;if(h){let ft=0,L=G*ft;for(let Ht=0;Ht<et;Ht++){let gt=N[Ht];it(gt[2]+L,gt[1]+L,gt[0]+L)}ft=u+p*2,L=G*ft;for(let Ht=0;Ht<et;Ht++){let gt=N[Ht];it(gt[0]+L,gt[1]+L,gt[2]+L)}}else{for(let ft=0;ft<et;ft++){let L=N[ft];it(L[2],L[1],L[0])}for(let ft=0;ft<et;ft++){let L=N[ft];it(L[0]+G*u,L[1]+G*u,L[2]+G*u)}}i.addGroup(st,s.length/3-st,0)}function ot(){let st=s.length/3,ft=0;Mt(z,ft),ft+=z.length;for(let L=0,Ht=I.length;L<Ht;L++){let gt=I[L];Mt(gt,ft),ft+=gt.length}i.addGroup(st,s.length/3-st,1)}function Mt(st,ft){let L=st.length;for(;--L>=0;){let Ht=L,gt=L-1;gt<0&&(gt=st.length-1);for(let Ot=0,bt=u+p*2;Ot<bt;Ot++){let ne=G*Ot,Vt=G*(Ot+1),P=ft+Ht+ne,T=ft+gt+ne,Z=ft+gt+Vt,rt=ft+Ht+Vt;xt(P,T,Z,rt)}}}function k(st,ft,L){l.push(st),l.push(ft),l.push(L)}function it(st,ft,L){pt(st),pt(ft),pt(L);let Ht=s.length/3,gt=_.generateTopUV(i,s,Ht-3,Ht-2,Ht-1);Pt(gt[0]),Pt(gt[1]),Pt(gt[2])}function xt(st,ft,L,Ht){pt(st),pt(ft),pt(Ht),pt(ft),pt(L),pt(Ht);let gt=s.length/3,Ot=_.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);Pt(Ot[0]),Pt(Ot[1]),Pt(Ot[3]),Pt(Ot[1]),Pt(Ot[2]),Pt(Ot[3])}function pt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Pt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Y2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yl[s.type]().fromJSON(s)),new n(i,t.options)}},X2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-f),new at(h,1-m),new at(x,1-g)]:[new at(o,1-l),new at(u,1-f),new at(d,1-m),new at(p,1-g)]}};function Y2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fo=class n extends rf{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var $l=class n extends ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new U,f=new U,h=new U;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,p=d/i*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),o.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,p=(s+1)*(d-1)+m-1,g=(s+1)*(d-1)+m,_=(s+1)*d+m;a.push(x,p,_),a.push(p,g,_)}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ca=class n extends ge{constructor(t=new ql(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new at,u=new U,f=[],h=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(d,2));function x(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),_(),g()}function p(v){u=t.getPointAt(v/e,u);let y=a.normals[v],S=a.binormals[v];for(let M=0;M<=s;M++){let E=M/s*Math.PI*2,R=Math.sin(E),b=-Math.cos(E);l.x=b*y.x+R*S.x,l.y=b*y.y+R*S.y,l.z=b*y.z+R*S.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let S=(s+1)*(v-1)+(y-1),M=(s+1)*v+(y-1),E=(s+1)*v+y,R=(s+1)*(v-1)+y;m.push(S,M,R),m.push(M,E,R)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Yl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ve=class extends us{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=H0,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},an=class extends Ve{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function yl(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Z2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ua=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lf=class extends ua{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gp,endingEnd:gp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vp:r=t,o=2*e-i;break;case xp:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vp:a=t,l=2*i-e;break;case xp:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,p=x*m,g=-h*p+2*h*x-h*m,_=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*m+1,v=(-1-d)*p+(1.5+d)*x+.5*m,y=d*p-d*x;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+_*a[c+S]+v*a[l+S]+y*a[f+S];return r}},cf=class extends ua{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},uf=class extends ua{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yl(e,this.TimeBufferType),this.values=yl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yl(t.times,Array),values:yl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tl:e=this.InterpolantFactoryMethodDiscrete;break;case Dh:e=this.InterpolantFactoryMethodLinear;break;case vu:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tl;case this.InterpolantFactoryMethodLinear:return Dh;case this.InterpolantFactoryMethodSmooth:return vu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Z2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vu,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[h+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Dh;var fr=class extends Pi{constructor(t,e,i){super(t,e,i)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Tl;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends Pi{};hf.prototype.ValueTypeName="color";var ff=class extends Pi{};ff.prototype.ValueTypeName="number";var df=class extends ua{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kl=class extends Pi{InterpolantFactoryMethodLinear(t){return new df(this.times,this.values,this.getValueSize(),t)}};Kl.prototype.ValueTypeName="quaternion";Kl.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Pi{constructor(t,e,i){super(t,e,i)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Tl;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends Pi{};pf.prototype.ValueTypeName="vector";var mf=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},$2=new mf,gf=class{constructor(t){this.manager=t!==void 0?t:$2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gf.DEFAULT_MATERIAL_NAME="__DEFAULT";var vf=class extends ai{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Ku=new ye,S0=new U,E0=new U,xf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;S0.setFromMatrixPosition(t.matrixWorld),e.position.copy(S0),E0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(E0),e.updateMatrixWorld(),Ku.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ku)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var T0=new ye,qa=new U,Ju=new U,yf=class extends xf{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),qa.setFromMatrixPosition(t.matrixWorld),i.position.copy(qa),Ju.copy(i.position),Ju.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ju),i.updateMatrixWorld(),s.makeTranslation(-qa.x,-qa.y,-qa.z),T0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(T0)}},ha=class extends vf{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Jl=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var If="\\[\\]\\.:\\/",K2=new RegExp("["+If+"]","g"),Lf="[^"+If+"]",J2="[^"+If.replace("\\.","")+"]",j2=/((?:WC+[\/:])*)/.source.replace("WC",Lf),Q2=/(WCOD+)?/.source.replace("WCOD",J2),tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),eb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),nb=new RegExp("^"+j2+Q2+tb+eb+"$"),ib=["material","materials","bones","map"],_f=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K2,"")}static parseTrackName(t){let e=nb.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ib.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=_f;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QE=new Float32Array(1);var A0=new ye,jl=class{constructor(t,e,i=0,s=1/0){this.ray=new sa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return A0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(A0),this}intersectObject(t,e=!0,i=[]){return Mf(t,this,i,e),i.sort(R0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Mf(t[s],this,i,e);return i.sort(R0),i}};function R0(n,t){return n.distance-t.distance}function Mf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Mf(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var At=5.5,wt=8.8,Xt=2.3,tm=wt-2.35,sb=wt-1.05,em=2*(At+Xt),vs=em,Os=wt+Xt,Ii={left:{x:0,y:0,w:Xt,h:wt},front:{x:Xt,y:0,w:At,h:wt},right:{x:Xt+At,y:0,w:Xt,h:wt},back:{x:2*Xt+At,y:0,w:At,h:wt},top:{x:Xt,y:wt,w:At,h:Xt},bottom:{x:2*Xt+At,y:wt,w:At,h:Xt}},go=n=>tm+(sb-tm)*Math.min(1,Math.max(0,(Xt/2-n)/Xt)),Df=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},po=(n=0,t=.09,e=!1)=>sc(At,Xt,n,t,e);function sc(n,t,e,i,s,r=5){let a=2*(n+t),o=n/2-e,l=t/2-e,c=Math.max(.02,i-e),u=[],f=(p,g,_,v,y,S,M,E,R)=>{for(let b=0;b<=R;b++){let w=b/R;u.push({x:p+(_-p)*w,z:g+(v-g)*w,nx:y,nz:S,u:M+(E-M)*w})}},h=(p,g,_,v)=>{for(let y=1;y<r;y++){let S=_+Math.PI/2*(y/r),M=Math.cos(S),E=Math.sin(S);u.push({x:p+M*c,z:g+E*c,nx:M,nz:E,u:v-i+2*i*(y/r)})}},d=s?60:1,m=s?24:1;f(-o,-l+c,-o,l-c,-1,0,i,t-i,m);let x=(p,g,_,v,y)=>{let S=Math.atan2(_[1],_[0]),M=Math.atan2(v[1],v[0]);for(;M-S>Math.PI;)M-=2*Math.PI;for(;M-S<-Math.PI;)M+=2*Math.PI;for(let E=1;E<r;E++){let R=E/r,b=S+(M-S)*R,w=Math.cos(b),I=Math.sin(b);u.push({x:p+w*c,z:g+I*c,nx:w,nz:I,u:y-i+2*i*R})}};return x(-o+c,l-c,[-1,0],[0,1],t),f(-o+c,l,o-c,l,0,1,t+i,t+n-i,d),x(o-c,l-c,[0,1],[1,0],t+n),f(o,l-c,o,-l+c,1,0,t+n+i,2*t+n-i,m),x(o-c,-l+c,[1,0],[0,-1],2*t+n),f(o-c,-l,-o+c,-l,0,-1,2*t+n+i,a-i,d),x(-o+c,-l+c,[0,-1],[-1,0],a),u.push({x:-o,z:-l+c,nx:-1,nz:0,u:a+i}),u}var gs=class{constructor(){this.p=[],this.n=[],this.uv=[],this.t=[],this.c=[],this.e=[],this.i=[]}v(t,e,i,s,r,a,o,l,c,u,f,h=1,d=0){return this.p.push(t,e,i),this.n.push(s,r,a),this.uv.push(o,l),this.t.push(c,u,f),this.c.push(h,h,h),this.e.push(d),this.p.length/3-1}quad(t,e,i,s){this.i.push(t,e,i,t,i,s)}tri(t,e,i){this.i.push(t,e,i)}build(){let t=new ge;return t.setAttribute("position",new Yt(this.p,3)),t.setAttribute("normal",new Yt(this.n,3)),t.setAttribute("uv",new Yt(this.uv,2)),t.setAttribute("aT",new Yt(this.t,3)),t.setAttribute("color",new Yt(this.c,3)),this.e.some(Boolean)&&t.setAttribute("aE",new Yt(this.e,1)),t.setIndex(this.i),t}},pr=(n,t)=>[n/vs,1-t/Os];function xs({inset:n=0,y0:t,y1:e,capTop:i=!1,capBottom:s=!1,inside:r=!1,fine:a=!1,shade:o=null,skip:l=null,bevel:c=.07,rows:u=0}){let f=new gs,h=po(n,.09,a),d=r?-1:1,m=[],x=S=>s?t(S)+c:t(S),p=S=>i?e(S)-c:e(S),g=S=>h.map(M=>{let E=S(M),[R,b]=pr(M.u,wt-E),w=o?o(M,E):1;return f.v(M.x,E,M.z,M.nx*d,0,M.nz*d,R,b,M.nz,0,-M.nx,w)}),_=u||(o?6:1);for(let S=0;S<=_;S++)m.push(g(M=>x(M)+(p(M)-x(M))*(S/_)));let v=(S,M)=>{for(let E=0;E+1<h.length;E++)l&&l(h[E],h[E+1])||(r?f.quad(S[E],M[E],M[E+1],S[E+1]):f.quad(S[E],S[E+1],M[E+1],M[E]))};for(let S=0;S<m.length-1;S++)v(m[S],m[S+1]);let y=S=>{let M=S?1:-1,E=S?wt-0:0,R=S?e(h[0]):t(h[0]),b=null,w=4;for(let G=0;G<=w;G++){let et=Math.PI/2*(G/w),X=c*(1-Math.cos(et)),O=R-M*c*(1-Math.sin(et)),Y=h.map(K=>{let[ut,Wt]=pr(K.u,wt-O),$=[K.nx*Math.cos(et),M*Math.sin(et),K.nz*Math.cos(et)];return f.v(K.x-K.nx*X,O,K.z-K.nz*X,$[0]*d,$[1]*d,$[2]*d,ut,Wt,K.nz,0,-K.nx)});b&&(S?v(b,Y):v(Y,b)),b=Y}let I=S?Ii.top:Ii.bottom,F=h.map(G=>{let et=G.x-G.nx*c,X=G.z-G.nz*c,[O,Y]=pr(I.x+et+At/2,I.y+(S?X+Xt/2:Xt/2-X));return f.v(et,R,X,0,M*d,0,O,Y,1,0,0)}),[N,z]=pr(I.x+At/2,I.y+Xt/2),q=f.v(0,R,0,0,M*d,0,N,z,1,0,0);for(let G=0;G+1<F.length;G++)S!==r?f.tri(q,F[G],F[G+1]):f.tri(q,F[G+1],F[G])};return i&&y(!0),s&&y(!1),f.build()}var ic=[0,.02,.045,.08,.125,.18,.25],mo=.05,rb=.085,Uf=n=>mo*Math.max(0,1-n/.25)**2,Nf=n=>.3*Math.max(0,1-n/.06);function ab(){let n=At/2,t=Xt/2,e=rb,i=[],s=9,r=[[[-1,0],[0,1],Xt,0],[[0,1],[1,0],At,Xt],[[1,0],[0,-1],Xt,Xt+At],[[0,-1],[-1,0],At,2*Xt+At]],a=(l,c,u,f,h,d,m,x)=>i.push({x:l,z:c,bx:u[0]*Math.cos(d)+f[0]*Math.sin(d),bz:u[1]*Math.cos(d)+f[1]*Math.sin(d),nx:u[0]*Math.cos(h)+f[0]*Math.sin(h),nz:u[1]*Math.cos(h)+f[1]*Math.sin(h),u:m,e:x});for(let[l,c,u,f]of r){let h=l[0]*(l[0]?n:0)-c[0]*(u/2),d=l[1]*(l[1]?t:0)-c[1]*(u/2),m=u-2*e;for(let g of[...ic,m/2,...[...ic].reverse().map(_=>m-_)]){let _=Math.min(g,m-g),v=g<m/2?-1:1;a(h+c[0]*(e+g),d+c[1]*(e+g),l,c,v*Uf(_),0,f+e+g,Nf(_))}let x=h+c[0]*(u-e)-l[0]*e,p=d+c[1]*(u-e)-l[1]*e;for(let g=1;g<s;g++){let _=g/s,v=Math.PI/2*_;a(x+e*(l[0]*Math.cos(v)+c[0]*Math.sin(v)),p+e*(l[1]*Math.cos(v)+c[1]*Math.sin(v)),l,c,mo+(Math.PI/2-2*mo)*_,v,f+u-e+2*e*_,.3+.7*Math.sin(Math.PI*_))}}let o=i[0];return i.push({...o,u:em+e}),i}function Ff({y0:n,y1:t,top:e=!1}){let i=new gs,s=ab(),r=.07,a=e?1:-1,o=e?t:n,l=e?n:t,c=o(s[0]),u=[],f=(_,v,y,S,M,E,R,b,w)=>i.v(v,y,S,_.nx*Math.cos(M),a*Math.sin(M),_.nz*Math.cos(M),E,R,_.nz,0,-_.nx,b,w),h=(_,v,y,S,M=0)=>s.map(E=>f(E,E.x-E.bx*M,_(E),E.z-E.bz*M,v,...pr(E.u,wt-_(E)),y,Math.max(E.e,S)));for(let[_,v]of[[0,.1],[.008,.3],[.02,.74],[.045,.94],[.09,1]])u.push(h(y=>l(y)+a*_,0,v,0));for(let _ of[...ic].reverse())u.push(h(()=>c-a*(r+_),Uf(_),1,Nf(_)));for(let _=1;_<=8;_++){let v=_/8,y=Math.PI/2*v;u.push(h(()=>c-a*r*(1-Math.sin(y)),mo+(Math.PI/2-2*mo)*v,1,.3+.7*Math.sin(Math.PI*v),r*(1-Math.cos(y))))}let d=(_,v)=>{for(let y=0;y+1<s.length;y++)e?i.quad(_[y],_[y+1],v[y+1],v[y]):i.quad(_[y],v[y],v[y+1],_[y+1])};for(let _=0;_+1<u.length;_++)d(u[_],u[_+1]);let m=e?Ii.top:Ii.bottom,x=_=>s.map(v=>{let y=r+_,S=Math.max(-At/2+y,Math.min(At/2-y,v.x)),M=Math.max(-Xt/2+y,Math.min(Xt/2-y,v.z)),E=_?{...v,nx:v.nx,nz:v.nz}:v;return f(E,S,c,M,Math.PI/2-Uf(_),...pr(m.x+S+At/2,m.y+(e?M+Xt/2:Xt/2-M)),1,Nf(_))}),p=null;for(let _ of ic){let v=x(_);p&&d(p,v),p=v}let g=i.v(0,c,0,0,a,0,...pr(m.x+At/2,m.y+Xt/2),1,0,0);for(let _=0;_+1<p.length;_++)e?i.tri(g,p[_],p[_+1]):i.tri(g,p[_+1],p[_]);return i.build()}function rc({a:n,b:t,y:e,up:i=!0,fine:s=!1,skip:r=null}){let a=new gs,o=po(n,.09,s),l=po(t,.09,s),c=i?1:-1,u=o.map(h=>a.v(h.x,e(h),h.z,0,c,0,0,0,1,0,0)),f=l.map((h,d)=>a.v(h.x,e(o[d]),h.z,0,c,0,0,0,1,0,0));for(let h=0;h+1<o.length;h++)r&&r(o[h],o[h+1])||(i?a.quad(u[h],u[h+1],f[h+1],f[h]):a.quad(u[h],f[h],f[h+1],u[h+1]));return a.build()}var nm=(n,t)=>n.nz<-.5&&t.nz<-.5,ac=n=>n.nz>.5?wt-.78-1.02*(1-Df(1.72,2.3,Math.abs(n.x))):Math.abs(n.nx)>.5?wt-.78-.5*Df(.2,-1.1,n.z):wt-.78,ob=n=>.035*Math.sin(n*23.1)+.025*Math.sin(n*61.7+1.3)+.018*Math.sin(n*139.3),Of=n=>{let t=n.nz>.5?wt-2:n.nz<-.5?wt-.42:wt-2+1.5*Df(.95,-.1,n.z);return Math.min(wt-.32,t+(n.nz<-.5?0:ob(n.u)))};function oc(n,t,e){return xs({inset:e,y0:()=>n-t/2,y1:()=>n+t/2,fine:!0})}function im(n){let t=String(n).padStart(7,"0").slice(0,7).split("").map(Number),e=t.reduce((r,a,o)=>r+a*(o%2?1:3),0);t.push((10-e%10)%10);let i=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],s=i.map(r=>r.replace(/./g,a=>a==="0"?"1":"0"));return{digits:t.join(""),bits:"101"+t.slice(0,4).map(r=>i[r]).join("")+"01010"+t.slice(4).map(r=>s[r]).join("")+"101"}}var lb=[{n:16,data:12,ecc:12},{n:18,data:18,ecc:14},{n:20,data:22,ecc:18}];function sm(n){let t=[];for(let _=0;_<n.length;_++)/\d/.test(n[_])&&/\d/.test(n[_+1]||"")?(t.push(130+ +n.substr(_,2)),_++):t.push(n.charCodeAt(_)+1);let e=lb.find(_=>_.data>=t.length);if(!e)return null;for(t.length<e.data&&t.push(129);t.length<e.data;){let _=t.length+1,v=149*_%253+1,y=129+v;t.push(y<=254?y:y-254)}let i=[],s=[];for(let _=0,v=1;_<255;_++)i[_]=v,s[v]=_,v<<=1,v&256&&(v^=301);let r=(_,v)=>_&&v?i[(s[_]+s[v])%255]:0,a=[1];for(let _=1;_<=e.ecc;_++){let v=Array(a.length+1).fill(0);a.forEach((y,S)=>{v[S]^=y,v[S+1]^=r(y,i[_])}),a=v}let o=Array(e.ecc).fill(0);for(let _ of t){let v=_^o.shift();o.push(0);for(let y=0;y<e.ecc;y++)o[y]^=r(a[y+1],v)}let l=t.concat(o),c=e.n-2,u=Array.from({length:c},()=>Array(c).fill(null)),f=(_,v,y,S)=>{_<0&&(_+=c,v+=4-(c+4)%8),v<0&&(v+=c,_+=4-(c+4)%8),u[_][v]=l[y]>>7-S&1},h=(_,v,y)=>[[-2,-2],[-2,-1],[-1,-2],[-1,-1],[-1,0],[0,-2],[0,-1],[0,0]].forEach(([S,M],E)=>f(_+S,v+M,y,E)),d=(_,v)=>_.forEach(([y,S],M)=>f(y,S,v,M)),m=4,x=0,p=0;do{m===c&&x===0&&d([[c-1,0],[c-1,1],[c-1,2],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],p++),m===c-2&&x===0&&c%4&&d([[c-3,0],[c-2,0],[c-1,0],[0,c-4],[0,c-3],[0,c-2],[0,c-1],[1,c-1]],p++),m===c-2&&x===0&&c%8===4&&d([[c-3,0],[c-2,0],[c-1,0],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],p++),m===c+4&&x===2&&!(c%8)&&d([[c-1,0],[c-1,c-1],[0,c-3],[0,c-2],[0,c-1],[1,c-3],[1,c-2],[1,c-1]],p++);do m<c&&x>=0&&u[m][x]===null&&h(m,x,p++),m-=2,x+=2;while(m>=0&&x<c);m+=1,x+=3;do m>=0&&x<c&&u[m][x]===null&&h(m,x,p++),m+=2,x-=2;while(m<c&&x>=0);m+=3,x+=1}while(m<c||x<c);u[c-1][c-1]===null&&(u[c-1][c-1]=u[c-2][c-2]=1,u[c-1][c-2]=u[c-2][c-1]=0);let g=e.n;return Array.from({length:g},(_,v)=>Array.from({length:g},(y,S)=>S===0||v===g-1?1:v===0?S%2?0:1:S===g-1?v%2?1:0:u[v-1][S-1]))}var lc=4.4,oT=Math.sqrt(At*wt*100/4831.75),mr=.03528,vo='"Gothic","Hiragino Kaku Gothic ProN",sans-serif',cc='"Title","Times New Roman",serif',Bf='"Code",monospace',rm='"Num","Futura",sans-serif',qi=["\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5468\u308A\u306E|\u4EBA\u306E|\u5065\u5EB7\u306B|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u5065\u5EB7\u5897\u9032\u6CD5\u3067|\u7981\u3058\u3089\u308C\u3066\u3044\u308B|\u5834\u6240\u3067\u306F|\u55AB\u7159\u3067\u304D\u307E\u305B\u3093\u3002","\u671B\u307E\u306A\u3044|\u53D7\u52D5\u55AB\u7159\u304C|\u751F\u3058\u306A\u3044\u3088\u3046\u3001|\u5C4B\u5916\u3084|\u5BB6\u5EAD\u3067\u3082|\u5468\u56F2\u306E|\u72B6\u6CC1\u306B|\u914D\u616E\u3059\u308B\u3053\u3068\u304C\u3001|\u5065\u5EB7\u5897\u9032\u6CD5\u4E0A\u3001|\u7FA9\u52D9\u4ED8\u3051\u3089\u308C\u3066|\u3044\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u3042\u306A\u305F\u3060\u3051\u3067\u306A\u304F\u3001|\u5468\u308A\u306E\u4EBA\u304C|\u80BA\u304C\u3093\u3001|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3001|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3082|\u9AD8\u3081\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5B50\u4F9B\u306E|\u5065\u5EB7\u306B\u3082|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u305F\u3070\u3053\u306E|\u8AA4\u98F2\u3092|\u9632\u3050\u305F\u3081\u3001|\u4E73\u5E7C\u5150\u306E|\u624B\u304C|\u5C4A\u304B\u306A\u3044|\u6240\u306B|\u4FDD\u7BA1\u30FB\u5EC3\u68C4\u3092\u3002","\u598A\u5A20\u4E2D\u306E|\u55AB\u7159\u306F\u3001|\u80CE\u5150\u306E|\u767A\u80B2\u4E0D\u5168\u306E|\u307B\u304B\u3001|\u65E9\u7523\u3084|\u51FA\u751F\u4F53\u91CD\u306E|\u6E1B\u5C11\u3001|\u4E73\u5E7C\u5150|\u7A81\u7136\u6B7B|\u75C7\u5019\u7FA4\u306E|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],Xi=["\u55AB\u7159\u306F\u3001|\u69D8\u3005\u306A|\u75BE\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u3001|\u3042\u306A\u305F\u306E|\u5065\u5EB7\u5BFF\u547D\u3092|\u77ED\u304F\u3059\u308B|\u304A\u305D\u308C\u304C|\u3042\u308A\u307E\u3059\u3002|\u30CB\u30B3\u30C1\u30F3\u306B\u306F|\u4F9D\u5B58\u6027\u304C|\u3042\u308A\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u80BA\u304C\u3093\u3092|\u306F\u3058\u3081\u3001|\u3042\u306A\u305F\u304C|\u69D8\u3005\u306A|\u304C\u3093\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u52D5\u8108\u786C\u5316\u3084|\u8840\u6813\u5F62\u6210\u50BE\u5411\u3092|\u5F37\u3081\u3001|\u3042\u306A\u305F\u304C|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3084|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u80BA\u6C17\u816B\u306A\u3069|\u6162\u6027\u9589\u585E\u6027|\u80BA\u75BE\u60A3|\uFF08\uFF23\uFF2F\uFF30\uFF24\uFF09\u306B|\u306A\u308A\u3001|\u547C\u5438\u56F0\u96E3\u3068\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u6B6F\u5468\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],Yi="20\u6B73\u672A\u6E80\u306E|\u8005\u306E|\u55AB\u7159\u306F\u3001|\u6CD5\u5F8B\u3067|\u7981\u3058\u3089\u308C\u3066|\u3044\u307E\u3059\u3002",cb=["\u30CB\u30B3\u30C1\u30F3\u30FB\u30BF\u30FC\u30EB\u306E","\u6442\u53D6\u91CF\u306F\u3001\u5438\u3044\u65B9\u306B\u3088\u308A","\u88FD\u54C1\u306B\u8868\u793A\u3055\u308C\u305F","\u5024\u3068\u306F\u7570\u306A\u308A\u307E\u3059\u3002"],Ue=(n,t)=>{let e=document.createElement("canvas");return e.width=Math.round(n),e.height=Math.round(t),e},ub=n=>{let t=parseInt(n.slice(1),16),e=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);return .2126*e(t>>16)+.7152*e(t>>8&255)+.0722*e(t&255)},vr=n=>ub(n)>.2?"#0b0b0d":"#ffffff",zf={gold:"#ff0000",silver:"#00ff00",holo:"#0000ff",none:"#000000",emboss:"#000000"},xo=class{constructor(t,e=null){this.S=t,this.only=e;let i=(e?Ii[e].w:vs)*t,s=(e?Ii[e].h:Os)*t;this.color=Ue(i,s),this.foil=Ue(i,s),this.relief=Ue(i/2,s/2)}close(){for(let t of[this.color,this.foil,this.relief])t.width=t.height=0}panel(t,e){if(this.only&&this.only!==t)return;let i=Ii[t],s=this.S,r=this.only?i.x:0,a=this.only?i.y:0;for(let[o,l,c]of[["color",this.color,s],["foil",this.foil,s],["relief",this.relief,s/2]]){let u=l.getContext("2d");u.save(),u.setTransform(c,0,0,c,(i.x-r)*c,(i.y-a)*c),u.beginPath(),u.rect(0,0,i.w,i.h),u.clip(),u.imageSmoothingQuality="high",e(u,o,i),u.restore()}}stamp(t,e,i){let s=i.img.width*i.k*(i.kx||1),r=i.img.height*i.k,a=i.x-s/2,o=i.y-r/2;if(e==="color"){i.fx!=="emboss"&&t.drawImage(i.img,a,o,s,r);return}if(e==="relief"){if(i.fx!=="emboss")return;t.drawImage(this.tint(i,"#ff0000"),a,o,s,r);return}i.fx!=="emboss"&&t.drawImage(i.plate&&i.fx==="auto"?i.plate:i.edgePlate&&i.fx!=="none"?i.edgePlate:this.tint(i,zf[i.fx]||"#000"),a,o,s,r)}tint(t,e){let i=e;if(t.cache||={},t.cache[i])return t.cache[i];let s=Math.min(1,1e3/t.img.width),r=Ue(t.img.width*s,t.img.height*s),a=r.getContext("2d");return a.drawImage(t.img,0,0,r.width,r.height),a.globalCompositeOperation="source-in",a.fillStyle=e,a.fillRect(0,0,r.width,r.height),t.cache={[i]:r},r}draw(t,e,i){let s=t.base,r=e.ink?.(t)||vr(s),a=e.title||cc,o=(h,d,m)=>{h.fillStyle=d==="color"?s:"#000",h.fillRect(0,0,m.w,m.h)},l=(h,d,m,x,p,g,_={})=>{let v=_.fx||"none";h.font=`${_.weight||500} ${g}px ${_.font||vo}`,h.textAlign=_.align||"left",h.textBaseline=_.baseline||"alphabetic","letterSpacing"in h&&(h.letterSpacing=(_.track||0)*g+"px");let y=_.max,S=1,M=h.measureText(m).width;return y&&M>y&&(S=y/M),h.save(),h.translate(x,p),h.scale(S,_.keep?1:S),h.fillStyle=d==="color"?v==="none"?_.color||r:v==="gold"?"#e9c877":"#dfe6ee":d==="foil"?zf[v]:v==="none"?"#000":"#b00000",(d!=="relief"||v!=="none")&&h.fillText(m,0,0),h.restore(),"letterSpacing"in h&&(h.letterSpacing="0px"),Math.min(M,y||M)},c=(h,d,m,x,p,g,_={})=>l(h,d,t.brand,m,x,p,{font:a,weight:700,fx:t.brandFx,align:"center",track:.04,max:g,..._}),u=(h,d,m)=>{h.fillStyle=h.strokeStyle=d==="color"?t.brandFx==="gold"?"#e9c877":"#e6edf5":d==="foil"?zf[t.brandFx]:"#b00000",m(h)},f=(h,d,m)=>({g:h,plate:d,p:m,sheet:this,S:this.S,cfg:t,base:s,ink:r,art:i,put:x=>this.stamp(h,d,x),text:(...x)=>l(h,d,...x),brand:(...x)=>c(h,d,...x),logo:(...x)=>tn(h,...x),plated:x=>u(h,d,x),notice:(x,p,g,_)=>this.block(h,d,x,p,g,_)});this.panel("front",(h,d,m)=>{o(h,d,m),e.front(f(h,d,m))}),this.panel("back",(h,d,m)=>{o(h,d,m),e.back(f(h,d,m))}),this.panel("left",(h,d,m)=>{o(h,d,m),e.side(f(h,d,m),"left"),h.translate(Xt,0),h.rotate(Math.PI/2),cb.forEach((x,p)=>l(h,d,x,2.5,.665+p*.35,7.7*mr,{track:.02})),l(h,d,"\u30BF\u30FC\u30EB",6.3,.98,7.7*mr),l(h,d,t.tar+"mg",8.52,.98,7.7*mr,{align:"right"}),l(h,d,"\u30CB\u30B3\u30C1\u30F3",6.3,1.36,7.7*mr),l(h,d,t.nic.toFixed(1)+"mg",8.52,1.36,7.7*mr,{align:"right"}),t.filter&&l(h,d,t.filter,6.3,1.74,7.7*mr,{max:2.22})}),this.panel("right",(h,d,m)=>{if(o(h,d,m),e.side(f(h,d,m),"right"),d==="color"&&(om(h,.52,.56,r,"\u7D19","\u7BB1"),om(h,1.42,.56,r,"\u30D7\u30E9","\u30D5\u30A3\u30EB\u30E0")),h.translate(0,wt),h.rotate(-Math.PI/2),d==="color"){let x=im(t.jan),p=.0264,g=x.bits.length*p,_=.52,v=.42;h.fillStyle="#fff",h.fillRect(_-.17,v-.07,g+.34,1.12),h.fillStyle="#0b0b0d",[...x.bits].forEach((y,S)=>{y==="1"&&h.fillRect(_+S*p,v,p*1.02,S<3||S>63||S>30&&S<36?.86:.76)});for(let[y,S]of[[0,x.digits.slice(0,4)],[1,x.digits.slice(4)]])[...S].forEach((M,E)=>l(h,d,M,_+(y?36:3)*p+(E+.5)*7*p,v+.97,.235,{font:rm,align:"center",color:"#0b0b0d"}))}l(h,d,"\u304A\u554F\u3044\u5408\u308F\u305B\u5148  0120-000-000",.36,1.86,.19,{max:2.15}),e.mark(f(h,d,m),"side"),l(h,d,(t.kana?t.kana+"\u30FB":"")+"\u30DC\u30C3\u30AF\u30B9  "+t.count+"\u672C\u5165",2.92,1.3,.22,{max:3.4}),l(h,d,t.maker,2.92,1.66,.2,{font:a,weight:700,track:.08,max:3.4})}),this.panel("top",(h,d,m)=>{o(h,d,m),e.top(f(h,d,m))}),this.panel("bottom",(h,d,m)=>{if(o(h,d,m),e.bottom?.(f(h,d,m)),d==="color"){let x=t.code?sm(t.code):[],p=.92/x.length;h.fillStyle=r,x.forEach((g,_)=>g.forEach((v,y)=>{v&&(h.beginPath(),h.arc(.42+(y+.5)*p,.42+(_+.5)*p,p*.46,0,7),h.fill())}))}l(h,d,t.code.replace(/(...)(?=.)/g,"$1 "),.4,1.68,.24,{font:Bf,max:1.6,keep:!0}),e.mark(f(h,d,m),"bottom"),l(h,d,"BOX",2.78,1.5,.2,{font:rm,align:"center",track:.2}),l(h,d,"\u8CDE\u5473\u671F\u9650",4.45,.72,.25,{align:"center",fx:t.brandFx}),l(h,d,t.best,4.45,1.13,.33,{font:Bf,align:"center"}),l(h,d,t.lot,4.45,1.5,.33,{font:Bf,align:"center"})})}block(t,e,i,s,r,{ink:a,glow:o,edge:l=.055,edgeInk:c=o,blur:u=1}){if(e!=="color")return;let f=.34,h=At-.46,d=r-s,m=null;for(let p=0;p<=1.5;p+=.125){let g=i.flatMap(([v,y],S)=>{let M=(y-p)*mr;return t.font=`400 ${M}px ${vo}`,hb(t,v,h,M).map((E,R)=>({ln:E,s:M,gap:S&&!R?M*.34:0}))}),_=g.reduce((v,y)=>v+y.s*1.2+y.gap,0);(!m||m.h>d&&_<m.h||_<=d&&g.length<m.lines.length)&&(m={lines:g,h:_,pt:i[0][1]-p})}this.typePt=m.pt;let x=Math.min(1,d/m.h);t.textAlign="left",t.textBaseline="alphabetic",t.lineJoin="round";for(let p of[0,1,2]){let g=r-m.h*x;t.shadowColor=o,t.shadowBlur=[.34,.1,0][p]*this.S*u,t.fillStyle=a,t.globalAlpha=1;for(let _ of m.lines)g+=(_.s*1.2+_.gap)*x,t.font=`400 ${_.s}px ${vo}`,p===2&&(t.strokeStyle=c,t.lineWidth=_.s*l,t.strokeText(_.ln,f,g-_.s*.24)),t.fillText(_.ln,f,g-_.s*.24)}t.shadowBlur=0,t.shadowColor="transparent"}},am=new WeakMap,Bs=(n,t)=>{let e=am.get(n),i;if(e||am.set(n,e={}),i=e[t])return i;i=e[t]=Ue(n.width,n.height);let s=i.getContext("2d");return s.drawImage(n,0,0),s.globalCompositeOperation="source-in",s.fillStyle=t,s.fillRect(0,0,i.width,i.height),i},gr=null,kf=new Map,Hf=n=>{gr=n,kf.clear()};function tn(n,t,e,i){if(!gr)return 0;let s=String(n.fillStyle),r=s[0]==="#"?kf.get(s):null;if(!r){r=Ue(gr.width,gr.height);let o=r.getContext("2d");o.drawImage(gr,0,0),o.globalCompositeOperation="source-in",o.fillStyle=s[0]==="#"?s:"#e9c877",o.fillRect(0,0,r.width,r.height),s[0]==="#"&&kf.set(s,r)}let a=i*gr.height/gr.width;return n.drawImage(r,t-i/2,e-a*.46,i,a),a}function hb(n,t,e,i){let s=t.split("|"),r=o=>n.measureText(o).width-(/[、。]$/.test(o)?i*.3:0),a=Array(s.length+1).fill(null);a[s.length]=[0,0,[]];for(let o=s.length-1;o>=0;o--)for(let l=o+1,c="";l<=s.length;l++){c+=s[l-1];let u=r(c);if(u>e&&l>o+1)break;let f=a[l];if(!f)continue;let h=[f[0]+1,f[1]+(l===s.length?0:((e-u)/i)**2),[c,...f[2]]];(!a[o]||h[0]<a[o][0]||h[0]===a[o][0]&&h[1]<a[o][1])&&(a[o]=h)}return a[0][2]}var zs=n=>{let t=parseInt(n.slice(1),16);return e=>`rgba(${t>>16},${t>>8&255},${t&255},${e})`};function om(n,t,e,i,s,r){let o=s==="\u30D7\u30E9";n.save(),n.translate(t,e),n.rotate(-Math.PI/2),n.strokeStyle=n.fillStyle=i,n.lineWidth=.05,n.lineJoin="round";for(let l of[0,Math.PI])n.save(),n.rotate(l),n.beginPath(),o?(n.moveTo(-.26,.06),n.lineTo(-.26,-.26),n.lineTo(.26-.1,-.26)):n.arc(0,0,.26,Math.PI*.98,Math.PI*1.78),n.stroke(),n.beginPath(),o?(n.moveTo(.26+.03,-.26),n.lineTo(.26-.12,-.26-.09),n.lineTo(.26-.12,-.26+.09)):(n.translate(.26*Math.cos(Math.PI*1.78),.26*Math.sin(Math.PI*1.78)),n.rotate(Math.PI*.28),n.moveTo(.12,0),n.lineTo(-.03,-.09),n.lineTo(-.03,.09)),n.closePath(),n.fill(),n.restore();n.textAlign="center",n.textBaseline="middle",n.font=`700 ${o?.2:.25}px ${vo}`,n.fillText(s,0,.015),n.font=`500 0.12px ${vo}`,n.fillText(r,0,.26+.12),n.restore()}function ga(n,t,e,i){n.beginPath(),n.lineWidth=i*.13,n.lineCap="round";for(let s=0;s<6;s++){let r=s*Math.PI/3,a=Math.cos(r),o=Math.sin(r);n.moveTo(t,e),n.lineTo(t+a*i,e+o*i);for(let[l,c]of[[.5,.34],[.76,.22]])for(let u of[-1,1]){let f=r+u*.95;n.moveTo(t+a*i*l,e+o*i*l),n.lineTo(t+a*i*l+Math.cos(f)*i*c,e+o*i*l+Math.sin(f)*i*c)}}n.stroke()}var yo=(n,t=0,e=12)=>{let i=Array.from({length:10},(r,a)=>{let o=a*Math.PI/5-Math.PI/2+t,l=n*(a%2?.545:1.14);return[Math.cos(o)*l,Math.sin(o)*l]}),s=[];return i.forEach((r,a)=>{let o=i[(a+9)%10],l=i[(a+1)%10],c=a%2?.22:.4,u=[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c],f=[r[0]+(l[0]-r[0])*c,r[1]+(l[1]-r[1])*c];for(let h=0;h<=e;h++){let d=h/e,m=1-d;s.push([m*m*u[0]+2*m*d*r[0]+d*d*f[0],m*m*u[1]+2*m*d*r[1]+d*d*f[1]])}}),s};function Wi(n,t,e,i,s=0){n.beginPath(),yo(i,s,5).forEach(([r,a],o)=>n[o?"lineTo":"moveTo"](t+r,e+a)),n.closePath(),n.fill()}function lm(n,t,e,i){let s=Ue(256,256),r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.fillStyle=r.strokeStyle=e,r.globalAlpha=i;for(let[a,o,l]of[[64,64,40],[192,192,40],[192,64,9],[64,192,9]])n(r,a,o,l);return s}var cm=(n,t,e)=>{let i=a=>[1,3,5].map(o=>parseInt(a.slice(o,o+2),16)),s=i(n),r=i(t);return"#"+s.map((a,o)=>Math.round(a+(r[o]-a)*e).toString(16).padStart(2,"0")).join("")},Vf=(n,t)=>n.tip!=="theme"?"#fbfaf6":t.paper||cm(n.base,"#ffffff",.9);function um(n,t,e){let r=Math.round(2284.8),a=3.15*272,o=Ue(640,r),l=Ue(640,r),c=o.getContext("2d"),u=l.getContext("2d"),f=n.tip==="theme",h={gold:["#c08a35","#ffe9ac","#e2b458"],silver:["#aeb9c6","#ffffff","#cfd8e2"],none:null}[n.ring],d=Vf(n,t),m=(y,S=!0)=>{y(c,"c"),S&&y(u,"f")},x=(y,S,M)=>{if(!h)return cm(n.base,"#ffffff",.5);let E=y.createLinearGradient(0,0,640,0);for(let R=0;R<=8;R++)E.addColorStop(R/8,h[[0,1,2,1][R%4]]);return E},p=(y,S)=>S==="c"?x(y):h?"#0044bb":"#00c800";c.fillStyle=d,c.fillRect(0,0,640,r),u.fillStyle="#00c800",u.fillRect(0,0,640,r);for(let y=a;y<r;y+=7)c.fillStyle=`rgba(110,112,120,${y%14<7?.045:.085})`,c.fillRect(0,y,640,3);c.fillStyle={theme:n.base,cork:"#d98f45",white:"#fdfcf8",black:"#16161a"}[n.tip],c.fillRect(0,0,640,a);let g=7,_=()=>(g=g*16807%2147483647)/2147483647;if(n.tip==="cork")for(let y=0;y<620;y++)c.fillStyle=_()<.68?"rgba(255,214,150,.42)":"rgba(142,78,28,.3)",c.beginPath(),c.ellipse(_()*640,_()*a,4+_()*14,4+_()*10,_()*3,0,7),c.fill();if(f){let y={g:c,f:u,both:m,foil:p,metal:h,light:d,cw:640,tip:a,art:e,cfg:n};t.cigTip(y),t.cigBand(y);for(let S=0;S<9;S++)for(let M=0;M<4;M++)c.globalAlpha=.1,c.fillStyle=c.strokeStyle=n.base,t.motif(c,(M+S%2/2)*640/4+60,a+210+S*142,30),c.globalAlpha=1}else h&&m((y,S)=>{y.fillStyle=p(y,S),y.fillRect(0,a-40,640,20),y.fillRect(0,a-12,640,6)});c.fillStyle="rgba(0,0,0,.09)",c.fillRect(640/2,0,2,r),c.fillStyle=f||n.tip==="black"?"rgba(255,255,255,.4)":"rgba(60,36,14,.5)";for(let[y,S]of(t.holes||[1.22,1.32]).entries())for(let M=6;M<640;M+=20)c.beginPath(),c.arc(M+(y%2?10:0),S*272,2.1,0,7),c.fill();let v=f?n.base:"#27406e";return c.textAlign="center",c.fillStyle=v,t.cigName({g:c,both:m,foil:p,metal:h,name:v,cw:640,tip:a,theme:f,art:e,cfg:n}),{color:o,foil:l}}function hm(n,t,e){let i=e/2,s=e/256;t.fillStyle="#8080ff",Wi(t,i,i,58*s,0);let r=n.createRadialGradient(i,i-6*s,6*s,i,i,62*s);r.addColorStop(0,"#3a2f2a"),r.addColorStop(.7,"#7d6c60"),r.addColorStop(1,"#b9aa9b"),n.save(),n.shadowColor="rgba(255,255,255,.9)",n.shadowOffsetY=3*s,n.shadowBlur=2*s,n.fillStyle=r,Wi(n,i,i,54*s,0),n.restore()}var fm=n=>()=>(n=n*16807%2147483647)/2147483647,li=(n,t,e)=>new U(n,t,e),uc=class{constructor(){this.position=[],this.normal=[],this.uv=[],this.color=[]}tri(t,e,i,s=null,r=null){let a=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])),o=a.dot(e)<0?[0,2,1]:[0,1,2];o[1]===2&&a.negate(),a.normalize();for(let l of o){this.position.push(t[l].x,t[l].y,t[l].z);let c=r?r[l]:a;this.normal.push(c.x,c.y,c.z),this.color.push(...Array.isArray(i[0])?i[l]:i),this.uv.push(...s?s[l]:[.75,.5])}}quad(t,e,i,s,r,a,o,l){let c=(f,h)=>f&&h.map(d=>f[d]),u=Array.isArray(a[0]);this.tri([t,e,i],r,u?c(a,[0,1,2]):a,c(o,[0,1,2]),c(l,[0,1,2])),this.tri([t,i,s],r,u?c(a,[0,2,3]):a,c(o,[0,2,3]),c(l,[0,2,3]))}geometry(t=!1,e=0){let i=new ge;for(let[s,r]of[["position",3],["normal",3],["uv",2],["color",3]])i.setAttribute(s,new Yt(this[s],r));return t&&i.rotateX(Math.PI),i.translate(0,e,0)}};function dm(n,t){let e=new uc,i=36,s=[1,1,1],r=[[1,0],[.962,0],[.958,-.05],[.93,-.03],[.86,-.016],[.66,-.006],[.36,.002],[0,0]],a=(u,f)=>.01*(Math.sin(u*4.1+1)*Math.sin(f*3.7+2)+.5*Math.sin(u*9.3+f*7.1)),o=(u,f)=>{let[h,d]=r[u],m=f/i*2*Math.PI,x=h*Math.cos(m),p=h*Math.sin(m);return li(x*n,(d+(u>2?a(x,p):0))*n,p*n)},l=(u,f)=>{let h=u===2?.98:r[u][0],d=f/i*2*Math.PI;return[.5+.5*h*Math.cos(d),.5-.5*h*Math.sin(d)]},c=(u,f)=>{let d=o(u,f).divideScalar(n),m=Math.hypot(d.x,d.z),x=(r[Math.min(u+1,7)][1]-r[u-1][1])/(r[Math.min(u+1,7)][0]-r[u-1][0]),p=(a(d.x+.02,d.z)-a(d.x-.02,d.z))/(2*.02),g=(a(d.x,d.z+.02)-a(d.x,d.z-.02))/(2*.02);return li(-(m?d.x/m*x:0)-p,1,-(m?d.z/m*x:0)-g).normalize()};for(let u=0;u<r.length-1;u++)for(let f=0;f<i;f++){let h=f+1,d=u===1?li(-Math.cos(f/i*2*Math.PI),0,-Math.sin(f/i*2*Math.PI)):li(0,1,0),m=u>2?[c(u,f),c(u,h),c(u+1,h),c(u+1,f)]:null;e.quad(o(u,f),o(u,h),o(u+1,h),o(u+1,f),d,s,[l(u,f),l(u,h),l(u+1,h),l(u+1,f)],m)}return e.geometry(!1,t)}function pm(n){let e=fm(11),i=p=>{let g=Float32Array.from({length:102400},e);for(let v=0;v<2;v++)for(let[y,S]of[[1,320],[320,1]]){let M=new Float32Array(102400);for(let E=0;E<320;E++){let R=0;for(let b=-p;b<=p;b++)R+=g[E*S+(b+320)%320*y];for(let b=0;b<320;b++)M[E*S+b*y]=R/(2*p+1),R+=g[E*S+(b+p+1)%320*y]-g[E*S+(b-p+320)%320*y]}g=M}let _=0;for(let v of g)_+=(v-.5)**2;return _=Math.sqrt(_/g.length),g.map(v=>(v-.5)/_)},s=i(0),r=i(1),a=i(4),o=i(15),l=new Float32Array(320*320);for(let p=0;p<l.length;p++)l[p]=.3*s[p]+.75*r[p]+1.3*a[p]+2.2*o[p];let c=Ue(320,320),u=Ue(320,320),f=c.getContext("2d"),h=u.getContext("2d"),d=f.createImageData(320,320),m=h.createImageData(320,320),x=(p,g)=>l[(g+320)%320*320+(p+320)%320];for(let p=0;p<320;p++)for(let g=0;g<320;g++){let _=p*320+g,v=Math.hypot(g+.5-320/2,p+.5-320/2)/(320/2),y=v>.955,S=Math.min(1,Math.max(0,(.955-v)/.1)),M=y?.97:(.925+.016*s[_]+.02*r[_]+.016*a[_]+.022*o[_])*(.6+.4*Math.sqrt(S))+(r[_]>2.6?.05:0),E=y?0:x(g+1,p)-x(g-1,p),R=y?0:x(g,p+1)-x(g,p-1),b=Math.hypot(E*.22,R*.22,1);d.data.set([M*250,M*250,M*246,255],_*4),m.data.set([128-E*.22/b*127,128+R*.22/b*127,1/b*127+128,255],_*4)}return f.putImageData(d,0,0),h.putImageData(m,0,0),n?.(f,h,320),{color:c,normal:u}}function mm(n){let t=Ue(2,1),e=t.getContext("2d");return e.fillStyle="#fff",e.fillRect(0,0,2,1),e.fillStyle=n,e.fillRect(0,0,1,1),t}function gm(n,t){let e=new uc,i=Array(4).fill([.25,.5]),s=fm(29),r=40,a=.11,o=p=>.03+.97*Math.exp((p+.01)/.026),l=p=>{let g=.94*Math.min(1,o(p*.6));return[g,g*(.93+.05*g),g*(.8+.18*g)]},c=(p,g,_)=>{let v=_/r*2*Math.PI;return li(p*n*Math.cos(v),g,p*n*Math.sin(v))},u=Array.from({length:r},()=>.964+.01*s());u.push(u[0]);for(let p=0;p<r;p++){let g=(p+.5)/r*2*Math.PI,_=li(-Math.cos(g),0,-Math.sin(g)),v=[u[p],u[p+1]];e.quad(c(1,0,p),c(1,0,p+1),c(v[1],0,p+1),c(v[0],0,p),li(0,1,0),[.95,.94,.92],i);for(let[y,S]of[[0,-.03],[-.03,-a]])e.quad(c(v[0],y,p),c(v[1],y,p+1),c(v[1],S,p+1),c(v[0],S,p),_,[l(y),l(y),l(S),l(S)],i);e.tri([li(0,-a+.01,0),c(.97,-a+.01,p),c(.97,-a+.01,p+1)],li(0,1,0),[.03,.012,.005])}let f=[[.27,.112,.036],[.35,.162,.056],[.2,.078,.025],[.43,.222,.086],[.15,.055,.018],[.31,.132,.042],[.5,.29,.125],[.24,.094,.03]],h=[-1,-.5,0,.5,1],d=n*.955,m=(p,g,_,v,y,S,M)=>{let E=s()*6.283,R=li(Math.cos(E),0,Math.sin(E)),b=li(-Math.sin(E),0,Math.cos(E)),w=(s()-.5)*(s()<.2?1.6:.55)*v,I=li((s()-.5)*.3,0,(s()-.5)*.3),F=(s()-.5)*.06,N=M?.006:a,z=(et,X,O)=>{let Y=li(p,_-N*O,g).addScaledVector(R,v*et).addScaledVector(b,X*y*(1-.35*et*et)+w*(1-et*et)).addScaledVector(I,N*O);O||(Y.y+=F*v*et);let K=Math.hypot(Y.x,Y.z);return K>d&&(Y.x*=d/K,Y.z*=d/K),Y.y>-.004&&(Y.y=-.004),Y},q=(et,X=1)=>{let O=Math.min(1.1,o(et.y))*X;return[S[0]*O,S[1]*O,S[2]*O]},G=li(0,1,0);for(let et=0;et<4;et++){let X=h[et],O=h[et+1];for(let K of[1,-1]){let ut=[z(X,K,0),z(O,K,0),z(O,K,1),z(X,K,1)];e.quad(...ut,b.clone().multiplyScalar(K),ut.map(Wt=>q(Wt,.8)))}let Y=[z(X,1,0),z(O,1,0),z(O,-1,0),z(X,-1,0)];e.quad(...Y,G,Y.map(K=>q(K)))}for(let et of[-1,1]){let X=[z(et,1,0),z(et,-1,0),z(et,-1,1),z(et,1,1)];e.quad(...X,R.clone().multiplyScalar(et),X.map(O=>q(O,.8)))}},x=260;for(let p=0;p<x;p++){let g=n*.92*Math.sqrt((p+.5)/x),_=p*2.39996+s()*.4,v=f[s()*f.length|0],y=.75+.5*s();m(g*Math.cos(_),g*Math.sin(_),-.008-.016*s()**1.8,.018+.026*s(),.0052+.0048*s(),v.map(S=>S*y))}for(let p=0;p<9;p++){let g=n*.75*Math.sqrt(s()),_=s()*6.283,v=f[s()*f.length|0];m(g*Math.cos(_),g*Math.sin(_),-.005,.022+.022*s(),.013+.01*s(),v.map(y=>y*1.05),!0)}return e.geometry(!0,t)}function hc(n,...t){let e=new ge,i=[n,...t],s=i.reduce((o,l)=>o+l.attributes.position.count,0),r=[],a=0;for(let[o,l]of[["position",3],["normal",3],["uv",2],["color",3]]){let c=new Float32Array(s*l).fill(1),u=0;for(let f of i)f.attributes[o]&&c.set(f.attributes[o].array,u),u+=f.attributes.position.count*l;e.setAttribute(o,new $e(c,l))}return i.forEach((o,l)=>{let c=r.length,u=o.index?o.index.count:o.attributes.position.count;for(let f=0;f<u;f++)r.push(a+(o.index?o.index.getX(f):f));e.addGroup(c,u,l),a+=o.attributes.position.count}),e.setIndex(r),e}var xr={value:null};{let t=new Uint8Array(262144),e=1234567;for(let s=0;s<t.length;s++)e=Math.imul(e,1103515245)+12345&2147483647,t[s]=e>>16;let i=xr.value=new ur(t,256,256);i.wrapS=i.wrapT=wi,i.minFilter=i.magFilter=sn,i.needsUpdate=!0}var Li={value:1},va=`
uniform sampler2D uGrit; uniform float uCalm; vec3 mh3(vec2 p){ return texelFetch(uGrit, ivec2(p) & 255, 0).rgb; }
float mn(vec2 p){ vec2 i = floor(p), f = p - i; return textureLod(uGrit, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r; }
float mn3(vec3 p){ float k = floor(p.z), f = p.z - k; f = f * f * (3. - 2. * f); return mix(mn(p.xy + k * 17.3), mn(p.xy + (k + 1.) * 17.3), f); }
vec3 sandAt(vec2 p){ vec2 c = floor(p), f = p - c, id = c; float d = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), r = o + mh3(c + o).xy - f; float e = dot(r, r); if (e < d) { d = e; id = c + o; } } return mh3(id + 71.) * 2. - 1.; }
vec3 sand(vec2 q){ // q\uFF1A\u5398\u7C73\u3002\u4E00\u7C92\u5927\u7EA6 0.1 \u6BEB\u7C73\uFF1B\u79BB\u8FDC\u4E86\u5C31\u5E76\u6210\u5927\u4E00\u70B9\u7684\u7C92\uFF0C\u4E0D\u4F1A\u95EA\u6210\u96EA\u82B1
 float s = .0085, l = max(log2(max(length(dFdx(q)), length(dFdy(q))) * 1.25 / s), 0.), k = floor(l); return mix(sandAt(q / (s * exp2(k))), sandAt(q / (s * exp2(k + 1.)) + 17.), l - k); }
float hair(vec2 q, float px){ // \u62C9\u4E1D\uFF1Aq.x \u987A\u7740\u7EB9\uFF0Cq.y \u6A2A\u8FC7\u7EB9\uFF0C\u5398\u7C73\u3002\u4E09\u79CD\u7C97\u7EC6\uFF0C\u7EC6\u5230\u770B\u4E0D\u6E05\u5C31\u6DE1\u6389\u3002px\uFF1A\u4E00\u4E2A\u50CF\u7D20\u591A\u5BBD\uFF0C\u5199\u5728 if \u91CC\u9762\u7684\u8981\u5148\u5728\u5916\u9762\u7B97\u597D
 float v = 0., w = 60., k = .55; for (int i = 0; i < 3; i++) { v += (mn(vec2(q.x * (.5 + float(i) * .9) + float(i) * 7.3, q.y * w)) - .5) * k * (1. - smoothstep(.3, .9, px * w)); w *= 2.3; k = .8; } return v; }
float hair(vec2 q){ return hair(q, max(length(vec2(dFdx(q.y), dFdy(q.y))), 1e-5)); }`,fb=`
 { vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .16), a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary + (1. - uCalm) * .006, .25)); }`,db=(n,t)=>`
 { float L = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (L > ${n.toFixed(2)}) outgoingLight *= (${n.toFixed(2)} + ${(t-n).toFixed(2)} * (1. - exp((${n.toFixed(2)} - L) / ${(t-n).toFixed(2)}))) / L; }
#include <opaque_fragment>`,vm=n=>n.replace("varying vec3 vNormal","centroid varying vec3 vNormal");function pn(n,{key:t,cm:e=[1,1],dir:i="u",hair:s=0,run:r=1,from:a=.62,to:o=1.2,pars:l="",shade:c="",light:u="",after:f="",vertex:h="",vpars:d=""}={}){return s&&(n.defines={...n.defines,USE_UV:""}),n.onBeforeCompile=m=>{m.uniforms.uGrit=xr,m.uniforms.uCalm=Li,m.vertexShader=m.vertexShader.replace("#include <normal_pars_vertex>",vm(jt.normal_pars_vertex)).replace("#include <common>",`#include <common>
varying vec3 vPos;`+d).replace("#include <begin_vertex>",`#include <begin_vertex>
 vPos = position;`+h),m.fragmentShader=m.fragmentShader.replace("#include <normal_pars_fragment>",vm(jt.normal_pars_fragment)).replace("#include <common>",`#include <common>
varying vec3 vPos;${va}${l}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${s?`{ vec2 q = vUv * vec2(${e[0].toFixed(3)}, ${e[1].toFixed(3)}) * vec2(${(i==="u"?r:1).toFixed(2)}, ${(i==="u"?1:r).toFixed(2)}); float b = hair(${i==="u"?"q":"q.yx"}); mat3 fr = getTangentFrame(-vViewPosition, nonPerturbedNormal, vUv); normal = normalize(normal + fr[${i==="u"?1:0}] * b * ${s.toFixed(3)}); roughnessFactor *= 1. + b * .5; diffuseColor.rgb *= 1. + b * .16; }`:""}${c}`).replace("#include <lights_physical_fragment>","#include <lights_physical_fragment>"+fb+u).replace("#include <opaque_fragment>",f+db(a,o))},n.customProgramCacheKey=()=>"metal-"+t,n}var fc=(n,t,e=.26)=>`
 { float sv = ${t}; if (sv > .02) { vec3 g = sand(${n}); normal = normalize(normal + g * ${e.toFixed(2)} * sv); roughnessFactor = mix(roughnessFactor, .27 + .12 * g.x, sv); diffuseColor.rgb *= 1. + (.16 * g.y - .05) * sv; } }`;var _o=[["matte","\u54D1\u5149"],["gloss","\u4EAE\u819C"],["pearl","\u73E0\u5149"],["rainbow","\u6781\u5149"],["star","\u661F\u5C18"]],Gf={value:0};function xm(){let n={uPlate:{value:null},uFilm:{value:1},uAmt:{value:.6}},t=new an({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.06,vertexColors:!0});return t.userData.u=n,t.onBeforeCompile=e=>{Object.assign(e.uniforms,n,{uCalm:Li,uGrit:xr,uGild:Gf});let i=s=>s.replace("varying vec3 vNormal","centroid varying vec3 vNormal");e.vertexShader=e.vertexShader.replace("#include <normal_pars_vertex>",i(jt.normal_pars_vertex)).replace("#include <common>",`#include <common>
attribute vec3 aT; attribute float aE; centroid varying vec3 vT; centroid varying float vE;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vT = normalMatrix * aT; vE = aE;`),e.fragmentShader=e.fragmentShader.replace("#include <normal_pars_fragment>",i(jt.normal_pars_fragment)).replace("#include <common>",`#include <common>
${va}
centroid varying vec3 vT; centroid varying float vE; uniform sampler2D uPlate; /* \u7EA2\uFF1A\u70EB\u94F6\uFF0C\u7EFF\uFF1A\u956D\u5C04\uFF0C\u84DD\uFF1A\u538B\u51F8\u7684\u5B57\uFF0C\u900F\u660E\uFF1A\u8B66\u793A\u6587\u5360\u7684\u5730\u65B9 */ uniform float uFilm, uAmt, uGild;
vec3 rainbow(float t){ return .5 + .5 * cos(6.28318 * (t + vec3(0., .33, .67))); }
vec2 h22(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
vec3 plate(vec2 uv){ return vec3(0., texture2D(uPlate, uv).rg); }
float lift(vec2 uv){ vec4 f = texture2D(uPlate, uv); return f.b + .22 * clamp(f.r + f.g, 0., 1.); }
vec4 laminate(vec2 q, float a, float b){ // colour, strength
  if (uFilm < 1.5) return vec4(0.);
  if (uFilm < 2.5) return vec4(mix(vec3(1.), rainbow(a * 1.6 + b + q.y * .05), .4), .3);
  if (uFilm < 3.5) return vec4(rainbow(a * 2.6 + b * 1.4 + q.x * .07 + q.y * .05), .5 + .5 * smoothstep(-.4, .6, sin((q.x * .5 + q.y) * .9 + a * 9.)));
  vec3 col = rainbow(a * 1.8 + b + q.y * .08) * .22; float s = .5;
  for (int k = 0; k < 2; k++) { float z = k == 0 ? 2.6 : 7.; vec2 g = q * z, c = floor(g), r = h22(c + float(k) * 19.); vec2 f = fract(g) - .2 - .6 * r; float rad = k == 0 ? .1 + .13 * r.y : .16; float tw = pow(.5 + .5 * cos((a * cos(r.x * 6.28) + b * sin(r.y * 6.28)) * 16. + r.x * 40.), 4.); col += (1. - smoothstep(rad * .7, rad, length(f))) * tw * mix(rainbow(r.x + a * 2.), vec3(1.), .3) * 2.; }
  return vec4(col, 1.);
}`).replace("#include <map_fragment>",`#include <map_fragment>
 vec3 fk = plate(vMapUv); float inkL = dot(sampledDiffuseColor.rgb, vec3(.3, .59, .11)); float metalK = clamp(fk.r + fk.g, 0., 1.);
 vec3 goldC = mix(vec3(.42, .23, .05), vec3(1., .76, .32), smoothstep(.0, .55, inkL)), silvC = mix(vec3(.36, .41, .50), vec3(.97, .98, 1.), smoothstep(.04, .5, inkL)); float paleK = 1.; { float hi = max(sampledDiffuseColor.r, max(sampledDiffuseColor.g, sampledDiffuseColor.b)), sat = (hi - min(sampledDiffuseColor.r, min(sampledDiffuseColor.g, sampledDiffuseColor.b))) / max(hi, .001); silvC = mix(silvC, sampledDiffuseColor.rgb * 1.55 + .035, smoothstep(.12, .5, sat) * .85); paleK = metalK * (1. - smoothstep(.12, .42, sat)) * smoothstep(.42, .78, inkL); /* \u53EA\u6709\u7EAF\u94F6\u7684\u7B94\uFF1B\u753B\u91CC\u7684\u738B\u51A0\u989C\u8272\u6DF1\uFF0C\u4E0D\u6492 */ paleK = max(paleK, uGild * metalK * smoothstep(.05, .30, inkL)); }
 diffuseColor.rgb = mix(diffuseColor.rgb, goldC, fk.r); diffuseColor.rgb = mix(diffuseColor.rgb, silvC, fk.g); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.25 + .03, fk.b);
 vec4 pk = texture2D(uPlate, vMapUv); float up = pk.b;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = uFilm < .5 ? .62 : .46; roughnessFactor = mix(roughnessFactor, .2, metalK); roughnessFactor = mix(roughnessFactor, .28, fk.b * .8);").replace("#include <metalnessmap_fragment>","float metalnessFactor = clamp(metalK * .6 + fk.b * .42, 0., 1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec2 dx = dFdx(vMapUv), dy = dFdy(vMapUv); float h0 = lift(vMapUv); vec2 dh = vec2(lift(vMapUv + dx) - h0, lift(vMapUv + dy) - h0) * .016;
   vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 g = sign(det) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(det) * normal - g); }${fc("vMapUv * vec2(15.6, 11.1)","paleK")}`).replace("#include <clearcoat_normal_fragment_maps>","clearcoatNormal = mix(clearcoatNormal, normal, step(.001, up)); clearcoatNormal = normalize(clearcoatNormal);").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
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
#include <opaque_fragment>`)},t}var Wf={value:1};function ym(n){return()=>new Ke({transparent:!0,depthWrite:!1,side:Oe,toneMapped:!1,blending:ds,blendSrc:ps,blendDst:Ci,uniforms:{uCalm:Li,uGlare:Wf,uS:{value:n},uCr:{value:0},uFade:{value:1}},vertexShader:`attribute vec3 aT; varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform float uCr;
vec3 n3(vec3 p){ return vec3(sin(p.y * 2.3 + p.z * 1.7) + sin(p.x * 4.1 - p.y * 3.3), sin(p.z * 2.9 + p.x * 1.9) + sin(p.y * 5.1 + p.x * 2.7), sin(p.x * 2.1 + p.y * 2.6) + sin(p.z * 4.4 - p.x * 3.7)); }
void main(){ vUv = uv; vec3 p = position; p += n3(p) * .17 * uCr; p.xz *= 1. - .28 * uCr; p.y += (sin(p.x * 3.1) + sin(p.z * 4.7 + p.x)) * .22 * uCr; vec3 nn = normalize(normal + n3(p * 1.6) * .34 * uCr); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * nn; vT = normalMatrix * aT; vP = mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform sampler2D uS; uniform float uCr, uFade, uCalm, uGlare; float aa = 0.; // \u4E00\u4E2A\u50CF\u7D20\u91CC\u53CD\u5149\u65B9\u5411\u8F6C\u4E86\u591A\u5C11\uFF1A\u8F6C\u5F97\u591A\u7684\u5730\u65B9\uFF08\u68F1\u4E0A\uFF09\u706F\u7BA1\u81EA\u5DF1\u7CCA\u5F00\uFF0C\u4E0D\u788E\u6210\u4E00\u8282\u4E00\u8282
float band(float x, float c, float w, float soft){ soft += aa; return smoothstep(w + soft, w - soft, abs(x - c)) * min(1., (w + .02) / (w + .02 + aa * .5)); }
float lamps(vec3 R){ float az = atan(R.x, R.z), el = asin(clamp(R.y, -1., 1.)), s = az + el * .55; float up = smoothstep(-.75, .15, el) * smoothstep(1.35, .8, el);
 float v = band(s, -1.13, .062, .012) + band(s, -.985, .012, .006) * .7 + band(s, -.30, .05, .012) * .85 + band(s, -.20, .010, .005) * .5 + band(s, .36, .035, .01) * .7 + band(s, .92, .07, .014) + band(s, 1.09, .012, .006) * .6 + band(s, 1.9, .10, .02) * .9 + band(s, 2.16, .02, .01) * .6 + band(s, -1.95, .09, .02) * .8 + band(s, -2.7, .06, .02) * .7 + band(s, 2.85, .05, .02) * .6;
 return v * up + smoothstep(.98, 1.12, el) * smoothstep(1.45, 1.3, el) * 1.1 + band(el, .66, .05, .02) * smoothstep(.6, 0., abs(R.x)) * .5; }
void main(){
 vec3 N = normalize(vN), T = normalize(vT), V = normalize(-vP); float flipN = dot(N, V) < 0. ? -1. : 1.; vec4 pl = texture2D(uS, vec2(vUv.x, 1. - vUv.y)); vec2 g = pl.rg * vec2(1., -1.) * (1. + uCr * 1.5); vec3 B = cross(N, T); N = normalize(N - T * g.x - B * g.y) * flipN;
 vec3 R = reflect(-V, N); float nv = clamp(dot(N, V), 0., 1.), F = .05 + .95 * pow(1. - nv, 5.); vec2 fo = pl.ba; float two = 1. + fo.r * 1.3;
 aa = min(.5 * (length(dFdx(R)) + length(dFdy(R))) + (1. - uCalm) * .34, .6); float key = lamps(R) * uGlare, sky = .35 + .65 * smoothstep(-.5, .9, R.y);
 float spec = key * (.085 + F * 1.9) * two + sky * (F * .30 + .0008) * two + fo.g * (.022 + key * .22) + uCr * key * .30;
 float veil = .0012 * two + uCr * .03 + fo.g * .008; spec = min(spec, 1.7); gl_FragColor = vec4((vec3(.95, .975, 1.) * spec + vec3(.82, .88, .96) * veil) * uFade, clamp(veil * 2. + spec * .55, 0., .92) * uFade); }`})}var pb="smokesager",ya=typeof Re>"u"?{}:Re,_m="queen",qf=n=>_m=n,ks=n=>n+(ya[n]?"?v="+ya[n][0]:""),bo=(n,t=_m)=>{let e="assets/"+t+"/"+n;return ks(ya[e]?e:"assets/"+n)},_a=n=>bo(n+".webp"),xa=n=>new URL(n,location.href).href,mb=n=>new Promise(t=>setTimeout(t,n)),Mo=new Map,Mm=new Set,dc=import.meta.url,pc=globalThis.caches?caches.open(pb).catch(()=>null):Promise.resolve(null);async function mc(n){let t=await pc,e=new Set(t?(await t.keys()).map(i=>i.url):[]);return Object.keys(ya).filter(i=>(!/^assets\/[^/]+\//.test(i)||i.startsWith("assets/"+n+"/"))&&!e.has(xa(ks(i))))}async function bm(n,t){for(let e=0;;e++){let i=0,s,r=new AbortController,a=()=>{clearTimeout(s),s=setTimeout(()=>r.abort(),15e3)};try{a();let o=await fetch(n,{signal:r.signal}),l=o.headers.get("content-type")||"";if(!o.ok||l.includes("text/html"))throw Error(n+" "+o.status);let c=[];if(o.body)for(let h=o.body.getReader();;){let{done:d,value:m}=await h.read();if(d)break;a(),c.push(m),i+=m.length,t(m.length)}else c.push(await o.arrayBuffer());let u=new Blob(c,{type:l}),f=await pc;if(!u.size)throw Error(n+" \u7A7A\u7684");return f&&await f.put(xa(n),new Response(u,{headers:{"content-type":l}})).then(()=>Mm.add(n),()=>{}),u}catch(o){if(t(-i),e>=3)throw o;await mb(500*2**e)}finally{clearTimeout(s)}}}function gc(n,t){let e=n.reduce((a,o)=>a+ya[o][1],0)||1,i=[],s=0,r=a=>{s+=a,t(Math.min(1,s/e))};for(let a of n){let o=ks(a);Mo.set(o,new Promise((l,c)=>i.push(()=>bm(o,r).then(l,c)))),Mo.get(o).catch(()=>{})}for(let a=0;a<6;a++)(async()=>{for(;i.length;)await i.shift()()})();return Promise.all(Mo.values()).then(()=>{for(let a of Mm)Mo.delete(a)})}async function Di(n){let t=Mo.get(n);if(t)return t;let e=await(await pc)?.match(xa(n));return e?e.blob():bm(n,()=>{})}async function Xf(){let n=await pc;if(!n)return;let t=await fetch("./",{cache:"no-cache"});if(!t.ok||!(await t.clone().text()).includes(new URL(dc).search.slice(1)))return;await n.match(dc)||await n.add(dc),await n.put(xa("./"),t);let e=new Set([dc,...Object.keys(ya).map(i=>xa(ks(i)))]);for(let i of await n.keys())i.url!==xa("./")&&!e.has(i.url)&&await n.delete(i);navigator.storage?.persist?.().catch(()=>{})}async function Yf(n){let t=await Di(_a(n));try{return await createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let e=new Image,i=URL.createObjectURL(t);return e.src=i,await e.decode(),URL.revokeObjectURL(i),e}}async function xc(n){let t=await Yf(n),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0),t.close?.();let{data:s,width:r,height:a}=i.getImageData(0,0,e.width,e.height),o=new Uint8Array(r*a);for(let l=0;l<o.length;l++)o[l]=s[l*4];return{w:r,h:a,v:o}}var vc=n=>(n.wrapS=n.wrapT=wi,n.repeat.set(1,-1),n.offset.set(0,1),n);async function En(n,{mips:t=!0,srgb:e=!0,aniso:i=4}={}){let s=await Yf(n),r=new Cn(s);return r.flipY=!1,e&&(r.colorSpace=Yn),r.generateMipmaps=t,t||(r.minFilter=sn),r.anisotropy=i,r.aspect=s.height/s.width,r.needsUpdate=!0,r.onUpdate=()=>{s.close?.(),r.onUpdate=null},vc(r)}function xn(n,{srgb:t=!0,up:e=!0}={}){let i=new Hl(n);return t&&(i.colorSpace=Yn),i.anisotropy=4,i.wrapS=i.wrapT=wi,e&&(i.flipY=!1,vc(i)),i}var Ma=n=>{n&&(n.userData.rt?.dispose(),n.dispose())};function wm(n,t){let e=`uniform sampler2D t; uniform vec2 px; float q(vec2 o){ vec2 p = vec2(v.x, V) * .5; p = clamp(p, px * .5, .5 - px * .5); return texture2D(t, p + o * .5).r; }
`,i=l=>e.replace("V)",l?"1. - v.y)":"v.y)"),s={normal:t.mat(i(!0)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(vec2(-d(q(vec2(0.))), d(q(vec2(1., 0.)))) * .5 + .5, 1., 1.); }",{t:{value:null},px:{value:new at}}),orm:t.mat(i(!0)+"void main(){ gl_FragColor = vec4(q(vec2(1.)), q(vec2(0., 1.)), 1., 1.); }",{t:{value:null},px:{value:new at}}),planes:t.mat(i(!1)+"void main(){ gl_FragColor = vec4(q(vec2(0.)), q(vec2(1., 0.)), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new at}}),slopes:t.mat(i(!1)+"float d(vec2 c, vec2 o){ float a = texture2D(t, clamp(v * .5 + o * px, px * .5, .5 - px * .5) + c * .5).r * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ vec2 g = vec2(0.); float n = 0.; for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) { vec2 o = vec2(float(x), float(y)); float w = exp(-dot(o, o) / 4.5); g += vec2(d(vec2(0.), o), d(vec2(1., 0.), o)) * w; n += w; } gl_FragColor = vec4(g / n, q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new at}}),mask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ float m = texture2D(t, vec2(v.x, v.y)).r; gl_FragColor = vec4(m, mix(.80, .24, m), m, 1.); }",{t:{value:null},px:{value:new at}}),merge:t.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 a = texture2D(t, v).rgb, b = texture2D(u, v).rgb; gl_FragColor = vec4(a.g, a.b, b.r, b.g); }",{t:{value:null},u:{value:null},px:{value:new at}}),wear:t.mat("uniform sampler2D t, u; uniform vec2 px; float g(vec2 o){ return texture2D(u, v + o).r; } float k(vec2 e){ return texture2D(t, v + vec2(e.x, 0.)).x - texture2D(t, v - vec2(e.x, 0.)).x + texture2D(t, v + vec2(0., e.y)).y - texture2D(t, v - vec2(0., e.y)).y; } void main(){ float a = k(px * 1.2) * 2.2, b = k(px * 4.8) * 1.3; vec2 w = px * 6.; gl_FragColor = vec4(clamp(max(-a, -b), 0., 1.), clamp(a, 0., 1.), g(vec2(0.)) * (1. - .25 * (g(vec2(w.x, 0.)) + g(vec2(-w.x, 0.)) + g(vec2(0., w.y)) + g(vec2(0., -w.y)))), 1.); }",{t:{value:null},u:{value:null},px:{value:new at}}),fall:t.mat("uniform sampler2D t, u; uniform vec2 px; float g(vec2 o){ return texture2D(u, v + o).r; } void main(){ vec2 w = px * 6.; gl_FragColor = vec4(vec2(g(vec2(w.x, 0.)) - g(vec2(-w.x, 0.)), g(vec2(0., w.y)) - g(vec2(0., -w.y))) * .5 + .5, 0., 1.); }",{t:{value:null},u:{value:null},px:{value:new at}}),cigmask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb; gl_FragColor = vec4(c.b / .733, c.g, c.b / .733, 1.); }",{t:{value:null},px:{value:new at}})},r=(l,c,u,f=!0)=>new pi(l,c,{type:u?ms:ri,format:Zn,depthBuffer:!1,generateMipmaps:f,minFilter:f?Ri:sn,magFilter:sn,wrapS:wi,wrapT:wi,anisotropy:4}),a=(l,c,u,f)=>{let h=s[l];h.uniforms.t.value=c;let d=c.image;return h.uniforms.px.value.set(1/d.width,1/d.height),f&&(h.uniforms.u.value=f),t.run(h,u),n.setRenderTarget(null),u.texture.userData.rt=u,u.texture},o=async l=>{let c=await Yf(l),u=new Cn(c);return u.flipY=!1,u.generateMipmaps=!1,u.minFilter=u.magFilter=sn,u.needsUpdate=!0,{t:u,w:c.width,h:c.height,done:()=>{u.dispose(),c.close?.()}}};return{raw:o,out:r,pass:a,async relief(l){let c=await o(l),u=a("normal",c.t,r(c.w/2,c.h/2,!0)),f=a("orm",c.t,r(c.w/2,c.h/2,!1));return c.done(),[u,f]},async planes(l){let c=await o(l),u=a("planes",c.t,r(c.w/2,c.h/2,!1));return c.done(),u},async slopes(l){let c=await o(l),u=a("slopes",c.t,r(c.w/2,c.h/2,!0,!1));return c.done(),u},async mask(l){let c=await o(l),u=a("mask",c.t,r(c.w,c.h,!1));return c.done(),vc(u)},wear(l,c){let u=(f,h)=>a(f,l,r(l.image.width/h,l.image.height/h,!1),c);return[u("wear",1),u("fall",2)]},merge(l,c){let u=xn(l,{srgb:!1}),f=xn(c,{srgb:!1}),h=a("merge",u,r(l.width,l.height,!1),f);return u.dispose(),f.dispose(),h},cigmask(l){let c=xn(l,{srgb:!1}),u=a("cigmask",c,r(l.width,l.height,!1));return c.dispose(),vc(u)}}}jt.opaque_fragment=`{ uvec3 bits = floatBitsToUint(outgoingLight) & 0x7f800000u; if (bits.x == 0x7f800000u || bits.y == 0x7f800000u || bits.z == 0x7f800000u) outgoingLight = vec3(0.); outgoingLight = clamp(outgoingLight, 0., 8.); }
`+jt.opaque_fragment;var Sm=`vec3 sane(vec3 c){ uvec3 b = floatBitsToUint(c) & 0x7f800000u; return b.x == 0x7f800000u || b.y == 0x7f800000u || b.z == 0x7f800000u ? vec3(0.) : clamp(c, 0., 10.); }
`,gb="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",ys=(n,t,e={})=>new pi(Math.max(1,n|0),Math.max(1,t|0),{type:ms,format:Zn,depthBuffer:!1,minFilter:sn,magFilter:sn,generateMipmaps:!1,...e});function Em(n){let t=new oe(new rn(2,2)),e=new oa,i=new so(-1,1,1,-1,0,1);return t.frustumCulled=!1,e.add(t),{mat:(s,r)=>new Ke({vertexShader:gb,fragmentShader:`precision highp float; varying vec2 v;
`+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1}),run(s,r){t.material=s,n.setRenderTarget(r),n.render(e,i)},geo:t.geometry}}var Zf="float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }";function Tm(n,t){let e=(o,l)=>ys(o,o,{type:ri,generateMipmaps:!0,minFilter:Ri,wrapS:l,wrapT:l,anisotropy:4}),i=e(1024,Qa),s=e(256,wi),r=t.mat(Zf+`float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.5 + sn(p*2.03+3.7)*.27 + sn(p*4.1+7.1)*.15 + sn(p*8.3+1.9)*.08; }
void main(){ vec2 q = (v - .5) * 40.; float grain = sf(q * .55 + 3.), vein = pow(1. - abs(sf(q * .32 + sf(q * .8) * 1.4) * 2. - 1.), 9.) * smoothstep(.35, .75, sf(q * .21 + 9.)); gl_FragColor = vec4(grain, vein, sn(q * 11.) * .6 + h(floor(q * 25.6)) * .4, 1.); }`,{}),a=t.mat(Zf+`float pn(vec2 p, float w, float s){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 a = mod(i, w) + s, c = mod(i + 1., w) + s; return mix(mix(h(a), h(vec2(c.x, a.y)), f.x), mix(h(vec2(a.x, c.y)), h(c), f.x), f.y); } float pf(float w, float s){ float r = 0., k = .5; for (int i = 0; i < 5; i++) { r += pn(v * w, w, s) * k; w *= 2.; k *= .5; s += 17.3; } return r / .97; }
void main(){ gl_FragColor = vec4(pf(4., 1.), pf(5., 41.), pf(8., 83.), pf(3., 127.)); }`,{});return t.run(r,i),t.run(a,s),r.dispose(),a.dispose(),n.setRenderTarget(null),{stone:i,cloud:s}}async function yc(n,t,e,i="env"){let s=await e.raw(i),r=ys(s.w,s.h),a=t.mat("uniform sampler2D t; void main(){ vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); gl_FragColor = vec4(c / (1. - c * .985), 1.); }",{t:{value:s.t}});t.run(a,r),r.texture.mapping=ja;let o=new aa(n),l=o.fromEquirectangular(r.texture);return o.dispose(),r.dispose(),a.dispose(),s.done(),n.setRenderTarget(null),l}var _c=new U(-6.2,8.2,9);async function Am(n,t,e,i){let s=await En("cave",{mips:!1}),r=new De;r.matrixAutoUpdate=!1,t.add(r);let a=new oe(new rn(150,120),new Ke({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Gi,uniforms:{t:{value:s},uHide:{value:0},uDim:{value:1},uBeam:{value:new U}},vertexShader:"varying vec2 p; varying vec3 eye, dir; void main(){ p = position.xy; eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; dir = position - eye; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 p; varying vec3 eye, dir; uniform sampler2D t; uniform float uDim, uHide; uniform vec3 uBeam; void main(){ if (uHide > .999 && dir.y < 0.) { vec2 q = (eye - dir * eye.y / dir.y).xz + vec2(0., -30.); if (length(q * vec2(.62, 1.)) < 8.9) { gl_FragColor = vec4(0., 0., 0., 1.); return; } } float y = abs(p.y) + .2, x = p.x / 34. + .5; float low = smoothstep(.5, -.9, p.y); vec3 c = vec3(0.); if (low < .002) c = 7. * texture2D(t, vec2(1. - abs(mod(x, 2.) - 1.), .998 - min(y / 25.4, .995))).rgb; else for (int i = 0; i < 5; i++) { float k = (float(i) - 2.) * 1.5, yy = max(y + k * low * (.28 + y * .13), .05), xx = x + (mod(float(i), 2.) - .5) * low * .012 * k; c += 1.4 * texture2D(t, vec2(1. - abs(mod(xx, 2.) - 1.), .998 - min(yy / 25.4, .995))).rgb; } c *= mix(1., .40 * exp(-y * .16), low) / 7.; /* \u5730\u5E73\u7EBF\u4EE5\u4E0B\u662F\u5730\u9762\u6620\u51FA\u6765\u7684\uFF1A\u6697\u3001\u7AD6\u7740\u7CCA\u5F00\uFF0C\u5F80\u4E0B\u6CA1\u8FDB\u9ED1\u91CC */ c *= mix(1.22, .46, smoothstep(2., 30., y)) * mix(.42, 1., smoothstep(1.25, .25, abs(x - .5) * 1.6)); vec2 d = normalize(vec2(.62, -.78)), o = p - vec2(-17., 30.); float al = dot(o, d), ac = dot(o, vec2(-d.y, d.x)); float beam = exp(-ac * ac / (3. + al * al * .035)) * smoothstep(0., 9., al) * smoothstep(46., 10., al); gl_FragColor = vec4((c * .60 + uBeam * beam * .75) * uDim, 1.); }"}));a.position.z=-30,a.renderOrder=-3,r.add(a);let o=()=>Array.from({length:3},()=>new me(0,0,0,0)),l={tR:{value:null},tA:{value:null},tB:{value:null},tC:{value:null},tS:{value:i.texture},uRes:{value:new at(1,1)},uA:{value:1},uDim:{value:1},uFoot:{value:o()},uTurn:{value:o()},uTall:{value:new U},uKey:{value:_c.clone()},uAmb:{value:new U},uDark:{value:new U},uPale:{value:new U},uVein:{value:new U},uFire:{value:new me(0,0,0,0)},uEmber:{value:new me(0,0,0,0)}},c=new oe(new rn(130,110).rotateX(-Math.PI/2),new Ke({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:l,vertexShader:"varying vec3 p; varying vec3 w; varying vec3 n; void main(){ p = position; n = normalMatrix * vec3(0., 1., 0.); vec4 m = modelViewMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 p; varying vec3 w; varying vec3 n; uniform sampler2D tR, tA, tB, tC, tS; uniform vec2 uRes; uniform float uA, uDim; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber; uniform vec3 uKey, uTall, uAmb, uDark, uPale, uVein;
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
 gl_FragColor = vec4(c, uA * smoothstep(27., 9., far)); }`}));c.renderOrder=-2,r.add(c);let u=n.getContext(),f=u.getInternalformatParameter(u.RENDERBUFFER,u.RGBA16F,u.SAMPLES)||[],h=Math.min(4,f.length?Math.max(...f):0),d=!0,m,x,p,g,_=[],v=[],y={w:0,h:0},S=()=>({value:new at}),M=()=>({value:null}),E=e.mat(Sm+"uniform sampler2D t; uniform vec2 px, uK; void main(){ vec3 s = vec3(0.); float n = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 c = sane(texture2D(t, min(v * uK + (vec2(x, y) * 2. - 1.) * px, uK - px * .5)).rgb); float l = max(c.r, max(c.g, c.b)), k = 1. / (1. + l * .4); s += c * (smoothstep(.85, 2.2, l) + .012) * k; n += k; } gl_FragColor = vec4(s / n, 1.); }",{t:M(),px:S(),uK:{value:new at(1,1)}}),R=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = texture2D(t, v).rgb * 4.; s += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(s / 8., 1.); }",{t:M(),px:S()}),b=e.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 s = 2. * (texture2D(u, v + px).rgb + texture2D(u, v - px).rgb + texture2D(u, v + vec2(px.x, -px.y)).rgb + texture2D(u, v - vec2(px.x, -px.y)).rgb) + texture2D(u, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(0., px.y) * 2.).rgb + texture2D(u, v - vec2(0., px.y) * 2.).rgb; gl_FragColor = vec4(texture2D(t, v).rgb + s / 12., 1.); }",{t:M(),u:M(),px:S()}),w=e.mat(Sm+Zf+`uniform sampler2D t, b, m, i; uniform float uT, uM, uI; uniform vec2 uK, px;
vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)), s = .8 - .04; if (p < s) return c; float d = 1. - s, n = 1. - d * d / (p + d - s); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
void main(){ vec3 c = sane(texture2D(t, min(v * uK, uK - px * .5)).rgb); c += texture2D(b, v).rgb * .16; if (uM > .5) { vec4 s = texture2D(m, v); c = c * (1. - s.a) + s.rgb; } if (uI > .5) { vec4 s = texture2D(i, v); s.rgb *= s.rgb / max(s.a, .004); s *= 1. - .22 * texture2D(m, v).a * uM; c = c * (1. - s.a) + s.rgb; } vec2 e = v - .5; c *= 1. - .58 * smoothstep(.25, .95, length(e * vec2(.9, 1.05)) * 1.25); c = neutral(max(c * 1.16, 0.));
 c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c = mix(c, c * c * (3. - 2. * c), .16); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c += (h(v * 911. + fract(uT)) - .5) * .012; gl_FragColor = vec4(c, 1.); }`,{t:M(),b:M(),m:M(),i:M(),uM:{value:0},uI:{value:0},uT:{value:0},px:S(),uK:{value:new at(1,1)}}),I=()=>{m?.dispose(),x?.dispose(),p?.dispose(),g?.dispose(),g=null,[..._,...v.flat()].forEach(Y=>Y.dispose()),_=[],v=[]},F=new ye,N=new ye,z=(Y,K)=>{Y.visible=!0;let ut=t.children.map($=>$.visible),Wt=r.children.map($=>$.visible);return t.children.forEach($=>$.visible=$===r),r.children.forEach($=>$.visible=$===Y),n.setClearColor(0,0),n.setRenderTarget(K),n.render(t,q),n.setClearColor(0,1),r.children.forEach(($,ot)=>$.visible=Wt[ot]),t.children.forEach(($,ot)=>$.visible=ut[ot]),K.texture},q=null,G=(Y,K,ut)=>{Y.uniforms.t.value=K.texture,Y.uniforms.px.value.set(1/K.width,1/K.height),e.run(Y,ut)},et=({beam:Y=[.075,.115,.15],amb:K=[.2,.3,.4],stone:ut=[.01,.0125,.017,.036,.046,.06,.03,.046,.062]},Wt)=>{a.material.uniforms.uBeam.value.fromArray(Y),l.uAmb.value.fromArray(K),l.uDark.value.fromArray(ut),l.uPale.value.fromArray(ut,3),l.uVein.value.fromArray(ut,6),Wt&&(a.material.uniforms.t.value.dispose(),a.material.uniforms.t.value=Wt)},X=1,O=Y=>{if(X=Y,!m)return;let K=Math.round(y.w*Y),ut=Math.round(y.h*Y);m.viewport.set(0,0,K,ut),l.uRes.value.set(K,ut);let Wt=[K/y.w,ut/y.h];E.uniforms.uK.value.set(...Wt),w.uniforms.uK.value.set(...Wt)};return{world:r,U:l,back:a,table:c,last:w,res:y,dress:et,get full(){return m},size(Y,K,ut){let Wt=Math.round(Y*ut),$=Math.round(K*ut);if(Wt===y.w&&$===y.h)return!1;n.setPixelRatio(1),n.setSize(Wt,$,!1),y.w=Wt,y.h=$,I(),m=ys(Wt,$,{depthBuffer:!0,samples:h,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),x=ys(Wt/2,$/2,{depthBuffer:!0}),d=!0,p=ys(Wt/3,$/3),_=[4,8,16].map(ot=>ys(Wt/ot,$/ot));for(let ot=0,Mt=Wt/2,k=$/2;ot<5;ot++,Mt/=2,k/=2)v.push([ys(Mt,k),ys(Mt,k)]);return l.uRes.value.set(Wt,$),[l.tR.value,l.tA.value,l.tB.value,l.tC.value]=[x,..._].map(ot=>ot.texture),O(X),!0},scale:O,render(Y,K,ut,{mirror:Wt=!0,hide:$=[],fog:ot=null,ink:Mt=null}={}){q=Y,d&&(Wt=!0,d=!1),F.makeRotationX(K),r.matrix.copy(F),c.position.y=a.position.y=ut;let k=Math.max(0,Math.min(1,(K+.1)/.13));if(l.uA.value=k,a.material.uniforms.uHide.value=0,c.visible=k>.01,n.setClearColor(0,1),Wt&&k>.01&&K>.005){N.makeScale(1,-1,1),N.elements[13]=2*ut,r.matrix.multiply(N),c.visible=!1;let Pt=$.map(ft=>ft.visible);$.forEach(ft=>ft.visible=!1),t.updateMatrixWorld(!0),n.setRenderTarget(x),n.render(t,Y),$.forEach((ft,L)=>ft.visible=Pt[L]),c.visible=!0,r.matrix.copy(F);let st=x;for(let ft of _)G(R,st,ft),st=ft}a.material.uniforms.uHide.value=k;let it=!!ot?.visible,xt=!!Mt?.visible;it&&(ot.visible=!1),xt&&(Mt.visible=!1),t.updateMatrixWorld(!0),n.setRenderTarget(m),n.render(t,Y),w.uniforms.uM.value=it?1:0,it&&(w.uniforms.m.value=z(ot,p)),w.uniforms.uI.value=xt?1:0,xt&&(w.uniforms.i.value=z(Mt,g||=ys(y.w,y.h,{type:ri,depthBuffer:!0}))),G(E,m,v[0][0]);for(let Pt=1;Pt<5;Pt++)G(R,v[Pt-1][0],v[Pt][0]);let pt=v[4][0];for(let Pt=3;Pt>=0;Pt--)b.uniforms.t.value=v[Pt][0].texture,b.uniforms.u.value=pt.texture,b.uniforms.px.value.set(1/pt.width,1/pt.height),e.run(b,v[Pt][1]),pt=v[Pt][1];w.uniforms.t.value=m.texture,w.uniforms.px.value.set(1/y.w,1/y.h),w.uniforms.b.value=pt.texture,e.run(w,null)}}}var gi=56,Mc=5.6,bc=30,wc=class{constructor(t,e){let i=this.g=new ge,s=[];this.pos=new $e(new Float32Array(gi*6),3).setUsage(da),this.k=new $e(new Float32Array(gi*8),4).setUsage(da),i.setAttribute("position",this.pos),i.setAttribute("k",this.k),this.m=new $e(new Float32Array(gi*2),1).setUsage(da),i.setAttribute("m",this.m);for(let l=0;l<gi-1;l++)s.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);i.setIndex(s);let r={transparent:!0,depthWrite:!1,toneMapped:!1,side:Oe,blending:ds,blendSrc:ps,blendDst:Ci};this.u={t:{value:e.texture},uT:{value:0},uGlow:{value:0},uTint:{value:new U(1,1,1)}},this.line=new oe(i,new Ke({...r,uniforms:this.u,vertexShader:"attribute vec4 k; attribute float m; varying vec4 q; varying float far; void main(){ q = k; far = m; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec4 q; varying float far; uniform sampler2D t; uniform float uT, uGlow; uniform vec3 uTint;
void main(){ float w = q.w, x = q.x / w, a = q.y, e = uT - a, lim = q.z * smoothstep(.05, .7, far) * smoothstep(${Mc.toFixed(1)}, 1.8, a); if (lim < .006) discard; float old = smoothstep(.25, 1.7, a); // e\uFF1A\u8FD9\u4E00\u6BB5\u662F\u54EA\u4E00\u523B\u5192\u51FA\u6765\u7684\uFF0C\u7EB9\u8DEF\u8DDF\u7740\u5B83\u8D70
 vec4 n = textureLod(t, vec2(x * .10 + .3, e * .115), 2.4); float bend = (n.r - .5) * 1.5 + (textureLod(t, vec2(x * .22 + .7, e * .27 + a * .03), 2.4).g - .5) * .8; float y = x + bend * old;
 float line = exp(-pow(x * w / (.030 + a * .022), 2.)) * (1. - smoothstep(.5, 1.6, a) * .75);
 float r = textureLod(t, vec2(y * .30 + .1, e * .085 + .4), 2.4).b, r2 = textureLod(t, vec2(y * .52 - a * .02, e * .16), 2.4).a; float silk = pow(1. - abs(r * 2. - 1.), 7.) + .55 * pow(1. - abs(r2 * 2. - 1.), 9.);
 float body = exp(-y * y * 3.4) * smoothstep(1., .55, abs(x)); float d = line * .62 + old * body * (.13 + silk * .62); d *= q.z * smoothstep(.05, .7, far) * smoothstep(0., .95, far - y * y * .45 + (n.a - .5) * 1.3 * old) * /* \u65AD\u53E3\uFF1A\u79BB\u65AD\u5F00\u5904\u8D8A\u8FD1\u8D8A\u6DE1\uFF0C\u4E24\u8FB9\u5148\u6CA1\u3001\u4E2D\u95F4\u540E\u6CA1\uFF0C\u518D\u88AB\u4E91\u7EB9\u54AC\u788E\uFF0C\u4E0D\u4F1A\u662F\u4E00\u5200\u5207\u5E73 */ smoothstep(${Mc.toFixed(1)}, 1.8, a) * smoothstep(0., .05, a);
 vec3 c = mix(vec3(.34, .42, .54), vec3(.55, .62, .72), clamp(silk * .6 + line, 0., 1.)) * uTint + vec3(1., .30, .07) * uGlow * exp(-a * 7.); d = min(d, .8); gl_FragColor = vec4(c * d, d); }`})),this.line.frustumCulled=!1,this.line.renderOrder=6,this.line.visible=!1,t.add(this.line);let a=this.pg=new Jl,o=new rn(1,1);a.index=o.index,a.setAttribute("position",o.attributes.position),a.setAttribute("uv",o.attributes.uv),this.a=new hs(new Float32Array(bc*4),4).setUsage(da),this.b=new hs(new Float32Array(bc*4),4).setUsage(da),a.setAttribute("A",this.a),a.setAttribute("B",this.b),this.cloud=new oe(a,new Ke({...r,uniforms:{t:{value:e.texture},uTint:this.u.uTint},vertexShader:"attribute vec4 A, B; varying vec2 v; varying vec3 q; void main(){ v = uv; q = B.yzw; vec4 m = modelViewMatrix * vec4(A.xyz, 1.); float c = cos(B.x), s = sin(B.x); m.xy += mat2(c, s, -s, c) * position.xy * A.w; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying vec3 q; uniform sampler2D t; uniform vec3 uTint; // q\uFF1A\u6D53\u5EA6\u3001\u6D3B\u4E86\u591A\u5C11\u3001\u968F\u673A\u6570
void main(){ vec2 p = v - .5; float r = length(p) * 2.; if (r >= 1. || q.x < .002) discard; vec2 s = vec2(q.z, q.z * 1.7); vec4 a = textureLod(t, p * vec2(.30, .24) + s + q.y * .06, 1.6); vec4 b = textureLod(t, p * vec2(.62, .46) + s * 2.3 - q.y * .12 + (a.rg - .5) * .34, 1.);
 float n = a.r * .55 + b.g * .45, m = 1. - r; float e = mix(.34, .60, q.y), silk = pow(1. - abs(b.b * 2. - 1.), 3.); float d = smoothstep(e, e + .62, n * .70 + m * .42) * smoothstep(0., .75, m) * (.55 + .75 * silk); d *= q.x; float lit = clamp(.45 + (textureLod(t, p * vec2(.30, .24) + s + q.y * .06 + vec2(-.030, .040), 1.6).r - a.r) * -2.4 + p.y * .3, 0., 1.); vec3 c = mix(vec3(.17, .24, .34), vec3(.52, .60, .70), lit) * uTint; gl_FragColor = vec4(c * d, d); }`})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=7,this.cloud.visible=!1,t.add(this.cloud),this.path=[],this.p=[],this.row=Array.from({length:gi},()=>({a:0,x:0,y:0,z:0,w:0,s:0}))}trail(t,e,i){let s=this.path;for(s.length||(this.born=t),i*=Math.min(1,(t-this.born)/1.1),!s.length||t-s[0].t>.05?s.unshift({t,x:e.x,y:e.y,z:e.z,s:i}):Object.assign(s[0],{x:e.x,y:e.y,z:e.z,s:i});s.length>2&&t-s[s.length-1].t>Mc+.2;)s.pop()}puff(t,e,i,s,r,a,o,l,c,u){this.p.length>=bc&&this.p.shift(),this.p.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,size:o,grow:l,life:c,dens:u,age:0,r:Math.random()*6.3,w:(Math.random()-.5)*.35,k:Math.random()})}step(t,e){let i=t/1e3,s=this.path,r=!1;if(this.u.uT.value=e,s.length>1&&s.some(a=>a.s>.01)){r=!0;for(let l=0,c=0;l<gi;l++){let u=(l/(gi-1))**1.25*Mc,f=e-u;for(;c<s.length-2&&s[c+1].t>f;)c++;let h=s[c],d=s[c+1],m=Math.max(0,Math.min(1,(h.t-f)/Math.max(1e-4,h.t-d.t))),x=Math.min(1,u/2.2),p=f,g=h.x+(d.x-h.x)*m+x*x*(Math.sin(p*.9+u*.7)*.75+Math.sin(p*1.9+1.3)*.42+Math.sin(p*3.7+u)*.16*x),_=h.y+(d.y-h.y)*m+u*(2.7-.15*u)+.03,v=h.z+(d.z-h.z)*m,y=.16+1.75*x**1.7+u*.1,S=f<s[s.length-1].t?0:h.s+(d.s-h.s)*m;Object.assign(this.row[l],{a:u,x:g,y:_,z:v,w:y,s:S})}let a=this.row,o=(l,c,u)=>{let f=Math.max(0,Math.min(1,(l-c)/(u-c)));return f*f*(3-2*f)};for(let l=0;l<5;l++)for(let c=1;c<gi-1;c++){let u=a[c],f=a[c-1],h=a[c+1],d=Math.min(.5,u.a*.45),m=(u.a-f.a)/(h.a-f.a);u.x+=(f.x+(h.x-f.x)*m-u.x)*d,u.y+=(f.y+(h.y-f.y)*m-u.y)*d}for(let l=0;l<gi;l++){let c=a[l],u=a[Math.max(0,l-1)],f=a[Math.min(gi-1,l+1)],h=(f.y-u.y)/(f.a-u.a),d=1-o(c.w,.22,.6)*(1-o(h,.5,2));c.k=c.s*Math.min(1,Math.sqrt(3.4/Math.max(Math.hypot(h,(f.x-u.x)/(f.a-u.a)),.1))),c.m=3*Math.min(d,Math.min(1,c.s*4)),c.l=l?Math.hypot(c.x-u.x,c.y-u.y)/(c.w*.8+.12):0}for(let l=1;l<gi;l++)a[l].m=Math.min(a[l].m,a[l-1].m+a[l].l);for(let l=gi-2;l>=0;l--)a[l].m=Math.min(a[l].m,a[l+1].m+a[l+1].l);for(let l=0;l<gi;l++){let c=a[l];for(let u of[0,1])this.pos.setXYZ(l*2+u,c.x+(u?c.w:-c.w),c.y,c.z),this.k.setXYZW(l*2+u,u?c.w:-c.w,c.a,c.k,c.w),this.m.setX(l*2+u,c.m)}this.m.needsUpdate=!0,this.pos.needsUpdate=this.k.needsUpdate=!0}if(this.line.visible=r,this.p=this.p.filter(a=>(a.age+=i)<a.life),this.shades?.step(i,e,this.p)&&(r=!0),this.cloud.visible=this.p.length>0,this.p.length){r=!0;for(let a=0;a<bc;a++){let o=this.p[a];if(!o){this.b.setXYZW(a,0,0,1,0),this.a.setXYZW(a,0,0,0,0);continue}let l=Math.exp(-i*1.05),c=o.age/o.life;o.vx=o.vx*l+Math.sin(e*.8+o.k*9+o.y*.4)*i*.55,o.vy=o.vy*l+.62*i,o.vz*=l,o.x+=o.vx*i,o.y+=o.vy*i,o.z+=o.vz*i,o.r+=o.w*i,this.a.setXYZW(a,o.x,o.y,o.z,o.size+o.grow*(1-Math.exp(-o.age*.9))),this.b.setXYZW(a,o.r,o.dens*Math.min(1,c*9)*(1-c)**1.15,c,o.k)}this.a.needsUpdate=this.b.needsUpdate=!0}return r}clear(){this.path.length=0,this.p.length=0,this.shades?.clear(),this.line.visible=this.cloud.visible=!1}};var $f=async n=>{let t=new Image;t.src=await n,await t.decode();let e=Ue(t.naturalWidth,t.naturalHeight);return e.getContext("2d").drawImage(t,0,0),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),e};function vb(n){let e=Math.round(100*n.height/n.width),i=Ue(100,e),s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,100,e);let r=s.getImageData(0,0,100,e).data,a=100,o=0,l=e,c=0;for(let u=3;u<r.length;u+=4)if(r[u]>24){let f=(u-3)/4%100,h=(u-3)/4/100|0;a=Math.min(a,f),o=Math.max(o,f),l=Math.min(l,h),c=Math.max(c,h)}return[a/100,l/e,(o+1)/100,(c+1)/e]}var Kf=async n=>Hf(await $f(n("logo"))),Rm=async(n,t)=>n.bottom?{foot:{img:await $f(t("foot"))}}:null;async function Cm(n,t){let e=await Promise.all(n.sources.map(async s=>{let r=await $f(t(s));return[s,{img:r,box:vb(r)}]})),i=Object.fromEntries(e);return Hf(i.logo.img),i}var Jf={};Na(Jf,{COLORS:()=>_b,FIXED:()=>yb,LOOK:()=>xb,back:()=>Cb,cigBand:()=>Ob,cigName:()=>Bb,cigTip:()=>Fb,frame:()=>wb,front:()=>Rb,label:()=>Sb,mark:()=>Lb,motif:()=>bb,set:()=>Eb,side:()=>Pb,sources:()=>Mb,top:()=>Ib});var xb={film:"gloss",amt:.42,base:"#0c2247",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"silver",liner:"silver",tape:"silver"},yb={brand:"FROZEN QUEEN",kana:"\u30D5\u30ED\u30FC\u30BA\u30F3\u30FB\u30AF\u30A4\u30FC\u30F3",from:"BROWN DUST II",maker:"BROWN DUST II TOBACCO",tar:8,nic:.7,count:20,jan:"2000213",brandFx:"silver"},_b=[["#0c2247","\u591C\u84DD"],["#1d4f8f","\u51B0\u84DD"],["#2b1f55","\u7D2B"],["#0d0d11","\u9ED1"],["#a9cdec","\u6D45\u84DD"],["#f2f4f7","\u767D"]],Mb=["bg","arch","queen","queen-fx","sign","logo"],bb=ga,wb="#e6eef8",Sb="\u51B0\u96EA\u5973\u738B",Eb={tray:3107764,trayInk:"#e8eef6"},Pm=n=>({...n,fx:"none",k:Math.max(wt/n.img.height,At/n.img.width),x:At/2,y:wt/2}),Tb=n=>({...n.arch,fx:"silver",k:.00465,x:2.75,y:5.59}),Im=n=>({...n.queen,fx:"auto",plate:n["queen-fx"].img,k:.0033,x:2.96,y:5.945});function Ab(n,t){let e=n.sign,i=e.img.width,s=e.img.height,[r,a,o,l]=e.box,c=t.warnB?[4.3,2.7,2.05]:[4.8,4,4],u=Math.min(c[0]/((o-r)*i),c[1]/((l-a)*s));return{...e,fx:"silver",k:u,x:At/2-((r+o)/2-.5)*i*u,y:c[2]-((a+l)/2-.5)*s*u}}var Lm=(n,t)=>{if(n.plate!=="color")return;let{g:e}=n,i=n.art.bg.img,s=Math.max(wt/i.height,At/i.width),r=i.width*s,a=i.height*s;e.save(),e.globalAlpha=.32,e.translate(t,0),e.scale(-1,1),e.drawImage(i,At/2-r/2,wt/2-a/2,r,a),e.restore()};function Rb(n){let{g:t,plate:e,base:i,cfg:s,art:r}=n;if(n.put(Pm(r.bg)),n.put(Tb(r)),n.put(Im(r)),e==="color"){let o=zs(i),l=t.createLinearGradient(0,0,0,2.7);l.addColorStop(0,o(.94)),l.addColorStop(.5,o(.62)),l.addColorStop(1,o(0)),t.fillStyle=l,t.fillRect(0,0,At,2.7)}n.plated(o=>Ub(o,s,At/2,.56,1));let a=wt-3.1;if(e==="relief"&&s.warnF){let o=c=>`rgba(0,255,0,${c})`,l=t.createLinearGradient(0,a-.5,0,wt);l.addColorStop(0,o(0)),l.addColorStop(.2,o(.9)),l.addColorStop(1,o(1)),t.fillStyle=l,t.fillRect(0,a-.5,At,4)}s.warnF&&n.notice([[qi[s.nf],14]],a-.9,wt-.27,{ink:"#ffffff",glow:i})}function Cb(n){let{cfg:t,art:e,base:i}=n,s=Pm(e.bg);n.put(s),n.put(Ab(e,t)),Db(n,s,t.warnB?lc:wt-.6,t.warnB?1:.8);let r=t.warnB?lc-.12:wt-.45;n.plated(a=>tn(a,At/2,r-.2,1.5)),t.warnB&&n.notice([[Xi[t.nb],14],[Yi,13]],lc+.1,wt-.27,{ink:"#ffffff",glow:i})}function Pb(n,t){Lm(n,Xt),!n.cfg.warnF&&(n.g.save(),n.g.translate(t==="left"?Xt:-At,0),n.put(Im(n.art)),n.g.restore())}function Ib(n){let{g:t,plate:e,cfg:i}=n;Lm(n,Xt*2+1),n.brand(At/2,Xt/2-.02,.6,At-1),n.plated(s=>tn(s,At/2,Xt/2+.36,1.3)),e!=="relief"&&(t.fillStyle=e==="color"?"#dfe6ee":"#00ff00",t.fillRect(.45,.42,At-.9,.025),t.fillRect(.45,Xt-.445,At-.9,.025))}var Lb=(n,t)=>t==="side"?n.brand(2.9,.92,.47,3.4,{align:"left"}):n.brand(2.78,1.12,.36,1.75);function Db(n,t,e,i){let{g:s,plate:r,S:a,base:o,sheet:l}=n,c=l.tmp||=Ue(At*a,wt*a),u=c.getContext("2d"),f=(h,d,m)=>{let x=h.createLinearGradient(0,e-i,0,wt);for(let[p,g]of d)x.addColorStop(Math.min(1,Math.max(0,(p-(e-i))/(wt-e+i))),m(g));return x};if(r!=="color"){s.fillStyle=f(s,[[e-i,0],[e,.66],[wt,1]],h=>r==="relief"?`rgba(0,255,0,${h})`:`rgba(0,0,0,${h})`),s.fillRect(0,e-i,At,wt);return}u.setTransform(a,0,0,a,0,0),u.globalCompositeOperation="source-over",u.clearRect(0,0,At,wt),u.imageSmoothingQuality="high",l.stamp(u,r,t),u.globalCompositeOperation="destination-in",u.fillStyle=f(u,[[e-i,0],[e-i*.3,.05],[e+.6,.16],[wt-.9,.3],[wt,.72]],h=>`rgba(0,0,0,${h})`),u.fillRect(0,0,At,wt),u.globalCompositeOperation="source-over",s.drawImage(c,0,0,At,wt),s.fillStyle=f(s,[[e-i,0],[e-i*.35,.16],[e+.25,.36],[wt-.8,.46],[wt,.76]],zs(o)),s.fillRect(0,e-i,At,wt)}function Ub(n,t,e,i,s){let r="letterSpacing"in n,a=.69*s,o=.018*a;n.font=`${a}px ${cc}`,n.textAlign="left",n.textBaseline="alphabetic",r&&(n.letterSpacing=o+"px");let l=n.measureText(t.brand).width-(r?o:0),c=4.82*s/l;n.save(),n.translate(e-2.41*s,i+.46*s),n.scale(c,c),n.fillText(t.brand,0,0),n.restore(),r&&(n.letterSpacing="0px");let u=1.62*s,f=i+.98*s;tn(n,e,f,u);for(let h of[-1,1]){let d=e+h*1.08*s,m=e+h*2.41*s;n.fillRect(Math.min(d,m),f-.0065*s,Math.abs(m-d),.013*s),Nb(n,e+h*.98*s,f,.06*s)}}function Nb(n,t,e,i){n.beginPath(),n.moveTo(t,e-i),n.quadraticCurveTo(t+i*.1,e-i*.1,t+i,e),n.quadraticCurveTo(t+i*.1,e+i*.1,t,e+i),n.quadraticCurveTo(t-i*.1,e+i*.1,t-i,e),n.quadraticCurveTo(t-i*.1,e-i*.1,t,e-i),n.fill()}function Fb({both:n,foil:t,cw:e}){n((i,s)=>{i.fillStyle=t(i,s),i.fillRect(0,20,e,12),i.fillRect(0,40,e,3)});for(let i=0;i<4;i++)for(let s=0;s<6;s++)n((r,a)=>{r.globalAlpha=a==="c"?.5:.6,r.fillStyle=r.strokeStyle=t(r,a),ga(r,(s+i%2/2)*e/6+26,96+i*62,13),r.globalAlpha=1});for(let i of[e*.25,e*.75])n((s,r)=>{s.fillStyle=s.strokeStyle=t(s,r),ga(s,i,480,62)})}function Ob({both:n,foil:t,metal:e,light:i,cw:s,tip:r,art:a}){n((c,u)=>{c.fillStyle=t(c,u),c.fillRect(0,622,s,5),c.fillRect(0,765,s,5),e&&c.fillRect(0,r-40,s,40)}),n((c,u)=>{let f=Ue(480,82),h=f.getContext("2d");h.translate(0,82),h.rotate(-Math.PI/2),h.drawImage(a.arch.img,102,460,84,480,0,0,82,480),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-in",h.fillStyle=u==="c"?e?"#f2f6fb":i:t(c,u),h.fillRect(0,0,480,82);for(let d=0;d<2;d++)c.drawImage(f,0,640,s,112)})}function Bb({g:n,both:t,foil:e,metal:i,name:s,cw:r,tip:a,theme:o,art:l,cfg:c}){n.textAlign="center",n.fillStyle=s;for(let u of[r*.25,r*.75])n.font=`700 44px ${cc}`,n.fillText(c.brand,u,a+66,286),tn(n,u,a+112,140),n.textAlign="center",o&&t((f,h)=>{let d=l.sign,m=d.box,x=(m[2]-m[0])*d.img.width,p=(m[3]-m[1])*d.img.height,g=470,_=Math.min(180,g*p/x),v=Ue(g,_),y=v.getContext("2d");y.drawImage(d.img,m[0]*d.img.width,m[1]*d.img.height,x,p,0,0,g,_),y.globalCompositeOperation="source-in",y.fillStyle=h==="c"?i?i[2]:s:e(f,h),y.fillRect(0,0,g,_),f.save(),f.translate(u+_/2,a+190),f.rotate(Math.PI/2),f.drawImage(v,0,0),f.restore()})}var ed={};Na(ed,{COLORS:()=>Hb,FIXED:()=>kb,LOOK:()=>zb,back:()=>iw,cigBand:()=>uw,cigName:()=>hw,cigTip:()=>cw,emblem:()=>Qb,faceOut:()=>$b,frame:()=>qb,front:()=>nw,holes:()=>ow,hollow:()=>Zb,ink:()=>Dm,inside:()=>Yb,label:()=>Jb,light:()=>Kb,liner:()=>Xb,mark:()=>aw,motif:()=>Wb,paper:()=>lw,set:()=>jb,side:()=>sw,sources:()=>Vb,title:()=>td,titleFile:()=>Gb,top:()=>rw});var zb={film:"gloss",amt:.42,base:"#f7a8bf",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"silver",tape:"gold"},kb={brand:"KIRBY",kana:"\u661F\u306E\u30AB\u30FC\u30D3\u30A3\u30FB\u30AF\u30EA\u30FC\u30E0\u30FB1",maker:"DREAM LAND TOBACCO",tar:1,nic:.1,count:20,jan:"2000220",brandFx:"gold"},Hb=[["#f7a8bf","\u7C89"],["#fbf0df","\u5976\u6CB9"],["#e2506f","\u8349\u8393"],["#9fd3f2","\u5929\u84DD"],["#c3b1ee","\u6DE1\u7D2B"],["#1b1557","\u591C\u84DD"]],Vb=["logo","logo-c","logo-fx","face","crowd"],td='"Round","Hiragino Maru Gothic ProN",sans-serif',Gb=["Round","round.woff2"],Wb=(n,t,e,i)=>Wi(n,t,e,i,.15),qb="#f0c458",Xb="#eab8c6",Yb="#e9bb55",Zb=!0,$b=!0,Kb=.72,Jb="\u661F\u4E4B\u5361\u6BD4",jb={smoke:[1.16,1.03,.98],tray:16292532,trayInk:"#ffe2a8",beam:[.16,.085,.115],amb:[.36,.22,.34],stone:[.014,.0105,.016,.052,.04,.058,.058,.038,.056]},Qb="star",Qf="#241a6e",Dm=n=>vr(n.base)==="#ffffff"?"#ffffff":Qf,jf=(n,t,e,i,s={})=>({...n,fx:"none",k:t/n.img.width,x:e,y:i+t*n.img.height/n.img.width/2,...s}),Sc=(n,t)=>{n.plate==="color"&&(n.g.save(),t(n.g),n.g.restore())},Um=(n,t,e)=>n.notice(t,e,wt-.27,Dm(n.cfg)===Qf?{ink:Qf,glow:"#ffe9ef",edge:.03,blur:.7}:{ink:"#ffffff",glow:n.base,edge:.05}),Nm=(n,t)=>n.plated(e=>{for(let[i,s,r,a]of t)Wi(e,i,s,r,a||0)}),tw=(n,t,e,i,s)=>{let r=n.createRadialGradient(t,e,0,t,e,i),a=zs("#ffe9ee");r.addColorStop(0,a(s)),r.addColorStop(.45,a(s*.55)),r.addColorStop(1,a(0)),n.fillStyle=r,n.fillRect(t-i,e-i,2*i,2*i)};function ew(n,t,e,i){let s=n,r=()=>(s=s*16807%2147483647)/2147483647,a=[];for(let o=0;o<t*30&&a.length<t;o++){let l=.05+.08*r()**2.2,c=.1+(e-.2)*r(),u=.1+(i-.2)*r();a.some(f=>Math.hypot(f[0]-c,f[1]-u)<f[2]+l+.28)||a.push([c,u,l,(r()-.5)*.9])}return a}var Fm=(n,t,e,i)=>Sc(n,s=>{s.fillStyle="rgba(255,255,255,.30)";for(let[r,a,o,l]of ew(i,26,t,e))Wi(s,r,a,o,l)});function nw(n){let{cfg:t,art:e,plate:i}=n;Sc(n,l=>tw(l,2.2,3.4,6,.7));let s=jf(e.face,4.15,At/2,2.86);n.put(s),i==="relief"&&n.put({...s,fx:"emboss"});let r=3.7,a=r*e["logo-c"].img.height/e["logo-c"].img.width,o=1.02;n.put({...jf(e["logo-c"],r,At/2,o-a/2),fx:"auto",plate:e["logo-fx"].img}),i==="relief"&&n.put({...jf(e.logo,r,At/2,o-a/2),fx:"emboss"}),n.text("CREAM 1",At/2+.02,2.72,.2,{font:td,weight:800,align:"center",track:.14,fx:"gold"}),Nm(n,[[At/2-.78,2.655,.065,.2],[At/2+.78,2.655,.065,-.2]]),t.warnF&&Um(n,[[qi[t.nf],14]],5.72)}function iw(n){let{cfg:t,art:e,base:i,plate:s}=n,r=e.crowd.img;if(Sc(n,a=>{let o=At/r.width;a.drawImage(r,0,-.35,At,r.height*o)}),!!t.warnB){if(Sc(n,a=>{let o=zs(i),l=a.createLinearGradient(0,3.45,0,4.8);l.addColorStop(0,o(0)),l.addColorStop(.55,o(.82)),l.addColorStop(1,o(1)),a.fillStyle=l,a.fillRect(0,3.45,At,wt)}),s==="relief"){let a=n.g,o=c=>`rgba(0,255,0,${c})`,l=a.createLinearGradient(0,4.1,0,4.8);l.addColorStop(0,o(0)),l.addColorStop(1,o(1)),a.fillStyle=l,a.fillRect(0,4.1,At,wt)}Um(n,[[Xi[t.nb],14],[Yi,13]],4.5)}}function sw(n,t){Fm(n,Xt,wt,t==="left"?5:77)}function rw(n){Fm(n,At,Xt,31),n.plated(t=>tn(t,At/2,Xt/2,2.6)),Nm(n,[[.75,Xt/2,.13,.2],[At-.75,Xt/2,.13,-.2]])}function aw(n,t){n.plated(e=>t==="side"?tn(e,3.8,.68,1.75):tn(e,2.78,.98,1.2))}var ow=[1.18,1.27,1.36,1.45],lw="#fff5e4";function cw({g:n,both:t,foil:e,cw:i,art:s}){let r=s.face.img,a=250,o=a*r.height/r.width;t((l,c)=>{l.fillStyle=e(l,c),l.fillRect(0,20,i,12)});for(let l of[i*.25,i*.75])n.drawImage(r,l-a/2,104,a,o);t((l,c)=>{l.globalAlpha=c==="c"?.9:1,l.fillStyle=e(l,c);for(let u=0;u<3;u++)for(let f=0;f<6;f++)Wi(l,(f+u%2/2)*i/6+30,436+u*72,14,.2);l.globalAlpha=1})}function uw({g:n,f:t,both:e,foil:i,cw:s,tip:r,cfg:a}){let o=[96,172,70,132,206,84,150,110],l=o.length,c=s/l,u=r+26,f=h=>{h.beginPath(),h.moveTo(-4,r-40),h.lineTo(-4,u);for(let d=0;d<l;d++){let m=d*c,x=c*.36,p=r+o[d];h.lineTo(m+c*.14,p-x),h.arc(m+c/2,p-x,x,Math.PI,0,!0),h.lineTo(m+c*.86,u),h.arc(m+c,u,c*.14,Math.PI,0)}h.lineTo(s+4,r-40),h.closePath()};e((h,d)=>{f(h),h.strokeStyle=i(h,d),h.lineWidth=9,h.stroke()}),f(n),n.fillStyle=a.base,n.fill(),f(t),t.fillStyle="#00c800",t.fill(),n.fillRect(0,r-48,s,16),t.fillRect(0,r-48,s,16)}function hw({both:n,foil:t,cw:e,tip:i}){n((s,r)=>{s.fillStyle=t(s,r),s.textAlign="center",s.font=`800 25px ${td}`;for(let a of[e*.25,e*.75])tn(s,a,i+290,190),s.fillText("CREAM 1",a,i+380),[[0,430,20],[30,486,14],[-20,536,11],[11,582,8],[-7,620,6]].forEach(([o,l,c],u)=>Wi(s,a+o,i+l,c,u*.5))})}var sd={};Na(sd,{COLORS:()=>dw,FIXED:()=>fw,LOOK:()=>zm,back:()=>Cw,cigBand:()=>Uw,cigName:()=>Nw,cigTip:()=>Dw,emblem:()=>yw,frame:()=>vw,front:()=>Rw,holes:()=>_w,ink:()=>km,inside:()=>xw,label:()=>bw,light:()=>Mw,mark:()=>Lw,motif:()=>Sw,paper:()=>Gm,set:()=>ww,side:()=>Pw,sources:()=>pw,title:()=>mw,titleFile:()=>gw,top:()=>Iw});var zm={film:"gloss",amt:.42,base:"#234a1f",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"gold",tape:"gold"},fw={brand:"SNAKE EATER",kana:"\u30B9\u30CD\u30FC\u30AF\u30A4\u30FC\u30BF\u30FC\u30FB21",maker:"FOX UNIT TOBACCO",tar:21,nic:1.9,count:20,jan:"2000237",brandFx:"silver"},dw=[["#234a1f","\u4E1B\u6797"],["#6a5a2c","\u67AF\u8349"],["#8b7a58","\u6C99\u6F20"],["#3a4a55","\u96E8\u6797\u591C"],["#5a2a26","\u7EA2\u571F"],["#26282a","\u591C\u6218"]],pw=["logo","logo-c","three","face","duo","camo","strokes"],mw='"Slab",sans-serif',gw=["Slab","slab.woff2"],vw="#c9b45e",xw="#b9c79a",yw="shell",_w=[],Mw=1.25,bw="\u98DF\u86C7\u8005",ww={smoke:[1,1,.97],tray:4672324,trayInk:3092780,beam:[.085,.095,.07],amb:[.2,.235,.19],stone:[.011,.0135,.008,.044,.05,.032,.046,.058,.034]},km=n=>vr(n.base)==="#ffffff"?"#f3f4e8":"#12160d",Sw=(n,t,e,i)=>{n.save(),n.translate(t,e),n.rotate(.5+t*.7+e*.3),n.beginPath(),n.moveTo(-i,.1*i),n.quadraticCurveTo(-.35*i,-.62*i,.55*i,-.34*i),n.quadraticCurveTo(.95*i,-.2*i,i,.12*i),n.quadraticCurveTo(.3*i,.42*i,-i,.1*i),n.fill(),n.restore()},Om="#0f2210",Ew="#aebd12",Ec=(n,t)=>{n.plate==="color"&&(n.g.save(),t(n.g),n.g.restore())},nd=(n,t,e,i,s)=>Ec(n,r=>{let a=zs(i),o=r.createLinearGradient(0,t,0,e);for(let[l,c]of s)o.addColorStop(l,a(c));r.fillStyle=o,r.fillRect(0,t,At,wt-t)}),Hm=(n,t,e)=>n.notice(t,e,wt-.27,{ink:"#ffffff",glow:"#12210d",edge:.05}),Tw=(n,t)=>"#"+[1,3,5].map(e=>Math.round(parseInt(n.slice(e,e+2),16)*t).toString(16).padStart(2,"0")).join(""),Bm=new Map,Aw=(n,t,e,i,s,r,a)=>{let o=Bm.get(a);if(!o){o=Ue(t.width,t.height);let l=o.getContext("2d");l.drawImage(t,0,0),l.globalCompositeOperation="source-in",l.fillStyle=a,l.fillRect(0,0,o.width,o.height),Bm.set(a,o)}n.drawImage(o,e,i,s,r)};function Vm(n,t,e,i){let{g:s,plate:r,art:a}=n,o=a["logo-c"].img,l=i*o.height/o.width;s.save(),r==="color"?s.drawImage(o,t-i/2,e,i,l):(s.fillStyle=r==="foil"?"#00ff00":"#b00000",tn(s,t,e+l*.46,i)),s.restore()}var id=(n,t,e,i,s,r,a)=>{n.save(),a!==zm.base&&(n.fillStyle=a,n.fillRect(e,i,s,r),n.globalAlpha=.82,n.globalCompositeOperation="luminosity"),n.drawImage(t,e,i,s,r),n.restore()};function Rw(n){let t=n.art.face,e=At/t.img.width;n.put({...t,fx:"none",k:e,x:At/2,y:t.img.height*e/2}),nd(n,0,2.6,Om,[[0,.72],[.6,.5],[1,0]]),Vm(n,At/2,.52,4.76),nd(n,5,wt,Om,[[0,0],[.25,.34],[1,.5]]),n.cfg.warnF&&Hm(n,[[qi[n.cfg.nf],14]],5.72)}function Cw(n){let{cfg:t,art:e}=n,i=e.duo.img,s=At/883,r=-61*s,a=i.width*s,o=i.height*s;Ec(n,l=>{let c=Ue(i.width,i.height),u=c.getContext("2d");u.fillStyle="#fff",u.fillRect(0,0,c.width,c.height),u.globalCompositeOperation="destination-out",u.drawImage(i,0,0),l.fillStyle="#cfdcb4",l.fillRect(0,0,At,wt),l.globalCompositeOperation="multiply",l.drawImage(i,r,.1,a,o),l.globalCompositeOperation="source-over",l.drawImage(c,r,.1,a,o)}),t.warnB&&(nd(n,3.7,wt,Tw(t.base,.78),[[0,0],[.24,.62],[.5,.84],[1,.95]]),Hm(n,[[Xi[t.nb],14],[Yi,13]],4.5))}function Pw(n){Ec(n,t=>id(t,n.art.camo.img,0,0,3.283,wt,n.base))}function Iw(n){Ec(n,t=>{t.translate(0,Xt),t.rotate(-Math.PI/2),id(t,n.art.camo.img,0,0,Xt,At*1.12,n.base)}),Vm(n,At/2,.66,3.7)}function Lw(n,t){n.plate==="color"&&(n.g.fillStyle=km(n.cfg),t==="side"?tn(n.g,3.98,.72,2.12):tn(n.g,2.78,.98,1.4))}var Gm="#583419";function Dw({g:n,both:t,foil:e,cw:i,tip:s,art:r,cfg:a}){let o=21,l=()=>(o=o*16807%2147483647)/2147483647,c=2300;n.save(),n.beginPath(),n.rect(0,s,i,c),n.clip(),n.fillStyle=Gm,n.fillRect(0,s,i,c);for(let f=0;f<1500;f++){let h=l()*i,d=s+l()*(c-s),m=20+l()*90;n.strokeStyle=l()<.5?`rgba(38,20,8,${.05+l()*.12})`:`rgba(196,140,86,${.04+l()*.1})`,n.lineWidth=.6+l()*1.6,n.beginPath(),n.moveTo(h,d),n.quadraticCurveTo(h+m*.4,d+m*.62,h+m*.8,d+m*1.5),n.stroke()}let u=(f,h,d,m)=>{n.strokeStyle=d,n.lineWidth=m,n.beginPath(),n.moveTo(0,f),n.lineTo(i,h),n.stroke()};for(let f=-3;f<9;f++){let h=s+f*330;u(h,h+330,"rgba(30,15,6,.55)",3),u(h+4,h+334,"rgba(214,160,104,.28)",2);for(let d=1;d<6;d++){let m=d*54+l()*14;n.strokeStyle="rgba(40,21,9,.26)",n.lineWidth=1.6+l(),n.beginPath(),n.moveTo(0,h+m),n.bezierCurveTo(i*.3,h+m+74,i*.7,h+m+250,i,h+m+316),n.stroke()}}n.restore();for(let[f,h]of[[0,1],[i,-1]])n.save(),n.translate(f,0),n.scale(h,1),id(n,r.strokes.img,0,0,i/2+1,s,a.base),n.restore();t((f,h)=>{f.fillStyle=e(f,h),f.fillRect(0,20,i,10)})}function Uw({g:n,f:t,both:e,foil:i,cw:s,tip:r}){let a=r-70,o=r+96,l=(c,u)=>{c.beginPath();for(let f of[0,1])for(let h=0;h<=80;h++){let d=f?1-h/80:h/80,m=Math.max(0,Math.cos(d*Math.PI*4+Math.PI))**.8*46;c[!f&&!h?"moveTo":"lineTo"](d*s,f?o+m+u:a-m-u)}c.closePath()};e((c,u)=>{l(c,12),c.fillStyle=i(c,u),c.fill()}),l(n,0),n.fillStyle="#0d120a",n.fill(),l(t,0),t.fillStyle="#00c800",t.fill(),e((c,u)=>{l(c,-7),c.strokeStyle=i(c,u),c.lineWidth=2.5,c.stroke()})}function Nw({g:n,both:t,foil:e,cw:i,tip:s,theme:r,art:a}){let o=a.logo.img,l=196,c=l*o.height/o.width;for(let u of[i*.25,i*.75])r?(t((f,h)=>{f.fillStyle=h==="c"?"#e9c877":e(f,h),tn(f,u,s+13-c*.04,l)}),Aw(n,a.three.img,u-l/2,s+13-c/2,l,c,Ew)):(n.fillStyle="#1c2a14",tn(n,u,s+150,200))}var ad={};Na(ad,{COLORS:()=>Bw,FIXED:()=>Ow,LOOK:()=>Fw,back:()=>tS,bottom:()=>iS,bright:()=>Yw,cigBand:()=>cS,cigName:()=>uS,cigTip:()=>lS,emblem:()=>Vw,faceOut:()=>qw,frame:()=>kw,front:()=>Qw,high:()=>Gw,holes:()=>aS,ink:()=>Jw,inside:()=>Hw,insideW:()=>Xw,label:()=>$w,liner:()=>Zw,mark:()=>sS,motif:()=>jw,paper:()=>rS,pin:()=>Ww,set:()=>Kw,side:()=>eS,sources:()=>zw,top:()=>nS});var Fw={film:"matte",amt:.42,base:"#f7f6f3",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"silver",liner:"silver",tape:"silver"},Ow={brand:"RYU GA GOTOKU",kana:"\u9F8D\u304C\u5982\u304F\u30FB14",maker:"KAMUROCHO TOBACCO",tar:14,nic:1.2,filter:"\u30C1\u30E3\u30B3\u30FC\u30EB\u30D5\u30A3\u30EB\u30BF\u30FC",count:20,jan:"2000244",brandFx:"none"},Bw=[["#f7f6f3","\u767D"],["#efe4cf","\u751F\u6210"],["#d8dadb","\u94F6\u7070"],["#c9d3d6","\u9752\u78C1"]],zw=["logo","wrap","kick","foot","line"],kw="#55585c",Hw="#8d9196",Vw="seal",Gw=!0,Ww=[-.92,3.2,.5,.055],qw=Math.PI/2,Xw=1.62,Yw=[1.6,.8,.4],Zw="#c3c5c8",$w="\u9F99\u5982",Kw={smoke:[1.02,1,.97],tray:1710620,trayInk:"#aeb2b8",glass:[.16,.13,.12],lamp:[16775924,1.06],beam:[.085,.052,.054],amb:[.23,.205,.21],stone:[.0085,.0075,.009,.038,.03,.034,.055,.03,.03]},Tc="#0d0c0d",Jw=()=>Tc,jw=()=>{},wo=(n,t)=>{n.plate==="color"&&(n.g.save(),t(n.g),n.g.restore())},rd=(n,t,e)=>wo(n,i=>i.drawImage(n.art.wrap.img,t,e,10.1,11.1));function Qw(n){rd(n,-Xt,-Xt),n.cfg.warnF&&n.notice([[qi[n.cfg.nf],14]],5.72,wt-.27,{ink:Tc,glow:n.base,edge:.07,blur:.55})}function tS(n){let{cfg:t,art:e}=n,i=n.S,s=[[Xi[t.nb],14],[Yi,13]],r=a=>({ink:a,glow:n.base,edge:.012,blur:.01});wo(n,a=>a.drawImage(e.kick.img,0,0,At,wt)),t.warnB&&(n.notice(s,4.5,wt-.27,r(Tc)),wo(n,a=>{let o=Ue(At*i,wt*i),l=o.getContext("2d");l.setTransform(i,0,0,i,0,0),n.sheet.block(l,"color",s,4.5,wt-.27,r(n.base)),l.globalCompositeOperation="destination-in",l.drawImage(e.kick.img,0,0,At,wt),a.drawImage(o,0,0,At,wt)}))}function eS(n,t){rd(n,t==="left"?0:-Xt-At,-Xt)}function nS(n){rd(n,-Xt,0)}function iS(n){wo(n,t=>t.drawImage(n.art.foot.img,0,0,At,Xt))}function sS(n,t){t!=="side"&&wo(n,e=>{e.fillStyle=Tc,tn(e,2.78,.76,1.06)})}var rS="#faf9f6",aS=[1.22,1.32],Wm=(n,t)=>{for(let[e,i]of[[n.g,"#121011"],[n.f,"#00c800"]])e.save(),e.beginPath(),e.rect(0,0,n.cw,n.tip),e.clip(),t(e,i),e.restore()},oS=(n,t)=>{let e=n.createLinearGradient(0,0,t,0);for(let i=0;i<=8;i++)e.addColorStop(i/8,["#bcbdbf","#ffffff","#dadbdc","#ffffff"][i%4]);return e};function lS(n){let{both:t,foil:e,cw:i,tip:s,art:r,cfg:a}=n,o=r.line.img,l=540,c=l*o.height/o.width;t((u,f)=>{u.fillStyle=f==="c"&&a.ring==="silver"?oS(u,i):e(u,f),u.fillRect(0,0,i,s)}),Wm(n,(u,f)=>{for(let h of[290,290-i])u.drawImage(Bs(o,f),h,12,l,c)})}function cS(n){Wm(n,(t,e)=>{t.fillStyle=e,t.fillRect(0,n.tip-8,n.cw,8)})}function uS(){}var ud={};Na(ud,{COLORS:()=>dS,FIXED:()=>fS,LOOK:()=>hS,arch:()=>ES,back:()=>NS,capsule:()=>ld,card:()=>vS,cigBand:()=>WS,cigName:()=>qS,cigTip:()=>GS,collar:()=>zS,emblem:()=>_S,faceOut:()=>wS,frame:()=>mS,front:()=>US,gild:()=>bS,glare:()=>MS,high:()=>SS,holes:()=>HS,ink:()=>IS,inside:()=>gS,insideS:()=>yS,insideW:()=>xS,label:()=>CS,liner:()=>RS,mark:()=>BS,motif:()=>LS,neck:()=>Ym,paper:()=>kS,set:()=>PS,shut:()=>TS,side:()=>FS,sources:()=>pS,strip:()=>AS,top:()=>OS});var hS={film:"matte",amt:.42,base:"#fe7700",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"gold",tape:"theme"},fS={brand:"DEATH STRANDING",kana:"\u30C7\u30B9\u30FB\u30B9\u30C8\u30E9\u30F3\u30C7\u30A3\u30F3\u30B0\u30FB8",maker:"HOMO DEMENS TOBACCO",tar:8,nic:.7,count:20,jan:"2000251",brandFx:"none"},dS=[["#fe7700","\u6A59"],["#101012","\u9ED1"],["#f3f2ee","\u6D77\u76D0\u767D"]],pS=["logo","front","face","hang","void","kojima","small","band"],mS="#8d7a4a",gS="#17120c",vS="#f27d1c",xS=2.6,yS=130,_S="mask",MS=.5,bS=.75,wS=Math.PI/2,SS="flat",ES=!0,TS=!0,Ym=[.6,3.2],AS={top:2.08,h:.3,per:3.12,from:2.55,dot:"#fe7700"},ld={u:.715,y:378,w:376,h:376*557/384,at:2.35},RS="#c3c5c8",CS="\u6401\u6D45",PS={smoke:[1,1,1],tray:1710620,trayInk:"#aeb2b8",lamp:[16775924,1.06],beam:[.06,.066,.072],amb:[.2,.215,.23],stone:[.0085,.009,.0105,.032,.036,.04,.04,.046,.05]},IS=n=>vr(n.base),LS=()=>{},qm="#fbf9f4",DS="#0b0b0c",Zm=n=>"#"+Math.round(n*255).toString(16).padStart(2,"0")+"0000",cd=(n,t,e,i,s,r,a)=>{n.plate!=="foil"&&n.g.drawImage(Bs(t,n.plate==="color"?e:Zm(i)),s,r,a,a*t.height/t.width)},$m=(n,t,e,i,s)=>{let r=s/2359,a=n.art.hang.img;cd(n,a,t,.7,e-212*r,i-1631*r,a.width*r)},Km=(n,t,e,i)=>n.drawImage(t.front.img,e,i,At,wt);function US(n){let{g:t,art:e,plate:i}=n;i==="color"?Km(t,e,0,0):t.drawImage(Bs(e.face.img,i==="foil"?"#00ff00":Zm(.2)),0,0,At,wt),$m(n,qm,.67,1.02,4.4),n.cfg.warnF&&n.notice([[qi[n.cfg.nf],14]],5.72,wt-.27,{ink:qm,glow:"rgba(11,11,12,.38)",edgeInk:DS,edge:.035,blur:.35})}function NS(n){cd(n,n.art.void.img,n.ink,1,1.33,1.32,2.84),n.cfg.warnB&&n.notice([[Xi[n.cfg.nb],14],[Yi,13]],4.5,wt-.27,{ink:n.ink,glow:n.base,edge:.05,blur:.9})}function FS(n,t){t==="right"&&cd(n,n.art.kojima.img,n.ink,.6,.15,2.83,.86)}function OS(n){$m(n,n.ink,.78,Xt-1.02,3.94)}function BS(n,t){t!=="side"&&n.plate==="color"&&(n.g.fillStyle=n.ink,tn(n.g,2.78,.76,1.3))}function zS(n,t){let[i,s]=Ym,r=Ue(2*(At+Xt)*160,(s-i)*160),a=r.getContext("2d");return a.fillStyle=n.base,a.fillRect(0,0,r.width,r.height),a.setTransform(160,0,0,160,0,0),Km(a,t,Xt,-i),r}var kS="#ebe6da",HS=[1.22,1.32],od=ld.u,VS="#004a00",Xm="#007400";function GS({g:n,f:t,cw:e,tip:i,art:s}){n.fillStyle="#ff6d00",n.fillRect(0,0,e,i),t.fillStyle="#008c00",t.fillRect(0,0,e,i);let r=s.hang.img,a=.76*e/2828,o=r.width*a,l=r.height*a;for(let c of[-e,0,e])for(let[u,f]of[[-.6,0],[.6,0],[0,0],[0,.6]])for(let[h,d]of[[n,"#0b0a0b"],[t,VS]])h.drawImage(Bs(r,d),od*e-1391*a+u+c,f-6,o,l)}function WS({g:n,f:t,cw:e,tip:i,art:s}){let r=s.band.img,a=e*r.height/r.width;n.fillStyle="#121212",n.fillRect(0,i,e,a),t.fillStyle="#008c00",t.fillRect(0,i,e,a);for(let f of[-e,0,e])for(let[h,d]of[[n,"#ff6400"],[t,Xm]])h.drawImage(Bs(r,d),(od-.5)*e+f,i,e,a);let{w:o,y:l}=ld,c=s.small.img,u=o*c.height/c.width;for(let f of[-e,0])for(let[h,d]of[[n,"#ffffff"],[t,Xm]])h.drawImage(Bs(c,d),od*e-o/2+f,l,o,u)}function qS(){}var Ui={queen:{id:"queen",...Jf},kirby:{id:"kirby",...ed},snake:{id:"snake",...sd},ryu:{id:"ryu",...ad},ds:{id:"ds",...ud}};var XS=.0475,Jm=.2,yr=60*XS,_s=1.12,fd=.54,Ac=n=>fd+.055*Math.min(1,n/2.1)**2,Rc=3.26,YS=.31,Cc=.4,jm=.09,Qm=.6,tg=n=>n*n*(3-2*n),Pc=n=>Math.min(1,Math.max(0,n)),ZS=n=>{let t=[];return n.forEach(([e,i,s=0],r)=>{let a=n[r-1],o=n[r+1];if(!s||!a||!o)return t.push([e,i]);let l=Math.hypot(a[0]-e,a[1]-i),c=Math.hypot(o[0]-e,o[1]-i),u=Math.min(s,l*.49,c*.49),f=[e+(a[0]-e)/l*u,i+(a[1]-i)/l*u],h=[e+(o[0]-e)/c*u,i+(o[1]-i)/c*u];for(let d=0;d<=4;d++){let m=d/4,x=1-m;t.push([x*x*f[0]+2*x*m*e+m*m*h[0],x*x*f[1]+2*x*m*i+m*m*h[1]])}}),t},hd=(n,t,e,i,s)=>{for(let r=0;r<t;r++)for(let[a,o,l,c]of[[1,i,s,i],[i,s,i,1]]){let u=new Float32Array(n.length);for(let f=0;f<l;f++){let h=0;for(let d=-e;d<o+e;d++)d+e<o&&(h+=n[f*c+(d+e)*a]||0),d-e-1>=0&&(h-=n[f*c+(d-e-1)*a]),d>=0&&d<o&&(u[f*c+d*a]=h/(2*e+1))}n=u}return n},eg=(n,t,e,i)=>{let s=new ge;return s.setAttribute("position",new Yt(n,3)),e&&s.setAttribute("normal",new Yt(e,3)),s.setAttribute("uv",new Yt(i||new Float32Array(n.length/3*2),2)),s.setIndex(t),e||s.computeVertexNormals(),s};function ng(n,t,e,{map:i,normal:s,orm:r,high:a}){let o=a.w/2,l=a.h,c=new Float32Array(o*l),u=new Float32Array(o*l);for(let k=0;k<l;k++)for(let it=0;it<o;it++)c[k*o+it]=a.v[k*a.w+it]/255,u[k*o+it]=a.v[k*a.w+o+it]/255;let f=Rc*l/o,h=30,d=o+2*h,m=l+2*h,x=(k,it,xt,pt=0)=>{let Pt=o+2*pt,st=(it/Rc+.5)*o-.5+pt,ft=(xt/f+.5)*l-.5+pt,L=Math.floor(st),Ht=Math.floor(ft);if(L<0||Ht<0||L>=Pt-1||Ht>=l+2*pt-1)return 0;let gt=st-L,Ot=ft-Ht,bt=Ht*Pt+L;return(k[bt]*(1-gt)+k[bt+1]*gt)*(1-Ot)+(k[bt+Pt]*(1-gt)+k[bt+Pt+1]*gt)*Ot},p=new Float32Array(d*m);for(let k=0;k<l;k++)for(let it=0;it<o;it++)p[(k+h)*d+it+h]=u[k*o+it];let g=hd(p,4,11,d,m),_=(k,it)=>YS*Pc(.5-it/f)*tg(Pc(x(g,k,it,h)*1.5)*tg(Pc((1.96-Math.hypot(k,it))/.42))),v=(k,it)=>x(c,k,it)*Jm*Pc(x(u,k,it)*2),y=(k,it)=>Ac(Math.min(2.1,Math.hypot(k,it)))+_(k,it)+v(k,it),S=ZS([[0,0],[yr-.24,0,.06],[yr,.24,.14],[yr,_s-.01,.13],[yr-.12,_s,.08],[2.4,_s,.1],[2.28,_s-.1,.14],[2.2,.7,.2],[1.93,Ac(1.93),.2]]).filter(([k,it],xt,pt)=>!xt||Math.hypot(k-pt[xt-1][0],it-pt[xt-1][1])>.006);for(let k=1.84;k>.05;k-=.075)S.push([k,Ac(k)]);S.push([0,fd]);let M=[0,.1,.19,.27,.325,.36,.383,.4,.418,.445,.5,Qm],E=[...M.slice(1).reverse().map(k=>-k),...M],R=[];for(let k=0;k<4;k++){let it=k*Math.PI/2;for(let xt of E)R.push(pt=>it+Math.asin(xt/Math.max(pt,1.93)));for(let xt=1;xt<24;xt++)R.push(pt=>{let Pt=Math.asin(Qm/Math.max(pt,1.93));return it+Pt+(Math.PI/2-2*Pt)*(xt/24)})}R.push(k=>R[0](k)+2*Math.PI);let b=[],w=[],I=S.length,F=(k,it,xt)=>{let pt=Math.max(xt-Math.abs(k-it),0)/xt;return Math.min(k,it)-pt*pt*xt*.25};for(let k of R)for(let[it,xt]of S){let pt=k(it),Pt=Math.cos(pt)*it,st=Math.sin(pt)*it,ft=xt;if(ft>.78&&it>2.12){let L=Math.min(Math.abs(Pt),Math.abs(st));ft=F(ft,L<Cc?_s+jm-Math.sqrt(Cc*Cc-L*L)+(xt-_s)*.1:_s+jm+(L-Cc)*6,.07)}else it<1.95&&ft>=fd&&(ft+=_(Pt,st));b.push(Pt,ft,st)}for(let k=0;k+1<R.length;k++)for(let it=0;it+1<I;it++){let xt=k*I+it,pt=xt+I;w.push(xt,xt+1,pt,pt,xt+1,pt+1)}let N=eg(b,w);{let k=N.attributes.normal,it=(R.length-1)*I;for(let xt=0;xt<I;xt++){let pt=[0,1,2].map(st=>k.getComponent(xt,st)+k.getComponent(it+xt,st)),Pt=Math.hypot(...pt)||1;for(let st of[xt,it+xt])k.setXYZ(st,pt[0]/Pt,pt[1]/Pt,pt[2]/Pt)}}let z=hd(u,1,2,o,l),q=[],G=[],et=[],X=[],O=new Int32Array(o*l).fill(-1),Y=(k,it)=>{let xt=it*o+k;if(O[xt]<0){let pt=((k+.5)/o-.5)*Rc,Pt=((it+.5)/l-.5)*f;O[xt]=q.length/3,q.push(pt,Ac(Math.hypot(pt,Pt))+_(pt,Pt)+c[xt]*Jm-.006,Pt),G.push(0,1,0),et.push((k+.5)/o,1-(it+.5)/l)}return O[xt]};for(let k=0;k+1<l;k++)for(let it=0;it+1<o;it++){let xt=k*o+it;if(Math.max(z[xt],z[xt+1],z[xt+o],z[xt+o+1])<.02)continue;let pt=Y(it,k),Pt=Y(it+1,k),st=Y(it+1,k+1),ft=Y(it,k+1);X.push(pt,ft,st,pt,st,Pt)}let K=hd(u,4,3,o,l),ut=new Uint8Array(o*l*4);for(let k=0;k<K.length;k++)ut[k*4]=K[k]*255,ut[k*4+3]=255;let Wt=new ur(ut,o,l);Wt.minFilter=Wt.magFilter=sn,Wt.needsUpdate=!0;let $=pn(new an({color:16777215,roughness:.5,metalness:.82,ior:1.5,envMap:e,envMapIntensity:1.5,side:Oe}),{key:"iron",from:.6,to:1.1,pars:`
uniform sampler2D uNear; vec3 mv3(vec3 p){ float k = floor(p.z), f = p.z - k; f = f * f * (3. - 2. * f); vec2 a = p.xy + k * 17.3, b = a + 17.3, i = floor(a), j = floor(b); a -= i; b -= j; a = a * a * (3. - 2. * a); b = b * b * (3. - 2. * b); return mix(textureLod(uGrit, (i + a + .5) / 256., 0.).rgb, textureLod(uGrit, (j + b + .5) / 256., 0.).rgb, f) - .5; } // \u4E00\u6B21\u67E5\u51FA\u4E09\u4E2A\u4E92\u4E0D\u76F8\u5E72\u7684\u968F\u673A\u6570\uFF0C\u76F4\u63A5\u5F53\u6CD5\u7EBF\u5F80\u54EA\u6B6A\uFF0C\u6BD4\u4E00\u5904\u67E5\u516D\u6B21\u6C42\u5761\u5EA6\u7701\u5F97\u591A`,shade:`
 float dull = 1.; { float rr = length(vPos.xz), px = max(length(dFdx(vPos)), length(dFdy(vPos))), far = smoothstep(.030, .012, px); // far\uFF1A\u79BB\u8FDC\u4E86\uFF0C\u4E00\u4E2A\u50CF\u7D20\u91CC\u597D\u51E0\u7C92\uFF0C\u5C31\u4E0D\u9010\u7C92\u7B97\u4E86
 vec3 grain = mv3(vPos * 30.), lump = mv3(vPos * 5.5); float big = mn3(vPos * 1.6 + 2.) * .6 + (lump.r + .5) * .4, g1 = grain.r + .5, g2 = mix(.5, mv3(vPos * 61. + 5.).g + .5, far); vec3 lean = grain.gbr * .22 + lump * .085;
 diffuseColor.rgb = mix(vec3(.030, .029, .030), vec3(.046, .041, .037), big) * (.45 + g1 * g1 + .25 * g2); roughnessFactor = .44 + .20 * g2 + .10 * big; normal = normalize(normal + (viewMatrix * vec4(lean, 0.)).xyz);
 vec2 k = vPos.xz / vec2(${Rc.toFixed(3)}, ${f.toFixed(3)}) + .5; float inn = step(rr, 2.2) * step(.3, vPos.y), on = texture2D(uNear, clamp(k, 0., 1.)).r * step(0., k.x) * step(k.x, 1.) * step(0., k.y) * step(k.y, 1.) * inn;
 float slot = smoothstep(2.18, 2.30, rr) * smoothstep(${(yr-.02).toFixed(3)}, ${(yr-.16).toFixed(3)}, rr) * smoothstep(.03, .24, ${_s.toFixed(3)} - vPos.y) * smoothstep(.41, .33, min(abs(vPos.x), abs(vPos.z))) * step(.75, vPos.y); // \u69FD\u91CC\u6697\u4E00\u70B9\uFF0C\u53EA\u5230\u69FD\u9762\u4E3A\u6B62\uFF0C\u5916\u5899\u4E0D\u8DDF\u7740\u9ED1
 float ao = 1. - .42 * slot - inn * (.62 * smoothstep(.0, .75, on) + .38 * smoothstep(1.35, 2.15, rr) * smoothstep(1.02, .60, vPos.y)); diffuseColor.rgb *= ao; roughnessFactor = mix(roughnessFactor, .92, (1. - ao) * .9); dull = 1. - .6 * slot; }`,light:`
 material.specularF90 *= dull; material.specularColor *= dull;`}),ot=$.onBeforeCompile;$.onBeforeCompile=k=>{ot(k),k.uniforms.uNear={value:Wt}},n.add(new oe(N,$)),i.anisotropy=16,s.anisotropy=8,n.add(new oe(eg(q,X,G,et),pn(new an({map:i,normalMap:s,normalScale:new at(.85,.85),roughness:1,roughnessMap:r,metalness:1,alphaToCoverage:!0,envMap:e,envMapIntensity:1.4,side:Oe}),{key:"mask",from:.72,to:1.45,shade:`
 { float cov = texture2D(roughnessMap, vRoughnessMapUv).r; diffuseColor.a = clamp((cov - .5) / max(fwidth(cov), .001) + .5, 0., 1.); if (diffuseColor.a < .03) discard; diffuseColor.rgb *= smoothstep(.35, .95, cov) * .75 + .25; float a = mn(vPos.xz * 60.) - .5, c = mn(vPos.xz * 9.) - .5; roughnessFactor = clamp(roughnessFactor + .10 * a + .10 * c, .12, 1.); diffuseColor.rgb *= 1. + .10 * a + .12 * c; }`}))),So(n,1.8,0);{let k=n.children[n.children.length-1],it=new rn(3.6,3.6,110,110).rotateX(-Math.PI/2),xt=it.attributes.position;for(let pt=0;pt<xt.count;pt++)xt.setY(pt,y(xt.getX(pt),xt.getZ(pt))+.004);k.geometry.dispose(),k.geometry=it,k.position.y=0}let Mt=0;for(let k=-3;k<=3;k++)for(let it=-3;it<=3;it++)Mt=Math.max(Mt,y(-.42+k*.1,-.22+it*.1));Object.assign(n.userData,{r:2.5,reach:yr,rim:_s,floor:Mt-.04,at:y})}var pd=(n,t,e,i,s={})=>{let a=Ue(640,640),o=a.getContext("2d");o.scale(640/(2*t),640/(2*t)),i(o,t);let l=new oe(new Fs(t,64).rotateX(-Math.PI/2),new Ve({map:xn(a,{up:!1}),transparent:!0,metalness:.9,roughness:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,...s}));return l.position.y=e,n.add(l),l},So=(n,t,e)=>{let i=41,s=()=>(i=i*16807%2147483647)/2147483647,r=pd(n,t,e,a=>{for(let o=0;o<26;o++){let l=s()*6.283,c=t*.55*Math.sqrt(s()),u=t+Math.cos(l)*c,f=t+Math.sin(l)*c,h=t*(.1+s()*.26),d=a.createRadialGradient(u,f,0,u,f,h),m=70+s()*60;d.addColorStop(0,`rgba(${m},${m*.98},${m*.95},.34)`),d.addColorStop(1,`rgba(${m},${m},${m},0)`),a.fillStyle=d,a.fillRect(0,0,2*t,2*t)}for(let o=0;o<2600;o++){let l=s()*6.283,c=t*.92*s()**.8,u=60+s()*150,f=.004+s()**4*.026;a.fillStyle=`rgba(${u},${u*.985},${u*.96},${.4+s()*.5})`,a.save(),a.translate(t+Math.cos(l)*c,t+Math.sin(l)*c),a.rotate(s()*6),a.fillRect(-f,-f*.4,2*f,.8*f),a.restore()}},{metalness:0,roughness:1,opacity:0,polygonOffsetFactor:-3});r.renderOrder=2,n.userData.dust=r.material};function sg(n,t=144){let e=[];n.forEach(([l,c,u=0],f)=>{let h=n[f-1],d=n[f+1];if(!u||!h||!d)return e.push([l,c]);let m=Math.hypot(h[0]-l,h[1]-c),x=Math.hypot(d[0]-l,d[1]-c),p=Math.min(u,m*.49,x*.49),g=[l+(h[0]-l)/m*p,c+(h[1]-c)/m*p],_=[l+(d[0]-l)/x*p,c+(d[1]-c)/x*p];for(let v=0;v<=4;v++){let y=v/4,S=1-y;e.push([S*S*g[0]+2*S*y*l+y*y*_[0],S*S*g[1]+2*S*y*c+y*y*_[1]])}});let i=new fs(e.map(([l,c])=>new at(l,c)),t),s=i.attributes.uv,r=e.length,a=0,o=e.map((l,c)=>a+=c?Math.hypot(l[0]-e[c-1][0],l[1]-e[c-1][1]):0);for(let l=0;l<=t;l++)for(let c=0;c<r;c++)s.setXY(l*r+c,l/t*12,o[c]);return i}function $S(n,t,e){let{tray:i,trayInk:s}=t.set,r=152,a=sg([[0,0],[2.34,0,.03],[2.44,.1,.03],[2.44,.2,.02],[2.57,.24,.02],[2.57,.3,.01],[2.53,.32,.01],[2.53,.36,.01],[2.56,.38,.01],[2.56,.84,.01],[2.53,.86,.01],[2.53,.9,.01],[2.57,.92,.01],[2.57,1.1,.02],[2.47,1.2,.02],[2.27,1.2,.02],[2.2,1.13,.02],[2.12,.62,.06],[2.06,.58,.03],[1.94,.36,.1],[1.74,.255,.1],[1.3,.255,.01],[1.28,.235,.01],[1.24,.235,.01],[1.22,.255,.01],[0,.255]],208),o=a.attributes.position;for(let u=0;u<o.count;u++){let f=o.getX(u),h=o.getY(u),d=o.getZ(u);if(h<.93||Math.hypot(f,d)<2.1)continue;let m=9;for(let p=0;p<4;p++){let g=Math.PI/4+p*Math.PI/2;f*Math.cos(g)+d*Math.sin(g)>0&&(m=Math.min(m,Math.abs(-f*Math.sin(g)+d*Math.cos(g))))}let x=.93+.05*Math.min(1,m/.4)**2;m<.44&&o.setY(u,Math.min(h,x+(h-.93)*.04))}a.computeVertexNormals();{let u=a.attributes.normal,f=o.count/209;for(let h=0;h<f;h++){let d=h,m=208*f+h,x=[0,1,2].map(g=>u.getComponent(d,g)+u.getComponent(m,g)),p=Math.hypot(...x)||1;for(let g of[d,m])u.setXYZ(g,x[0]/p,x[1]/p,x[2]/p)}}let l=new ae(s),c=`vec3(${l.r.toFixed(4)}, ${l.g.toFixed(4)}, ${l.b.toFixed(4)})`;n.add(new oe(a,pn(new an({color:i,metalness:.92,roughness:.52,side:Oe,anisotropy:.35,anisotropyRotation:Math.PI/2,envMap:e,envMapIntensity:.95}),{key:"gunmetal",hair:.05,run:.05,from:.55,to:1.15,shade:`
 { float rr = length(vPos.xz), out0 = step(2.3, rr), a = atan(vPos.z, vPos.x); vec3 p3 = vPos * 3.1; float big = mn3(p3) * .6 + mn3(p3 * 2.7 + 3.) * .4, fine = mn3(vPos * 95.);
 diffuseColor.rgb *= .86 + .22 * big + .16 * (fine - .5); roughnessFactor += .16 * (fine - .5) + .10 * (big - .5);
 float inn = smoothstep(2.24, 2.12, rr) * step(.24, vPos.y); diffuseColor.rgb = mix(diffuseColor.rgb, ${c} * (.8 + .4 * big), inn * smoothstep(1.15, .5, vPos.y)); // \u91CC\u9762\u7528\u4E45\u4E86\uFF0C\u718F\u5F97\u66F4\u9ED1
 float band = smoothstep(.375, .395, vPos.y) * smoothstep(.845, .825, vPos.y) * step(2.45, rr), wear = 0.;
 if (band > 0.) { vec2 k = vec2(a * ${(r/6.283185).toFixed(5)}, vPos.y * ${(r/(6.283185*2.56)).toFixed(5)}), d = abs(fract(vec2(k.x + k.y, k.x - k.y) * .5) - .5) * 2.; float hh = min(1. - d.x, 1. - d.y); hh = 1. - max(d.x, d.y); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); normal = normalize(abs(det) * normal - sign(det) * (dFdx(hh) * r1 + dFdy(hh) * r2) * .075 * band); diffuseColor.rgb *= mix(1., mix(.30, 1.12, smoothstep(.0, .35, hh)), band); wear += band * smoothstep(.72, .95, hh) * (.35 + .5 * big); }
 float lip = max(smoothstep(.034, .0, abs(vPos.y - 1.115)) * step(2.5, rr), max(smoothstep(.030, .0, abs(vPos.y - 1.19)) * out0 * step(1.1, vPos.y), smoothstep(.022, .0, abs(rr - 2.565)) * (smoothstep(.02, .0, abs(vPos.y - .245)) + smoothstep(.018, .0, abs(vPos.y - .925))))); vec4 slot = vec4(0.); float cr = abs(abs(vPos.x) - abs(vPos.z)) * .70711, edge = smoothstep(.050, .0, abs(cr - .455)) * smoothstep(.93, 1.0, vPos.y) * out0; wear += max(lip, edge) * smoothstep(.22, .62, big * .75 + fine * .35); wear += .10 * smoothstep(.76, .84, mn3(vPos * vec3(7., 40., 7.))) * out0 * (1. - band);
 wear = clamp(wear, 0., 1.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .57, .56), wear * .85); roughnessFactor = mix(roughnessFactor, .30, wear);
 float groove = smoothstep(.030, .0, abs(vPos.y - .34)) + smoothstep(.030, .0, abs(vPos.y - .88)); diffuseColor.rgb *= 1. - .6 * min(groove, 1.) * step(2.4, rr); diffuseColor.rgb *= mix(.4, 1., smoothstep(-.02, .20, vPos.y)); }`}))),Object.assign(n.userData,{r:2,reach:2.6,rim:1.2,floor:.265}),So(n,1.68,.262)}var dd=16,KS=`
varying vec3 vCam, vNo;
vec3 sky(vec3 o, float r){ return textureCubeUV(envMap, envMapRotation * normalize(mat3(uTurn) * o), r).rgb; }
vec3 cutOf(vec3 p){ // \u5BF9\u9762\u90A3\u5757\u523B\u9762\u671D\u54EA
 float row = floor(clamp(p.y, 0., .77) / .385), a = atan(p.z, p.x) * ${(dd/6.283185).toFixed(5)} + .5 * mod(row, 2.), f = fract(a), up = fract(clamp(p.y, 0., .77) / .385), tip = step(abs(f - .5) * 2., 1. - up); float c = (floor(a) + mix(step(.5, f), .5, tip) - .5 * mod(row, 2.)) * ${(6.283185/dd).toFixed(5)};
 return normalize(vec3(cos(c), mix(-.95, -.42, row) + .22 * tip, sin(c))); }
vec3 through(vec3 p, vec3 d){
 float ty = d.y < 0. ? -p.y / d.y : 9., a = dot(d.xz, d.xz), b = dot(p.xz, d.xz), c = dot(p.xz, p.xz) - 6.1, tr = (-b + sqrt(max(b * b - a * c, 0.))) / max(a, 1e-4), t = min(ty, tr); vec3 q = p + d * t, n;
 float blur = clamp(length(fwidth(q)) * 1.2, .06, .5);
 if (ty < tr) { float r = length(q.xz), s = atan(q.z, q.x) * 3.8197; float k = (abs(fract(s) - .5) - .25) * 2.6; n = normalize(vec3(-q.z, 0., q.x) / max(r, .01) * k * smoothstep(.1, .5, r) * (1. - smoothstep(.05, .22, length(fwidth(q)))) + vec3(q.x, 0., q.z) / max(r, .01) * .22 + vec3(0., -1., 0.)); } else n = cutOf(q);
 vec3 o = refract(d, -n, 1.53), tone = exp(-t * uTone), col, back = reflect(d, n); if (back.y < 0.) back.y = -back.y; float c0 = dot(d, n), over = smoothstep(-.10, .14, 2.341 * (1. - c0 * c0) - 1.); col = sky(back, blur) * over; // \u5168\u53CD\u5C04\uFF1A\u4EAE
 if (over < 1.) { o = dot(o, o) < .001 ? normalize(d - n * c0) : o; vec3 bend = (o - d) * .045; vec3 m = sky(o, blur); vec3 out1 = .62 * vec3(sky(o - bend, blur).r, m.g, sky(o + bend, blur).b); col += mix(vec3(dot(out1, vec3(.3, .59, .11))), out1, .75) * (1. - over); } // \u6298\u51FA\u53BB\uFF1A\u8FB9\u4E0A\u5E26\u4E00\u70B9\u70B9\u5F69
 return tone * col; }`;function ig(n,t,e,i=[.46,.15,.05]){let s={value:new ye},r=pn(new an({color:329741,metalness:0,roughness:.035,ior:1.54,envMap:n,envMapIntensity:1.1,side:Oe}),{key:e,from:.55,to:1.15,vpars:`
varying vec3 vCam, vNo;`,vertex:`
 vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vNo = normal;`,pars:`
uniform mat4 uTurn; uniform vec3 uTone;`,after:`
 { vec3 I = normalize(vPos - vCam), n = ${t?"normalize(cross(dFdx(vPos), dFdy(vPos)))":"normalize(vNo)"}; n *= dot(n, I) > 0. ? -1. : 1.; float f = .045 + .955 * pow(1. - max(dot(n, -I), 0.), 5.);
 outgoingLight += through(vPos, refract(I, n, .650)) * (1. - f) * 1.1; }`}),a=r.onBeforeCompile;return r.onBeforeCompile=o=>{a(o),o.uniforms.uTurn=s,o.uniforms.uTone={value:new U(...i)},o.fragmentShader=o.fragmentShader.replace("void main() {",KS+`
void main() {`)},r.userData.turn=s,r}function JS(n,t,e){let i=dd,s=[],r=(m,x,p)=>s.push(...m,...x,...p),a=(m,x,p)=>{let g=p/i*2*Math.PI;return[Math.cos(g)*m,x,Math.sin(g)*m]},o=[[1.8,0,0],[2.4,.385,.5],[2.615,.77,0]];for(let m=0;m<2;m++){let[x,p,g]=o[m],[_,v,y]=o[m+1],S=y>g?0:1;for(let M=0;M<i;M++){let E=a(x,p,M+g),R=a(x,p,M+1+g),b=a(_,v,M+y+S),w=a(_,v,M-1+y+S);r(E,b,R),r(E,w,b)}}for(let m=0;m<i;m++)r([0,0,0],a(1.8,0,m),a(1.8,0,m+1));let l=new ge;l.setAttribute("position",new Yt(s,3)),l.computeVertexNormals(),l.setAttribute("uv",new Yt(new Float32Array(s.length/3*2),2));let c=sg([[2.55,.74],[2.6,.79,.02],[2.62,1.03,.06],[2.55,1.1,.05],[2.3,1.1,.07],[2.18,.98,.16],[1.88,.34,.22],[1.62,.22,.25],[.8,.22],[0,.22]],192),u=c.attributes.position;for(let m=0;m<u.count;m++){let x=u.getX(m),p=u.getY(m),g=u.getZ(m);if(Math.hypot(x,g)<1.9||p<.75)continue;let v=9;for(let S=0;S<4;S++){let M=Math.PI/4+S*Math.PI/2;x*Math.cos(M)+g*Math.sin(M)>0&&(v=Math.min(v,Math.abs(-x*Math.sin(M)+g*Math.cos(M))))}let y=1.1-.27*Math.sqrt(Math.max(0,1-(v/.42)**2))*Math.min(1,Math.max(0,(.46-v)/.08));p>y&&u.setY(m,y-(1.1-p)*.25)}c.computeVertexNormals();{let m=c.attributes.normal,x=u.count/193;for(let p=0;p<x;p++){let g=p,_=192*x+p,v=m.getX(g)+m.getX(_),y=m.getY(g)+m.getY(_),S=m.getZ(g)+m.getZ(_),M=Math.hypot(v,y,S)||1;for(let E of[g,_])m.setXYZ(E,v/M,y/M,S/M)}}let{glass:f}=t.set,h=ig(e,!0,"gemcut",f),d=ig(e,!1,"gemlip",f);for(let[m,x]of[[l,h],[c,d]]){let p=new oe(m,x);p.onBeforeRender=()=>x.userData.turn.value.copy(p.matrixWorld),n.add(p)}f||pd(n,1.55,.228,(m,x)=>{m.strokeStyle=t.set.trayInk,m.globalAlpha=.85,ga(m,x,x,.85)},{metalness:.2,roughness:.7}),Object.assign(n.userData,{r:1.95,reach:2.64,rim:1.1,floor:.235}),So(n,1.55,.236)}function jS(n,t,e){let{tray:i}=t.set,s=3.05,r=.2,a=yo(1,r,16),o=a.length,l=[[.62,0,.55],[.74,.05,.32],[.86,.34,.14],[.95,.78,.04],[.99,.98,0],[1,1.06,0],[.985,1.13,0],[.95,1.16,0],[.915,1.13,0],[.89,1.04,0],[.83,.72,.05],[.75,.42,.18],[.66,.28,.4],[.52,.24,.7],[.02,.235,1]],c=new Ns(l.map(R=>new U(...R)),!1,"centripetal"),u=(l.length-1)*4,f=Array.from({length:u+1},(R,b)=>c.getPoint(b/u)),h=[],d=[],m=[],x=new ae(i),p=new ae(16773341),g=x.clone().multiply(new ae(.86,.58,.7)),_=x.clone().lerp(new ae(16770026),.45);f.forEach(({x:R,y:b,z:w},I)=>{let F=I<=28,N=new ae;F?N.copy(x).lerp(g,Math.max(0,1-b/.42)*.85).lerp(_,Math.max(0,(b-.86)/.3)*.8):N.copy(p).multiplyScalar(1-.2*Math.exp(-(((R-.68)/.13)**2)));for(let[z,q]of a){let G=Math.hypot(z,q),et=s*R*(G*(1-w)+.76*w)/G;h.push(z*et,Math.max(b,0),q*et),d.push(N.r,N.g,N.b)}});for(let R=0;R+1<f.length;R++)for(let b=0;b<o;b++){let w=R*o+b,I=R*o+(b+1)%o;m.push(w,w+o,I,I,w+o,I+o)}let v=new ge;v.setAttribute("position",new Yt(h,3)),v.setAttribute("color",new Yt(d,3)),v.setIndex(m),v.computeVertexNormals(),n.add(new oe(v,pn(new an({vertexColors:!0,roughness:.42,clearcoat:1,clearcoatRoughness:.035,side:Oe}),{key:"china",from:.85,to:1.45,light:`
 { vec3 q = vPos * 2.1; vec3 wob = vec3(mn(q.xy) - mn(q.xy + vec2(.35, 0.)), mn(q.yz) - mn(q.yz + vec2(.35, 0.)), mn(q.zx) - mn(q.zx + vec2(.35, 0.))); clearcoatNormal = normalize(clearcoatNormal + wob * .06); vec3 cx = dFdx(clearcoatNormal), cy = dFdy(clearcoatNormal); float cr = material.clearcoatRoughness * material.clearcoatRoughness; material.clearcoatRoughness = min(1., pow(cr * cr + min(.5 * (dot(cx, cx) + dot(cy, cy)), .12), .25)); }`,after:`
 outgoingLight += diffuseColor.rgb * diffuseColor.rgb * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5) * .10;`})));let y=new Ns(a.filter((R,b)=>b%3===0).map(([R,b])=>new U(R*s*.952,1.155,b*s*.952)),!0),S=new ca(y,320,.045,12,!0),M=S.attributes.position,E=S.attributes.normal;for(let R=0;R<M.count;R++){let b=.006*Math.sin(Math.floor(R/13)*.21)+.004*Math.sin(Math.floor(R/13)*.57);M.setXYZ(R,M.getX(R)+E.getX(R)*b,M.getY(R)+E.getY(R)*b,M.getZ(R)+E.getZ(R)*b)}n.add(new oe(S,pn(new Ve({color:15908181,metalness:1,roughness:.2,envMap:e,envMapIntensity:.8}),{key:"gilt",from:.7,to:1.4,shade:`
 { float w = mn(vPos.xz * 9.) * .6 + mn(vPos.xz * 31.) * .4; roughnessFactor *= .75 + .7 * w; diffuseColor.rgb *= .84 + .3 * w; }`}))),pd(n,1.45,.25,(R,b)=>{R.fillStyle="#e0a83e",tn(R,b,b,1.75);for(let[w,I,F,N]of[[.62,.72,.13,.2],[2.3,.62,.1,-.3],[2.24,2.18,.14,.3],[.7,2.24,.09,0],[1.45,2.42,.08,.4]])Wi(R,w,I,F,N)}),Object.assign(n.userData,{r:2.1,reach:3.35,rim:1.2,floor:.255}),So(n,1.5,.256)}async function rg(n,t){if(t.emblem!=="mask")return null;let[e,[i,s],r]=await Promise.all([En("ash-c"),n.relief("ash-d"),xc("ash-h")]);return{map:e,normal:i,orm:s,high:r}}function ag(n,t,e){let i=new De;return({shell:$S,star:jS,mask:ng}[n.emblem]||JS)(i,n,t,e),i}var on={uC:{value:0},uS:{value:0},uH:{value:0},tP:{value:null},uBox:{value:new me(0,0,1,1)},uAt:{value:new U(0,0,1)},uInk:{value:new ae(591881)}},QS=`#ifdef BEAD
uniform float uS; uniform vec3 uAt;
#endif
`,tE=`#ifdef BEAD
uniform float uC, uH; uniform sampler2D tP; uniform vec4 uBox; uniform vec3 uInk;
#endif
`,eE=`#include <beginnormal_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11), k = dot(objectNormal.xz, uAt.yz); objectNormal.y -= uS * 1.9 * d * g * k * k; objectNormal = normalize(objectNormal); }
#endif`,nE=`#include <begin_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11); vec2 e = uAt.yz, f = vec2(-e.y, e.x); float a = dot(transformed.xz, e), b = dot(transformed.xz, f); transformed.xz = e * a * (1. - .28 * uS * g) + f * b * (1. + .11 * uS * g); }
#endif`,iE=`#include <map_fragment>
 float inkP = 0.;
#ifdef BEAD
 { vec2 k = vec2(fract(vMapUv.x - uBox.x + .5) - .5, vMapUv.y - uBox.y) / uBox.zw + vec2(.5, 0.); if (uC + uH > 0. && k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1.) { vec3 p = texture2D(tP, k).rgb; inkP = p.r * smoothstep(p.g * .95, p.g * .95 + .05, uC); diffuseColor.rgb = mix(diffuseColor.rgb, uInk, inkP); diffuseColor.rgb += p.b * uH; } }
#endif`,sE=`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .22, inkP); // \u58A8\u662F\u6E7F\u7684`;function Ic(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey;return n.onBeforeCompile=i=>{t(i),Object.assign(i.uniforms,on),i.vertexShader=QS+i.vertexShader.replace("#include <beginnormal_vertex>",eE).replace("#include <begin_vertex>",nE),i.fragmentShader=tE+i.fragmentShader.replace("#include <map_fragment>",iE).replace("#include <roughnessmap_fragment>",sE)},n.customProgramCacheKey=()=>e()+"-bead",n}var md=(n,t)=>{!!n.defines?.BEAD!==t&&(n.defines={...n.defines},t?n.defines.BEAD=1:delete n.defines.BEAD,n.needsUpdate=!0)};var og=[[1,1,1],[1,.42,.2],[.88,.09,.05]];async function gd({top:n,h:t,per:e,from:i}){let s=wt-n,r=await En("tape",{aniso:8}),a=h=>(h-i)/e,o=oc(s,t,-.02),l=o.attributes.position,c=o.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,a(c.getX(h)*vs),(l.getY(h)-s)/t+.5);let u=new Ve({map:r,roughness:.4,metalness:0,vertexColors:!0,transparent:!0,side:Oe,forceSinglePass:!0});u.customProgramCacheKey=()=>"tape",u.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if (!gl_FrontFacing) diffuseColor.rgb = mix(vec3(.74, .15, .004), diffuseColor.rgb, .30);`)};let f=new rn(1,1,24,1);return f.setAttribute("color",new Yt(new Float32Array(150).fill(1),3)),{y:s,h:t,m:u,geo:o,pull:f,dye(h,d){let m=f.attributes.uv,x=f.attributes.color;for(let p=0;p<=24;p++){let g=p/24*d,_=Math.min(1.999,.35+g*1.05),v=og[Math.floor(_)],y=og[Math.floor(_)+1],S=_%1;for(let M of[0,1])m.setXY(p+M*25,a(h-g),1-M),x.setXYZ(p+M*25,...v.map((E,R)=>E+(y[R]-E)*S))}m.needsUpdate=x.needsUpdate=!0},drop(){for(let h of[o,f,u,r])h.dispose()}}}var lg="float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }",He=8.4,Ge=.374,Nc=5,Eo=77,Ne=()=>{Eo=Eo+1831565813|0;let n=Math.imul(Eo^Eo>>>15,1|Eo);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},To=class{constructor(){this.p=[],this.n=[],this.o=[],this.s=[],this.i=[]}add(t,e,i,s){let a=this.p.length/3,o=Ne(),l=new U,c=new U,u=new U,f=new U,h=(Ne()-.5)*2.4,d=(Ne()-.5)*1.1;for(let m=0;m<=7;m++){let x=m/7-.5;l.set(...t(x-.04)[0]),c.set(...t(x+.04)[0]);let[p,g]=t(x);c.sub(l).normalize(),f.set(...g).normalize().applyAxisAngle(c,d+h*x),u.crossVectors(c,f).normalize(),f.crossVectors(u,c);let _=i*(.5-.28*(2*Math.abs(x))**3);for(let v of[-1,1])this.p.push(p[0]+u.x*_*v,p[1]+u.y*_*v,p[2]+u.z*_*v),this.n.push(f.x+u.x*v*.35,f.y+u.y*v*.35,f.z+u.z*v*.35),this.o.push(...s),this.s.push(o)}for(let m=0;m<7;m++){let x=a+m*2;this.i.push(x,x+1,x+2,x+1,x+3,x+2)}}build(){let t=new ge;t.userData.each=42;for(let[e,i,s]of[["position",this.p,3],["normal",this.n,3],["aO",this.o,3],["aS",this.s,1]])t.setAttribute(e,new Yt(i,s));return t.setIndex(this.i),t}},rE=()=>{let n=new To,t=1500,e=-He/2-.05;for(let i=0;i<t;i++){let s=e+(i+Ne())/t*(Nc+.4),r=i*2.39996+Ne(),a=Ge*(.8+.15*Ne()),o=.09+Ne()**2*.24,l=(Ne()-.5)*2.9,c=.004+Ne()**3*.05,u=(Ne()-.5)*.08;n.add(f=>{let h=r+f*o*Math.sin(l)/a+u*Math.sin(f*9),d=a+c*(4*f*f-.3);return[[Math.cos(h)*d,s+f*o*Math.cos(l),Math.sin(h)*d],[Math.cos(h),0,Math.sin(h)]]},o,.02+Ne()*.03,[Math.cos(r)*a*.9,s,Math.sin(r)*a*.9])}return n.build()},aE=()=>{let n=new To;for(let t=0;t<190;t++){let e=Ne()*6.283,i=Ge*.84*Math.sqrt(Ne()),s=.06+Ne()**2*.17,r=new U(Ne()-.5,(Ne()-.62)*.9,Ne()-.5).normalize(),a=[Math.cos(e)*i,.03-.1*Ne()*(1-(i/Ge)**2)-Ne()*.03,Math.sin(e)*i],o=new U(Ne()-.5,Ne()-.5,Ne()-.5).multiplyScalar(.35*s);n.add(l=>{let c=1-4*l*l;return[[a[0]+r.x*s*l+o.x*c,a[1]+r.y*s*l+o.y*c,a[2]+r.z*s*l+o.z*c],[a[0]*2+.01,-.5,a[2]*2]]},s,.02+Ne()*.028,a)}return n.build()};function hg(){let n=new fo(.72,3),t=n.attributes.position,e=new U,i=[],s=[],r=[],a=(u,f,h)=>Math.sin(u*5.1+f*3.3)*Math.sin(f*4.7+h*6.1)*Math.sin(h*5.3-u*2.9),o=u=>{let f=u.index?u.toNonIndexed():u,h=f.attributes;for(let d=0;d<h.position.count;d++){i.push(h.position.getX(d),h.position.getY(d),h.position.getZ(d)),s.push(h.normal.getX(d),h.normal.getY(d),h.normal.getZ(d));let m=h.aS?h.aS.getX(d):.25+.3*a(i.at(-3)*2,i.at(-2)*2,i.at(-1)*2),x=(h.aS?m<.12?.12:.3+.26*m:.2+.16*Math.max(0,m))*(.62+.5*Math.min(1,Math.max(0,i.at(-2)+.6)));r.push(x,x*.985,x*.965)}};for(let u=0;u<t.count;u++){e.fromBufferAttribute(t,u);let f=1+.42*a(e.x*1.6,e.y*1.6,e.z*1.6)+.22*a(e.z*4,e.x*4,e.y*4);t.setXYZ(u,e.x*f*1.15,e.y*f*.72,e.z*f)}n.computeVertexNormals(),o(n);let l=new To;for(let u=0;u<120;u++){let f=new U(Ne()-.5,Ne()-.42,Ne()-.5).normalize(),h=.92+.26*Ne(),d=[f.x*.92*h,f.y*.58*h,f.z*.8*h],m=.28+Ne()**2*.7,x=new U(Ne()-.5,Ne()-.5,Ne()-.5).cross(f).normalize(),p=-.22+Ne()*.34;l.add(g=>{let _=p*4*g*g;return[[d[0]+x.x*m*g+f.x*_,d[1]+x.y*m*g+f.y*_,d[2]+x.z*m*g+f.z*_],[f.x,f.y,f.z]]},m,.07+Ne()*.11,d)}o(l.build());let c=new ge;for(let[u,f]of[["position",i],["normal",s],["color",r]])c.setAttribute(u,new Yt(f,3));return c}var oE=`uniform float uB, uE, uG, uL, uT, uK;
vec3 coal(float d, float gap){ float pull = smoothstep(.35, 1.05, uG), live = smoothstep(.03, .19, uG); float h = exp(-max(d, 0.) * mix(7.5, 3.4, pull)) * live; float t = clamp(h * (.42 + .85 * pull) * mix(.55, 1.15, gap), 0., 1.3);
 return mix(vec3(.85, .045, .004), mix(vec3(1., .20, .018), vec3(1., .50, .13), smoothstep(.55, 1.15, t)), smoothstep(.08, .55, t)) * t * (.62 + 3.3 * pull * t); }`,lE=jt.lights_fragment_begin.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",`getPointLightInfo( pointLight, geometryPosition, directLight );
		if ( UNROLLED_LOOP_INDEX == 2 ) directLight.color = vec3( 0. ); // \u70DF\u5934\u90A3\u76CF\u706F\u53EA\u7167\u522B\u7684\u4E1C\u897F\uFF1A\u79BB\u70DF\u8EAB\u592A\u8FD1\uFF0C\u4F1A\u7167\u51FA\u4E00\u4E2A\u5706\u6591`),Lc=1,ba=.62,cg=`uniform vec4 uW, uF;
vec3 warp(vec3 p, inout vec3 n, float y){ if (uK < .001) return p; float s = y - uB, near = 1. - smoothstep(0., 1.15, s); p.y += uW.w * near * near; p.xz *= 1. + uK * near * .055 * sin(s * 31. + 2. * sin(p.x * 9.));
 float d = max(${Lc.toFixed(2)} - (p.y - uB), 0.), A = uW.z, a = A * min(d / ${ba}, 1.), rest = max(d - ${ba}, 0.); vec3 c = vec3(0., p.y, 0.), e = vec3(uW.x, 0., uW.y), w = vec3(-uW.y, 0., uW.x);
 if (d > 0. && A > .001) { float R = ${ba} / A, side = R * (1. - cos(a)) + rest * sin(A), down = R * sin(a) + rest * cos(A); c = e * side + vec3(0., uB + ${Lc.toFixed(2)} - down, 0.); vec3 u = e * cos(a) + vec3(0., sin(a), 0.), up = -e * sin(a) + vec3(0., cos(a), 0.); p = c + u * dot(p, e) + w * dot(p, w); n = u * dot(n, e) + w * dot(n, w) + up * n.y; }
 float h = dot(p, uF.xyz) - uF.w; if (h < .05) { float lift = .05 * exp(h / .05 - 1.) - h; p += uF.xyz * lift; vec3 o = p - c; o -= uF.xyz * dot(o, uF.xyz); p += o * min(lift * 1.1, .5); } return p; }`,ug="transformed.x += pow(max(uB - AT, 0.), 2.) * .05 * uL;",cE="smoothstep(.3, .7, metalnessFactor) * (1. - smoothstep(.30, .55, (max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))) / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), .001)))",fg=fc(`vMapUv * vec2(${(2*Math.PI*Ge).toFixed(3)}, ${He.toFixed(1)})`,cE),Fc={value:1},dg=`#include <aomap_fragment>
 reflectedLight.indirectDiffuse *= mix(uPaper, 1., metalnessFactor);`;function vd(n){return n.onBeforeCompile=t=>{t.uniforms.uGrit=xr,t.uniforms.uCalm=Li,t.uniforms.uPaper=Fc,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uPaper;
`+va).replace("#include <aomap_fragment>",dg).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef USE_MAP
${fg}
#endif`)},n.customProgramCacheKey=()=>"foiled",n}function pg(n,t,e,i){let s={uB:{value:-He/2},uE:{value:-He/2-1},uG:{value:0},uL:{value:0},uT:{value:0},uK:{value:0},uW:{value:new me(1,0,0,0)},uF:{value:new me(0,1,0,-99)}},r=new De,a=(v,y,S,M)=>(v.onBeforeCompile=E=>{Object.assign(E.uniforms,s,{uGrit:xr,uCalm:Li}),S(E),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
${oE}
${lg}`).replace("#include <lights_fragment_begin>",lE),M(E)},v.customProgramCacheKey=()=>y,v),o=Ic(a(new Ve({roughness:1,metalness:1}),"rod",v=>{v.uniforms.uPaper=Fc,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL, uK; varying float vY, vA; varying float vC; ${lg}
${cg}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); vec2 dir = vec2(cos(vA), sin(vA)); float past = smoothstep(uB + .02, uB - .07, position.y) * uL; transformed.xz *= 1. - past * (.17 + .05 * sn(dir * 2.4 + position.y * 4.));
 vC = uK * mix(smoothstep(uB + 1.7, uB + .7, position.y) * .34, 1., smoothstep(uB + 1.0, uB + .05, position.y)); float fold = sn(dir * 1.6 + vec2(4., position.y * 5.)) - .5, ridge = abs(sn(vec2(vA * 1.9, position.y * 7.)) - .5); transformed.xz *= 1. + vC * (.16 + .55 * fold - .5 * ridge); ${ug.replace("AT","position.y")} vec3 wn = objectNormal; transformed = warp(transformed, wn, position.y); vNormal = normalize(normalMatrix * wn);`)},v=>{v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
#include <common_>
varying float vY, vA, vC; uniform float uPaper;`).replace("#include <aomap_fragment>",dg).replace("#include <map_fragment>",`#include <map_fragment>
 vec2 ap = vec2(cos(vA), sin(vA)) * 1.7; float line = uB + .075 * (sf(ap * 1.6 + 4.) - .5) + .018 * (sn(ap * 9.) - .5); if (uL > .5 && vY < uE + .05) discard; float d = line - vY, ash = uL * step(0., d), rim = -d;
 float brown = uL * smoothstep(.30, .02, rim + .10 * (sn(ap * 2.6 + vY * 2.) - .5)), black = uL * smoothstep(.085, .012, rim + .035 * (sn(ap * 6.) - .5)); // \u5F80\u5916\uFF1A\u4E00\u5708\u9ED1\u8FB9\uFF0C\u518D\u662F\u4E00\u70B9\u7126\u9EC4
 diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.40, .23, .12) + vec3(.012, .005, .001), brown * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .010, .009), black);
 float crumb = sf(vec2(vA * 5., vY * 16.)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.030, .028, .028), vec3(.27, .265, .255), smoothstep(.05, .5, d) * (.30 + .70 * crumb)), ash); diffuseColor.rgb *= 1. - .55 * vC * smoothstep(.75, 0., rim);
 vec3 fireK = ash * coal(d, .55 + .75 * crumb) + (1. - ash) * uL * vec3(1., .19, .02) * exp(-max(rim, 0.) * 13.) * smoothstep(.45, 1.1, uG) * .30; // \u5438\u7684\u65F6\u5019\uFF0C\u70ED\u4ECE\u7EB8\u91CC\u900F\u51FA\u6765\u4E00\u70B9`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 if (vC > .01) { vec3 crease = normalize(cross(dFdx(-vViewPosition), dFdy(-vViewPosition))); normal = normalize(mix(normal, crease, min(vC * 1.3, .9))); }
#ifdef USE_MAP
`+fg+`
#endif`).replace("#include <common_>",va).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, 1., max(ash, brown));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor *= 1. - max(ash, max(brown, black));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += fireK;`)})),l=v=>a(new Ve({roughness:1,side:Oe}),v?"crown":"shreds",y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL, uG, uK; attribute vec3 aO; attribute float aS; varying float vY, vS;`).replace("#include <begin_vertex>",v?`#include <begin_vertex>
 vS = aS; vY = uE + position.y; float on = uL * step(uE + .03, uB) * (1. - smoothstep(.0, .35, uK)); transformed = mix(aO, transformed, on * mix(.8, 1.15, aS)); transformed.x += pow(max(uB - uE, 0.), 2.) * .05;`:`#include <begin_vertex>
 vS = aS; vY = position.y; float old = smoothstep(0., 1.4, uB - aO.y), on = uL * step(uE - .02 + .09 * aS, aO.y) * smoothstep(uB + .01, uB - .05, aO.y) * (1. - smoothstep(.0, .35, uK)); transformed = aO + (transformed - aO) * on; transformed.xz *= (1. - .07 * old + .05 * old * (aS - .5)) * mix(.55, 1., on); ${ug.replace("AT","position.y")}`)},y=>{y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying float vY, vS;`).replace("#include <color_fragment>",`#include <color_fragment>
 float d = uB - vY + .05 * (vS - .5), burntOut = smoothstep(.03, .34, d); float tone = fract(vS * 7.31), pale = mix(.24, .52, tone * tone) * (tone < .16 ? .34 : 1.); diffuseColor.rgb = mix(vec3(.045, .040, .038), vec3(pale, pale * .985, pale * .955), burntOut) * (.82 + .36 * sn(vec2(vS * 40., vY * 30.)));
 vec3 fireK = coal(d, fract(vS * 3.7)) * mix(.34, 1., smoothstep(.4, 1.1, uG));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += fireK;`)}),c=new oe(new mi(Ge,Ge,He,40,150,!0),o),u=new oe(rE(),l(!1)),f=new oe(aE(),l(!0)),h=new oe(e,t),d=new oe(i,null),m=new oe(new Fs(Ge*.84,24).rotateX(Math.PI/2),a(new Ve({roughness:1,color:2894377}),"plug",v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uK;
`+cg).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += pow(max(uB - uE, 0.), 2.) * .05; vec3 wn = objectNormal; transformed.y += uE + .055; transformed = warp(transformed, wn, uE + .055); vNormal = normalize(normalMatrix * wn);`)},v=>{v.fragmentShader=v.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += coal(uB - uE, .8) * .8;`)}));u.frustumCulled=f.frustumCulled=m.frustumCulled=c.frustumCulled=!1,r.add(c,u,f,m,h,d),r.visible=!1;let x={burnt:0,ash:0,lit:!1,heat:0,crush:0,bend:0,short:0},p=new dn,g=new U,_=(v,y)=>{let S=-He/2+x.burnt;if(x.crush<.001)return y.set(0,v,0);let M=Math.min(1,Math.max(0,(v-S)/1.15)),E=1-M*M*(3-2*M),R=v+x.short*E*E,b=Math.max(Lc-(R-S),0),w=x.bend;if(!b||w<.001)return y.set(0,R,0);let I=w*Math.min(b/ba,1),F=Math.max(b-ba,0),N=ba/w,z=N*(1-Math.cos(I))+F*Math.sin(w);return y.set(s.uW.value.x*z,S+Lc-N*Math.sin(I)-F*Math.cos(w),s.uW.value.y*z)};return{group:r,rod:c,rodM:o,S:x,fluff:[u,f],middle:_,settle(v){p.copy(r.quaternion).invert(),g.set(0,-1,0).applyQuaternion(p);let y=Math.hypot(g.x,g.z)||1;s.uW.value.set(g.x/y,g.z/y,x.bend,x.short),s.uF.value.set(-g.x,-g.y,-g.z,v-r.position.y)},tipOf:v=>_(-He/2+x.burnt-x.ash,v),dress(v){o.map=n.map,o.metalnessMap=o.roughnessMap=o.bumpMap=n.metalnessMap,o.bumpScale=n.bumpScale,o.needsUpdate=!0,d.material=v},update(v){s.uT.value=v,s.uL.value=x.lit||x.burnt>0?1:0,s.uB.value=-He/2+x.burnt,s.uE.value=s.uB.value-x.ash,s.uG.value=x.heat,s.uK.value=x.crush;let y=x.burnt>0;m.visible=y;{let S=u.geometry.index.count/42,M=b=>Math.max(0,Math.min(S,Math.floor((b+He/2+.05)/(Nc+.4)*S))),E=M(s.uE.value-.12),R=M(s.uB.value+.06);u.geometry.setDrawRange(E*42,(R-E)*42)}u.visible=f.visible=y&&x.crush<.35,f.position.y=s.uE.value+.02,d.visible=!y},end(v){return r.localToWorld(x.crush?_(s.uE.value,v):v.set(0,s.uE.value-.05,0))},coal(v){return r.localToWorld(x.crush?_(s.uB.value,v):v.set(0,s.uB.value-.1,0))}}}var Dc=class{constructor(t){let e=this.N=22;this.o=new Ol(new fo(1,0).scale(1.5,.55,.7),new oi({toneMapped:!1}),e),this.o.instanceColor=new hs(new Float32Array(e*3),3),this.o.frustumCulled=!1,this.o.visible=!1,t.add(this.o),this.p=[],this.m=new ye,this.q=new dn,this.v=new U,this.k=new U,this.e=new kn}spill(t,e,i){this.floor=i;for(let s=0;s<e&&this.p.length<this.N;s++){let r=Math.random()*6.283,a=1.2+Math.random()*4.2;this.p.push({x:t.x+Math.cos(r)*.12,y:i+.04,z:t.z+Math.sin(r)*.12,vx:Math.cos(r)*a,vy:.6+Math.random()*2.2,vz:Math.sin(r)*a,r:Math.random()*6,s:.018+Math.random()**2*.034,hot:Math.random()<.4?.5+Math.random()*.5:0,tone:.5+Math.random()})}this.o.visible=!0,this.live=!0}step(t,e=0){if(!this.o.visible||!this.live&&!e)return!1;let i=t/1e3,s=!1;for(let r=0;r<this.N;r++){let a=this.p[r];if(!a){this.o.setMatrixAt(r,this.m.makeScale(0,0,0));continue}a.vy-=26*i,a.x+=a.vx*i,a.y+=a.vy*i,a.z+=a.vz*i;let o=this.floor+a.s*.5;if(a.y<o){a.y=o,a.vy=Math.abs(a.vy)>.8?-a.vy*.25:0;let c=Math.exp(-i*16);a.vx*=c,a.vz*=c}a.hot=Math.max(0,a.hot-i*.75),(a.hot>0||Math.abs(a.vx)+Math.abs(a.vz)>.03)&&(s=!0);let l=a.hot*a.hot;this.o.setMatrixAt(r,this.m.compose(this.v.set(a.x-(this.dx||0),a.y,a.z),this.q.setFromEuler(this.e.set(0,a.r+a.x*3,0)),this.k.setScalar(a.s))),this.o.instanceColor.setXYZ(r,.03*a.tone+l*3.2,.019*a.tone+l*.62,.011*a.tone+l*.05)}return this.o.instanceMatrix.needsUpdate=this.o.instanceColor.needsUpdate=!0,this.live=s,s}clear(){this.p.length=0,this.dx=0,this.o.visible=this.live=!1}},Uc=class{constructor(t){this.p=[];let e=this.N=60,i=new ge;this.a=new $e(new Float32Array(e*6),3),this.c=new $e(new Float32Array(e*6),3),i.setAttribute("position",this.a),i.setAttribute("color",this.c),this.o=new kl(i,new ro({vertexColors:!0,transparent:!0,blending:El,depthWrite:!1,toneMapped:!1})),this.o.frustumCulled=!1,this.o.renderOrder=9,t.add(this.o)}burst(t,e,i=1,s=-1){for(let r=0;r<e;r++)this.p.push({x:t.x,y:t.y,z:t.z,vx:(s*(2+Math.random()*7)+(Math.random()-.5)*5)*i,vy:(1.5+Math.random()*7)*i,vz:(Math.random()-.3)*7*i,age:0,life:.12+Math.random()*.34});for(;this.p.length>this.N;)this.p.shift()}step(t){let e=t/1e3;this.p=this.p.filter(i=>(i.age+=e)<i.life);for(let i=0;i<this.N;i++){let s=this.p[i],r=i*2;if(!s){this.a.setXYZ(r,0,0,-99),this.a.setXYZ(r+1,0,0,-99);continue}s.vy-=22*e;let a=s.x,o=s.y,l=s.z;s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let c=1-s.age/s.life;this.a.setXYZ(r,a-s.vx*.012,o-s.vy*.012,l),this.a.setXYZ(r+1,s.x,s.y,s.z),this.c.setXYZ(r,3*c,c,.05),this.c.setXYZ(r+1,9*c,5.5*c,2*c)}return this.a.needsUpdate=this.c.needsUpdate=!0,this.o.visible=this.p.length>0,this.o.visible}};var uE=2,mg=null,xg=()=>mg||=Di(bo("bt.bin")).then(n=>n.arrayBuffer()).then(hE).catch(n=>{throw mg=null,n}),gg=[{navel:[.021,.1,.055],limbs:[[-.136,.254,-.42,-.907,.162,.1],[-.175,-.271,-.078,-.997,.229,.085],[.019,-.229,-.139,-.99,.267,.07],[.15,.2,.8,-.6,.1,.1]],tips:[[.239,.214,-.02,.9,-.1],[-.139,.286,.01,-.7,.7],[-.246,.214,.05,-1,.1],[.146,.343,0,.8,.6],[-.132,-.071,.02,-.95,.1],[.146,-.179,-.01,1,-.1],[-.239,-.286,.04,-.95,.2],[.039,-.321,-.01,.95,-.2],[.096,.479,0,.8,.5],[-.046,.479,0,-.7,.6]]},{navel:[-.028,.196,.045],limbs:[[.122,.035,.598,-.8,.231,.09],[-.044,-.161,.34,-.94,.197,.05],[-.115,-.196,.127,-.992,.511,.07],[-.166,.184,-1,0,.184,.07]],tips:[[-.224,.38,0,-.9,.5],[.237,.415,0,.9,-.3],[.283,.207,-.03,1,0],[-.2,-.104,.03,-1,0],[.007,-.08,.03,.8,-.4],[.295,-.023,-.05,.5,.85],[.053,-.59,-.03,.95,-.3],[-.143,-.438,0,-1,.1]]}];function hE(n){let t=new DataView(n),[e,i,s]=[4,8,12].map(d=>t.getUint32(d,!0)),r=16,a=91,o=()=>(a=a*16807%2147483647)/2147483647,l=(d,m)=>{let x=new ge;for(let[p,g,_]of m)x.setAttribute(p,new $e(_.subarray(0,d*g),g));return x},c=d=>{let m=d*3,x=new Float32Array(m*3),p=new Float32Array(m*3),g=new Float32Array(m*4),_=new Float32Array(m*4),v=0,y=(S,M,E,R)=>{x.set(S,v*3),p.set(M,v*3),g.set(E,v*4),_.set(R,v*4),v++};for(let S=0;S<d;S++,r+=14){let M=t.getUint8(r+11),E=M>>6,R=[0,2,4].map(N=>t.getInt16(r+N,!0)/16e3),b=t.getInt8(r+6)/127,w=t.getInt8(r+7)/127,I=Math.sqrt(Math.max(0,1-b*b-w*w)),F=[t.getUint8(r+8)/256*Math.PI,t.getUint8(r+9)/4e3,t.getUint8(r+10)/16e3,(M&63)/63];if(y(R,E===1?[0,0,1]:[b,w,I],F,[E,t.getUint8(r+13)/255,o(),o()]),!E&&I<.8&&I>.08){let N=t.getUint8(r+12)/2e3,z=Math.min(.09,N/I),q=Math.hypot(b,w);for(let G of[-1.2*o(),.2+.9*o()]){let et=z*(Math.cos(G)-q);y([R[0]+b/q*et,R[1]+w/q*et,R[2]-N+z*Math.sin(G)],[b/q*Math.cos(G),w/q*Math.cos(G),Math.sin(G)],F,[4,0,o(),o()])}}}return l(v,[["position",3,x],["aN",3,p],["aR",4,g],["aK",4,_]])},u=[c(e),c(i)],f=new Float32Array(s*4),h=new Float32Array(s*3);for(let d=0;d<s;d++,r+=8)f.set([t.getUint16(r,!0)/65535,t.getInt8(r+2)/2e3,t.getUint8(r+3)/256*Math.PI,o()],d*4),h.set([t.getUint8(r+4)/4e3,t.getUint8(r+5)/16e3,t.getUint8(r+6)/255],d*3);return{bodies:u,cord:l(s,[["position",3,new Float32Array(s*3)],["aC",4,f],["aS",3,h]])}}var yg=`vec3 flow(vec3 p, float t){ return vec3(sin(p.y * 1.7 + t) + sin(p.z * 2.3 - t * 1.3 + 1.), sin(p.z * 1.9 + t * .8 + 2.) + sin(p.x * 2.1 + t * 1.1), sin(p.x * 1.6 - t * .9 + 4.) + sin(p.y * 2.4 + t * .7)) * .5; }
// \u4E00\u7B14\u753B\u591A\u5927\uFF1A\u534A\u957F\u3001\u534A\u5BBD\u662F\u8EAB\u9AD8\u7684\u51E0\u5206\u4E4B\u51E0\uFF0Ck \u662F\u671D\u7740\u955C\u5934\u770B\u77ED\u4E86\u591A\u5C11
#define DAB(l, w, k) { float W = 2. * (w), Q = max(2. * (l) * (k), W); vS = Q / W; gl_PointSize = projectionMatrix[1][1] * uPx / -m.z * uSize * Q; if (gl_PointSize < 1.7) { vA *= gl_PointSize / 1.7; gl_PointSize = 1.7; } }`,fE=`attribute vec3 aN; attribute vec4 aR, aK; uniform float uT, uAge, uSize, uSeed, uPx, uMir; uniform vec3 uPos, uTurn, uNavel; uniform vec4 uWarp, uTip[5], uPull[5], uLimb[4], uLong[4]; varying float vA, vL, vS, vE; varying vec2 vD;
// aR\uFF1A\u671D\u5411\u3001\u534A\u957F\u3001\u534A\u5BBD\u3001\u6DF1\u6D45\u3002aK\uFF1A\u79CD\u7C7B\uFF080 \u8EAB\u4E0A\u7684\uFF0C1 \u6E85\u51FA\u53BB\u7684\uFF0C2 \u6655\u5F00\u7684\u6DE1\u58A8\uFF0C3 \u58A8\u91CC\u5934\u7684\u4EAE\u4E1D\uFF0C4 \u4FA7\u9762\u8865\u7684\uFF09\u3001\u79BB\u8EAB\u5B50\u591A\u8FDC\u3001\u4E24\u4E2A\u968F\u673A\u6570
${yg}
vec3 ry(vec3 p, float a){ float s = sin(a), c = cos(a); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
// \u4E0D\u6210\u4EBA\u5F62\u7684\u90A3\u4E9B\uFF1A\u5C16\u523A\u662F\u4E00\u5C0F\u5757\u76AE\u88AB\u63EA\u4F4F\u5F80\u5916\u626F\uFF0C\u6839\u90E8\u81EA\u7136\u50CF\u4E00\u7247\u819C\uFF1B\u624B\u811A\u8D8A\u5F80\u672B\u7AEF\u626F\u5F97\u8D8A\u957F\u3001\u8D8A\u7EC6\uFF0C\u8FD8\u4E00\u6298\u4E00\u6298\u7684\uFF1B\u8EAF\u5E72\u62E7\u7740\u3002\u6700\u540E\u6574\u4E2A\u4EBA\u50CF\u6CE1\u5728\u6C34\u91CC\uFF0C\u8D8A\u5F80\u624B\u811A\u6643\u5F97\u8D8A\u5F00
vec3 alive(vec3 p){ float t = uT + uSeed * 40.; vec3 o = vec3(0.); for (int i = 0; i < 5; i++) { float r = length((p - uTip[i].xyz) * vec3(1., 1., .55)) / uTip[i].w, k = exp(-r); o += uPull[i].xyz * k + vec3(-uPull[i].y, uPull[i].x, 0.) * uPull[i].w * k * k; }
 for (int i = 0; i < 4; i++) { vec2 a = uLimb[i].zw, b = vec2(-a.y, a.x), q = p.xy - uLimb[i].xy; float u = dot(q, a) / uLong[i].x, e = dot(q, b), m = smoothstep(uLong[i].y, uLong[i].y * .5, abs(e)) * smoothstep(0., .30, u), z = uLong[i].z * m * min(u * u, 2.2); o.xy += a * uLong[i].x * z + b * (sin(z * 7. + uLong[i].w) * .020 * min(1., z * 1.5) - e * .55 * min(1., z)); o.z += cos(z * 6. + uLong[i].w * 1.7) * .018 * min(1., z * 1.5); }
 p += o; p = ry(p, uWarp.x * (p.y - .10)); p.x += uWarp.y * sin(p.y * 6. + uWarp.z); p.z += uWarp.w * sin(p.y * 5. + uWarp.z * 1.7);
 float r = .22 + smoothstep(.06, .55, length(p.xy - vec2(0., .13))); return p + (flow(p * vec3(2.3, 1.9, 2.) + uSeed * 20., t * .30) * vec3(.034, .020, .040) + flow(p * 5. + uSeed * 7., t * .43) * vec3(.010, .008, .012)) * r; }
vec3 turned(vec3 q){ q.x *= uMir; q = ry(q, uTurn.x); float s = sin(uTurn.y), c = cos(uTurn.y); return vec3(q.x * c - q.y * s, q.x * s + q.y * c, q.z); }
void main(){ float t = uT + uSeed * 40., kind = aK.x, far = aK.y, z1 = aK.z, z2 = aK.w, loose = step(.5, kind) * step(kind, 1.5), fog = step(1.5, kind) * step(kind, 2.5), low = position.y + .5; vec3 d0 = vec3(cos(aR.x), sin(aR.x), 0.); d0.z = loose > .5 ? 0. : clamp(-dot(aN.xy, d0.xy) / max(abs(aN.z), .25) * sign(aN.z), -1.5, 1.5);
 vec3 p = alive(position), d3 = normalize(alive(position + d0 * .006) - p), n = ry(aN, uWarp.x * (position.y - .10)), f2 = flow(p * 3.1 + uSeed * 5., t * .40), f = flow(p * 9. + uSeed * 11., t * .7); float clear = smoothstep(-.85, .35, flow(position * vec3(4.2, 3.2, 4.2) + uSeed * 13., t * .20).x); // clear\uFF1A\u8FD9\u4E00\u5757\u6E05\u4E0D\u6E05\u695A\uFF0C\u6162\u6162\u6362
 p += (f2 * .060 + f * .018) * loose * far + (f * .005 + n * .009 * z1) * (1. - clear) * (1. - loose); float a = 1.;
 if (kind < .5 && z2 < .07) { float l = fract(t * (.08 + 1.1 * z2) + z1); p += n * l * .055 + f2 * l * .060 + vec3(.03 * l, .05 * l * l, 0.); a *= (1. - l) * smoothstep(0., .1, l); } // \u6709\u51E0\u7B14\u4E00\u76F4\u5728\u5F80\u5916\u98D8
 float g = 1. - smoothstep(0., .17, uAge - (fog > .5 ? .03 : .02 + .075 * z1 + .02 * (1. - low)) - loose * .04 * far), k = g * g, turn = k * 2.4; vec3 b = (p - uNavel) * (1. - .74 * k) + (f2 * .15 + n * (1. - loose) * .05) * k; p = uNavel + ry(b, turn); a *= 1. - g; // \u4ECE\u8110\u5E26\u90A3\u4E00\u5934\u6253\u7740\u8F6C\u957F\u51FA\u6765\uFF0C\u6162\u6162\u8212\u5C55\u5F00
 float w = .52 + .10 * z1 + .20 * low + .045 * sin(position.x * 40. + position.y * 23.), e = (uAge - w) / .16, h = clamp(e, 0., 1.); p += (f2 * .17 + n * .04 + vec3(.05 * f.x, .34 + .3 * z1, .05 * f.z)) * h * h; // \u4ECE\u811A\u5F80\u5934\u5316\u6389
 vec3 v = normalize(mat3(modelViewMatrix) * turned(n)), dv = mat3(modelViewMatrix) * turned(d3); vec4 m = modelViewMatrix * vec4(uPos + turned(p) * uSize, 1.); gl_Position = projectionMatrix * m; vD = normalize(dv.xy + vec2(1e-4, 0.)); vE = fog;
#if FIRE
 a = step(.87, z1) * (1. - fog) * smoothstep(-.20, .0, e) * (1. - smoothstep(.25, 1., e)) * (.75 + .25 * sin(uT * 9. + z2 * 60.)); vA = a; vL = 0.; { float s = .0018 + .0030 * z2 * z2; DAB(s, s, 1.) } vS = 1.;
#else
 a *= (1. - smoothstep(-.10, .5, e)) * (fog > .5 ? .9 * aR.w : loose > .5 ? mix(1., .70, far) : smoothstep(-.38, -.06, v.z) * mix(.74, 1., clear) * (kind > 3.5 ? smoothstep(.05, .28, v.z - aN.z) : 1.)); vA = a; vL = aR.w + .16 * smoothstep(.55, 1., dot(v, vec3(-.46, .70, .54))) * z2; DAB(aR.y * (1. - .3 * loose * h), aR.z * mix(1.16, 1., loose), length(dv.xy)) if (fog > .5) vS = 1.;
#endif
 if (vA < .004) gl_Position = vec4(9.); }`,vg=.75,dE=`attribute vec4 aC; attribute vec3 aS; uniform float uT, uSeed, uPx, uSize; uniform vec3 uFrom, uBend, uTo; varying float vA, vL, vS, vE; varying vec2 vD;
${yg}
vec3 at(float f){ float s = max(uT - f * ${vg.toFixed(2)}, 0.), u = (1. - exp(-2.2 * s)) * (1. - .62 * f), k = 1. - u, free = mix(min(1., f * 3.5), 1., smoothstep(2.0, 3.6, uT)); vec3 p = uFrom * k * k + uBend * 2. * u * k + uTo * u * u; // free\uFF1ABT \u90A3\u5934\u521A\u5F00\u59CB\u8FDE\u7740\u809A\u5B50\uFF0C\u540E\u6765\u4E5F\u677E\u5F00
 p += flow(vec3(f * 5.2 + s * .30, uSeed * 9., f * 2.6 - s * .25), uT * .32) * vec3(.85, .30, .60) * (.10 + .42 * s) * free * smoothstep(.0, .5, s); return p + flow(vec3(f * 15., f * 11. + uSeed * 5., s * .8), uT * .7) * vec3(.26, .20, .26) * min(1., s * .7) * free; }
void main(){ float f = aC.x, s = uT - f * ${vg.toFixed(2)}, e = clamp((uT - 2.1 - (1. - f) * 1.5 - .35 * aC.w) / 1.7, 0., 1.), fat = .82 * smoothstep(-.02, .05, f) * smoothstep(1.02, .84, f); vec3 p = at(f), d = at(f + .010) - at(f - .010); p += flow(p * 1.4 + uSeed * 7., uT * .5) * e * .55 + vec3(0., .35 * e * e, 0.); // e\uFF1A\u6563\u6210\u70DF
 vec4 m = modelViewMatrix * vec4(p, 1.); vec2 a = normalize((mat3(modelViewMatrix) * d).xy + vec2(1e-4, 0.)), b = vec2(-a.y, a.x); m.xy += b * aC.y * uSize * fat * (1. + 1.4 * e); m.z += (aC.w - .5) * .2; gl_Position = projectionMatrix * m; vD = a * cos(aC.z) - b * sin(aC.z); vE = 0.; vL = aS.z; vA = step(0., s) * smoothstep(0., .10, s) * pow(1. - e, 1.6); DAB(aS.x * fat, aS.y * fat * 1.1, 1.) if (vA < .004) gl_Position = vec4(9.); }`,pE=`varying float vA, vL, vS, vE; varying vec2 vD; void main(){ vec2 q = (gl_PointCoord - .5) * 2.; q.y = -q.y; q = vec2(dot(q, vD), dot(q, vec2(-vD.y, vD.x)));
#if FIRE
 float r = length(q), a = vA * smoothstep(1., .2, r); if (a < .004) discard; gl_FragColor = vec4(mix(vec3(1.5, .17, .010), vec3(2.8, 1.05, .22), smoothstep(.55, 0., r)) * a, a * .2);
#else
 float y = q.y * vS, x = max(abs(q.x) - (1. - 1. / vS), 0.) * vS, r = length(vec2(x, y)), a = vA * (vE > .5 ? pow(max(0., 1. - r * r), 2.) : smoothstep(1., .66, r)); if (a < .003) discard; // \u4E00\u7B14\uFF1A\u4E24\u5934\u5706\u7684\u77ED\u9053\u5B50
 gl_FragColor = vec4(sqrt(vec3(.0009, .0018, .0023) + vec3(.42, .82, 1.) * pow(max(vL, 0.) * .4545, 2.2)) * a, a); // vL \u662F\u56FE\u4E0A\u91CF\u6765\u7684\u6DF1\u6D45\u3002\u58A8\u592A\u6697\uFF0C8 \u4F4D\u7684\u56FE\u76F4\u63A5\u5B58\u4F1A\u504F\u8272\uFF0C\u5F00\u4E86\u65B9\u518D\u5B58\uFF0Cstage.js \u5408\u6210\u7684\u65F6\u5019\u5E73\u65B9\u56DE\u6765
#endif
}`,Oc=class{constructor(t,e){this.bodies=e.bodies,this.ink=new De,this.ink.visible=!1,t.add(this.ink),this.px=400;let i=()=>({value:new U}),s=o=>({value:Array.from({length:o},()=>new me(0,0,0,1))}),r=o=>({value:o}),a={transparent:!0,depthWrite:!1,toneMapped:!1,blending:ds,blendSrc:ps,blendDst:Ci,vertexShader:fE,fragmentShader:pE};this.all=Array.from({length:uE},()=>{let o={uT:r(0),uAge:r(0),uSize:r(1),uSeed:r(0),uMir:r(1),uPos:i(),uTurn:i(),uNavel:i(),uWarp:{value:new me},uTip:s(5),uPull:s(5),uLimb:s(4),uLong:s(4)},[l,c]=[0,1].map(h=>{let d=new ao(this.bodies[0],new Ke({...a,defines:{FIRE:h},uniforms:{...o,uPx:r(1)}}));return d.frustumCulled=!1,d.renderOrder=8,d.visible=!1,(h?t:this.ink).add(d),d}),u={uT:r(0),uSeed:r(0),uPx:r(1),uSize:r(1),uFrom:i(),uBend:i(),uTo:i()},f=new ao(e.cord,new Ke({...a,vertexShader:dE,defines:{FIRE:0},uniforms:u}));return f.frustumCulled=!1,f.renderOrder=9,f.visible=!1,this.ink.add(f),{u:o,r:u,ink:l,fire:c,cord:f,q:null}}),this.fires=this.all.map(o=>o.fire),this.rod=new oe(new mi(Ge,Ge,1,24),new oi({colorWrite:!1})),this.rod.renderOrder=-1,this.rod.frustumCulled=!1,this.ink.add(this.rod)}behind({group:t,S:e}){let i=He-e.burnt+e.ash;this.rod.quaternion.copy(t.quaternion),this.rod.scale.y=i,this.rod.position.set(0,(He-i)/2,0).applyQuaternion(t.quaternion).add(t.position)}call(t,e){let i=this.all.find(h=>!h.q),s=()=>Math.random()-.5;if(!i)return;for(let{q:h}of this.all)if(h){if(h.age<h.life*.25)return;h.age=Math.max(h.age,h.life*.52),h.rush=3.4}let r;do r=Math.floor(Math.random()*2*gg.length);while(r===this.was);this.was=r;let a=r>>1,o=gg[a],l=o.tips.map(h=>[Math.random(),h]).sort((h,d)=>h[0]-d[0]).slice(0,5).map(h=>h[1]);i.ink.geometry=i.fire.geometry=this.bodies[a];let c=-4+2.5*t,u=i.q={F:o,tips:l,x:1.5+s()*.6,y:2.1,z:c,vx:0,vy:.6,to:[1.8+s()*.9,5.5+s()*.7],size:5.8+1.6*t,life:7.4+Math.random(),t:0,age:0,held:0,back:0,face:s()*.5,tilt:s()*.24,mir:r&1?-1:1,k:Math.random()},{r:f}=i;f.uSeed.value=u.k,f.uSize.value=u.size,f.uFrom.value.set(e.x,e.y,e.z),f.uBend.value.set(e.x+(Math.random()<.5?-1:1)*(.9+Math.random()*.6),e.y+5.2,e.z*.45+c*.55)}step(t,e,i){let s=!1;for(let r of this.all){let a=r.q;if(!a)continue;s=!0,a.t+=t;let{r:o,u:l}=r,c=a.face+.34*Math.sin(e*.32+a.k*6),[u,f,h]=a.F.navel,d=Math.cos(c),m=Math.sin(c);if(o.uT.value=a.t,o.uPx.value=this.px,o.uTo.value.set(a.x+(u*a.mir*d+h*m)*a.size,a.y+f*a.size,a.z+(h*d-u*a.mir*m)*a.size),r.cord.visible=a.t<5.4,a.t<.9)continue;if(a.age+=t*(a.rush||1),a.age>=a.life){this.drop(r);continue}if(a.back<6&&a.age>a.back*.22-.3&&i.length<30){let p=a.back++,g=()=>Math.random()-.5;i.push({x:a.x+g()*2,y:a.y+(p/5-.5)*a.size*.7,z:a.z-1.5,vx:0,vy:.5,vz:0,size:2.4,grow:4.6,life:7,dens:.17,age:0,r:Math.random()*6.3,w:g()*.3,k:Math.random(),of:a,dx:g()*2,dy:(p/5-.5)*a.size*.7})}if(a.held<5&&a.age<2.2)for(let p of i)!p.of&&a.held<5&&Math.hypot(p.x-a.x,p.y-a.y)<1.5+a.size*.4&&(p.of=a,a.held++,p.dx=(p.x-a.x)*.5,p.dy=(p.y-a.y)*.45+.5);let x=1.25;a.vx+=((a.to[0]-a.x)*x*x-a.vx*2*x+Math.sin(e*.6+a.k*9)*.1)*t,a.vy+=((a.to[1]-a.y)*x*x-a.vy*2*x)*t,a.to[1]+=.1*t,a.x+=a.vx*t,a.y+=a.vy*t,l.uT.value=e,l.uAge.value=a.age/a.life,l.uSize.value=a.size,l.uNavel.value.set(u,f,h),l.uSeed.value=a.k,l.uMir.value=a.mir,l.uPos.value.set(a.x,a.y,a.z),l.uTurn.value.set(c,a.tilt+.05*Math.sin(e*.7+a.k*7),0),r.ink.material.uniforms.uPx.value=this.px,r.fire.material.uniforms.uPx.value=this.px,this.warp(a,l,e),r.ink.visible=!0,r.fire.visible=l.uAge.value>.44}for(let r of i)if(r.of?.age&&r.of.age<r.of.life){let a=1-Math.exp(-t*1.7);r.age-=t*.5,r.x+=(r.of.x+r.dx-r.x)*a,r.y+=(r.of.y+r.dy-r.y)*a}return this.ink.visible=this.all.some(r=>r.ink.visible||r.cord.visible),s}warp(t,e,i){let s=t.d||=Array.from({length:14},()=>({b:Math.random()-.5,f:[.23,.37,.61].map(a=>a*(.8+.4*Math.random())),p:[0,0,0].map(()=>Math.random()*6.283)})),r=a=>{let{f:o,p:l}=s[a];return .55*Math.sin(i*o[0]+l[0])+.3*Math.sin(i*o[1]+l[1])+.15*Math.sin(i*o[2]+l[2])};t.long??=Math.floor(Math.random()*3),e.uWarp.value.set(s[0].b*.9+.25*r(0),.012+.008*r(1),s[2].b*6.283+.4*r(2),.018+.01*r(3)),t.F.limbs.forEach(([a,o,l,c,u,f],h)=>{e.uLimb.value[h].set(a,o,l,c),e.uLong.value[h].set(u,f,Math.max(0,(h===t.long?.75+.6*s[4+h].b:.1+.3*s[4+h].b)+.18*r(4+h)),s[4+h].p[0])}),t.tips.forEach(([a,o,l,c,u],f)=>{let h=.5+.5*r(8+f),d=.03+.13*h*h*(3-2*h),m=s[8+f].b*.8,x=c*Math.cos(m)-u*Math.sin(m),p=c*Math.sin(m)+u*Math.cos(m);e.uTip.value[f].set(a,o,l,.02+.014*(.5+s[8+f].b)),e.uPull.value[f].set(x*d,p*d,s[13].b*d,s[8+f].b*.9)})}drop(t){t.q=null,t.ink.visible=t.fire.visible=t.cord.visible=!1}clear(){this.all.forEach(t=>this.drop(t)),this.ink.visible=!1}};var mE={hinge:137,open:359,close:203,spring:92,scrape:335,tooth:82,clasp:107,flap:275,crease:320,tick:100,flick:100,rip:435,strip:1101,wrap:740,fold:840,crush:530,rub:970,drag:290,glass:165,china:159,base:150,knock:80,inlet:610,outlet:830,coal:62,pop:64,dust:80,stone:353,ceramic:450,stock:372,insert:680,wheel:231,wheel2:305,breath:740,brass:230,patina:258,chime0:243,chime1:243,chime2:243};function _g(n){let t=new DataView(n);if(t.getUint16(20,!0)!==1||t.getUint16(22,!0)!==1||t.getUint32(24,!0)!==16e3||t.getUint16(34,!0)!==16||t.getUint32(36)!==1684108385)throw Error("foley.wav \u683C\u5F0F\u4E0D\u7B26");let e=new Int16Array(n,44),i={},s=0;for(let[r,a]of Object.entries(mE)){let o=s+a*16e3/1e3;i[r]=e.subarray(s,o),s=o}if(s!==e.length)throw Error("foley.wav \u957F\u5EA6\u4E0D\u7B26");return i}var Ms=n=>Math.round(n*16e3/1e3),Zi=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Kn=n=>Math.sin(Math.PI*n),gE=(n,t)=>{let e=Math.floor(t);return(n[e]+(n[e+1]-n[e])*(t-e))/32768};function Mg(n,t,e){let i=new Float32Array(Ms(t));function s(o,l,c,u=1,f=0,h=t,d=null){let m=n[o],x=Ms(l),p=Ms(f),g=Math.min(Ms(h),Math.floor((m.length-p-1)/u)),_=Math.min(i.length-x,g);for(let v=0;v<_;v++){let y=Zi(v/32)*Zi((_-1-v)/120);i[x+v]+=gE(m,p+v*u)*c*y*(d?d(v/g):1)}}function r(o,l,c,u){let f=Ms(o),h=Math.min(i.length-f,Ms(u*6)),d=2*Math.PI*l/16e3;for(let m=0;m<h;m++)i[f+m]+=c*Zi(m/36)*Math.sin(m*d)*Math.exp(-m/Ms(u))}function a(o,l,c){let u=0,f=0,h=1-Math.exp(-2*Math.PI*o/16e3);for(let d=0;d<i.length;d++){let m=e()*2-1;f+=(m-f)*h,u+=(f-u)*.065,i[d]+=(f-u)*l*c(d/i.length)}}return{out:i,layer:s,ring:r,air:a,random:e}}function bg(n,t,e){let i=0,s=0,r=0,a=Ms(50);for(let l=0;l<n.length;l++)i+=n[l]*n[l],l>=a&&(i-=n[l-a]*n[l-a]),s=Math.max(s,i),r=Math.max(r,Math.abs(n[l]));if(!r)throw Error("\u7A7A\u767D\u97F3\u6548");let o=Math.min(t/Math.sqrt(s/a),e/r);for(let l=0;l<n.length;l++)n[l]*=o;return n}function Ao(n,t,e){return({layer:i,ring:s,random:r})=>{i("rub",0,.22,e,60*r(),t,o=>Zi(o*10)*(1-o)**1.6);let a={glass:"stone",china:"ceramic",brass:"patina",hinge:"drag",flick:"insert"}[n];i(a,0,.63,e*(.84+r()*.08),0,t,o=>Zi(o*7)*(1-o)**.8),i(n,t-45,.22,.95+r()*.06),s(t-36,320,.035,9)}}function xd(n,t){return[2,295,.02,.095,({layer:e,random:i})=>{e(n,0,.078,.88,0,106,s=>Zi(9*s)*(1-s)),e(t,8,.073,.95,62+i()*24,206,s=>Kn(s)*(1-s)),e("rub",6,.21,.53,190+i()*145,270,s=>Zi(6*s)*(1-s)**1.7)}]}var Bc={tape:[2,1190,.08,.39,({layer:n,random:t})=>{n("strip",0,.92,.92,0,1150,e=>.18+.82*Kn(e)**2),n("stock",300+t()*35,.49,.73,0,515,Kn),n("tick",1086,.27,.94)}],film:[3,895,.058,.32,({layer:n,random:t},e)=>{n(["wrap","fold","crush"][e],0,.7,.94+t()*.06,0,880,i=>Zi(i*12)*(1-i)**.55),n("strip",170,.28,.89,t()*390,685,Kn)}],foil:[2,690,.077,.38,({layer:n,random:t})=>{n("rip",0,.37,.88+t()*.09),n("fold",80,.72,1,170+t()*90,555,Kn)}],lidLift:[3,285,.053,.27,({layer:n,random:t})=>{n("flap",0,.8,1+t()*.07),n("tick",8,.19,.8),n("rub",26,.23,.83,t()*480,220,Kn)}],lidStop:[2,145,.03,.17,({layer:n,ring:t,random:e})=>{n("flick",0,.42,.75+e()*.09),t(14,510,.15,6)}],lidShut:[3,220,.061,.32,({layer:n,ring:t,random:e})=>{n("clasp",0,.7,.92),n("flap",5,.23,1,150+e()*35),t(9,355+e()*40,.22,8),t(12,730,.1,5)}],slide:[3,360,.023,.109,({layer:n,random:t})=>{n("stock",45,.36,.65,24+t()*64,305,e=>Kn(e)**1.6),n("rub",56,.13,.72,160+t()*240,278,Kn)}],slideIn:[2,398,.056,.28,({layer:n,random:t})=>{n("insert",0,.66,1.04,90+t()*120,300,Kn),n("flick",262,.22,.73)}],put:[3,235,.05,.28,({layer:n,ring:t,random:e})=>{n("base",0,.5,.85),n("tick",12+e()*12,.3,.78),t(16,265,.19,13)}],pick:[2,272,.046,.26,({layer:n,random:t})=>{n("flick",0,.14,.89),n("crease",0,.42,1.06,t()*30),n("rub",22,.32,.8,t()*620,230,Kn)}],zipLift:[3,135,.062,.36,({layer:n,ring:t,random:e})=>{n("hinge",0,.77,1.04,28),n("spring",4+e()*3,.29,1.02,39),n("tooth",9,.12,.97,15),t(5,1720,.083,6),t(6,3940,.069,4)}],zipStop:[3,418,.092,.46,({layer:n,ring:t,random:e},i)=>{n("open",0,.54,1,10),n("knock",0,.11,1,7),n("chime"+i,3,.61);let s=1+(e()-.5)*.008;t(4,2420*s,.135,65),t(5,2433*s,.062,51),t(3,3025*s,.094,43),t(4,4230*s,.105,26),t(3,5560*s,.066,10)}],zipShut:[3,220,.071,.45,({layer:n,ring:t,random:e})=>{n("close",0,.52,1,11),n("spring",7+e()*3,.32,1,40),n("hinge",9,.29,1.02,28,27),n("knock",0,.31,.92,6),t(5,760,.192,12),t(6,1370,.139,12),t(4,2270,.17,16),t(3,3780,.133,9),t(10,3150,.078,8)}],zipGlide:[2,730,.057,.3,Ao("hinge",620,.86)],packGlide:[2,730,.051,.28,Ao("flick",620,.71)],dish_glass:[2,1040,.049,.25,Ao("glass",900,.79)],dish_brass:[2,1110,.048,.25,Ao("brass",900,.74)],dish_china:[2,1040,.049,.25,Ao("china",900,.68)],flint:[4,230,.061,.3,({layer:n,ring:t,random:e},i)=>{n(i%2?"wheel":"wheel2",0,.69,i%2?1.06:1.19,i%2?12:40),n("scrape",0,.24,1.05,75,147,Kn);for(let s=0;s<7;s++)n("tooth",15*s-s*s*.6+e()*2,.09+s*.012,.96+e()*.12,13);t(i%2?135:139,3290,.068,6)}],whoomp:[3,350,.063,.3,({air:n,layer:t})=>{n(790,.48,e=>Zi(e*13)*Math.exp(-e*3.4)*(1-e)),t("breath",2,.28,.93,80,335,e=>Kn(e)*(1-e)**2),t("coal",6,.054,.73)}],snuff:[2,165,.035,.17,({air:n})=>n(890,.43,t=>Kn(t)*(1-t)**2)],catchFire:[3,1040,.028,.15,({air:n})=>n(1530,.072,t=>Kn(t)**1.5)],tap:[3,65,.021,.145,({layer:n,random:t})=>{n("flick",0,.34,.67+t()*.06,15,60,e=>(1-e)**1.4),n("knock",2,.22,1.08,0,45,e=>(1-e)**1.5),n("rub",2,.13,.56,170+t()*140,56,e=>Zi(6*e)*(1-e)**2)}],ash:[3,280,.022,.11,({layer:n,random:t})=>{for(let e=0;e<7;e++)n("dust",e*24+t()*14,.32*(1-e/7),.8+t()*.28)}],stub_glass:xd("glass","stone"),stub_brass:xd("brass","patina"),stub_china:xd("china","ceramic")},wg=["flame","inhale","exhale"];function vE(n,t,e){let{out:s,air:r,layer:a}=Mg(n,4900,e);if(t==="flame")r(460,.58,c=>.68+.13*Math.sin(89*c)+.11*Math.sin(227*c+.8)+.08*Math.sin(354*c)),r(1160,.06,c=>.64+.3*Math.sin(143*c));else{let c=t==="inhale",u=c?440:625;for(let f=-u/2;f<4900;f+=u/2){let h=.88+e()*.13,d=Math.max(0,-f);a(c?"inlet":"outlet",f+d,.54+e()*.11,h,e()*140+d*h,u-d,m=>Math.sin(Math.PI*(d+m*(u-d))/u))}if(!c)for(let f=0;f<4900;f+=330)a("breath",f,.33,.86+e()*.12,e()*70,660,Kn);r(c?1600:1020,.069,f=>.75+.18*Math.sin(31*f))}let o=Ms(300),l=s.slice(o);for(let c=0;c<o;c++){let u=l.length-o+c,f=c/(o-1)*Math.PI/2;l[u]=l[u]*Math.cos(f)+s[c]*Math.sin(f)}return bg(l,.14,.64)}var x3=[...Object.entries(Bc).flatMap(([n,[t]])=>Array.from({length:t},(e,i)=>n+i)),...wg];function Sg(n,t){let e=42;for(let c of n)e=Math.imul(e,31)+c.charCodeAt(0);let i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;if(wg.includes(n))return vE(t,n,i);let[,s,r,a,o]=Bc[n.replace(/\d+$/,"")],l=Mg(t,s,i);return o(l,Number(n.match(/\d+$/)[0])),bg(l.out,r,a)}var Eg=`(()=>{var E={hinge:137,open:359,close:203,spring:92,scrape:335,tooth:82,clasp:107,flap:275,crease:320,tick:100,flick:100,rip:435,strip:1101,wrap:740,fold:840,crush:530,rub:970,drag:290,glass:165,china:159,base:150,knock:80,inlet:610,outlet:830,coal:62,pop:64,dust:80,stone:353,ceramic:450,stock:372,insert:680,wheel:231,wheel2:305,breath:740,brass:230,patina:258,chime0:243,chime1:243,chime2:243};function A(t){let s=new DataView(t);if(s.getUint16(20,!0)!==1||s.getUint16(22,!0)!==1||s.getUint32(24,!0)!==16e3||s.getUint16(34,!0)!==16||s.getUint32(36)!==1684108385)throw Error("foley.wav \\u683C\\u5F0F\\u4E0D\\u7B26");let n=new Int16Array(t,44),o={},e=0;for(let[r,f]of Object.entries(E)){let h=e+f*16e3/1e3;o[r]=n.subarray(e,h),e=h}if(e!==n.length)throw Error("foley.wav \\u957F\\u5EA6\\u4E0D\\u7B26");return o}var g=t=>Math.round(t*16e3/1e3),b=t=>t<=0?0:t>=1?1:t*t*(3-2*t),u=t=>Math.sin(Math.PI*t),v=(t,s)=>{let n=Math.floor(s);return(t[n]+(t[n+1]-t[n])*(s-n))/32768};function P(t,s,n){let o=new Float32Array(g(s));function e(h,i,c,l=1,a=0,k=s,p=null){let M=t[h],S=g(i),L=g(a),I=Math.min(g(k),Math.floor((M.length-L-1)/l)),_=Math.min(o.length-S,I);for(let m=0;m<_;m++){let z=b(m/32)*b((_-1-m)/120);o[S+m]+=v(M,L+m*l)*c*z*(p?p(m/I):1)}}function r(h,i,c,l){let a=g(h),k=Math.min(o.length-a,g(l*6)),p=2*Math.PI*i/16e3;for(let M=0;M<k;M++)o[a+M]+=c*b(M/36)*Math.sin(M*p)*Math.exp(-M/g(l))}function f(h,i,c){let l=0,a=0,k=1-Math.exp(-2*Math.PI*h/16e3);for(let p=0;p<o.length;p++){let M=n()*2-1;a+=(M-a)*k,l+=(a-l)*.065,o[p]+=(a-l)*i*c(p/o.length)}}return{out:o,layer:e,ring:r,air:f,random:n}}function R(t,s,n){let o=0,e=0,r=0,f=g(50);for(let i=0;i<t.length;i++)o+=t[i]*t[i],i>=f&&(o-=t[i-f]*t[i-f]),e=Math.max(e,o),r=Math.max(r,Math.abs(t[i]));if(!r)throw Error("\\u7A7A\\u767D\\u97F3\\u6548");let h=Math.min(s/Math.sqrt(e/f),n/r);for(let i=0;i<t.length;i++)t[i]*=h;return t}function w(t,s,n){return({layer:o,ring:e,random:r})=>{o("rub",0,.22,n,60*r(),s,h=>b(h*10)*(1-h)**1.6);let f={glass:"stone",china:"ceramic",brass:"patina",hinge:"drag",flick:"insert"}[t];o(f,0,.63,n*(.84+r()*.08),0,s,h=>b(h*7)*(1-h)**.8),o(t,s-45,.22,.95+r()*.06),e(s-36,320,.035,9)}}function d(t,s){return[2,295,.02,.095,({layer:n,random:o})=>{n(t,0,.078,.88,0,106,e=>b(9*e)*(1-e)),n(s,8,.073,.95,62+o()*24,206,e=>u(e)*(1-e)),n("rub",6,.21,.53,190+o()*145,270,e=>b(6*e)*(1-e)**1.7)}]}var O={tape:[2,1190,.08,.39,({layer:t,random:s})=>{t("strip",0,.92,.92,0,1150,n=>.18+.82*u(n)**2),t("stock",300+s()*35,.49,.73,0,515,u),t("tick",1086,.27,.94)}],film:[3,895,.058,.32,({layer:t,random:s},n)=>{t(["wrap","fold","crush"][n],0,.7,.94+s()*.06,0,880,o=>b(o*12)*(1-o)**.55),t("strip",170,.28,.89,s()*390,685,u)}],foil:[2,690,.077,.38,({layer:t,random:s})=>{t("rip",0,.37,.88+s()*.09),t("fold",80,.72,1,170+s()*90,555,u)}],lidLift:[3,285,.053,.27,({layer:t,random:s})=>{t("flap",0,.8,1+s()*.07),t("tick",8,.19,.8),t("rub",26,.23,.83,s()*480,220,u)}],lidStop:[2,145,.03,.17,({layer:t,ring:s,random:n})=>{t("flick",0,.42,.75+n()*.09),s(14,510,.15,6)}],lidShut:[3,220,.061,.32,({layer:t,ring:s,random:n})=>{t("clasp",0,.7,.92),t("flap",5,.23,1,150+n()*35),s(9,355+n()*40,.22,8),s(12,730,.1,5)}],slide:[3,360,.023,.109,({layer:t,random:s})=>{t("stock",45,.36,.65,24+s()*64,305,n=>u(n)**1.6),t("rub",56,.13,.72,160+s()*240,278,u)}],slideIn:[2,398,.056,.28,({layer:t,random:s})=>{t("insert",0,.66,1.04,90+s()*120,300,u),t("flick",262,.22,.73)}],put:[3,235,.05,.28,({layer:t,ring:s,random:n})=>{t("base",0,.5,.85),t("tick",12+n()*12,.3,.78),s(16,265,.19,13)}],pick:[2,272,.046,.26,({layer:t,random:s})=>{t("flick",0,.14,.89),t("crease",0,.42,1.06,s()*30),t("rub",22,.32,.8,s()*620,230,u)}],zipLift:[3,135,.062,.36,({layer:t,ring:s,random:n})=>{t("hinge",0,.77,1.04,28),t("spring",4+n()*3,.29,1.02,39),t("tooth",9,.12,.97,15),s(5,1720,.083,6),s(6,3940,.069,4)}],zipStop:[3,418,.092,.46,({layer:t,ring:s,random:n},o)=>{t("open",0,.54,1,10),t("knock",0,.11,1,7),t("chime"+o,3,.61);let e=1+(n()-.5)*.008;s(4,2420*e,.135,65),s(5,2433*e,.062,51),s(3,3025*e,.094,43),s(4,4230*e,.105,26),s(3,5560*e,.066,10)}],zipShut:[3,220,.071,.45,({layer:t,ring:s,random:n})=>{t("close",0,.52,1,11),t("spring",7+n()*3,.32,1,40),t("hinge",9,.29,1.02,28,27),t("knock",0,.31,.92,6),s(5,760,.192,12),s(6,1370,.139,12),s(4,2270,.17,16),s(3,3780,.133,9),s(10,3150,.078,8)}],zipGlide:[2,730,.057,.3,w("hinge",620,.86)],packGlide:[2,730,.051,.28,w("flick",620,.71)],dish_glass:[2,1040,.049,.25,w("glass",900,.79)],dish_brass:[2,1110,.048,.25,w("brass",900,.74)],dish_china:[2,1040,.049,.25,w("china",900,.68)],flint:[4,230,.061,.3,({layer:t,ring:s,random:n},o)=>{t(o%2?"wheel":"wheel2",0,.69,o%2?1.06:1.19,o%2?12:40),t("scrape",0,.24,1.05,75,147,u);for(let e=0;e<7;e++)t("tooth",15*e-e*e*.6+n()*2,.09+e*.012,.96+n()*.12,13);s(o%2?135:139,3290,.068,6)}],whoomp:[3,350,.063,.3,({air:t,layer:s})=>{t(790,.48,n=>b(n*13)*Math.exp(-n*3.4)*(1-n)),s("breath",2,.28,.93,80,335,n=>u(n)*(1-n)**2),s("coal",6,.054,.73)}],snuff:[2,165,.035,.17,({air:t})=>t(890,.43,s=>u(s)*(1-s)**2)],catchFire:[3,1040,.028,.15,({air:t})=>t(1530,.072,s=>u(s)**1.5)],tap:[3,65,.021,.145,({layer:t,random:s})=>{t("flick",0,.34,.67+s()*.06,15,60,n=>(1-n)**1.4),t("knock",2,.22,1.08,0,45,n=>(1-n)**1.5),t("rub",2,.13,.56,170+s()*140,56,n=>b(6*n)*(1-n)**2)}],ash:[3,280,.022,.11,({layer:t,random:s})=>{for(let n=0;n<7;n++)t("dust",n*24+s()*14,.32*(1-n/7),.8+s()*.28)}],stub_glass:d("glass","stone"),stub_brass:d("brass","patina"),stub_china:d("china","ceramic")},U=["flame","inhale","exhale"];function F(t,s,n){let{out:e,air:r,layer:f}=P(t,4900,n);if(s==="flame")r(460,.58,c=>.68+.13*Math.sin(89*c)+.11*Math.sin(227*c+.8)+.08*Math.sin(354*c)),r(1160,.06,c=>.64+.3*Math.sin(143*c));else{let c=s==="inhale",l=c?440:625;for(let a=-l/2;a<4900;a+=l/2){let k=.88+n()*.13,p=Math.max(0,-a);f(c?"inlet":"outlet",a+p,.54+n()*.11,k,n()*140+p*k,l-p,M=>Math.sin(Math.PI*(p+M*(l-p))/l))}if(!c)for(let a=0;a<4900;a+=330)f("breath",a,.33,.86+n()*.12,n()*70,660,u);r(c?1600:1020,.069,a=>.75+.18*Math.sin(31*a))}let h=g(300),i=e.slice(h);for(let c=0;c<h;c++){let l=i.length-h+c,a=c/(h-1)*Math.PI/2;i[l]=i[l]*Math.cos(a)+e[c]*Math.sin(a)}return R(i,.14,.64)}var j=[...Object.entries(O).flatMap(([t,[s]])=>Array.from({length:s},(n,o)=>t+o)),...U];function x(t,s){let n=42;for(let c of t)n=Math.imul(n,31)+c.charCodeAt(0);let o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;if(U.includes(t))return F(s,t,o);let[,e,r,f,h]=O[t.replace(/\\d+$/,"")],i=P(s,e,o);return h(i,Number(t.match(/\\d+$/)[0])),R(i.out,r,f)}onmessage=({data:t})=>{let s=A(t);for(let n of j){let o=x(n,s);postMessage([n,o],[o.buffer])}close()};})();
`;var Ro=new Map,Tg=new Map,Hc=()=>null,Vc,yd,zc,_d,Ag=n=>Hc=n;async function Rg(){let n=await(await Di(ks("assets/foley.wav"))).arrayBuffer();Vc=_g(n);let t=URL.createObjectURL(new Blob([Eg],{type:"text/javascript"}));try{let e=new Worker(t);e.onmessage=({data:[i,s]})=>{Ro.has(i)||Ro.set(i,s)},e.onerror=()=>e.terminate(),e.postMessage(n)}catch{}finally{URL.revokeObjectURL(t)}}function Cg(n,t){if(n!==yd&&(yd=n,zc=new Map,_d=new Map),!zc.has(t)){Ro.has(t)||Ro.set(t,Sg(t,Vc));let e=Ro.get(t),i=n.createBuffer(1,e.length,16e3);i.copyToChannel(e,0),zc.set(t,i)}return zc.get(t)}var _E=new Set(["zipLift","zipStop","zipShut","flint"]),Md=n=>1+(Math.random()*2-1)*n;function en(n,t=1,e=0){let i=Hc();if(!i||!Vc||t<=0)return;let{ctx:s}=i,r=s.currentTime,a=_E.has(n)?i.metal:i.out;if(s===yd&&r-(_d.get(n)??-1)<.035)return;let[o]=Bc[n],l=Math.floor(Math.random()*o);l===Tg.get(n)&&(l=(l+1)%o),Tg.set(n,l);let c=s.createBufferSource(),u=s.createGain();c.buffer=Cg(s,n+l),_d.set(n,r),c.playbackRate.value=Md(n==="zipStop"?.006:.018),u.gain.value=t*Md(.05),c.connect(u);let f=s.createStereoPanner?.();f?(f.pan.value=e,u.connect(f).connect(a)):u.connect(a),c.onended=()=>{u.disconnect(),f?.disconnect()},c.start(r)}var ME={flame:{key:"flame",vol:.23,lo:520,hi:1150},in:{key:"inhale",vol:.34,lo:1150,hi:2750},out:{key:"exhale",vol:.36,lo:720,hi:2150}},bE={set(){},stop(){},dead:!0};function bd(n){let t=Hc();if(!t||!Vc)return bE;let{ctx:e,out:i}=t,s=ME[n],r=!1,a=0,o=0,l=e.createBufferSource();l.buffer=Cg(e,s.key),l.loop=!0,l.playbackRate.value=Md(.028);let c=e.createBiquadFilter();c.type="lowpass",c.Q.value=-3,c.frequency.value=s.lo;let u=e.createGain();return u.gain.value=0,l.connect(c).connect(u).connect(i),l.onended=()=>{c.disconnect(),u.disconnect()},l.start(0,Math.random()*l.buffer.duration),{get dead(){return r||Hc()?.ctx!==e},set(f,h=f){r||(f=Math.min(1,Math.max(0,f)),h=Math.min(1,Math.max(0,h)),!(Math.abs(f-a)+Math.abs(h-o)<.01&&f!==0)&&(a=f,o=h,u.gain.setTargetAtTime(f*s.vol,e.currentTime,.08),c.frequency.setTargetAtTime(s.lo+(s.hi-s.lo)*h,e.currentTime,.12)))},stop(){r||(r=!0,e.state!=="closed"&&(u.gain.setTargetAtTime(0,e.currentTime,.045),l.stop(e.currentTime+.36)))}}}var kc=(n,t)=>Math.min(1,Math.max(0,n/t))**.8,Be={tape:()=>en("tape"),film:()=>en("film",1,Math.random()*.32-.16),foil:()=>en("foil"),lidLift:()=>en("lidLift"),lidStop:n=>en("lidStop",kc(n,2.4)),lidShut:n=>en("lidShut",kc(n,6)),slide:()=>en("slide"),slideIn:()=>en("slideIn"),put:()=>en("put"),pick:()=>en("pick"),zipLift:()=>en("zipLift"),zipStop:n=>en("zipStop",kc(n,6)),zipShut:n=>en("zipShut",kc(n,5.5)),zipGlide:()=>en("zipGlide",1,.18),packGlide:()=>en("packGlide",1,-.18),flint:()=>en("flint"),whoomp:()=>en("whoomp"),snuff:()=>en("snuff"),catchFire:()=>en("catchFire"),tap:()=>en("tap"),ash:()=>en("ash",1,-.25),stub:n=>en("stub_"+n,1,-.24),dish:n=>en("dish_"+n,1,-.24)};var Ig=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},Ie=null,qc=null,Xc=null,wa=null,Lg=0,Co=Ig("sager.sound",!0),Pg=Ig("sager.volume",60),Sa,Gc=Number.isFinite(Pg)?Math.min(100,Math.max(0,Pg)):60,Dg=()=>.18*(Gc/60)**1.5,Yc=()=>Gc;function wd(n){if(Number.isFinite(n)){Gc=Math.min(100,Math.max(0,n)),Ie&&Sa&&Sa.gain.setTargetAtTime(Dg(),Ie.currentTime,.018);try{localStorage.setItem("sager.volume",JSON.stringify(Gc))}catch{}}}try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}var Wc=()=>wa=Ie?{t:Ie.currentTime,w:performance.now()}:null,Ug=()=>!!(Ie&&wa&&performance.now()-wa.w>400&&Ie.currentTime-wa.t<.02);function Ng(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{Ie=new n({latencyHint:"interactive"})}catch{Ie=new n}let t=Ie.createDynamicsCompressor();t.threshold.value=-9,t.knee.value=8,t.ratio.value=4,t.attack.value=.004,t.release.value=.14,Sa=Ie.createGain(),Sa.gain.value=Dg();let e=(i,s)=>{let r=Ie.createBiquadFilter();return r.type="lowpass",r.frequency.value=i,r.Q.value=s,r.connect(t),r};return qc=e(3400,-2),Xc=e(5600,-3),t.connect(Sa).connect(Ie.destination),Wc(),Ie}function Fg(){let n=Ie;return Ie=qc=Xc=null,n?.close?.().catch(()=>{}),Ng()}function Og(){if(Co){if(Ie?.state==="running"){if(!Ug())return void Wc();Fg()}if((!Ie||Ie.state==="closed")&&Ng(),!!Ie){Lg=performance.now(),Ie.resume().catch(()=>{});try{let n=Ie.createBufferSource();n.buffer=Ie.createBuffer(1,1,22050),n.connect(Ie.destination),n.start(0)}catch{}Wc()}}}for(let n of["touchend","pointerup","click","keydown"])addEventListener(n,Og,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{Ie&&(document.hidden?(Ie.suspend().catch(()=>{}),wa=null):Co&&(Ie.resume().catch(()=>{}),Wc(),setTimeout(()=>{!document.hidden&&Ie&&(Ie.state!=="running"||Ug())&&Fg()},700)))});var Bg=()=>Co&&Ie&&(Ie.state==="running"||performance.now()-Lg<600)?{ctx:Ie,out:qc,metal:Xc}:null,bs=()=>Co;function Sd(n){Co=n;try{localStorage.setItem("sager.sound",JSON.stringify(n))}catch{}n?Og():Ie&&(Ie.close().catch(()=>{}),Ie=qc=Xc=Sa=wa=null)}var Jn=-1.03,In=.73,Vn=.47,ws=1.37,Pn=.2,Hs=.064,wE=[1.09,.62],Zc=.385,$c=.58,_r=[-1.4,.3],Vs=(n,t,e=0,i=2)=>new Zl(n,{depth:t,curveSegments:28,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:i}),Gs=n=>{let t=new lo;return n(t),t},Io=(n,t=32)=>new fs(n.map(([e,i])=>new at(e,i)),t),Ss=(n,t=0,e=0,i=0,s=0,r=0,a=0)=>n.applyMatrix4(new ye().makeRotationFromEuler(new kn(s,r,a))).translate(t,e,i),SE=(n,t)=>{let e=(In-Jn)/2-n,i=Vn-n,s=Math.max(.02,Pn-n),r=(Jn+In)/2,a=[];for(let[o,l,c]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let u=0;u<=14;u++){let f=(c+u/14)*Math.PI/2;a.push(new U(r+o*(e-s)+Math.cos(f)*s,t,l*(i-s)+Math.sin(f)*s))}return a};function Po(n,t){let e=[],i=[],s=[],r=[];for(let o of n){let l=o.index?o.toNonIndexed():o,c=l.attributes.position,u=l.attributes.normal,f=l.attributes.uv;for(let h=0;h<c.count;h++)if(e.push(c.getX(h),c.getY(h),c.getZ(h)),i.push(u.getX(h),u.getY(h),u.getZ(h)),f?s.push(f.getX(h),f.getY(h)):s.push(0,0),t){let d=t(c.getX(h),c.getY(h),c.getZ(h),u.getX(h),u.getY(h),u.getZ(h));r.push(d,d*(.94+.06*d),d*(.88+.12*d))}l.dispose(),l!==o&&o.dispose()}let a=new ge;return a.setAttribute("position",new Yt(e,3)),a.setAttribute("normal",new Yt(i,3)),a.setAttribute("uv",new Yt(s,2)),t&&a.setAttribute("color",new Yt(r,3)),a}var zg=(n,t,e,i,s)=>[1,-1].map(r=>Ss(Io([[i*1.16,0],[i*1.16,s*.16],[i*1.1,s*.26],[i*.99,s*.26],[i*.99,s*.42],[i*.95,s*.66],[i*.84,s*.86],[i*.66,s*1],[i*.4,s*1.09],[0,s*1.12]],44),n,t,r*e,r*Math.PI/2));function EE(){let i=[],s=[],r=c=>Math.abs((c%1+1)%1*2-1),a=(c,u)=>{let f=c/(2*Math.PI)*48,h=Math.min(1,($c/2-Math.abs(u))/.05),d=m=>Math.max(0,r(m)-.22)/.78;return Zc-.036*Math.max(d(f+u*7),d(f-u*7)*.8)-.03*(1-h)**1.5};for(let c=0;c<=20;c++)for(let u=0;u<336;u++){let f=u/336*2*Math.PI,h=-$c/2+$c*c/20,d=a(f,h);i.push(Math.cos(f)*d,Math.sin(f)*d,h)}for(let c=0;c<20;c++)for(let u=0;u<336;u++){let f=c*336+u,h=c*336+(u+1)%336;s.push(f,h,h+336,f,h+336,f+336)}let o=new ge;o.setAttribute("position",new Yt(i,3)),o.setIndex(s);let l=o.toNonIndexed();return l.computeVertexNormals(),[l,...[1,-1].map(c=>Ss(Io([[Zc-.03,-.012],[Zc-.05,.004],[Zc-.07,.012],[.2,.012],[.19,.022],[0,.022]],72),0,0,c*$c/2,c*Math.PI/2))]}function TE(){let n=Ue(64,512),t=n.getContext("2d"),e=9,i=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<512;s++){let r=118+i()*60;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(0,s,64,1)}return n}function AE(){let e=Ue(512,1024),i=e.getContext("2d"),s=5,r=()=>(s=s*16807%2147483647)/2147483647;i.fillStyle="#7d7362",i.fillRect(0,0,512,1024);for(let o=-16,l=0;o<1040;o+=14,l++)for(let c=0;c<24;c++){let u=(c+l)%2*2-1,f=(c*5+l*3)%16===0,h=(c+.5)*(512/24),d=.88+r()*.16,m=(p,g,_)=>`rgb(${p*d},${g*d},${_*d})`;i.save(),i.translate(h,o),i.rotate(u*.62);let x=i.createLinearGradient(0,-6,0,6);if(f?(x.addColorStop(0,"#5a3f26"),x.addColorStop(.4,"#d9a56c"),x.addColorStop(1,"#4b331e")):(x.addColorStop(0,m(178,167,147)),x.addColorStop(.35,m(228,220,203)),x.addColorStop(1,m(140,129,110))),i.fillStyle=x,i.beginPath(),i.ellipse(0,0,15,5.6,0,0,7),i.fill(),!f){i.strokeStyle="rgba(96,84,64,.35)",i.lineWidth=.8;for(let p of[-2.4,0,2.4])i.beginPath(),i.moveTo(-12,p-1),i.lineTo(12,p+1),i.stroke()}i.restore()}let a=i.createLinearGradient(0,0,0,1024);return a.addColorStop(0,"rgba(10,8,7,1)"),a.addColorStop(.2,"rgba(14,11,9,.96)"),a.addColorStop(.42,"rgba(60,38,20,.6)"),a.addColorStop(.62,"rgba(60,38,20,0)"),i.fillStyle=a,i.fillRect(0,0,512,1024),e}function RE(){let n=Ue(368,116),t=n.getContext("2d"),e=100,i=(s,r,a,o,l)=>{t.shadowColor=`rgba(0,0,0,${o})`,t.shadowBlur=l,t.shadowOffsetX=1e3,t.fillStyle="#000",t.beginPath(),t.roundRect((s+1.84)*e-1e3,(.58-a)*e,(r-s)*e,2*a*e,14),t.fill()};return i(Jn,In,Vn,.95,9),i(Jn,In,Vn,.8,22),i(Jn+.08,In-.08,Vn-.08,.9,6),i(.9,1.28,.2,.9,12),i(_r[0]-.24,_r[0]+.24,.26,.9,10),n}function kg(n,t,{steel:e,env:i}){let s=new De;s.position.y=t,n.add(s);let r=O=>new Ve({metalness:1,envMap:i,envMapIntensity:.7,...O}),a=(O,Y,K=s)=>{let ut=new oe(O,Y);return K.add(ut),ut},o=(O,Y,K)=>pn(new an({color:14541804,metalness:1,normalMap:e.normalMap,normalScale:new at(.02,.02),roughnessMap:e.roughnessMap,roughness:.6,anisotropy:.5,anisotropyRotation:Math.PI/2,envMap:i,envMapIntensity:.5,vertexColors:Y}),{key:O,cm:[2.1,1.5],hair:.07,from:.4,to:.88,shade:K}),l=o("wall",!0,`
 { float foot = smoothstep(-.02, .30, vPos.y); diffuseColor.rgb *= mix(.55, 1., foot); }`),c=o("bare",!1,`
 diffuseColor.rgb *= .92;`),u=(O,Y,K)=>pn(r(Y),{key:O,from:.6,to:1.15,...K}),f=u("tooth",{color:7172730,roughness:.42},{shade:`
 { float dip = smoothstep(.345, .384, length(vPos.xy)); diffuseColor.rgb *= mix(.16, 1.15, dip); roughnessFactor = mix(.8, roughnessFactor, dip); }`}),h=u("oxide",{color:2829618,metalness:.9,roughness:.4,envMapIntensity:.9},{shade:`
 { float gr = mn(vPos.xy * 170.) + mn(vPos.xz * 230.) - 1.; roughnessFactor *= 1. + gr * .35; diffuseColor.rgb *= 1. + gr * .22; }`}),d=u("brass",{color:11703132,roughness:.32,envMapIntensity:.55},{shade:`
 diffuseColor.rgb *= mix(.45, 1., smoothstep(.03, .12, vPos.y)) * (1. + .10 * (mn(vec2(vPos.y * 260., 1.)) - .5));`}),m=u("rivet",{color:14673647,roughness:.24},{to:1.3}),x=In-Jn-2*Pn,p=Gs(O=>{O.moveTo(0,0),O.lineTo(x,0),O.lineTo(x,ws),O.lineTo(0,ws),O.closePath()}),g=[];for(let[O,Y]of[[1.09,[.22,.67,1.12]],[.72,[.445,.895]],[.35,[.22,.67,1.12]]])for(let K of Y){let ut=new la;ut.absarc(K,O,.128,0,2*Math.PI,!0),p.holes.push(ut),g.push([Jn+Pn+K,O])}let _=[];for(let O of[1,-1])_.push(Ss(Vs(p,Hs),Jn+Pn,0,O>0?Vn-Hs:-Vn));let v=Vn-Pn,y=Gs(O=>{O.moveTo(-v,0),O.lineTo(-.17,0),O.lineTo(-.17,.36),O.absarc(0,.36,.17,Math.PI,0,!0),O.lineTo(.17,0),O.lineTo(v,0),O.lineTo(v,ws),O.lineTo(-v,ws),O.closePath()});_.push(Ss(Vs(y,Hs),In-Hs,0,0,0,Math.PI/2));for(let O of[1,-1])_.push(Ss(Vs(Gs(Y=>{let K=ut=>O*ut;Y.moveTo(K(v),0),Y.lineTo(K(.235),0),Y.bezierCurveTo(K(.2),.2,K(.045),.34,K(.034),.62),Y.lineTo(K(.034),ws),Y.lineTo(K(v),ws),Y.closePath()}),Hs),Jn,0,0,0,Math.PI/2));for(let[O,Y,K]of[[In-Pn,Vn-Pn,0],[Jn+Pn,Vn-Pn,1],[Jn+Pn,-Vn+Pn,2],[In-Pn,-Vn+Pn,3]])for(let[ut,Wt]of[[Pn,!1],[Pn-Hs,!0]]){let $=new mi(ut,ut,ws,18,1,!0,Math.PI/2-(K+1)*Math.PI/2,Math.PI/2);if(Wt){let ot=$.attributes.normal,Mt=$.index;for(let k=0;k<ot.count;k++)ot.setXYZ(k,-ot.getX(k),ot.getY(k),-ot.getZ(k));for(let k=0;k<Mt.count;k+=3){let it=Mt.getX(k);Mt.setX(k,Mt.getX(k+1)),Mt.setX(k+1,it)}}_.push($.translate(O,ws/2,Y))}let S=new Ns(SE(Hs/2,ws),!0,"catmullrom",.1);_.push(new ca(S,180,Hs/2+.008,10,!0));for(let[O,Y]of g)for(let K of[1,-1])_.push(new $l(.133,.017,8,32).translate(O,Y,K*(Vn-.004)));let[M,E]=wE,R=.27,b=Gs(O=>{O.moveTo(In-.12,.2),O.lineTo(In-.12,1.27),O.quadraticCurveTo(In+.02,1.27,In+.1,1.17);let Y=.68;O.lineTo(M+Math.cos(Y)*R,E+Math.sin(Y)*R),O.absarc(M,E,R,Y,-Math.PI/2,!0),O.lineTo(In+.02,E-R),O.closePath()});for(let O of[1,-1])_.push(Ss(Vs(b,.05,.016,4),0,0,O>0?Vn-.098:-Vn+.048));a(Po(_.map(O=>{let Y=O.attributes.uv,K=O.attributes.position;for(let ut=0;ut<Y.count;ut++)Y.setXY(ut,(K.getX(ut)+K.getZ(ut))/2.1,K.getY(ut)/1.5);return O}),(O,Y,K,ut,Wt,$)=>{let ot=O>Jn+.02&&O<In-.02,Mt=Math.abs(K)>Vn-.02||!ot;return(ot&&$*K<-.05||O<Jn+Pn&&ut>.3||O>In-Pn&&O<In+.01&&ut<-.3)&&!(Mt&&Wt>.5)?.3:1}),l);let w=Gs(O=>{O.moveTo(-1.72+.17,-.475),O.lineTo(1.72-.17,-.475),O.quadraticCurveTo(1.72,-.475,1.72,-.475+.17),O.lineTo(1.72,.475-.17),O.quadraticCurveTo(1.72,.475,1.72-.17,.475),O.lineTo(-1.72+.17,.475),O.quadraticCurveTo(-1.72,.475,-1.72,.475-.17),O.lineTo(-1.72,-.475+.17),O.quadraticCurveTo(-1.72,-.475,-1.72+.17,-.475)}),I=Ss(Vs(w,.03,.024,5),0,0,0,-Math.PI/2);I.translate(0,-.012,0);{let O=I.attributes.uv,Y=I.attributes.position;for(let K=0;K<O.count;K++)O.setXY(K,Y.getX(K)/2.1,Y.getZ(K)/1.5)}a(I,c);let F=a(new rn(3.68,1.16).rotateX(-Math.PI/2).translate(0,.0445,0),new oi({map:xn(RE(),{up:!1}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-4}));F.renderOrder=1;let N=new De;N.position.set(M,E,0),s.add(N);let[z,...q]=EE();a(z,f,N),a(Po(q),u("face",{color:9212571,roughness:.36,bumpMap:xn(TE(),{srgb:!1}),bumpScale:.6}),N),a(Po([...zg(M,E,Vn-.052,.135,.062),...zg(_r[0],_r[1],.262,.088,.05)]),m),a(Po([Io([[.2,.04],[.2,.075],[.18,.1],[.14,.1],[.135,.115],[.135,.205],[.125,.22],[.105,.222],[.095,.21],[.095,.06]],48).translate(M,0,0),Io([[.2,.04],[.2,.07],[.175,.095],[.135,.095],[.135,.04]],48).translate(-.15,0,0)]),d),a(new mi(.075,.075,.2,16).translate(M,.16,0),h);let G=Gs(O=>{let[Y,K]=_r,ut=.135;O.moveTo(Y-.24,.02),O.lineTo(Y-ut*.95,K+ut*.3),O.absarc(Y,K,ut,Math.PI-.32,.32,!0),O.lineTo(Y+.24,.02),O.closePath()});a(Po([1,-1].map(O=>Ss(Vs(G,.035,.012,3),0,0,O>0?.215:-.25))),c);let et=new De;et.position.set(_r[0],_r[1],0),s.add(et),a(Vs(Gs(O=>{O.moveTo(.12,-.12),O.quadraticCurveTo(.2,.02,.1,.13),O.quadraticCurveTo(0,.2,-.12,.15),O.bezierCurveTo(-.3,.06,-.4,.09,-.56,.17),O.quadraticCurveTo(-.68,.22,-.74,.12),O.lineTo(-.77,0),O.quadraticCurveTo(-.77,-.09,-.66,-.1),O.bezierCurveTo(-.44,-.12,-.36,-.12,-.22,-.16),O.quadraticCurveTo(-.02,-.21,.12,-.12)}),.31,.034,6).translate(0,0,-.155),h,et),a(Ss(Vs(Gs(O=>{O.moveTo(-1.36,.075),O.quadraticCurveTo(-1.2,.06,Jn+.03,.05),O.lineTo(Jn+.03,.068),O.quadraticCurveTo(-1.2,.08,-1.36,.095),O.closePath()}),.26),0,0,-.13),c);let X=Io([[.118,.04],[.122,.45],[.13,.72],[.125,.86],[.1,.94],[.05,.97],[0,.975]],36);{let O=X.attributes.position;for(let Y=0;Y<O.count;Y++){let K=O.getY(Y);O.setX(Y,O.getX(Y)-.15+.05*Math.max(0,K-.5)**2*3)}X.computeVertexNormals()}return a(X,new Ve({map:xn(AE(),{up:!1}),roughness:1,metalness:0})),{wheel:N,cam:O=>et.rotation.z=(1-O)*-1.35}}var Ni=3.8,ln=5.7,$i=1.3,yn=3.52,qs=2*(Ni+$i),Mr=ln+.5,qg=.24;function Ws(n,{inside:t=!1,capTop:e=!1,capBottom:i=!1,inset:s=0,sag:r=0}={}){let a=new gs,o=t?-1:1,l=sc(Ni,$i,s,qg,!1,12),c=null,u,f=(d,m)=>[(d+Ni)/(qs*1.2),.25/Mr];for(let[d,m,x]of n){let p=d>ln-.3?d-r:d,g=Math.sqrt(1-x*x),_=l.map(v=>a.v(v.x-v.nx*m,p,v.z-v.nz*m,v.nx*g*o,x*o,v.nz*g*o,v.u/qs,1-(ln-p)/Mr,v.nz,0,-v.nx));if(c)for(let v=0;v+1<_.length;v++)t?a.quad(c[v],_[v],_[v+1],c[v+1]):a.quad(c[v],c[v+1],_[v+1],_[v]);c=_,u=[p,m]}let h=(d,m)=>{let[x,p]=d,g=(m?1:-1)*o,_=l.map(M=>{let E=M.x-M.nx*p,R=M.z-M.nz*p,[b,w]=f(E,R);return a.v(E,x,R,0,g,0,b,w,1,0,0)}),[v,y]=f(0,0),S=a.v(0,x+(m?.03:0),0,0,g,0,v,y,1,0,0);for(let M=0;M+1<_.length;M++)g>0?a.tri(S,_[M],_[M+1]):a.tri(S,_[M+1],_[M])};return e&&h(u,!0),i&&h(n[0],!1),a.build()}var Hg=n=>.0327*Math.abs(n)**2.6;function Vg(n){let t=new gs,e=sc(Ni,$i,0,.18,!0,9),i=n?.19:.24,s=n?.14:.11,r=.022,a=9,o=null,l,c=p=>{let g=e.map(_=>{let[v,y,S,M,E,R]=p(_),b=Math.hypot(M,E,R);return t.v(v,y,S,M/b,E/b,R/b,_.u/qs,1-(ln-y)/Mr,_.nz,0,-_.nx)});if(o)for(let _=0;_+1<g.length;_++)t.quad(o[_],o[_+1],g[_+1],g[_]);o=g},u=p=>{let g=Math.PI/2*(p/3),_=r*(1-Math.cos(g)),v=n?-1:1;c(y=>[y.x-y.nx*_,n?yn+.02+r*(1-Math.sin(g)):yn-r*(1-Math.sin(g)),y.z-y.nz*_,y.nx*Math.cos(g),v*Math.sin(g),y.nz*Math.cos(g)])},f=p=>{let g=Math.PI/2*(p/a),_=Math.cos(g),v=Math.sin(g);c(y=>{let S=s+(i-s)*y.nx*y.nx,M=y.x-y.nx*S*(1-_),E=y.z-y.nz*S*(1-_);return n?[M,ln-S+S*v-Hg(M),E,y.nx*_+v*.085*Math.abs(M)**1.6*Math.sign(M),v,y.nz*_]:[M,S-S*v,E,y.nx*_,-v,y.nz*_]}),p===a&&(l=o.map((y,S)=>{let M=e[S],E=s+(i-s)*M.nx*M.nx;return[M.x-M.nx*E,M.z-M.nz*E]}))};if(n){for(let p=3;p>=0;p--)u(p);for(let p=0;p<=a;p++)f(p)}else{for(let p=a;p>=0;p--)f(p);for(let p=0;p<=3;p++)u(p)}let h=l.map(([p,g],_)=>[p,g,_]).filter(p=>p[1]>=0).sort((p,g)=>p[0]-g[0]),d=0,m=(p,g)=>{let _=.085*Math.abs(p)**1.6*Math.sign(p),v=Math.hypot(_,1);return t.v(p,n?ln-Hg(p):d,g,n?_/v:0,n?1/v:-1,0,(p+Ni)/(qs*1.2),.25/Mr,1,0,0)},x=null;for(let[p,g]of h){let _=[m(p,g),m(p,-g)];x&&(n?t.quad(x[0],_[0],_[1],x[1]):t.quad(x[0],x[1],_[1],_[0])),x=_}return t.build()}async function Xg(n,t){let e=t.emblem||"crown",i=e==="crown",[s,[r,a],o,[l,c],[u,f],h]=await Promise.all([En("zip-c"),n.relief("zip-d"),i?En("crown-c"):null,i?n.relief("crown-d"):[],n.relief("steel-d"),t.high===!0?xc("zip-h"):null]),d=t.pin?await Promise.all([En("pin-c"),n.relief("pin-d")]):null,[m,x]=n.wear(r,a);return{badge:e,map:s,normal:r,orm:a,wear:m,fall:x,crown:o,crownN:l,crownO:c,steelN:u,steelO:f,high:h,plain:!!t.high,shut:t.shut,arch:t.arch,pinAt:t.pin,pin:d?.[0],pinN:d?.[1][0],pinO:d?.[1][1],sheen:{value:.62}}}function CE(n,t,e=.16){let i=yo(n,e,9),s=i.length,r=14,a=[],o=[];for(let c=0;c<=r;c++){let u=Math.cos(c/r*Math.PI*.5)**.72,f=t*Math.sin(c/r*Math.PI*.5)**.92;for(let[h,d]of i)a.push(h*u,-d*u,f)}for(let c=0;c<r;c++)for(let u=0;u<s;u++){let f=c*s+u,h=c*s+(u+1)%s;o.push(f,f+s,h,h,f+s,h+s)}let l=new ge;return l.setAttribute("position",new Yt(a,3)),l.setIndex(o),l.computeVertexNormals(),l}var PE=.16,Gg=.03;function Wg({w:n,h:t,v:e},i,s,r){let a=new gs,o=Ni/2-qg+.02,l=Math.ceil(2*o/Gg),c=Math.ceil((s-i)/Gg),u=n/qs,f=v=>-o+v/l*2*o,h=v=>i+v/c*(s-i),d=v=>$i+Ni/2+v,m=new Float32Array((l+1)*(c+1)),x=new Int32Array(m.length).fill(-1),p=$i/2-.004;for(let v=0;v<=c;v++)for(let y=0;y<=l;y++){let S=d(f(y))*u-.5,M=(ln-h(v))*u-.5,E=Math.floor(S),R=Math.min(t-2,Math.max(0,Math.floor(M))),b=S-E,w=Math.min(1,Math.max(0,M-R)),I=R*n+E;m[v*(l+1)+y]=((e[I]*(1-b)+e[I+1]*b)*(1-w)+(e[I+n]*(1-b)+e[I+n+1]*b)*w)/255*PE}let g=(v,y,S,M=0)=>a.v(f(v),h(y),S,0,M,M?0:1,d(f(v))/qs,1-(ln-h(y))/Mr,1,0,0),_=(v,y)=>{let S=y*(l+1)+v;return x[S]<0&&(x[S]=g(v,y,p+m[S])),x[S]};for(let v=0;v<c;v++)for(let y=0;y<l;y++){let S=v*(l+1)+y;Math.max(m[S],m[S+1],m[S+l+1],m[S+l+2])>=.003&&a.quad(_(y,v),_(y+1,v),_(y+1,v+1),_(y,v+1))}for(let v=0,y=r>0?c:0;v<l;v++){let S=y*(l+1)+v;if(Math.max(m[S],m[S+1])<.003)continue;let M=g(v,y,p,r),E=g(v+1,y,p,r),R=g(v+1,y,p+m[S+1],r),b=g(v,y,p+m[S],r);r>0?a.quad(M,b,R,E):a.quad(M,E,R,b)}return a.build()}function IE(n,t){pn(n,{key:"skin",from:.8,to:1.5,vpars:`
attribute vec3 aT; centroid varying vec3 vTg;`,vertex:`
 vTg = normalMatrix * aT;`,pars:`
centroid varying vec3 vTg;`,shade:`
 { float cav = smoothstep(.16, .95, wr.r) * (1. - en) * (1. - .95 * smoothstep(.22, .42, dot(diffuseColor.rgb, vec3(.3, .59, .11)))), top = smoothstep(.10, .9, wr.g) * (1. - en);
   diffuseColor.rgb *= 1. - .72 * cav; float g = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.2 + .10, top * .7); roughnessFactor = clamp(roughnessFactor + .28 * cav - .06 * top, .1, 1.);
   linen = (1. - en) * smoothstep(.16, .34, roughnessFactor) * (1. - cav); float b = hair(vec2(vNormalMapUv.y * 6.2, vNormalMapUv.x * 10.2)) * linen; normal = normalize(normal + tT * b * .05); roughnessFactor *= 1. + b * .4; }`,light:`
 material.anisotropy *= linen; material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));`});let e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),i.uniforms.uWear={value:t.wear},i.uniforms.uFall={value:t.fall},i.fragmentShader=i.fragmentShader.replace("void main() {",`uniform sampler2D uWear, uFall; float glaze(vec2 u){ return texture2D(clearcoatMap, u).r; }
void main() {`).replace("#include <map_fragment>",`
 vec3 tV = normalize(vViewPosition), tN = normalize(vNormal), tT = normalize(vTg), tB = cross(tN, tT); float nv = max(dot(tV, tN), .3), linen = 0.; vec4 wr = texture2D(uWear, vNormalMapUv);
 float en = glaze(vNormalMapUv); vec2 deep = -vec2(dot(tV, tT) / 10.2, dot(tV, tB) / 6.2) / nv * .034 * en; deep *= smoothstep(.35, .9, glaze(vNormalMapUv + deep));
 float wall = wr.b; vec2 fall = (texture2D(uFall, vNormalMapUv).rg * 2. - 1.) * en;
 `+jt.map_fragment.replace("vMapUv","vMapUv + deep * vec2(1., -1.)")+`
 diffuseColor.rgb = mix(diffuseColor.rgb, pow(max(diffuseColor.rgb, 0.), vec3(1. + .55 * (1. / nv - 1.))) * (1. - .55 * smoothstep(0., .5, wall)), en);`).replace("#include <normal_fragment_maps>",jt.normal_fragment_maps.replaceAll("vNormalMapUv","vNormalMapUv + deep")).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
 clearcoatNormal = normalize(clearcoatNormal - (tT * fall.x + tB * fall.y) * .38);`)},n}function LE(n,t){pn(n,{key:"silver",from:.86,to:1.6,vpars:`
attribute vec3 aT; centroid varying vec3 vTg;`,vertex:`
 vTg = normalMatrix * aT;`,pars:`
centroid varying vec3 vTg; uniform sampler2D uWear; uniform float uSheen;
float fan(vec3 V, vec3 L, vec3 N, vec3 D, vec3 C, float j, float at, float ac){ vec3 h = normalize(V + L); float t = dot(h, D) / at, c = dot(h, C) / ac + j, n = max(dot(h, N), .05); return exp(-(t * t + c * c) / (n * n)); }`,shade:`
 vec4 wr = texture2D(uWear, vNormalMapUv); float gm = texture2D(roughnessMap, vRoughnessMapUv).r, sheen = 0.; vec3 gN = normalize(vNormal), gT = normalize(vTg), gB = cross(gN, gT);
 { float cav = smoothstep(.16, .95, wr.r) * (1. - .95 * smoothstep(.22, .42, dot(diffuseColor.rgb, vec3(.3, .59, .11)))), top = smoothstep(.10, .9, wr.g) * (1. - gm); diffuseColor.rgb *= 1. - .72 * cav; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.2 + .10, top * .7); roughnessFactor = clamp(roughnessFactor + .28 * cav - .06 * top, .1, 1.); }
 vec2 q = vNormalMapUv * vec2(${qs.toFixed(3)}, ${Mr.toFixed(3)}); float px = max(length(vec2(dFdx(q.y), dFdy(q.y))), 1e-5);
 if (gm > .01) { sheen = hair(q, px) * 1.15 + hair(q * vec2(.35, .32) + 3.7, px * .32) * .9 + max(mn(vec2(q.x * .8, q.y * 38.)) - .78, 0.) * 2.6; normal = normalize(normal + gB * sheen * .13 * gm); roughnessFactor = mix(roughnessFactor, .36, gm); diffuseColor.rgb *= 1. + sheen * .20 * gm; }`,after:`
 if (gm > .01) { vec3 V = normalize(vViewPosition); float j = sheen * .55, s = 1.05 * fan(V, vec3(-0.5994, 0.4834, 0.6380), gN, gT, gB, j, .085, .50) + .80 * fan(V, vec3(0.6459, 0.2936, 0.7047), gN, gT, gB, j, .075, .50) + .55 * fan(V, vec3(0.0480, 0.8160, 0.5760), gN, gT, gB, j, .10, .45) + .60 * fan(V, vec3(-0.9477, 0.1692, 0.2708), gN, gT, gB, j, .07, .55) + .60 * fan(V, vec3(0.9755, 0.1219, 0.1829), gN, gT, gB, j, .07, .55); outgoingLight = mix(outgoingLight, outgoingLight * .78 + diffuseColor.rgb * s * uSheen, gm); }`});let e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),i.uniforms.uWear={value:t.wear},i.uniforms.uSheen=t.sheen},n}function Yg(n,t){let e=new De,i=new De;i.position.y=-ln/2,e.add(i);let s=n.plain?LE(new an({map:n.map,normalMap:n.normal,roughness:1,metalness:1,roughnessMap:n.orm,envMap:t,envMapIntensity:.62}),n):IE(new an({anisotropy:.32,map:n.map,normalMap:n.normal,normalScale:new at(1,1),roughness:1,metalness:1,roughnessMap:n.orm,clearcoat:1,clearcoatMap:n.orm,clearcoatRoughness:.03,envMap:t,envMapIntensity:.62}),n),r={normalMap:n.steelN,normalScale:new at(.07,.07),roughnessMap:n.steelO,metalness:1,envMap:t,envMapIntensity:.62},a=pn(new an({...r,color:15133424,roughness:.95,anisotropy:.55,anisotropyRotation:Math.PI/2}),{key:"steel",cm:[4.8,4.8],hair:.05}),o=pn(new an({...r,color:12173514,roughness:1.3,anisotropy:.4,anisotropyRotation:Math.PI/2}),{key:"dull",cm:[4.8,4.8],hair:.06,to:1}),l=new Ve({color:2827554,roughness:1}),c=n.shut?pn(new an({...r,color:15133424,roughness:.95,anisotropy:.55,anisotropyRotation:Math.PI/2}),{key:"steel",cm:[4.8,4.8],hair:.05}):a,u=4.8,f=F=>{let N=F.attributes.uv,z=F.type,q=z==="ExtrudeGeometry"?[1,1]:z==="BoxGeometry"?[1.2,1.2]:z==="CylinderGeometry"?[.6,.5]:[qs,Mr];if(!F.userData.cm){F.userData.cm=!0;for(let G=0;G<N.count;G++)N.setXY(G,N.getX(G)*q[0]/u,N.getY(G)*q[1]/u)}return F},h=(F,N,z=i,q=0,G=0,et=0)=>{(N===a||N===o||N===c)&&f(F);let X=new oe(F,N);return X.position.set(q,G,et),z.add(X),X},d=h(n.arch?Vg(!1):Ws([...[0,1,2,3,4,5,6].map(F=>{let N=Math.PI/2*(1-F/6),z=.1;return[z-Math.sin(N)*z,z*(1-Math.cos(N)),-Math.sin(N)]}),...[0,1,2,3].map(F=>{let N=Math.PI/2*(F/3),z=.022;return[yn-z+Math.sin(N)*z,z*(1-Math.cos(N)),Math.sin(N)*.98]})],{capBottom:!0}),s);h(Ws([[1.5,0,0],[yn,0,0]],{inset:.085,inside:!0}),o),h(Ws([[yn,.02,1],[yn,.085,1]]),c);let m=new De,x=new De;m.position.set(-Ni/2-.02,yn+.01,0),x.position.copy(m.position).negate(),m.add(x),i.add(m);let p=[0,1,2,3,4,5,6,7,8].map(F=>{let N=Math.PI/2*(F/8),z=.17;return[ln-z+Math.sin(N)*z,z*(1-Math.cos(N)),Math.sin(N)]}),g=h(n.arch?Vg(!0):Ws([...[3,2,1,0].map(F=>{let N=Math.PI/2*(F/3),z=.022;return[yn+.02+z-Math.sin(N)*z,z*(1-Math.cos(N)),-Math.sin(N)*.98]}),...p],{capTop:!0}),s,x);h(Ws([[yn+.02,0,0],[ln-.2,0,0],[ln-.08,.1,.8]],{inset:.09,inside:!0,capTop:!0,sag:n.arch?.15:0}),o,x),h(Ws([[yn+.02,.09,-1],[yn+.02,.02,-1]]),c,x);let _=n.shut?h(Ws([[yn-.01,0,0],[yn+.03,0,0]],{inset:.05}),new oi({color:131586})):null;for(let F=0;F<5;F++){let N=h(new fs([[0,-.094],[.068,-.094],[.084,-.078],[.084,.078],[.068,.094],[0,.094]].map(([z,q])=>new at(z,q)),28),a,F%2?m:i,F%2?0:-Ni/2-.02,F%2?0:yn+.01,(F-2)*.2);N.rotation.x=Math.PI/2}h(Ws([[1.4,0,0],[yn+.1,0,0],[yn+.13,.04,.8]],{inset:.1,capTop:!0}),a);let v=yn+.13,{wheel:y,cam:S}=kg(i,v,{steel:a,env:t});if(n.badge==="star")h(CE(.8,.27),pn(new an({color:16762442,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.03,envMap:t,envMapIntensity:.8}),{key:"star",from:.8,to:1.5}),x,0,ln-1.18,$i/2-.03);else if(n.badge==="crown"){let F=new rn(2.72,2.72*n.crown.aspect),N=q=>pn(new an({map:n.crown,alphaTest:.5,metalness:1,roughness:.3,side:Oe,...q}),{key:"crown"+(q.normalMap?1:0),from:.7,to:1.4}),z=N({color:5923954});for(let q=0;q<5;q++)h(F,q<4?z:N({normalMap:n.crownN,normalScale:new at(.6,.6),roughness:1,roughnessMap:n.crownO,clearcoat:1,clearcoatMap:n.crownO,envMap:t,envMapIntensity:.66}),x,0,ln-1.18,$i/2+.012+q*.016)}if(n.high&&(h(Wg(n.high,.12,yn,1),s),h(Wg(n.high,yn+.02,ln-.2,-1),s,x)),n.pin){let[F,N,z,q]=n.pinAt,G=new De,et=X=>pn(new an({metalness:1,roughness:.2,envMap:t,envMapIntensity:.62,...X}),{key:"pin"+(X.map?1:0),from:.86,to:1.6});G.position.set(F,ln-N,-$i/2),G.rotation.y=Math.PI,i.add(G),h(new Fs(z-.012,72),et({map:n.pin,normalMap:n.pinN,roughness:1,roughnessMap:n.pinO}),G,0,0,q),h(new fs([[z,-.01],[z,q-.014],[z-.004,q-.004],[z-.013,q]].map(([X,O])=>new at(X,O)),72),et({color:15921646}),G).rotation.x=Math.PI/2}let M=new Map;e.traverse(F=>{F.material?.envMap&&M.set(F.material,F.material.envMapIntensity)});let E=0,R=0,b=0,w=()=>{if(_){let F=Math.min(1,E/.22);_.visible=E<.03,c.color.set(15133424).multiplyScalar(.02+.98*F*F)}m.rotation.z=E*2.2,S(Math.min(1,Math.max(0,E*1.6-.25)))};w();let I={hit:null,group:e,body:d,lidOut:g,wheel:y,parts:[d,g,y],get open(){return R>.5},get gap(){return E},drop(){e.removeFromParent(),e.traverse(F=>{F.geometry?.dispose();for(let N of["map","bumpMap"])F.material?.[N]?.isCanvasTexture&&F.material[N].dispose();F.material?.dispose()});for(let F of Object.values(n))F?.isTexture&&Ma(F)},lit(F){for(let[N,z]of M)N.envMapIntensity=z*F;n.sheen.value=.62*F},set(F){R=F,b=F?6:-5},snap(F){R=E=F,b=0,w()},wick(F){return i.localToWorld(F.set(-.15,v+.95,0))},spark(F){return i.localToWorld(F.set(.8,v+.62,0))},step(F){let N=F/1e3;return Math.abs(R-E)+Math.abs(b)<.002?(E=R,!1):(b+=((R-E)*260-b*15)*N,E+=b*N,E<0&&(E=0,b<-.35&&I.hit?.(!1,-b),b*=-.22),E>1&&(E=1,b>.35&&I.hit?.(!0,b),b*=-.35),w(),!0)}};return I}function Zg(){let n=new Ke({transparent:!0,depthWrite:!1,toneMapped:!1,blending:ds,blendSrc:ps,blendDst:Ci,uniforms:{uT:{value:0},uOn:{value:0},uLean:{value:0},uPull:{value:0}},vertexShader:"varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; uniform float uT, uOn, uLean, uPull;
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
 vec2 edge = smoothstep(vec2(1.7, 4.6), vec2(1.2, 3.8), vec2(abs(v.x), v.y)) * vec2(1., smoothstep(0., .2, v.y)); gl_FragColor = vec4(c * edge.x * edge.y, clamp(body * solid * edge.x, 0., 1.) * min(on, 1.)); }`}),t=new oe(new rn(3.4,4.6).translate(0,2.3,0),n);return t.renderOrder=8,t.visible=!1,t}var Xs=n=>n[Math.random()*n.length|0],Ed="ABCDEFGHJKLMNPQRSTUVWXYZ",Kc="0123456789",$g=()=>{let n=new Date;return n.setMonth(n.getMonth()+10,1),{code:Array.from({length:12},()=>Xs("23456789"+Ed)).join(""),lot:Xs(Ed)+Xs("123456789")+Xs(Kc)+Xs(Ed)+Xs(Kc)+Xs(Kc)+Xs(Kc),best:n.getFullYear()+"."+String(n.getMonth()+1).padStart(2,"0")}},Qg=n=>{let t;return()=>t||=n()},tv=async(n,t)=>{try{let e=new FontFace(n,await(await Di(t)).arrayBuffer(),{weight:"100 900"});await e.load(),document.fonts.add(e)}catch{}},DE=Qg(()=>Promise.all([["Gothic","gothic"],["Title","title"],["Num","num"],["Code","code"]].map(([n,t])=>tv(n,ks("fonts/"+t+".woff2"))))),Kg=new Map,UE=({id:n,titleFile:[t,e]})=>Kg.get(n)||Kg.set(n,tv(t,bo(e,n))).get(n),NE=()=>new Promise(requestAnimationFrame),Ln=n=>n<.5?4*n**3:1-(-2*n+2)**3/2,Ea=n=>1-(1-n)**3,Gn=(n,t,e)=>Math.max(t,Math.min(e,n)),Fe=(n=0,t=0,e=0)=>new U(n,t,e),FE=Fe(0,-1,0),ev=Fe(0,1,0),Lo=(n,t,e=0)=>{t.normalize();let i=new dn().setFromUnitVectors(FE,t).multiply(new dn().setFromAxisAngle(ev,e));return{p:n.clone().addScaledVector(t,-He/2),q:i}},ui=-wt/2,ci=Fe(-2.15,ui,-1.1),Jg=Lo(Fe(-1.2,3.75,-.2),Fe(-.86,.34,-.36),1.5),Ta=Lo(Fe(-1.75,2.62,-1),Fe(-.57,.75,-.28),1.2),jg=Lo(Fe(1.55,1,-2.4),Fe(-.13,.3,-.95),1.2),OE=.24;function BE(){let n=document.createElement("canvas");n.width=384,n.height=280;let t=n.getContext("2d"),e=7,i=()=>(e=e*16807%2147483647)/2147483647;t.translate(192,140);for(let s=0;s<260;s++){let r=i(),a=(i()-.5)*1.1,o=16+i()*96*r;t.save(),t.translate((i()-.5)*46,(i()-.5)*96*(.4+r)),t.rotate(a),t.fillStyle=`rgba(${10+i()*16},${9+i()*12},${8+i()*10},${.03+.09*(1-r)})`,t.beginPath(),t.ellipse(0,0,5+i()*15,o*.42,0,0,7),t.fill(),t.restore()}return n}async function Td(n){let{calm:t,host:e,bar:i,title:s,count:r,lighterB:a,setB:o,packB:l}=n,c=()=>performance.now()/1e3;Ag(Bg);let u=Rg(),f=n.load()||{},h=f.packs||(f.cfg?{queen:{cfg:f.cfg,stage:f.stage,gone:f.gone}}:{}),d=Ui[f.theme]||Ui.queen;qf(d.id);let m=()=>h[d.id]||{},x={},p=()=>{for(let A in x)delete x[A];Object.assign(x,d.LOOK,$g(),m().cfg,d.FIXED),_o.some(A=>A[0]===x.film)||(x.film=d.LOOK.film)};p();let g=()=>["base","warnF","warnB","nf","nb"].every(A=>x[A]===d.LOOK[A]),_=()=>x.tip===d.LOOK.tip&&x.ring===d.LOOK.ring&&x.base===d.LOOK.base,v=new Fl({antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),y=v.domElement,S=Em(v),M=wm(v,S),E=Tm(v,S),R=new oa,b=new zn(26,1,4,140),w=async A=>URL.createObjectURL(await Di(_a(A))),I=()=>Promise.all([DE(),d.titleFile&&UE(d)]),F=null,N=()=>F||=Promise.all([Cm(d,w),I()]).then(([A])=>A),[z,q,G,et,X]=await Promise.all([yc(v,S,M),Am(v,R,S,E.stone),M.slopes("film-d"),g()?Promise.all([En("sheet-c",{aniso:8}),M.planes("sheet-f")]):N().then(()=>null),d.strip?gd(d.strip):null,u]);e.append(y);let O=q.world,Y=new De,K=new De,ut=new De,Wt=new De,$=_c.y-ui;R.environment=z.texture,q.dress(d.set),R.add(Wt),O.add(Y),Y.add(K),K.add(ut),K.position.y=-wt/2,q.U.uKey.value.y=$;let ot=new ha(16774116,0,0,2),Mt=new ha(16751170,0,0,1.6),k=new ha(16734752,0,2.6,1.8);ot.position.copy(_c),O.add(ot,Mt,k);let it=(A,D,B=K)=>{let J=new oe(A,D);return B.add(J),J},xt=(A,D={})=>new Ve({color:A,roughness:.82,vertexColors:!0,...D}),pt=xm(),Pt=pt.userData.u,st=xt(16777215),ft=new Ve({color:2763306,roughness:.9}),L=xt(16777215),Ht=.035,gt=-6e-4,Ot=A=>(D,B)=>Gn(1-(wt-B-A)*.16,.28,1),bt=A=>go(A.z)-gt,ne=A=>go(A.z)+gt,Vt=it(Ff({y0:()=>0,y1:bt}),pt);it(xs({inset:Ht,y0:()=>Ht,y1:bt,inside:!0,shade:Ot(.8)}),st,ut),it(rc({a:0,b:Ht,y:bt}),ft);let P=new De,T=new De;P.position.set(0,go(-Xt/2),-Xt/2),T.position.copy(P.position).negate(),P.add(T),K.add(P);let Z=new De;T.add(Z);let rt=it(Ff({y0:ne,y1:()=>wt,top:!0}),pt,T);it(xs({inset:Ht,y0:ne,y1:()=>wt-Ht,inside:!0,capTop:!0,shade:(A,D)=>1-.12*(D-go(A.z))}),st,Z),it(rc({a:0,b:Ht,y:ne,up:!1}),ft,T);let mt={fine:!0,skip:nm};it(xs({inset:.045,y0:()=>3,y1:ac,...mt}),L,ut),it(xs({inset:.075,y0:()=>3,y1:ac,inside:!0,shade:Ot(.4),...mt}),st,ut),it(rc({a:.045,b:.075,y:ac,...mt}),ft,ut);let lt=A=>{A.fragmentShader=A.fragmentShader.replace("#include <normal_fragment_maps>",jt.normal_fragment_maps.replace("mapN.xy *= normalScale;",`mapN.xy *= normalScale; { vec2 q = vNormalMapUv * vec2(${vs.toFixed(2)}, ${Os.toFixed(2)}) / .085; vec2 a = vec2(q.x + q.y, q.x - q.y) * 3.14159, g = cos(a) * pow(abs(sin(a)), vec2(5.)) * sign(sin(a)); float far = clamp(1.3 - length(fwidth(a)) * .45, 0., 1.); mapN.xy += vec2(g.x + g.y, g.x - g.y) * .34 * far; }`))},zt=new Ve({color:16185595,metalness:1,roughness:1,normalScale:new at(1.25,1.25),envMapIntensity:2,side:Oe,vertexColors:!0}),Et=zt.clone();Et.transparent=Et.forceSinglePass=!0,zt.onBeforeCompile=Et.onBeforeCompile=lt,it(xs({inset:.085,y0:()=>.05,y1:Of,fine:!0,shade:Ot(.5)}),zt,ut);let Nt=it(xs({inset:.085,y0:Of,y1:()=>wt-.3,fine:!0,capTop:!0}),Et,ut),xe=ym(G),yt=wt-2.03,qt=(A,D)=>it(xs({inset:-.014,fine:!0,rows:D,...A}),xe()),Jt=qt({y0:()=>yt-.05,y1:()=>wt+.014,capTop:!0},12),Qt=qt({y0:()=>-.014,y1:()=>yt-.05,capBottom:!0},26),Gt=new Ve({color:15330802,metalness:.7,roughness:.18,transparent:!0,opacity:.88,side:Oe,forceSinglePass:!0}),_e=oc(yt,.13,-.02),he=new rn(2.4,.13,24,1),Ce=it(_e,Gt),H=it(he,Gt);H.visible=!1;let Tt=null;Jt.renderOrder=Qt.renderOrder=3,Ce.renderOrder=H.renderOrder=4;let j=vd(new Ve({roughness:1,metalness:1,bumpScale:1.4})),ct=new Ve({roughness:.92,normalScale:new at(.8,.8)}),Ct=new Ve({roughness:.72,vertexColors:!0}),Dt=dm(Ge,He/2),le=gm(Ge,-He/2),Ye=hc(new mi(Ge,Ge,He,40,1,!0),Dt,le),_n=hc(new mi(Ge,Ge,He,48,90,!0),Dt,le),Pe=Ic(vd(new Ve({roughness:1,metalness:1,bumpScale:1.4}))),Je=[],vi=new mi(Ge,Ge,5,40,1,!0).translate(0,(He-5)/2,0);{let A=vi.attributes.uv;for(let D=0;D<A.count;D++)A.setY(D,1-(1-A.getY(D))*(5/He))}let Ys=hc(vi,Dt),br=[j,ct,Ct];[7,6,7].forEach((A,D)=>{for(let B=0;B<A;B++){let J=it(Ys,br,ut);J.home=Fe((B-(A-1)/2)*Ge*2.006,.06+He/2,(1-D)*.652),J.position.copy(J.home),J.row=D,J.col=B,Je.push(J)}});let Fi=()=>{for(let A of Je)A.rotation.set(0,d.faceOut?(d.faceOut===!0?-Math.PI/2:d.faceOut)+Math.sin(A.row*5.1+A.col*2.3)*.14:A.row*1.7+A.col*2.1,0),A.homeQ=A.quaternion.clone()};Fi(),Vt.renderOrder=rt.renderOrder=-1;let wr=async()=>{let A=d.strip&&x.tape==="theme";if(!A==!Tt)return;let D=Tt;Tt=A?X||await gd(d.strip):null,X=null,Object.assign(Ce,{geometry:Tt?.geo||_e,material:Tt?.m||Gt}),Object.assign(H,{geometry:Tt?.pull||he,material:Tt?.m||Gt}),D?.drop()},ce=null,xi=Zg(),se=pg(j,ct,Dt,le),Sr=new Uc(O),yi=new Dc(O),qe=new wc(O,E.cloud);O.add(xi,se.group);let ve=new De;ve.visible=!1,ve.position.copy(ci),O.add(ve);let tu=new Ve({vertexColors:!0,roughness:1,side:Oe}),eu=hg(),Ki=Array.from({length:13},(A,D)=>{let B=new oe(eu,tu);return B.v=Fe(),B.big=D<6,B.visible=!1,O.add(B),B}),C=(A,D)=>{Ma(A[D]),A[D]=null};async function V(){if(Wf.value=d.glare||1,Gf.value=d.gild||0,g()){if(!Pt.uPlate.value||pt.custom){let[D,B]=et||await Promise.all([En("sheet-c",{aniso:8}),M.planes("sheet-f")]);et=null,C(pt,"map"),Ma(Pt.uPlate.value),pt.map=D,Pt.uPlate.value=B,pt.custom=!1,v.initTexture(D)}let A=d.id;Promise.all([I(),F||Kf(w),F||Rm(d,w)]).then(([,,D])=>{if(pt.custom||d.id!==A)return;let B=new xo(160,"bottom");B.draw(x,d,D);let J=xn(B.color);v.copyTextureToTexture(J,pt.map,null,new at(Ii.bottom.x*160,Ii.bottom.y*160)),J.dispose(),B.close(),Xe()})}else{let A=await N(),D=new xo(160);D.draw(x,d,A);let B=xn(D.color),J=M.merge(D.foil,D.relief);v.initTexture(B),D.close(),et=null,C(pt,"map"),Ma(Pt.uPlate.value),pt.map=B,Pt.uPlate.value=J,pt.custom=!0}pt.needsUpdate=!0,Pt.uFilm.value=_o.findIndex(A=>A[0]===x.film),Pt.uAmt.value=x.amt*1.5,Xe()}let Q=(A,D,B)=>(A.repeat.set(vs/(2*(At+Xt)),-Os/(B-D)),A.offset.set(0,(Os-D)/(B-D)),A);async function tt(){if(_()){if(!j.map||j.custom){let[B,J]=await Promise.all([En("cig-c"),M.mask("cig-f")]);C(j,"map"),C(j,"metalnessMap"),j.map=B,j.metalnessMap=J,j.custom=!1}}else{let B=await N(),J=um(x,d,B);C(j,"map"),C(j,"metalnessMap"),j.map=xn(J.color),j.metalnessMap=M.cigmask(J.foil),j.custom=!0}if(j.roughnessMap=j.bumpMap=j.metalnessMap,j.needsUpdate=!0,C(Ct,"map"),Ct.map=xn(mm(Vf(x,d)),{up:!1}),Ct.map.magFilter=Ct.map.minFilter=$n,Ct.needsUpdate=!0,se.dress(Ct),md(se.rodM,!!d.capsule),md(Pe,!!d.capsule),d.capsule){let{u:B,y:J,w:vt,h:dt,at:ht}=d.capsule;for(let $t of["map","metalnessMap","roughnessMap","bumpMap"])Pe[$t]=j[$t];if(Pe.needsUpdate=!0,on.tP.value||(on.tP.value=await En("bead",{srgb:!1})),on.uBox.value.set(B,J/2285,vt/640,dt/2285),on.uAt.value.set(He/2-ht,Math.sin(B*2*Math.PI),Math.cos(B*2*Math.PI)),!qe.shades){let $t=await xg();qe.shades||=new Oc(O,$t)}}let A=x.liner==="gold",D=(B,J,vt,dt,ht=!0)=>{let $t=xn(lm(d.motif,J,vt,dt),{srgb:ht,up:!1});return $t.repeat.set(B*1.4,B),$t};C(zt,"map"),C(L,"map"),C(L,"metalnessMap"),zt.map=Et.map=D(9,A?"#f0c878":"#f3f6fa",A?"#c99a45":d.liner||"#b4bfcd",.5),L.map=d.neck?Q(x.base===d.LOOK.base?await En("neck",{aniso:8}):xn(d.collar(x,await N())),...d.neck):D(11,x.base,d.frame,.9),L.metalnessMap=L.roughnessMap=D(11,"#00c800",d.neck?"#00c800":"#0038ff",1,!1),zt.needsUpdate=Et.needsUpdate=L.needsUpdate=!0,await wr(),Tt||Gt.color.set({gold:15781240,silver:15330802,red:13115436}[x.tape]),Xe()}let W=null,_t=Qg(async()=>{let[[A,D],[B]]=await Promise.all([M.relief("foil-d"),M.relief("board-d"),Ft()]);B.repeat.set(vs/3.41,Os/3.41);for(let vt of[zt,Et])Object.assign(vt,{normalMap:A,roughnessMap:D});Object.assign(st,{roughness:1,metalness:1,normalMap:B,normalScale:new at(.5,.5)}),Object.assign(L,{roughness:1,metalness:1,normalMap:B,normalScale:new at(.3,.3)});for(let vt of[st,L,zt,Et,ct,Ct])vt.needsUpdate=!0;v.setRenderTarget(q.full);let J=v.compileAsync(R,b);v.setRenderTarget(null),await J,Fo=!0,ze(),Xe()});async function Ft(){let[A,D,B,J,vt]=await Promise.all([yc(v,S,M,"env-m"),Xg(M,d),En("inside-c"),M.mask("inside-f"),rg(M,d),tt(),Kf(w)]);ce?.drop(),W?.dispose(),W=A,zt.envMap=Et.envMap=A.texture,zt.envMapIntensity=Et.envMapIntensity=d.bright?.[0]||.75;for(let ht of[j,se.rod.material])ht.envMap=d.bright?A.texture:null,ht.needsUpdate=!0;Fc.value=d.bright?.[2]??1,C(st,"map"),C(st,"metalnessMap"),st.map=B,st.metalnessMap=st.roughnessMap=J;{let ht=pm(d.hollow&&hm);C(ct,"map"),C(ct,"normalMap"),ct.map=xn(ht.color,{up:!1}),ct.normalMap=xn(ht.normal,{srgb:!1,up:!1})}for(let ht of[st,zt,Et,ct])ht.needsUpdate=!0;ce=Yg(D,A.texture),ce.hit=(ht,$t)=>{if(ht)return Be.zipStop($t);nt.flameGo&&(Zd(),nt.flame=0,Be.snuff(),ze()),Be.zipShut($t)},ce.group.visible=!1,O.add(ce.group),ve.traverse(ht=>{ht.geometry?.dispose(),ht.material?.map?.dispose(),ht.material?.dispose()});let dt=ag(d,A.texture,vt);ve.clear(),ve.add(dt),Object.assign(ve.userData,dt.userData),qe.u.uTint.value.fromArray(d.set.smoke||[1,1,1]);for(let ht of[D.map,D.crown,B,j.map])ht&&(await NE(),v.initTexture(ht))}async function Kt(A){if(A===d.id)return de===3&&!Bt&&!we?ko():void 0;if(!Ui[A])return;await _t(),Bt=!0,ze(),Qn(),we&&(ut.attach(we),we=null),d=Ui[A],qf(A),F=null,p(),pt.custom=j.custom=!0;let[D,B]=await Promise.all([yc(v,S,M),En("cave",{mips:!1}),V(),Ft()]);z.dispose(),z=D,R.environment=D.texture,q.dress(d.set,B),Fi();for(let ht of Je)ut.attach(ht),ht.position.copy(ht.home),ht.quaternion.copy(ht.homeQ),ht.scale.set(1,1,1),ht.geometry=Ys;let J=m(),vt=J.stage||0;Je.forEach((ht,$t)=>{ht.gone=vt===3&&$t<(J.gone||0),ht.visible=!ht.gone}),zo(vt),Ji(0),Me=0,Object.assign(Zt,{yaw:0,pitch:0}),Object.assign(St,{yaw:-.42,pitch:vt>=2?.42:.13,zoom:1}),Object.assign(Rt,St),P.rotation.x=-Te*2.15,ft.color.setScalar(.03+.93*Te),ut.visible=Z.visible=Te>0,Object.assign(Lt,ru()),v.setRenderTarget(q.full);let dt=v.compileAsync(R,b);v.setRenderTarget(null),await dt,Bt=!1,Qn(),ze(),Xe()}let Rt={yaw:-.42,pitch:.13,zoom:1},St={...Rt},Zt={yaw:0,pitch:0},Lt={h:0,w:0,x:0,y:0},fe={t:0,b:0},ie="pack",de=m().stage||0,Te=0,ue=0,kt=0,we=null,Bt=!1,je=!1,jn=0,Mn=0,mn=!1,Me=0,Wn=0,hi=0,hn=0,Dn={w:1,h:1},Tn=Math.min(2,devicePixelRatio||1),Oi=Tn,Aa=16.7,nu=0,No=0,Id=!1,iu=!1,Zs=0,Ld=0,Dd=0,Er=0,Fo=!1,Oo=new Set,nt={lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,puff:0,last:0,inS:null,outS:null,flameS:null,flame:0,flameGo:0,shown:!1,mouth:0,spit:0,off:Fe(),offGo:Fe(),tilt:0,spin:{x:0,y:0}},su={yaw:0,pitch:0},Xe=()=>{!jn&&!mn&&(clearTimeout(Ld),Mn=0,jn=requestAnimationFrame(Fd))},be=(A,D,B,J=0)=>new Promise(vt=>{Oo.add({t:-J,ms:t?Math.min(A,120):A,fn:D,done:()=>{B?.(),vt()}}),Xe()}),Tr=A=>be(A,()=>{}),ru=()=>{let A=Math.cos(Rt.pitch);return ie==="smoke"?nt.lit||nt.shown?{h:17.2,w:9.4,x:0,y:2.5}:{h:13.4,w:8.6,x:.3,y:2}:ie==="lighter"?ce.open?{h:11.2,w:9,x:-.7,y:(ui+ln/2)*A+1.1}:{h:8.6,w:6.4,x:0,y:(ui+ln/2)*A}:we?{h:11.4,w:6.7,x:0,y:.35}:{h:wt*(1.24+Te*.2),w:7.2,x:0,y:Te*.55+hn*.5}},au=new dn,lv=Fe(1,0,0),Ra=Fe(),Ud=()=>-He/2+se.S.burnt-se.S.ash,Ar=A=>{let{reach:D=0,rim:B=0}=ve.visible?ve.userData:{},J=Ud()-.2,vt=He/2,dt=0;for(let ht=0;ht<=28;ht++){Ra.set(0,J+(vt-J)*ht/28,0).applyQuaternion(A.quaternion).add(A.position);let $t=Math.hypot(Ra.x-ve.position.x,Ra.z-ve.position.z),It=Gn((D+Ge+1.5-$t)/1.5,0,1);dt=Math.max(dt,ui+.06+Ge+(B?(B+.06)*It*It*(3-2*It):0)-Ra.y)}A.position.y+=dt},YE=A=>{let D=9,B=Ud();for(let J=0;J<12;J++){let vt=J*Math.PI/6;for(let[dt,ht]of[[Ge,0],[Ge*.6,-.16],[0,-.2]])D=Math.min(D,Ra.set(Math.cos(vt)*dt,B+ht,Math.sin(vt)*dt).applyQuaternion(A.quaternion).y)}A.position.y=ve.position.y+ve.userData.floor-D},Nd=(A,D)=>{we.quaternion.premultiply(au.setFromAxisAngle(ev,A)).premultiply(au.setFromAxisAngle(lv,D))};function Fd(A){if(jn=0,mn)return;let D=Math.min(40,Mn?A-Mn:16),B=D/1e3;Mn=A;let J=!1;for(let It of[...Oo])It.t+=D,It.t>=0&&It.fn(Math.min(1,It.t/It.ms)),It.t>=It.ms&&(Oo.delete(It),It.done()),J=!0;if(we&&!Bt){let It=nt.spin;if(!je&&Math.abs(It.x)+Math.abs(It.y)>2e-5){Nd(It.x*D,It.y*D);let ee=.9955**D;It.x*=ee,It.y*=ee,J=!0}}else if(!je&&ie!=="smoke"){St.yaw+=Zt.yaw*D,St.pitch+=Zt.pitch*D;let It=.994**D;Zt.yaw*=It,Zt.pitch*=It}St.pitch=Gn(St.pitch,-1.25,1.42);let vt=1-Math.exp(-D/(je?28:95));for(let It in Rt){let ee=St[It]-Rt[It];Math.abs(ee)>4e-4?(Rt[It]+=ee*vt,J=!0):Rt[It]=St[It]}{let It=(Math.abs(Rt.yaw-su.yaw)+Math.abs(Rt.pitch-su.pitch))*16.7/Math.max(D,4);Object.assign(su,{yaw:Rt.yaw,pitch:Rt.pitch}),Zs=It>Zs?Zs+(It-Zs)*.7:Zs+(It-Zs)*(1-Math.exp(-D/150)),Li.value=1/(1+(Zs/.022)**2),Li.value<.995?J=!0:Li.value=1}if(Math.abs(ue-Te)+Math.abs(kt)>.006){J=!0;for(let It=Math.ceil(D/9),ee=B/It;It--;){let te=Te;kt+=(ue?(1-Te)*190-kt*17:-Te*130-kt*9)*ee,Te+=kt*ee,ue&&te<1&&Te>=1&&kt>.8&&Be.lidStop(kt),Te<0&&(Te=0,kt<-.8&&Be.lidShut(-kt),kt*=-.16)}}else Te=ue,kt=0;P.rotation.x=-Te*2.15,ft.color.setScalar(.03+.93*Math.min(1,Te*6)),ut.visible=Z.visible=Te>.002||ue>.5;{let It=we?1:0;Math.abs(It-Er)>.002?(Er+=(It-Er)*(1-Math.exp(-D/240)),J=!0):Er=It}let dt=ru(),ht=Lt.h?1-Math.exp(-D/260):1;for(let It in Lt){let ee=dt[It]-Lt[It];Math.abs(ee)>.002?(Lt[It]+=ee*ht,J=!0):Lt[It]=dt[It]}Math.abs(Wn-Me)>.002?(Me+=(Wn-Me)*(1-Math.exp(-D/320)),J=!0):Me=Wn,ce?.group.visible&&ce.step(D)&&(J=!0),uv(D,B)&&(J=!0);let $t=J||je;Dd++,Ks(!$t||Dd%(ie==="smoke"&&!Bt?3:2)===0),$t&&(jn=requestAnimationFrame(Fd)),n.beat?.(A),Aa+=(D-Aa)*.1,++nu>28&&(No?(Aa>No*.93&&(Id=!0,Oi=Tn,q.scale(1)),No=0,nu=0):!Id&&Aa>20&&Oi>Tn*.75&&(No=Aa,Oi=Math.max(Tn*.74,Oi*.86),nu=0,q.scale(Oi/Tn))),!jn&&Oi<Tn?Ld=setTimeout(()=>{jn||mn||(q.scale(1),Ks(),iu=!0)},160):jn&&iu&&(iu=!1,q.scale(Oi/Tn))}let nn=Fe(),Ca=Fe(),cv=new dn,$s=A=>O.worldToLocal(A);function Ks(A=!0){R.environmentIntensity=.92-Me*.52,ce&&ce.lit(1-Me*.3),d.bright&&(j.envMapIntensity=se.rod.material.envMapIntensity=d.bright[1]*(1-Me*.3)),ot.intensity=232*(1-Me*.72)*(d.set.lamp?.[1]||1),ot.color.setHex(d.set.lamp?.[0]||16774116),q.U.uDim.value=1-Me*.62,q.back.material.uniforms.uDim.value=1-Me*.5,Y.visible=hi<.995,Y.position.set(-15*hi-1.2*Er,hn,-2*hi-9*Er),Y.rotation.y=Rt.yaw,ie==="lighter"&&ce.group.rotation.set(0,Rt.yaw,0);let D=q.U.uFoot.value,B=q.U.uTurn.value,J=(ee,te,re,Nn,qn,cn,ti,ei,_i)=>{D[ee].set(re,Nn,te?qn:0,cn),B[ee].set(Math.cos(ti),Math.sin(ti),ei,_i)},vt=ce?.group;J(0,Y.visible,Y.position.x,Y.position.z,At/2,Xt/2,Rt.yaw,.09,hn),vt&&J(1,vt.visible,vt.position.x,vt.position.z,Ni/2,$i/2,vt.rotation.y,.24,Math.max(0,vt.position.y-ln/2-ui)),J(2,ve.visible,ve.position.x,ve.position.z,ve.userData.r,ve.userData.r,0,ve.userData.r,Math.max(0,ve.position.y-ui)),q.U.uTall.value.set(wt,ce?.open?3.6:ln,1.1);let dt=Math.max(80,Dn.h-fe.t-fe.b),ht=Math.max(Lt.h*Dn.h/dt,Lt.w*Dn.h/Dn.w)/(ie==="smoke"?1:Rt.zoom),$t=ht/(2*Math.tan(b.fov*Math.PI/360)),It=(fe.t-fe.b)/2*ht/Dn.h;nt.cm=ht/Dn.h,b.position.set(Lt.x,Lt.y+It,$t+1),b.lookAt(Lt.x,Lt.y+It,0),b.updateMatrixWorld(),xi.visible&&xi.quaternion.copy(cv.setFromRotationMatrix(O.matrixWorld).invert()).multiply(b.quaternion),qe.shades&&(qe.shades.px=q.res.h/2,qe.shades.behind(se)),q.last.uniforms.uT.value=c(),qe.u.uGlow.value=nt.lit?se.S.heat:nt.flame*.5,q.U.uFire.value.set(Mt.position.x,Mt.position.y-ui,Mt.position.z,nt.flame*5),q.U.uEmber.value.set(k.position.x,k.position.y-ui,k.position.z,nt.lit?se.S.heat*.5:0),q.render(b,Rt.pitch,ui,{mirror:A,hide:[Wt,...qe.shades?[qe.shades.ink,...qe.shades.fires]:[],qe.line,qe.cloud,yi.o,Sr.o,...se.fluff],fog:qe.cloud,ink:qe.shades?.ink})}let Od=0,Bd=()=>Od||Math.max(0,e.getBoundingClientRect().bottom-i.getBoundingClientRect().top)+6,zd=A=>{Od=A;let D=fe.b,B=Bd();be(t?1:460,J=>{fe.b=D+(B-D)*Ln(J)})},kd=()=>{let A=e.clientWidth,D=e.clientHeight;if(!A||!D||mn)return;Dn={w:A,h:D};let B=e.getBoundingClientRect();fe.t=Math.max(0,n.top.getBoundingClientRect().bottom-B.top),fe.b=Bd();let J=q.size(A,D,Tn);b.aspect=A/D,b.updateProjectionMatrix(),J&&y.classList.contains("on")&&Ks(),Xe()},Hd=new ResizeObserver(kd);Hd.observe(e),Hd.observe(i);let Un=()=>Math.random()-.5,Bo=(A,D,B=.5,J=.22)=>{for(let vt=0;vt<D;vt++)qe.puff(A.x+Un()*.2,A.y+Un()*.1,A.z+Un()*.2,Un()*.8,1.1+Math.random()*.9,0,B*(.7+Math.random()*.6),B*3.2,1.6+Math.random()*1.1,J)},ou=(A,D,B,J)=>{(!nt[A]||nt[A].dead)&&(nt[A]?.stop(),nt[A]=bd(D)),nt[A].set(B,J)},Pa=(...A)=>{for(let D of A)nt[D]?.stop(),nt[D]=null};function uv(A,D){let B=!1,J=c();if(nt.flameGo&&ou("flameS","flame",nt.flame),nt.flame+=(nt.flameGo-nt.flame)*(1-Math.exp(-A/(nt.flameGo?90:45))),nt.flameGo||nt.flame>.01){B=!0,xi.visible=!0,$s(ce.wick(nn)),xi.position.copy(nn),xi.position.y-=.42;let dt=xi.material.uniforms;dt.uT.value=J,dt.uOn.value=nt.flame*(ce.open?1:Gn((ce.gap-.1)/.3,0,1)),Mt.position.set(nn.x,nn.y+1.5,nn.z+.12),Mt.intensity=nt.flame*(15+2.6*Math.sin(J*13)+1.9*Math.sin(J*29))}else xi.visible=!1,Mt.intensity=0;Sr.step(A)&&(B=!0),yi.step(A)&&(B=!0);let vt=se.S;if(se.group.visible){let dt=nt.lit&&nt.hold&&nt.breath<1&&!nt.out&&!nt.wait;if(nt.lit){B=!0,vt.heat+=((dt?1.15:.2+.05*Math.sin(J*1.7))-vt.heat)*(1-Math.exp(-A/(dt?330:700)));let ht=(.0075+.115*Math.max(0,vt.heat-.25))*D;vt.burnt+=ht,vt.ash+=ht*.96,vt.ash>2.5&&Vd(!1),dt?(nt.breath+=D/3.6,ou("inS","in",.45+.55*nt.breath,.25+.75*nt.breath)):nt.inS&&Pa("inS"),!dt&&nt.breath>.04&&!nt.out&&!nt.wait&&(nt.wait=.45),vt.burnt>=Nc&&!Bt&&Da(!0)}if(nt.d+=((dt?1:0)-nt.d)*(1-Math.exp(-A/(dt?380:520))),nt.lit&&!Bt){let ht=se.group;ht.position.lerpVectors(Ta.p,jg.p,nt.d),ht.position.y+=Math.sin(J*.9)*.05,ht.position.x+=Math.sin(J*.53)*.04,ht.quaternion.slerpQuaternions(Ta.q,jg.q,nt.d);let $t=1-Math.exp(-A/(je?70:380)),It=nt.off.x;nt.off.lerp(nt.offGo,$t),ht.position.add(nt.off),nt.tilt+=(Gn((nt.off.x-It)/Math.max(D,.004)*-.028,-.5,.5)-nt.tilt)*(1-Math.exp(-A/140)),ht.quaternion.premultiply(au.setFromAxisAngle(Sv,nt.tilt)),Ar(ht)}if(se.update(J),se.group.updateMatrixWorld(!0),$s(se.coal(Ca)),k.position.set(Ca.x,Ca.y+.2,Ca.z+.6),k.intensity=nt.lit||vt.crush?vt.heat*3.4:0,ve.userData.dust){let ht=ve.userData.dust,$t=nt.dust||0;ht.opacity+=($t-ht.opacity)*Math.min(1,D*4)}nt.shown&&($s(se.end(nn)),nn.lerp(Ca,.55),qe.trail(J,nn,nt.lit?(1-nt.d*.7)*(.86+.14*Math.sin(J*2.3)):nt.last))}else k.intensity=0;if(nt.wait&&(B=!0,nt.wait-=D,nt.wait<=0&&(nt.wait=0,nt.out=nt.len=.7+nt.breath*2.1,nt.load=nt.breath,nt.mouth=Math.random()-.5,se.S.popped&&qe.shades?.call(Math.min(1,nt.load),{x:.55+nt.mouth*.5,y:-3.5,z:5.5}))),nt.out){B=!0,nt.out=Math.max(0,nt.out-D);let dt=nt.out/nt.len,ht=.25+.75*Math.sin(Math.min(1,dt*1.15)*Math.PI)**.6;for(ou("outS","out",ht*(.45+.55*nt.load),ht),nt.spit+=D*(6+5*nt.load);nt.spit>1;)nt.spit--,qe.puff(.55+nt.mouth*.5+Un()*.25,-3.1+Un()*.2,5.4+Un()*.5,(-.5+nt.mouth*1.6+Un()*3.2)*ht,(5.2+Math.random()*3.4)*ht,(-5-Math.random()*3)*ht,1.5,5.6+Math.random()*3.6,4+Math.random()*2.2,(.24+.24*nt.load)*ht*(d.light||1));nt.out||(nt.breath=0,Pa("outS"))}qe.step(A,J)&&(B=!0);for(let dt of Ki)if(dt.visible&&!dt.down){B=!0,dt.v.y-=26*D,dt.position.addScaledVector(dt.v,D),dt.rotation.x+=D*5,dt.rotation.z+=D*3;let ht=ve.userData.at?.(dt.position.x-ci.x,dt.position.z-ci.z)??ve.userData.floor;dt.position.y<ui+ht+dt.scale.x*.5&&dt.v.y<0&&(dt.down=!0,nt.fell&&(nt.fell=!1,Be.ash()),dt.v.set(0,0,0),dt.position.y=ui+ht+dt.scale.x*.5,dt.rotation.x-=D*5,dt.rotation.z-=D*3)}return B}function hv(A,D){nt.fell=!1,nt.dust=Math.min(1,(nt.dust||0)+.3+D*.2);for(let B of Ki){let J=Math.random()*6.283,vt=.22+Math.random()*.75,dt=.15+Math.random()*.06;B.visible=!0,B.down=!1,B.rotation.set(Un()*6,Un()*6,Un()*6),B.scale.setScalar((B.big?Gn(.07+D*.07,.07,.19):.034+Math.min(D,1)*.02)*(.6+Math.random()*.6)),B.position.set(A.x+Math.cos(J)*.16,A.y+.06,A.z+Math.sin(J)*.16),B.v.set(Math.cos(J)*vt/dt,13*dt,Math.sin(J)*vt/dt)}}function Vd(A){let D=se.S,B=D.ash;if(!(B<.06)){nt.fell=!A,nt.dust=Math.min(1,(nt.dust||0)+.28+B*.2),$s(se.end(nn));for(let[J,vt]of Ki.entries()){vt.visible=!0,vt.down=!1,vt.rotation.set(Un()*6,Un()*6,Un()*6),vt.scale.setScalar((vt.big?Gn(.08+B*.08,.08,.24):.034+Math.min(B,1)*.02)*(.65+Math.random()*.6)),$s(se.coal(vt.position)).lerp(nn,J/Ki.length);let dt=Math.sqrt(2*Math.max(1,vt.position.y-ui)/26);vt.v.set((ci.x+(Math.random()-.5)*1.6-vt.position.x)/dt,A?1.2:0,(ci.z+(Math.random()-.5)*1.4-vt.position.z)/dt)}D.ash=.04}}let Qn=()=>{h[d.id]={cfg:Object.fromEntries([...Object.keys(d.LOOK),"code","lot","best"].map(A=>[A,x[A]])),stage:de,gone:Je.filter(A=>A.gone).length},n.save({theme:d.id,packs:h})};function zo(A){de=A,Jt.visible=Qt.visible=Ce.visible=A<1,Nt.visible=A<3,ue=Te=A>=2&&Fo?1:0,kt=0,Ce.geometry.setDrawRange(0,1/0),hn=0;for(let D of[Jt,Qt,Nt])D.position.set(0,0,0),D.rotation.set(0,0,0),D.scale.set(1,1,1),D.material.uniforms?(D.material.uniforms.uCr.value=0,D.material.uniforms.uFade.value=1):D.material.opacity=1;ze(),Xe()}async function fv(){Bt=!0,ze(),Be.tape();let A=(Tt?.h||.13)/2,D=Tt?.y??yt,B=po(-.02,.09,!0),J=Ce.geometry.index.count,vt=H.geometry.attributes.position,dt=B[B.length-1].u,ht=B[0].u,$t=St.yaw;H.visible=!0,await be(1150,te=>{let re=Ln(te),Nn=ht+(dt-ht)*re,qn=B.findIndex(ei=>ei.u>=Nn);qn<1&&(qn=1);let cn=B[qn];St.yaw=$t+Math.sin(te*Math.PI)*.7,Ce.geometry.setDrawRange(Math.floor(J/6*re)*6,1/0);let ti=.4+2*Math.min(1,te*2);for(let ei=0;ei<=24;ei++){let _i=ei/24*ti,Cr=_i*.55,Ae=cn.x+cn.nx*_i*.9+cn.nz*Math.sin(Cr)*.45,un=cn.z+cn.nz*_i*.9-cn.nx*Math.sin(Cr)*.45,An=D+Math.sin(_i*1.6+te*9)*.09*_i;for(let Mi of[0,1])vt.setXYZ(ei+Mi*25,Ae,An+(Mi?-A:A),un)}vt.needsUpdate=!0,Tt?.dye(Nn,ti),H.geometry.computeVertexNormals()}),H.visible=Ce.visible=!1,Be.film();let It=Jt.material.uniforms,ee=Qt.material.uniforms;await Promise.all([be(520,te=>{hn=Ln(te)*2.4}),be(1e3,te=>{let re=Ea(te);Jt.position.set(re*1.4,re*3.6-te*te*1.2,re*1.5),Jt.rotation.z=-re*.5,It.uCr.value=Math.min(1,te*1.5),It.uFade.value=1-Gn((te-.55)/.45,0,1)}),be(1150,te=>{let re=te*te*(3-2*te);Qt.position.set(re*.5,-Math.min(re*5,2.4),re*3.4),Qt.rotation.x=re*.5,Qt.scale.y=1-re*.45,ee.uCr.value=Math.min(1,te*1.25),ee.uFade.value=1-Gn((te-.6)/.4,0,1)},null,320),be(1,()=>{},()=>Be.film(),320)]),Jt.visible=Qt.visible=!1,de=1,be(420,te=>{hn=2.4*(1-Ln(te))},()=>{hn=0,Be.put()}),Bt=!1,ze(),Qn()}let Gd=A=>{ue=A?1:0,kt=A?2.2:-2.2,A&&Be.lidLift()};async function Wd(A){A&&!Fo&&(Bt=!0,ze(),await _t(),Bt=!1),Gd(A),A&&(de=Math.max(2,de),St.pitch=Gn(St.pitch,.42,.7),St.yaw=Math.round(St.yaw/(2*Math.PI))*2*Math.PI-.42,Zt.yaw=Zt.pitch=0),ze(),Qn(),Xe()}async function dv(){Bt=!0,ze(),Be.foil(),await be(640,A=>{let D=Ea(A);Nt.rotation.set(D*1.25,0,-D*.25),Nt.position.set(D*.8,D*.9+Math.sin(D*2.2)*1.5,D*3.2),Nt.material.opacity=1-Math.max(0,A-.45)/.55}),Nt.visible=!1,de=3,Bt=!1,ze(),Qn()}let lu={p:Fe(.1,.25,6),q:new dn().setFromEuler(new kn(.12,Math.PI/2,-.56,"ZXY"))},pv=()=>K.getWorldQuaternion(new dn),mv=(A,D)=>{let B=A.home.clone();return B.y+=D,K.localToWorld(B)};async function cu(A){Bt=!0,ze(),A.geometry=d.capsule?_n:Ye,d.capsule&&(A.material=[Pe,ct,Ct],on.uC.value=A.popped?1:0,on.uS.value=on.uH.value=0),Be.slide(),await be(420,vt=>{A.position.y=A.home.y+Ln(vt)*8.5}),Wt.attach(A);let D=A.position.clone(),B=A.quaternion.clone(),J=D.clone().lerp(lu.p,.5);J.y+=1.4,J.z+=1.5,await be(480,vt=>{let dt=Ln(vt),ht=1-dt;A.position.set(0,0,0).addScaledVector(D,ht*ht).addScaledVector(J,2*ht*dt).addScaledVector(lu.p,dt*dt),A.quaternion.slerpQuaternions(B,lu.q,dt)}),we=A,nt.spin.x=.0016,nt.spin.y=0,St.zoom=1,A.gone=!0,Ji(.4),Bt=!1,ze(),Qn(),d.capsule&&!A.popped&&be(2600,vt=>{on.uH.value=we===A&&!A.popped?.55*Math.max(0,-Math.cos(vt*Math.PI*4))**2*(1-vt*.3):0},()=>{on.uH.value=0},350)}async function qd(){let A=we;we=null,Bt=!0,St.zoom=1,Ji(0),ze(),await be(200,()=>{});let D=A.position.clone(),B=A.quaternion.clone();await be(460,J=>{let vt=Ln(J);A.position.lerpVectors(D,mv(A,8.5),vt),A.quaternion.slerpQuaternions(B,pv().multiply(A.homeQ),vt)}),ut.attach(A),A.quaternion.copy(A.homeQ),Be.slideIn(),await be(300,J=>{A.position.copy(A.home),A.position.y+=(1-Ln(J))*8.5}),A.position.copy(A.home),A.geometry=Ys,A.material=br,A.gone=!1,Bt=!1,ze(),Qn()}function ko(){we=null;for(let A of Je)ut.attach(A),A.position.copy(A.home),A.quaternion.copy(A.homeQ),A.geometry=Ys,A.material=br,A.popped=!1,A.visible=!0,A.gone=!1;Object.assign(x,$g()),St.pitch=.13,St.yaw=-.42,St.zoom=1,Ji(0),V(),zo(0),Qn()}let gv=A=>{if(!d.capsule||Bt)return!1;let D=ie==="smoke"?se.rod:we;if(!D||(ie==="smoke"?se.S:we).popped)return!1;let B=fu(A,[D]);if(!B)return!1;let J=He/2-D.worldToLocal(B.point.clone()).y;return J>d.capsule.at-1.05&&J<d.capsule.at+.95},Js=0,vv=()=>{let A=++Js;be(150,D=>{A===Js&&(on.uS.value=.62*Ea(D))})},Xd=()=>{let A=++Js,D=on.uS.value;be(220,B=>{A===Js&&(on.uS.value=D*(1-Ln(B)))})};function uu(){let A=ie==="smoke"?se.S:we;if(!A||A.popped)return;A.popped=!0,on.uH.value=0,Be.bead?.(),navigator.vibrate?.(14);let D=++Js;be(560,B=>{D===Js&&(on.uS.value=B<.14?.62+.38*(B/.14):Math.exp(-(B-.14)*7)*Math.cos((B-.14)*26))},()=>{D===Js&&(on.uS.value=0)}),be(1500,B=>{on.uC.value=1-(1-B)**2.2},()=>{on.uC.value=1},70),Xe()}let Ji=A=>{Wn=A};function xv(A=1){Be.flint();let D=ce.wheel.rotation.z;be(130,B=>{ce.wheel.rotation.z=D+B*1.9}),ce.group.updateMatrixWorld(!0),Sr.burst($s(ce.spark(nn)),24,A),Bo(nn,1,.3,.16)}let Yd=async()=>{xv(),await Tr(150),!(mn||!ce.open)&&(Be.whoomp(),nt.flameGo=1,Xe())},Zd=()=>{nt.flameGo=0,Pa("flameS")},Rr=A=>{ce.set(A?1:0),A&&Be.zipLift(),ze(),Xe()},$d=(A,D,B,J=0,vt=0)=>be(B,dt=>{let ht=Ea(dt);ce.group.position.lerpVectors(A,D,ht),ce.group.rotation.set(.05,-.12,J+(vt-J)*ht)});async function Kd(A){if(Bt)return;Bt=!0,ze(),await _t(),A?(we&&(Bt=!1,await qd(),Bt=!0),ie="lighter",ce.group.visible=!0,ce.snap(0),Be.zipGlide(),St.yaw=Rt.yaw=-.42,St.pitch=Rt.pitch=.12,St.zoom=1,Zt.yaw=Zt.pitch=0,Ji(.55)):(ce.open&&(Rr(!1),await Tr(260)),Be.packGlide(),St.yaw=-.42,St.pitch=.13,Ji(0)),ze();let D=hi;await be(620,B=>{let J=Ln(B);hi=A?D+(1-D)*J:1-J,ce.group.position.set(A?13*(1-J):13*J,ui+ln/2,0)}),A||(ce.group.visible=!1,ie="pack",ue&&(St.pitch=.42)),Bt=!1,ze()}let Jd=()=>d.emblem==="star"?"china":d.emblem==="shell"?"brass":"glass";async function yv(){Bt=!0,ie="smoke",ze("light"),Ji(.7);let A=we;we=null,A.visible=!1;let D=se.group;D.visible=!0,A.updateWorldMatrix(!0,!1),O.matrixWorld.clone().invert().multiply(A.matrixWorld).decompose(D.position,D.quaternion,nn),St.pitch=OE,Zt.yaw=Zt.pitch=0;for(let dt of Ki)dt.visible=!1;Object.assign(se.S,{burnt:0,ash:0,lit:!1,heat:0,crush:0,bend:0,short:0,popped:!!A.popped}),on.uS.value=on.uH.value=0,nt.dust=nt.last=0,Object.assign(nt,{lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,shown:!1,tilt:0}),nt.off.set(0,0,0),nt.offGo.set(0,0,0),St.zoom=1,qe.clear();let B=D.position.clone(),J=D.quaternion.clone(),vt=Fe(-1.02,-.2,-1.5);if(be(620,dt=>{hi=Ln(dt)}),be(760,dt=>{let ht=Ln(dt);D.position.lerpVectors(B,Jg.p,ht),D.quaternion.slerpQuaternions(J,Jg.q,ht)}),ce.group.visible=!0,ce.snap(0),ce.group.position.set(9,-1.5,0),await $d(Fe(9,-1.5,0),vt,820,-.35,0),!mn&&(Rr(!0),await Tr(430),!mn))return _v()}async function _v(){if(Bt=!0,ze("light"),await Yd(),await Tr(420),mn)return;let A=se.S,D=xi.material.uniforms;Be.catchFire(),A.lit=!0;let B=bd("in");await be(1700,$t=>{B.set(.25+.65*Math.sin($t*Math.PI)**.7,.2+.5*Math.sin($t*Math.PI)),A.heat=.35+.95*Math.sin(Math.min(1,$t*1.3)*Math.PI*.5)*(.85+.15*Math.sin($t*19)),A.burnt=.26*Ea($t),A.ash=A.burnt*.7,D.uLean.value=-.1+.32*Math.sin($t*Math.PI),Math.random()<.16&&($s(se.end(nn)),Bo(nn,1,.34,.2))}),B.stop(),D.uLean.value=0,nt.shown=!0,Ji(1);let J=se.group;if(Rr(!1),await Tr(200),mn)return;ve.visible=!0,Be.dish(Jd());let vt=ce.group.position.clone();$d(vt,Fe(10,-2,1),700,0,-.4).then(()=>ce.group.visible=!1),be(900,$t=>{ve.position.lerpVectors(Fe(ci.x-11,ci.y,ci.z),ci,Ea($t))});let dt=J.position.clone(),ht=J.quaternion.clone();await be(900,$t=>{let It=Ln($t);J.position.lerpVectors(dt,Ta.p,It),J.quaternion.slerpQuaternions(ht,Ta.q,It),Ar(J)}),nt.lit=!0,nt.breath=.55,Bt=!1,ze()}async function Mv(){if(Bt)return;Bt=!0,nt.hold=!1,nt.offGo.set(0,0,0),nt.off.set(0,0,0);let A=se.group,D=A.position.clone(),B=A.quaternion.clone(),J=Fe(0,0,1),vt=new dn,dt=Lo(Fe(ci.x+.15,ci.y+2.15,ci.z+.1),Fe(-.62,-.42,-.42),1.2),ht=Fe(0,1,0).applyQuaternion(dt.q).multiplyScalar(-(se.S.burnt-se.S.ash));dt.p.add(ht),await be(260,ee=>{let te=Ln(ee);A.position.lerpVectors(D,dt.p,te),A.quaternion.slerpQuaternions(B,dt.q,te),Ar(A)});let $t=!1;Be.tap(),await be(330,ee=>{let te=Math.sin(ee*Math.PI*4)*(1-ee)*.075;A.quaternion.copy(dt.q).premultiply(vt.setFromAxisAngle(J,te)),Ar(A),ee>.2&&!$t&&($t=!0,Vd(!0))});let It=A.position.clone();await be(300,ee=>{let te=Ln(ee);A.position.lerpVectors(It,Ta.p,te),A.quaternion.slerpQuaternions(dt.q,Ta.q,te),Ar(A)}),Bt=!1,ze()}let Bi=new oe(new rn(1.5,1.1).rotateX(-Math.PI/2),new oi({map:xn(BE(),{up:!1}),transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Bi.renderOrder=3,Bi.visible=!1,O.add(Bi);let bn=Math.PI/180,bv=Fe(),Ia=Fe(),La=(A,D,B,J,vt,dt=0)=>{let ht=se.group,$t=se.S,It=ve.position.y+ve.userData.floor;ht.quaternion.copy(Lo(Ia.set(0,0,0),bv.set(-Math.cos(A)*Math.cos(D),-Math.sin(A),-Math.cos(A)*Math.sin(D)),B).q),se.settle(0),se.tipOf(Ia).applyQuaternion(ht.quaternion);let ee=Math.min(Math.PI/2,A+$t.bend);ht.position.set(J-Ia.x,It+Ge*Math.max(Math.cos(ee),.12)*(1-.7*$t.crush)+.03+dt-Ia.y,vt-Ia.z),se.settle(It)},wv=(A,D)=>{let B=[],J=Fe(),vt=new dn,dt=se.group,ht=-He/2+se.S.burnt+.9;ve.traverse(ee=>{if(!ee.isMesh||ee.geometry.type==="CircleGeometry")return;let te=ee.geometry.attributes.position;for(let re=0;re<te.count;re++)te.getY(re)>.4&&te.getX(re)>.3&&te.getZ(re)>-.4&&B.push(te.getX(re)+ve.position.x,te.getY(re)+ve.position.y,te.getZ(re)+ve.position.z)});let $t=(ee,te)=>{La(ee,te,0,A,D),vt.copy(dt.quaternion).invert();for(let re=0;re<B.length;re+=3)if(J.set(B[re]-dt.position.x,B[re+1]-dt.position.y,B[re+2]-dt.position.z).applyQuaternion(vt),J.y>ht&&J.y<He/2&&J.x*J.x+J.z*J.z<Ge*Ge)return!0;return!1},It=[80*bn,18*bn];for(let ee=10;ee<=26;ee+=4){let te=8*bn,re=80*bn;if(!$t(It[0]-.5*bn,ee*bn)){re=It[0];for(let Nn=0;Nn<9;Nn++){let qn=(te+re)/2;$t(qn,ee*bn)?te=qn:re=qn}It=[re,ee*bn]}}return{el:It[0]+.8*bn,az:It[1]}};async function Da(A){Bt=!0,nt.hold=!1,nt.breath=0,ze("stub");let D=se.group,B=se.S,J=D.position.clone(),vt=D.quaternion.clone(),dt=ci.x-.42,ht=ci.z-.22,$t=ve.position.y+ve.userData.floor,It=B.burnt,ee=B.ash,te=Math.max(B.heat,.3),re=37*bn,Nn=1.2,qn={burnt:It,ash:ee,crush:0,bend:0,short:0};Object.assign(B,{burnt:It+.12,ash:.03,crush:1,bend:.62,short:.26});let cn=wv(dt,ht),ti=Math.max(43*bn,cn.el+11*bn);Object.assign(B,qn),La(60*bn,re,Nn,dt,ht,1.5);let ei=D.position.clone(),_i=D.quaternion.clone();D.position.copy(J),D.quaternion.copy(vt),await be(540,Ee=>{let Rn=Ln(Ee);D.position.lerpVectors(J,ei,Rn),D.quaternion.slerpQuaternions(vt,_i,Rn),Ar(D)});let Cr=D.position.y-ei.y,Ae=!1,un=()=>{Ae=!0,Be.stub(Jd()),nn.set(dt,$t+.1,ht),ee>.06&&hv(nn,ee),yi.spill(nn,7,$t),Bo(nn,3,.34,.26),Bi.position.set(dt+.04,$t+.012,ht+.02),Bi.rotation.y=-re,Bi.visible=!0,nt.lit=!1,Pa("inS")};await be(190,Ee=>{let Rn=Ee*Ee,Fn=Gn((Ee-.62)/.38,0,1);B.ash=ee+(.03-ee)*Fn,B.crush=.35*Fn,B.bend=.16*Fn,B.short=.07*Fn,B.heat=te+(.95-te)*Fn,La((60-4*Fn)*bn,re,Nn,dt,ht,(1.5+Cr)*(1-Rn)),Ee>.7&&!Ae&&un()}),Ae||un();let An=0;await be(1050,Ee=>{let Rn=Math.sin(Ee*Math.PI*5)*(1-.45*Ee),Fn=Math.abs(Math.cos(Ee*Math.PI*5)),ni=1-(1-Ee)**1.8,Dv=.035*(1-Fn)*(1-Ee);B.crush=.35+.65*ni,B.bend=.16+.54*ni+.07*Rn,B.short=.07+.19*ni+.03*Fn*(1-Ee),B.burnt=It+.12*ni,B.heat=.95*(1-Ee)**2.4*(.75+.25*Fn),nt.last=.62*(1-Ee)+.16,La(56*bn+(ti-56*bn)*ni+3.2*bn*(1-Fn)*(1-Ee),re+(cn.az-re)*ni*.6+8.5*bn*Rn,Nn+.62*Rn,dt+.1*Rn*Math.sin(re)+.07*ni,ht-.1*Rn*Math.cos(re)+.05*ni,Dv),Bi.material.opacity=.75*ni;let cp=Math.floor(Ee*5+.5);cp>An&&(An=cp,nn.set(dt+Un()*.2,$t+.08,ht+Un()*.2),yi.spill(nn,3,$t),Bo(nn,1,.26,.2*(1-Ee)+.05))}),B.heat=0;let Mi=re+(cn.az-re)*.6,Pv=dt+.07,Iv=ht+.05,Pr=ti,Ua=.9,op=Mi,lp=Nn,ZE=c();if(await be(760,Ee=>{let Rn=Math.min(.03,Math.max(.001,Ee*760/1e3-(Da.t||0)));Da.t=Ee*760/1e3;for(let ni=0;ni<3;ni++)Ua-=Math.cos(Pr)*15*Rn/3,Pr+=Ua*Rn/3,Pr<cn.el&&(Pr=cn.el,Ua=Math.abs(Ua)>.35?-Ua*.26:0);let Fn=Gn((ti-Pr)/Math.max(.01,ti-cn.el),0,1);op=Mi+(cn.az-Mi)*Fn,lp=Nn+.22*Fn,B.bend=.7-.08*Math.min(1,Ee*3),B.short=.26,nt.last=.16+.26*Math.sin(Math.min(1,Ee*1.4)*Math.PI*.5),La(Ee<1?Pr:cn.el,Ee<1?op:cn.az,lp,Pv,Iv)}),Da.t=0,await be(A?1900:1500,Ee=>{nt.last=.42*(1-Ee)**1.5}),nt.last=0,mn)return;Ji(0),Be.packGlide();let Lv=[ve,D,Bi,...Ki.filter(Ee=>Ee.visible)].map(Ee=>[Ee,Ee.position.x]);await be(620,Ee=>{let Rn=Ln(Ee);hi=1-Rn;for(let[Fn,ni]of Lv)Fn.position.x=ni-11*Rn;yi.dx=11*Rn,yi.step(0,1),se.settle($t)}),D.visible=ve.visible=Bi.visible=!1,Bi.material.opacity=0,yi.clear();for(let Ee of Ki)Ee.visible=!1;nt.shown=!1,qe.clear(),ie="pack",St.pitch=.42,Bt=!1,ze(),Qn()}let{backB:jd,goB:Qd}=n,hu=!1,Ho=A=>{A&&(Bt||!nt.lit)||(nt.hold=A,Xe())};function tp(){if(Bt||ue>.5&&Te<.8)return;if(de===0)return fv();if(de===1||ue<.5)return Wd(!0);if(de===2)return dv();let A=Je.find(D=>!D.gone);A?cu(A):ko()}async function ep(){if(nt.flameGo)return Rr(!1);hu||(hu=!0,ce.open||(Rr(!0),await Tr(260)),ce.open&&!mn&&await Yd(),hu=!1,ze())}for(let A of[jd,Qd])A.addEventListener("click",()=>!Bt&&A.go?.());let np=(A,D)=>{A.go=D?.[2],A.disabled=!D,A.classList.toggle("off",!D),D&&Go(A,D[0],D[1])};function ze(A){let D,B;ie==="lighter"?(D=["back","\u8FD4\u56DE",()=>Kd(!1)],B=["lighter",nt.flameGo?"\u7184\u706B":"\u6253\u706B",ep]):ie==="smoke"?nt.lit&&A!=="stub"&&(D=["off","\u706D\u70DF",()=>Da()],B=["ash","\u5F39\u7070",Mv]):we&&(D=["back","\u653E\u56DE",qd],B=["lighter","\u70B9\u70DF",yv]),np(jd,D),np(Qd,B);let J=ie==="pack"&&!we;n.top.classList.toggle("off",!J);for(let vt of[n.packB,a,o])vt.disabled=!J||Bt}a.onclick=()=>Kd(!0);let Sv=Fe(0,0,1),ip=new jl,zi=new Map,Se=null,ki=null,sp=(A,D,B=0)=>{let J=y.getBoundingClientRect(),vt=D.localToWorld(Fe(0,B,0)).project(b);return[A.clientX-J.left-(vt.x+1)/2*J.width,A.clientY-J.top-(1-vt.y)/2*J.height]},fu=(A,D)=>{let B=y.getBoundingClientRect();return ip.setFromCamera(new at((A.clientX-B.left)/B.width*2-1,1-(A.clientY-B.top)/B.height*2),b),ip.intersectObjects(D,!1)[0]},du=(A,D=0)=>({id:A.id,lx:A.x,ly:A.y,x:A.x,y:A.y,t:performance.now(),moved:D}),pu=A=>(Zt.yaw=Zt.pitch=nt.spin.x=nt.spin.y=0,A),rp=()=>{zi.clear(),ki=null,Se&&(clearTimeout(Se.timer),Se.nip&&Xd(),ie==="smoke"&&(nt.offGo.set(0,0,0),Ho(!1))),Se=null,je=!1};y.addEventListener("pointerdown",A=>{try{y.setPointerCapture(A.pointerId)}catch{}if(A.isPrimary&&rp(),zi.size>1||ie==="smoke"&&Se)return;let D={id:A.pointerId,x:A.clientX,y:A.clientY,x0:A.clientX,y0:A.clientY,far:0,edge:A.clientX<22||A.clientX>innerWidth-22};if(zi.set(D.id,D),zi.size===2){for(let B of zi.values())B.x0=B.x,B.y0=B.y,B.far=0;Se=null,pu(),ki={on:!1};return}if(Se=pu(du(D)),je=!0,gv(A)){let B=Se;B.nip=!0,vv(),B.timer=setTimeout(()=>{Se===B&&B.nip&&(B.nip=!1,B.done=!0,uu())},190)}else if(ie==="smoke"){let B=Se;B.o=nt.off.clone(),B.timer=setTimeout(()=>{Se===B&&B.moved<10&&Ho(!0)},170)}Xe()}),y.addEventListener("pointermove",A=>{let D=zi.get(A.pointerId);if(!D)return;if(D.x=A.clientX,D.y=A.clientY,D.far=Math.max(D.far,Math.hypot(D.x-D.x0,D.y-D.y0)),ki){let[ht,$t]=[...zi.values()],It=ht===D?$t:ht,ee=Math.hypot(ht.x-$t.x,ht.y-$t.y);if(!ki.on){ht.far>3&&$t.far>3&&!ht.edge&&!$t.edge?Object.assign(ki,{on:!0,d:ee,zoom:St.zoom}):D.far>12&&!D.edge&&(zi.delete(It.id),ki=null,Se=du(D,99),je=!0);return}return St.zoom=Gn(ki.zoom*ee/ki.d,.7,we?5:4),Xe()}if(!Se||Se.id!==D.id)return;let B=A.clientX-Se.lx,J=A.clientY-Se.ly,vt=performance.now(),dt=Math.max(8,vt-(Se.pt||Se.t));if(Se.moved+=Math.abs(B)+Math.abs(J),Se.lx=A.clientX,Se.ly=A.clientY,Se.pt=vt,Se.nip&&Se.moved>14&&(Se.nip=!1,clearTimeout(Se.timer),Xd()),ie==="smoke"){if(nt.hold||Se.moved<10||Bt)return;nt.offGo.set(Gn(Se.o.x+(A.clientX-Se.x)*nt.cm,-3.2,4.2),Gn(Se.o.y-(A.clientY-Se.y)*nt.cm,-2.2,6.5),0);return}if(we){if(Bt)return;let ht=.0115/Math.sqrt(Rt.zoom);Nd(B*ht,J*ht),nt.spin.x=nt.spin.x*.6+B*ht/dt*.4,nt.spin.y=nt.spin.y*.6+J*ht/dt*.4;return}St.yaw+=B*.0095,St.pitch+=J*.0075,Zt.yaw=Zt.yaw*.6+B*.0095/dt*.4,Zt.pitch=Zt.pitch*.6+J*.0075/dt*.4});let ap=A=>{if(zi.delete(A.pointerId),ki){ki=null;let B=[...zi.values()][0];B?(Se=du(B,99),je=!0):je=!1;return}if(!Se||Se.id!==A.pointerId)return;let D=Se;if(Se=null,je=!1,D.nip&&(clearTimeout(D.timer),D.done=!0,uu()),D.done)return nt.offGo.set(0,0,0),Xe();if(ie==="smoke")return clearTimeout(D.timer),nt.offGo.set(0,0,0),Ho(!1);performance.now()-(D.pt||0)>80&&pu(),D.moved<8&&performance.now()-D.t<500&&A.type==="pointerup"&&Ev(A),Xe()};y.addEventListener("pointerup",ap),y.addEventListener("pointercancel",ap),y.addEventListener("wheel",A=>{A.preventDefault(),St.zoom=Gn(St.zoom*Math.exp(-A.deltaY*.0012),.7,we?5:4),Xe()},{passive:!1});function Ev(A){if(Bt||we)return;if(ie==="lighter")return ce.open&&!nt.flameGo&&Math.hypot(...sp(A,ce.wheel))<30?ep():fu(A,ce.parts)&&Rr(!ce.open);let D=fu(A,[Vt,rt,...ut.visible?Je.filter(J=>!J.gone):[]]);if(de<3||ue<.5)return D&&tp();if(Je.includes(D?.object))return cu(D.object);let B=Je.filter(J=>!J.gone).map(J=>[J,Math.hypot(...sp(A,J,He/2))]).sort((J,vt)=>J[1]-vt[1])[0];if(B?.[1]<24)return cu(B[0]);D&&(B?Wd(!1):ko())}function Tv(){let A=(Ae,un)=>An=>{x[Ae]=An,un?.(),tt(),Qn()},D=Ae=>{St.yaw=Ae-.2,St.pitch=0,Zt.yaw=Zt.pitch=0,Xe()},B=Ae=>()=>x[Ae],J=mu("\u8986\u819C\u5F3A\u5EA6",1,x.amt,Ae=>{x.amt=Ae,Pt.uAmt.value=Ae*1.5,Xe(),Qn()}),vt=()=>{let Ae=x.film==="matte"||x.film==="gloss";J.classList.contains("none")!==Ae&&(J.classList.toggle("none",Ae),setTimeout(()=>dt?.(),260))},dt=null;vt();let ht=hp(_o,B("film"),Ae=>{x.film=Ae,vt(),Pt.uFilm.value=_o.findIndex(An=>An[0]===Ae);let un=St.yaw;t||be(900,An=>{St.yaw=un+Math.sin(An*Math.PI*2)*.3*(1-An)},()=>{St.yaw=un}),Xe(),Qn()});ht.classList.add("grid");let $t=["silver","\u94F6","#cdd3db"],It=["gold","\u91D1","#d9ad50"],ee=[["warnF","\u6B63\u9762","nf",0],["warnB","\u80CC\u9762","nb",Math.PI]],te=We("div","words"),re=ji("mini","swap","\u6362\u4E00\u53E5",()=>{let Ae=Math.cos(St.yaw+.2)<0,un=ee.find((An,Mi)=>x[An[0]]&&Mi===+Ae)||ee.find(An=>x[An[0]]);un&&(x[un[2]]=(x[un[2]]+1)%5,V(),D(un[3]),Qn())}),Nn=()=>{ee.forEach(([Ae],un)=>{te.children[un].classList.toggle("on",x[Ae]),te.children[un].setAttribute("aria-pressed",String(x[Ae]))}),re.disabled=!x.warnF&&!x.warnB};for(let[Ae,un,,An]of ee){let Mi=We("button",null,un);Mi.type="button",Mi.onclick=()=>{x[Ae]=!x[Ae],Nn(),V(),D(An),Qn()},te.append(Mi)}Nn(),te.append(re);let qn=mu("\u97F3\u91CF",100,bs()?Yc():0,Ae=>{Ae&&wd(Ae),bs()!==Ae>0&&Sd(Ae>0),ti()}),cn=ji("mini","sound","\u9759\u97F3",()=>{Sd(!bs()),bs()&&!Yc()&&wd(60),qn.put(bs()?Yc():0),ti()}),ti=()=>Go(cn,bs()?"sound":"mute",bs()?"\u9759\u97F3":"\u5F00\u58F0\u97F3");ti(),qn.onchange=()=>{bs()&&Be.zipStop(6)};let ei=We("div","pair");ei.append(Ir("\u9521\u7EB8",Fa([$t,It],B("liner"),A("liner"))),Ir("\u5C01\u6761",Fa([...d.strip?[["theme","\u4E3B\u9898",d.strip.dot]]:[],$t,It,["red","\u7EA2","#c23a40"]],B("tape"),A("tape"))));let _i=We("div","row");_i.append(cn,qn);let Cr=[ht,J,Ir("\u76D2\u8272",Fa(d.COLORS,B("base"),A("base",V))),Ir("\u70DF\u5634",Fa([["theme","\u4E3B\u9898",d.COLORS[0][0]],["cork","\u8F6F\u6728","#d98f45"],["white","\u767D","#fdfcf8"],["black","\u9ED1","#16161a"]],B("tip"),A("tip"))),ei,Ir("\u8B66\u793A",te),_i];fp((Ae,un)=>{Ae.append(...Cr),dt=()=>zd(un.offsetHeight+22),requestAnimationFrame(dt)},()=>{dt=null,zd(0)})}o.onclick=()=>{Bt||Tv()},await V(),await wr();let Av=Math.min(20,m().gone||0);if(de===3)for(let A of Je.slice(0,Av))A.gone=!0,A.visible=!1;zo(de),Te=ue=0,ut.visible=Z.visible=!1,kd(),Lt.h=0;{let A=ru();Object.assign(Lt,A)}Ks(),y.classList.add("on"),setTimeout(()=>!mn&&document.documentElement.classList.add("live"),1200),requestAnimationFrame(()=>requestAnimationFrame(()=>_t().then(()=>{de>=2&&!ue&&!Bt&&(Gd(!0),St.pitch=.42,ze(),Xe())}))),y.addEventListener("webglcontextlost",A=>{A.preventDefault(),mn=!0,document.documentElement.classList.remove("live"),n.lost()});let Rv=()=>{rp(),Ho(!1),document.hidden?(Pa("inS","outS"),nt.flameGo&&ie==="lighter"&&(Zd(),ze())):Xe()};document.addEventListener("visibilitychange",Rv),addEventListener("pageshow",Xe);function Cv(){if(g()&&x.film===d.LOOK.film)return null;let A=[{...Rt},{...Lt},P.rotation.x,ut.visible,Z.visible,Y.position.y];Object.assign(Rt,{yaw:0,pitch:.02,zoom:1}),P.rotation.x=0,ut.visible=Z.visible=!1,Object.assign(Lt,{h:wt*1.24,w:7.2,x:0,y:0}),Ks(!1);let D=[[-At/2,wt/2],[At/2,-wt/2]].map(([J,vt])=>{let dt=Fe(J,vt,Xt/2).applyMatrix4(Y.matrixWorld).project(b);return[(dt.x+1)/2*y.width,(1-dt.y)/2*y.height]}),B=document.createElement("canvas");return B.width=Math.round(D[1][0]-D[0][0]),B.height=Math.round(D[1][1]-D[0][1]),B.getContext("2d").drawImage(y,D[0][0],D[0][1],B.width,B.height,0,0,B.width,B.height),Object.assign(Rt,A[0]),Object.assign(Lt,A[1]),P.rotation.x=A[2],ut.visible=A[3],Z.visible=A[4],Ks(),B.toDataURL("image/webp",.92)}return{change:Kt,look:Cv,get theme(){return d.id},cfg:x,view:Rt,goal:St,cg:nt,live:se,renderer:v,scene:R,set:q,cam:b,haze:qe,runs:Oo,rest:_t,draw:Ks,wake:Xe,setStage:zo,next:tp,fresh:ko,get zip(){return ce},get mode(){return ie},get stage(){return de},get acting(){return Bt},get ready(){return Fo},get held(){return we},bead:on,crack:uu}}var Ad=new Map,jc=n=>(Ad.has(n)||Ad.set(n,Di(_a(n)).then(t=>URL.createObjectURL(t))),Ad.get(n)),nv=n=>new Promise(t=>setTimeout(t,n)),zE=12.6/17,Jc={w:.3207,h:.6911,y:.2172},kE=[5.8/5.5,9.1/8.8],Rd=()=>Promise.all(["shelf","shade",...Object.keys(Ui).map(n=>"pack-"+n)].map(jc)),Do=null;addEventListener("popstate",()=>Do?.());async function iv(n){if(Do)return;let t=!0;Do=()=>{},await Rd();let e=Object.keys(Ui),i=We("div","shelf"),s=We("div","wall"),r=We("div","wood"),a=ji("small a","back","\u8FD4\u56DE"),o=Math.min(innerWidth,560),l=Math.round(o*zE),c=Math.ceil(e.length/2),u=Math.max(Math.round(l*.32),Math.round((innerHeight-c*l)*.46)),f={};i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","\u9009\u70DF\u76D2"),s.style.width=o+"px",Object.assign(r.style,{height:Math.max(innerHeight,u*2+c*l)+"px",backgroundImage:`url(${await jc("shelf")})`,backgroundSize:`${o}px ${l}px`,backgroundPositionY:u+"px"}),s.append(r);for(let[x,p]of e.entries()){let g=We("button","slot"),_=new Image,v=We("div","pack"),y=new Image,S=new Image,M=We("b"),E=p===n.theme&&n.look();g.type="button",g.setAttribute("aria-label",Ui[p].label),_.className="shade",_.src=await jc("shade"),y.src=S.src=E||await jc("pack-"+p);for(let N of[_,y,S])N.alt="",N.draggable=!1;let R=o*Jc.w,b=l*Jc.h,w=E?[1,1]:kE,I=(x%2?.2478:.2522)*o,F=(Jc.y+Jc.h/2)*l;Object.assign(g.style,{left:x%2*50+"%",top:u+(x>>1)*l+"px",height:l+"px"}),Object.assign(v.style,{width:R*w[0]+"px",height:b*w[1]+"px",left:I-R*w[0]/2+"px",top:F-b*w[1]/2+"px"}),M.style.fontSize=R*.3+"px",v.append(y,S,M),g.append(_,v),g.onclick=()=>m(p),s.append(g),f[p]={s:g,p:v,n:M}}let h=x=>i.animate([{opacity:1-x},{opacity:x}],{duration:320,easing:"ease-in-out",fill:"forwards"}).finished,d=x=>x.key==="Escape"&&!t&&history.back();addEventListener("keydown",d),a.onclick=()=>!t&&history.back(),Do=async()=>{if(t)return void history.pushState({shelf:1},"");t=!0,removeEventListener("keydown",d),i.style.pointerEvents="none",await h(0),i.remove(),Do=null},i.append(s,a),document.body.append(i),s.scrollTop=u+((e.indexOf(n.theme)>>1)+.5)*l-innerHeight/2,history.pushState({shelf:1},""),await Promise.all([...i.querySelectorAll("img")].map(x=>x.decode().catch(()=>{}))),await h(1),t=!1;async function m(x){if(t)return;t=!0;let p=f[x],g=await mc(x).catch(()=>[]);Be.pick();try{if(g.length){let _=0,v=0,y=!0,S=()=>{v=_-v<.004?_:v+(_-v)*.16,p.p.style.setProperty("--p",v*100+"%"),p.n.textContent=Math.round(v*100)+"%",y&&requestAnimationFrame(S)};S(),p.s.classList.add("wait"),i.classList.add("pull");try{for(await gc(g,M=>_=M);v<1;)await nv(16);await nv(160)}finally{y=!1}p.s.classList.remove("wait")}await n.change(x),t=!1,Be.put(),history.back()}catch(_){console.error(_),p.s.classList.remove("wait"),p.p.animate([0,-7,6,-4,3,0].map(v=>({translate:v+"px 0"})),360),t=!1}finally{i.classList.remove("pull")}}}var Uo=n=>document.querySelector(n),rv=Uo("#top"),Cd=Uo("#bar"),sv="sager.pack",HE=matchMedia("(prefers-reduced-motion: reduce)").matches,Pd=(n,t,e)=>{let i=ji("small "+e,n,t);return i.disabled=!0,rv.append(i),i},av=Pd("shelf","\u9009\u70DF\u76D2","a"),VE=Pd("lighter","\u6253\u706B\u673A","b"),GE=Pd("look","\u5916\u89C2","c"),ov=n=>{let t=ji("big off "+n);return t.disabled=!0,Cd.append(t),t},WE=ov("l"),qE=ov("r");av.onclick=()=>window.sager&&iv(window.sager);var Qc={calm:HE,host:Uo("#stage"),bar:Cd,top:rv,backB:WE,goB:qE,lighterB:VE,setB:GE,packB:av,load:()=>{try{return JSON.parse(localStorage.getItem(sv))}catch{return null}},save:n=>{document.documentElement.dataset.theme=n.theme;try{localStorage.setItem(sv,JSON.stringify(n))}catch{}},lost:()=>{document.hidden?document.addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload()}};if(/[?&]fps/.test(location.search)){let n=document.createElement("div");n.id="fps",document.body.append(n);let t=[];Qc.beat=e=>{for(t.push(e);e-t[0]>1e3;)t.shift();t.length>2&&(n.textContent=Math.round((t.length-1)*1e3/(e-t[0]))+" fps")}}navigator.serviceWorker?.register("sw.js").catch(()=>{});async function XE(){let n=Qc.load()?.theme,t=await mc(Ui[n]?n:"queen");if(!t.length)return window.sager=await Td(Qc),setTimeout(()=>Rd().catch(()=>{}),1500),Xf().catch(()=>{});let e=We("div"),i=a=>{s=Math.max(s,a);let o=Math.floor(s*100);e.style.setProperty("--p",o+"%"),e.textContent=o+"%",e.setAttribute("aria-valuenow",o)},s=0;e.id="load",e.setAttribute("role","progressbar"),e.setAttribute("aria-label","\u4E0B\u8F7D"),i(0),Uo("#ui").append(e),document.body.classList.add("loading"),await gc(t,a=>i(a*.94));let r=await Td(Qc);i(.97),await Promise.all([r.rest().then(()=>{i(.99),window.sager=r}),Promise.race([Promise.all([Xf(),navigator.serviceWorker?.ready]).catch(()=>{}),new Promise(a=>setTimeout(a,4e3))])]),i(1),await new Promise(a=>setTimeout(a,260)),document.body.classList.remove("loading"),e.classList.add("done"),setTimeout(()=>e.remove(),500)}XE().catch(n=>{console.error(n),Uo("#load")?.remove(),document.body.classList.remove("loading"),Cd.replaceChildren(ji("big r","swap","\u91CD\u8BD5",()=>location.reload()))});
