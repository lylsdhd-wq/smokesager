/* three.js (MIT) https://threejs.org */
var rv=Object.defineProperty;var qo=(n,t)=>{for(var e in t)rv(n,e,{get:t[e],enumerable:!0})};var Te={"assets/sheet-c.webp":["0ee08bde",518696],"assets/sheet-f.webp":["8171773d",90102],"assets/env.webp":["3b97f376",42238],"assets/cave.webp":["f76df370",36596],"assets/film-d.webp":["9006158a",85354],"assets/arch.webp":["1d7723a4",248422],"assets/bg.webp":["4c482a6e",180396],"assets/board-d.webp":["7e1ef830",182112],"assets/cig-c.webp":["14a1323a",98332],"assets/cig-f.webp":["1068d319",48682],"assets/crown-c.webp":["4e9b023a",24076],"assets/crown-d.webp":["be44c629",76006],"assets/ds/ash-c.webp":["0b283591",63464],"assets/ds/ash-d.webp":["5494fe46",158818],"assets/ds/ash-h.webp":["a795a0d3",12798],"assets/ds/band.webp":["a4d7cd34",20084],"assets/ds/bead.webp":["b9166972",31778],"assets/ds/bt.bin":["42378a68",717528],"assets/ds/capsule.webp":["5dd92c85",23518],"assets/ds/cave.webp":["cf9d3409",15068],"assets/ds/cig-c.webp":["5efbb1f8",37844],"assets/ds/cig-f.webp":["2792942a",2664],"assets/ds/env-m.webp":["dce83716",26612],"assets/ds/env.webp":["d22192bb",44168],"assets/ds/face.webp":["2d4084ae",32106],"assets/ds/front.webp":["f3a9cd07",233604],"assets/ds/hang.webp":["33b83f37",131812],"assets/ds/inside-c.webp":["8539aa24",238410],"assets/ds/inside-f.webp":["c9ecfac9",8628],"assets/ds/kojima.webp":["e482d994",34260],"assets/ds/logo.webp":["8cdb71d5",28436],"assets/ds/neck.webp":["2c5d6aa4",53288],"assets/ds/sheet-c.webp":["8e443b1c",456770],"assets/ds/sheet-f.webp":["ca88fcb5",55152],"assets/ds/small.webp":["5aa8c269",35518],"assets/ds/tape.webp":["fb2ec91a",23658],"assets/ds/taste.webp":["f456d977",7544],"assets/ds/void.webp":["7417045a",32494],"assets/ds/zip-c.webp":["264fd623",17122],"assets/ds/zip-d.webp":["b4c840dd",58468],"assets/env-m.webp":["96fe1196",41778],"assets/foil-d.webp":["27ca79a6",67374],"assets/foley.wav":["ce1003c3",434092],"assets/inside-c.webp":["55adb3fb",73518],"assets/inside-f.webp":["6b1cc9ad",5628],"assets/kirby/cave.webp":["c93a7573",27956],"assets/kirby/cig-c.webp":["75f4d13f",52476],"assets/kirby/cig-f.webp":["2a475b93",22144],"assets/kirby/crowd.webp":["d369be2c",130264],"assets/kirby/env-m.webp":["1ecfff7a",41488],"assets/kirby/env.webp":["c8a19389",42418],"assets/kirby/face.webp":["abddd755",34030],"assets/kirby/inside-c.webp":["e92d80c6",74590],"assets/kirby/inside-f.webp":["46b8cd90",5846],"assets/kirby/logo-c.webp":["05e44ef9",68188],"assets/kirby/logo-fx.webp":["f9055eeb",9476],"assets/kirby/logo.webp":["2b80e7ee",19556],"assets/kirby/round.woff2":["f3289481",12920],"assets/kirby/sheet-c.webp":["7a5d51df",348846],"assets/kirby/sheet-f.webp":["d4bc045d",29216],"assets/kirby/zip-c.webp":["877d2af2",58010],"assets/kirby/zip-d.webp":["98fcb116",214672],"assets/logo.webp":["f6f183f7",24312],"assets/pack-ds.webp":["392920a5",83640],"assets/pack-kirby.webp":["6fdf5c38",57822],"assets/pack-queen.webp":["e46bb191",102410],"assets/pack-ryu.webp":["c6691227",135040],"assets/pack-snake.webp":["47da5bbd",85706],"assets/queen-fx.webp":["8e21f2a9",111380],"assets/queen.webp":["09a4387d",582276],"assets/ryu/cave.webp":["96de4906",33140],"assets/ryu/cig-c.webp":["7d565af0",142158],"assets/ryu/cig-f.webp":["74801e3b",127622],"assets/ryu/env-m.webp":["dce83716",26612],"assets/ryu/env.webp":["d22192bb",44168],"assets/ryu/foot.webp":["e976644d",41680],"assets/ryu/inside-c.webp":["4bf3fc29",74458],"assets/ryu/inside-f.webp":["1f393299",5720],"assets/ryu/kick.webp":["7e69d109",29114],"assets/ryu/line.webp":["a275c0d1",179278],"assets/ryu/logo.webp":["2fcc21ff",24710],"assets/ryu/pin-c.webp":["0f1f4117",45794],"assets/ryu/pin-d.webp":["8b473345",124474],"assets/ryu/sheet-c.webp":["f806e7d4",441132],"assets/ryu/sheet-f.webp":["dc981cc8",12398],"assets/ryu/wrap.webp":["cb939293",407190],"assets/ryu/zip-c.webp":["fe10c472",151764],"assets/ryu/zip-d.webp":["f0e78965",396954],"assets/ryu/zip-h.webp":["c1371de6",50612],"assets/shade.webp":["b9f1ba2b",32512],"assets/shelf.webp":["99c5fce7",23886],"assets/sign.webp":["a3ef3b89",33298],"assets/snake/camo.webp":["e8055603",28992],"assets/snake/cave.webp":["e985fd8e",33436],"assets/snake/cig-c.webp":["22786d41",144060],"assets/snake/cig-f.webp":["4cc076b8",16856],"assets/snake/duo.webp":["229340d5",229568],"assets/snake/env-m.webp":["d41d71ff",38986],"assets/snake/env.webp":["a39333f1",39350],"assets/snake/face.webp":["483f6cf9",239060],"assets/snake/inside-c.webp":["9f83aa00",71888],"assets/snake/inside-f.webp":["5e6ba10e",6194],"assets/snake/logo-c.webp":["0c35a5e7",102300],"assets/snake/logo.webp":["a54d6c4a",25216],"assets/snake/sheet-c.webp":["227e391b",518902],"assets/snake/sheet-f.webp":["f4b8ea2f",38418],"assets/snake/slab.woff2":["483ed317",11356],"assets/snake/strokes.webp":["b1d55f3b",23852],"assets/snake/three.webp":["bcd77e7f",2192],"assets/snake/zip-c.webp":["01afb6e6",64092],"assets/snake/zip-d.webp":["7cc15572",237766],"assets/steel-d.webp":["e2309ffa",87232],"assets/zip-c.webp":["ad1fa5c6",239994],"assets/zip-d.webp":["248add51",789108],"fonts/code.woff2":["f7ef3d51",7828],"fonts/gothic.woff2":["b22bbb8a",43292],"fonts/num.woff2":["d855ed6d",5760],"fonts/title.woff2":["3ca4c58a",23588],"app.css":["31d49d21",22516]};var qe=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.textContent=e),i},av={shelf:[11.98,11.98,24,'<path d="M4 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm10 0a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1zM4 15a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm10 0a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/>'],lighter:[11.95,12,24.49,'<path d="M12 10.941c2.333-3.308.167-7.823-1-8.941c0 3.395-2.235 5.299-3.667 6.706C5.903 10.114 5 12 5 14.294C5 17.998 8.134 21 12 21s7-3.002 7-6.706c0-1.712-1.232-4.403-2.333-5.588c-2.084 3.353-3.257 3.353-4.667 2.235"/>'],look:[11.85,12.1,25.81,'<path d="M3 21v-4a4 4 0 1 1 4 4z"/><path d="M21 3A16 16 0 0 0 8.2 13.2M21 3a16 16 0 0 1-10.2 12.8"/><path d="M10.6 9a9 9 0 0 1 4.4 4.4"/>'],back:[11.5,12,20.51,'<path d="M5 12h14M5 12l6 6m-6-6l6-6"/>'],ash:[12.2,12.55,24.49,'<path d="M8 13V4.5a1.5 1.5 0 0 1 3 0V12m0-.5v-2a1.5 1.5 0 1 1 3 0V12m0-1.5a1.5 1.5 0 0 1 3 0V12"/><path d="M17 11.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.7L7 19q-.468-.718-3.286-5.728a1.5 1.5 0 0 1 .536-2.022a1.87 1.87 0 0 1 2.28.28L8 13"/>'],off:[12,12,21.82,'<path d="M18 6L6 18M6 6l12 12"/>'],swap:[12.2,11.8,24,'<path d="M19.933 13.041a8 8 0 1 1-9.925-8.788c3.899-1 7.935 1.007 9.425 4.747"/><path d="M20 4v5h-5"/>'],sound:[10.4,12,22.86,'<path d="M15 8a5 5 0 0 1 0 8m-9-1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2l3.5-4.5A.8.8 0 0 1 11 5v14a.8.8 0 0 1-1.5.5z"/>'],mute:[10.4,12,22.86,'<path d="M6 15H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2l3.5-4.5A.8.8 0 0 1 11 5v14a.8.8 0 0 1-1.5.5zm10-5l4 4m0-4l-4 4"/>']},lv=n=>{let[t,e,i,s]=av[n],r=document.createElement("template");return r.innerHTML=`<svg class="ic ic-${n}" viewBox="${t-i/2} ${e-i/2} ${i} ${i}" overflow="visible" fill="none" stroke="currentColor" stroke-width="${i*.068}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,r.content.firstChild};function nl(n,t,e){if(n.setAttribute("aria-label",e),n.face===t)return;let i=n.querySelector(".ic:not(.out)"),s=lv(t);i&&(i.classList.add("out"),setTimeout(()=>i.remove(),220),n.face&&s.classList.add("in")),n.face=t,n.append(s)}function Qi(n,t,e,i){let s=qe("button","key "+n);return s.type="button",t&&nl(s,t,e),i&&s.addEventListener("click",i),s}document.addEventListener("pointerdown",n=>{let t=n.target.closest?.("button");if(!t||t.disabled)return;t.classList.add("is-pressed"),navigator.vibrate?.(6);let e=performance.now(),i=()=>{setTimeout(()=>t.classList.remove("is-pressed"),Math.max(0,120-(performance.now()-e))),removeEventListener("pointerup",i),removeEventListener("pointercancel",i)};addEventListener("pointerup",i),addEventListener("pointercancel",i)});var zr=(n,...t)=>{let e=qe("div","row");return e.append(qe("span","name",n),...t),e},Ip=(n,t)=>(e,i,s)=>{let r=qe("div",n),o=()=>e.forEach(([a],l)=>{let c=a===i();r.children[l].classList.toggle("on",c),r.children[l].setAttribute("aria-pressed",String(c))});for(let[a,l,c]of e){let u=t(l,c||a);u.type="button",u.onclick=()=>(s(a),o()),r.append(u)}return o(),r},Lp=Ip("words",n=>qe("button",null,n)),Xo=Ip("dots",(n,t)=>{let e=qe("button");return e.setAttribute("aria-label",n),e.style.setProperty("--c",t),e}),Iu=(n,t,e,i)=>{let s=Object.assign(qe("input","range no-drag"),{type:"range",min:0,max:t,step:t/100,value:e}),r=()=>s.style.setProperty("--v",s.value/t*100+"%");return s.setAttribute("aria-label",n),s.put=o=>{s.value=o,r()},s.oninput=()=>{r(),i(+s.value)},r(),s},el=null;function Dp(n,t){if(el)return;let e=qe("div","sheet-wrap"),i=qe("div","sheet"),s=qe("div","sheet-head"),r=qe("button","grab"),o=qe("div","sheet-body");i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),r.type="button",r.setAttribute("aria-label","\u6536\u8D77");let a=()=>history.back();r.onclick=a,s.append(r),i.append(s,o),e.append(i),n(o,i),document.body.append(e),history.pushState({sheet:1},""),document.body.classList.add("sheeted"),el=()=>{el=null,document.body.classList.remove("sheeted"),e.classList.remove("on"),e.style.pointerEvents="none",t?.(),setTimeout(()=>e.remove(),440)},e.addEventListener("click",d=>d.target===e&&a()),i.addEventListener("keydown",d=>d.key==="Escape"&&a()),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("on")));let l=0,c=0,u=0,f=!1,h=!1;i.addEventListener("touchstart",d=>{h=d.touches.length>1||!!d.target.closest(".no-drag")||!s.contains(d.target)&&o.scrollTop>0,l=d.touches[0].clientY,c=performance.now(),u=0,f=!1},{passive:!0}),i.addEventListener("touchmove",d=>{h||(u=d.touches[0].clientY-l,!f&&u>6&&(f=!0,i.style.transition="none"),f&&(d.cancelable&&d.preventDefault(),i.style.transform=`translate3d(0, ${Math.max(0,u)}px, 0)`))},{passive:!1}),i.addEventListener("touchend",()=>{f&&(i.style.transition=i.style.transform="",(u>90||u/(performance.now()-c)>.6)&&a())})}addEventListener("popstate",()=>el?.());var cv=0,Up=1,uv=2;var K0=1,hv=2,rs=3,Us=0,ri=1,Pe=2,Gi=0,no=1,zl=2,Fp=3,Np=4,ds=5,lr=100,fv=101,dv=102,pv=103,mv=104,gv=200,ps=201,vv=202,xv=203,ph=204,Ii=205,yv=206,_v=207,Mv=208,bv=209,wv=210,Sv=211,Ev=212,Tv=213,Av=214,mh=0,gh=1,vh=2,oo=3,xh=4,yh=5,_h=6,Mh=7,J0=0,Rv=1,Cv=2,Ds=0,Pv=1,Iv=2,Lv=3,Dv=4,Uv=5,Fv=6,Nv=7;var j0=300,ao=301,lo=302,la=303,bh=304,fc=306,wi=1e3,hr=1001,ca=1002,Jn=1003,Ov=1004;var il=1005;var on=1006,Lu=1007;var Pi=1008;var oi=1009,Q0=1010,tm=1011,ua=1012,zf=1013,fr=1014,Vi=1015,ms=1016,Bf=1017,kf=1018,co=1020,em=35902,nm=1021,im=1022,Kn=1023,sm=1024,rm=1025,io=1026,uo=1027,Hf=1028,Vf=1029,om=1030,Gf=1031;var Wf=1033,Dl=33776,Ul=33777,Fl=33778,Nl=33779,wh=35840,Sh=35841,Eh=35842,Th=35843,Ah=36196,Rh=37492,Ch=37496,Ph=37808,Ih=37809,Lh=37810,Dh=37811,Uh=37812,Fh=37813,Nh=37814,Oh=37815,zh=37816,Bh=37817,kh=37818,Hh=37819,Vh=37820,Gh=37821,Ol=36492,Wh=36494,qh=36495,am=36283,Xh=36284,Yh=36285,$h=36286;var Bl=2300,Zh=2301,Du=2302,Op=2400,zp=2401,Bp=2402;var zv=3200,Bv=3201;var lm=0,kv=1,Ls="",Zn="srgb",_o="srgb-linear",dc="linear",Ge="srgb";var Br=7680;var kp=519,Hv=512,Vv=513,Gv=514,cm=515,Wv=516,qv=517,Xv=518,Yv=519,Hp=35044,Mo=35048;var Vp="300 es",as=2e3,kl=2001,Fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uu=Math.PI/180,Kh=180/Math.PI;function bo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function An(n,t,e){return Math.max(t,Math.min(e,n))}function $v(n,t){return(n%t+t)%t}function Fu(n,t,e){return(1-e)*n+e*t}function Yo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var at=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(An(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],v=s[4],_=s[7],w=s[2],M=s[5],E=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*m+a*v+l*M,r[6]=o*g+a*_+l*E,r[1]=c*x+u*y+f*w,r[4]=c*m+u*v+f*M,r[7]=c*g+u*_+f*E,r[2]=h*x+d*y+p*w,r[5]=h*m+d*v+p*M,r[8]=h*g+d*_+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=e*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Nu.makeScale(t,e)),this}rotate(t){return this.premultiply(Nu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nu=new pe;function um(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Hl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zv(){let n=Hl("canvas");return n.style.display="block",n}var Gp={};function na(n){n in Gp||(Gp[n]=!0,console.warn(n))}function Kv(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Jv(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jv(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var De={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ge&&(n.r=ls(n.r),n.g=ls(n.g),n.b=ls(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ge&&(n.r=so(n.r),n.g=so(n.g),n.b=so(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ls?dc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function so(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wp=[.64,.33,.3,.6,.15,.06],qp=[.2126,.7152,.0722],Xp=[.3127,.329],Yp=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$p=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);De.define({[_o]:{primaries:Wp,whitePoint:Xp,transfer:dc,toXYZ:Yp,fromXYZ:$p,luminanceCoefficients:qp,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:Wp,whitePoint:Xp,transfer:Ge,toXYZ:Yp,fromXYZ:$p,luminanceCoefficients:qp,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}});var kr,Jh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{kr===void 0&&(kr=Hl("canvas")),kr.width=t.width,kr.height=t.height;let i=kr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=kr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ls(e[i]/255)*255):e[i]=ls(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qv=0,Vl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=bo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ou(s[o].image)):r.push(Ou(s[o]))}else r=Ou(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ou(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tx=0,Ln=class n extends Fs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hr,s=hr,r=on,o=Pi,a=Kn,l=oi,c=n.DEFAULT_ANISOTROPY,u=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=bo(),this.name="",this.source=new Vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==j0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case hr:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case hr:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=j0;Ln.DEFAULT_ANISOTROPY=1;var le=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,w=(g+1)/2,M=(u+h)/4,E=(f+x)/4,R=(p+m)/4;return v>_&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=E/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=R/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=E/r,s=R/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jh=class extends Fs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Vl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends jh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gl=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qh=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(f!==x||l!==h||c!==d||u!==p){let m=1-a,g=l*h+c*d+u*p+f*x,y=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let w=Math.sqrt(v),M=Math.atan2(w,g*y);m=Math.sin(m*M)/w,a=Math.sin(a*M)/w}let _=a*y;if(l=l*m+h*_,c=c*m+d*_,u=u*m+p*_,f=f*m+x*_,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-a*d,t[e+2]=c*p+u*d+a*h-l*f,t[e+3]=u*p-a*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(An(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zu.copy(this).projectOnVector(t),this.sub(zu)}reflect(t){return this.sub(zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(An(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new D,Zp=new gn,cs=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(t.matrixWorld),this.union(sl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($o),rl.subVectors(this.max,$o),Hr.subVectors(t.a,$o),Vr.subVectors(t.b,$o),Gr.subVectors(t.c,$o),Ts.subVectors(Vr,Hr),As.subVectors(Gr,Vr),er.subVectors(Hr,Gr);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-er.z,er.y,Ts.z,0,-Ts.x,As.z,0,-As.x,er.z,0,-er.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-er.y,er.x,0];return!Bu(e,Hr,Vr,Gr,rl)||(e=[1,0,0,0,1,0,0,0,1],!Bu(e,Hr,Vr,Gr,rl))?!1:(ol.crossVectors(Ts,As),e=[ol.x,ol.y,ol.z],Bu(e,Hr,Vr,Gr,rl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ts=[new D,new D,new D,new D,new D,new D,new D,new D],Ai=new D,sl=new cs,Hr=new D,Vr=new D,Gr=new D,Ts=new D,As=new D,er=new D,$o=new D,rl=new D,ol=new D,nr=new D;function Bu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){nr.fromArray(n,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=t.dot(nr),c=e.dot(nr),u=i.dot(nr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ex=new cs,Zo=new D,ku=new D,us=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ex.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);let e=Zo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ku.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(ku)),this.expandByPoint(Zo.copy(t.center).sub(ku))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},es=new D,Hu=new D,al=new D,Rs=new D,Vu=new D,ll=new D,Gu=new D,ho=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Hu.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),Rs.copy(this.origin).sub(Hu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(al),a=Rs.dot(this.direction),l=-Rs.dot(al),c=Rs.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hu).addScaledVector(al,h),d}intersectSphere(t,e){es.subVectors(t.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,i,s,r){Vu.subVectors(e,t),ll.subVectors(i,t),Gu.crossVectors(Vu,ll);let o=this.direction.dot(Gu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rs.subVectors(this.origin,t);let l=a*this.direction.dot(ll.crossVectors(Rs,ll));if(l<0)return null;let c=a*this.direction.dot(Vu.cross(Rs));if(c<0||l+c>o)return null;let u=-a*Rs.dot(Gu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class n{constructor(t,e,i,s,r,o,a,l,c,u,f,h,d,p,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,f,h,d,p,x,m)}set(t,e,i,s,r,o,a,l,c,u,f,h,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,d=o*f,p=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,d=o*f,p=a*u,x=a*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=o*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nx,t,ix)}lookAt(t,e,i){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Cs.crossVectors(i,pi),Cs.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Cs.crossVectors(i,pi)),Cs.normalize(),cl.crossVectors(pi,Cs),s[0]=Cs.x,s[4]=cl.x,s[8]=pi.x,s[1]=Cs.y,s[5]=cl.y,s[9]=pi.y,s[2]=Cs.z,s[6]=cl.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],v=i[7],_=i[11],w=i[15],M=s[0],E=s[4],R=s[8],b=s[12],S=s[1],I=s[5],F=s[9],N=s[13],k=s[2],X=s[6],G=s[10],Q=s[14],Y=s[3],O=s[7],j=s[11],it=s[15];return r[0]=o*M+a*S+l*k+c*Y,r[4]=o*E+a*I+l*X+c*O,r[8]=o*R+a*F+l*G+c*j,r[12]=o*b+a*N+l*Q+c*it,r[1]=u*M+f*S+h*k+d*Y,r[5]=u*E+f*I+h*X+d*O,r[9]=u*R+f*F+h*G+d*j,r[13]=u*b+f*N+h*Q+d*it,r[2]=p*M+x*S+m*k+g*Y,r[6]=p*E+x*I+m*X+g*O,r[10]=p*R+x*F+m*G+g*j,r[14]=p*b+x*N+m*Q+g*it,r[3]=y*M+v*S+_*k+w*Y,r[7]=y*E+v*I+_*X+w*O,r[11]=y*R+v*F+_*G+w*j,r[15]=y*b+v*N+_*Q+w*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*l*f-s*c*f-r*a*h+i*c*h+s*a*d-i*l*d)+x*(+e*l*d-e*c*h+r*o*h-s*o*d+s*c*u-r*l*u)+m*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*u-i*c*u)+g*(-s*a*u-e*l*f+e*a*h+s*o*f-i*o*h+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=f*m*c-x*h*c+x*l*d-a*m*d-f*l*g+a*h*g,v=p*h*c-u*m*c-p*l*d+o*m*d+u*l*g-o*h*g,_=u*x*c-p*f*c+p*a*d-o*x*d-u*a*g+o*f*g,w=p*f*l-u*x*l-p*a*h+o*x*h+u*a*m-o*f*m,M=e*y+i*v+s*_+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return t[0]=y*E,t[1]=(x*h*r-f*m*r-x*s*d+i*m*d+f*s*g-i*h*g)*E,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*g+i*l*g)*E,t[3]=(f*l*r-a*h*r-f*s*c+i*h*c+a*s*d-i*l*d)*E,t[4]=v*E,t[5]=(u*m*r-p*h*r+p*s*d-e*m*d-u*s*g+e*h*g)*E,t[6]=(p*l*r-o*m*r-p*s*c+e*m*c+o*s*g-e*l*g)*E,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*d+e*l*d)*E,t[8]=_*E,t[9]=(p*f*r-u*x*r-p*i*d+e*x*d+u*i*g-e*f*g)*E,t[10]=(o*x*r-p*a*r+p*i*c-e*x*c-o*i*g+e*a*g)*E,t[11]=(u*a*r-o*f*r-u*i*c+e*f*c+o*i*d-e*a*d)*E,t[12]=w*E,t[13]=(u*x*s-p*f*s+p*i*h-e*x*h-u*i*m+e*f*m)*E,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*m-e*a*m)*E,t[15]=(o*f*s-u*a*s+u*i*l-e*f*l-o*i*h+e*a*h)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,x=o*u,m=o*f,g=a*f,y=l*c,v=l*u,_=l*f,w=i.x,M=i.y,E=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+_)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(h+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+v)*E,s[9]=(m-y)*E,s[10]=(1-(h+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),a=Wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);let c=1/r,u=1/o,f=1/a;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,e.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=as){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s),d,p;if(a===as)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===kl)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=as){let l=this.elements,c=1/(e-t),u=1/(i-s),f=1/(o-r),h=(e+t)*c,d=(i+s)*u,p,x;if(a===as)p=(o+r)*f,x=-2*f;else if(a===kl)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Wr=new D,Ri=new ye,nx=new D(0,0,0),ix=new D(1,1,1),Cs=new D,cl=new D,pi=new D,Kp=new ye,Jp=new gn,Wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-An(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-An(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jp.setFromEuler(this),this.setFromQuaternion(Jp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sx=0,jp=new D,qr=new gn,ns=new ye,ul=new D,Ko=new D,rx=new D,ox=new gn,Qp=new D(1,0,0),t0=new D(0,1,0),e0=new D(0,0,1),n0={type:"added"},ax={type:"removed"},Xr={type:"childadded",child:null},Wu={type:"childremoved",child:null},ai=class n extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Wn,i=new gn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new pe}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Qp,t)}rotateY(t){return this.rotateOnAxis(t0,t)}rotateZ(t){return this.rotateOnAxis(e0,t)}translateOnAxis(t,e){return jp.copy(t).applyQuaternion(this.quaternion),this.position.add(jp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qp,t)}translateY(t){return this.translateOnAxis(t0,t)}translateZ(t){return this.translateOnAxis(e0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ul.copy(t):ul.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Ko,ul,this.up):ns.lookAt(ul,Ko,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(ns),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(n0),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ax),Wu.child=t,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(n0),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,rx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ai.DEFAULT_UP=new D(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new D,is=new D,qu=new D,ss=new D,Yr=new D,$r=new D,i0=new D,Xu=new D,Yu=new D,$u=new D,Zu=new le,Ku=new le,Ju=new le,cr=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),is.subVectors(i,e),qu.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(is),l=Ci.dot(qu),c=is.dot(is),u=is.dot(qu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Zu.setScalar(0),Ku.setScalar(0),Ju.setScalar(0),Zu.fromBufferAttribute(t,e),Ku.fromBufferAttribute(t,i),Ju.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zu,r.x),o.addScaledVector(Ku,r.y),o.addScaledVector(Ju,r.z),o}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),is.subVectors(t,e),Ci.cross(is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ci.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,i),$r.subVectors(r,i),Xu.subVectors(t,i);let l=Yr.dot(Xu),c=$r.dot(Xu);if(l<=0&&c<=0)return e.copy(i);Yu.subVectors(t,s);let u=Yr.dot(Yu),f=$r.dot(Yu);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Yr,o);$u.subVectors(t,r);let d=Yr.dot($u),p=$r.dot($u);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector($r,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return i0.subVectors(r,s),a=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(i0,a);let g=1/(m+x+h);return o=x*g,a=h*g,e.copy(i).addScaledVector(Yr,o).addScaledVector($r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},hl={h:0,s:0,l:0};function ju(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=$v(t,1),e=An(e,0,1),i=An(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ju(o,r,t+1/3),this.g=ju(o,r,t),this.b=ju(o,r,t-1/3)}return De.toWorkingColorSpace(this,s),this}setStyle(t,e=Zn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zn){let i=hm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return De.fromWorkingColorSpace(Vn.copy(this),t),Math.round(An(Vn.r*255,0,255))*65536+Math.round(An(Vn.g*255,0,255))*256+Math.round(An(Vn.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.fromWorkingColorSpace(Vn.copy(this),e);let i=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=De.workingColorSpace){return De.fromWorkingColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Zn){De.fromWorkingColorSpace(Vn.copy(this),t);let e=Vn.r,i=Vn.g,s=Vn.b;return t!==Zn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(hl);let i=Fu(Ps.h,hl.h,e),s=Fu(Ps.s,hl.s,e),r=Fu(Ps.l,hl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new ae;ae.NAMES=hm;var lx=0,hs=class extends Fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=bo(),this.name="",this.blending=no,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=Ii,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(i.blending=this.blending),this.side!==Us&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ph&&(i.blendSrc=this.blendSrc),this.blendDst!==Ii&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},li=class extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=J0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var mn=new D,fl=new at,Je=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hp,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fl.fromBufferAttribute(this,e),fl.applyMatrix3(t),this.setXY(e,fl.x,fl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Yo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yo(e,this.array)),e}setX(t,e){return this.normalized&&(e=si(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yo(e,this.array)),e}setY(t,e){return this.normalized&&(e=si(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=si(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yo(e,this.array)),e}setW(t,e){return this.normalized&&(e=si(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=si(e,this.array),i=si(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=si(e,this.array),i=si(i,this.array),s=si(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=si(e,this.array),i=si(i,this.array),s=si(s,this.array),r=si(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hp&&(t.usage=this.usage),t}};var Wl=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ql=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},cx=0,bi=new ye,Qu=new ai,Zr=new D,mi=new cs,Jo=new cs,Tn=new D,ve=class n extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(um(t)?ql:Wl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Qu.lookAt(t),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(mi.min,Jo.min),mi.expandByPoint(Tn),Tn.addVectors(mi.max,Jo.max),mi.expandByPoint(Tn)):(mi.expandByPoint(Jo.min),mi.expandByPoint(Jo.max))}mi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Tn.fromBufferAttribute(a,c),l&&(Zr.fromBufferAttribute(t,c),Tn.add(Zr)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new D,l[R]=new D;let c=new D,u=new D,f=new D,h=new at,d=new at,p=new at,x=new D,m=new D;function g(R,b,S){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,S),h.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,S),u.sub(c),f.sub(c),d.sub(h),p.sub(h);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(I),a[R].add(x),a[b].add(x),a[S].add(x),l[R].add(m),l[b].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,b=y.length;R<b;++R){let S=y[R],I=S.start,F=S.count;for(let N=I,k=I+F;N<k;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new D,_=new D,w=new D,M=new D;function E(R){w.fromBufferAttribute(s,R),M.copy(w);let b=a[R];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(M,b);let I=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,b=y.length;R<b;++R){let S=y[R],I=S.start,F=S.count;for(let N=I,k=I+F;N<k;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,f=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new Je(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},s0=new ye,ir=new ho,dl=new us,r0=new D,pl=new D,ml=new D,gl=new D,th=new D,vl=new D,o0=new D,xl=new D,ee=class extends ai{constructor(t=new ve,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(th.fromBufferAttribute(f,t),o?vl.addScaledVector(th,u):vl.addScaledVector(th.sub(e),u))}e.add(vl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(dl.containsPoint(ir.origin)===!1&&(ir.intersectSphere(dl,r0)===null||ir.origin.distanceToSquared(r0)>(t.far-t.near)**2))&&(s0.copy(r).invert(),ir.copy(t.ray).applyMatrix4(s0),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,w=v;_<w;_+=3){let M=a.getX(_),E=a.getX(_+1),R=a.getX(_+2);s=yl(this,g,t,i,c,u,f,M,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=yl(this,o,t,i,c,u,f,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,w=v;_<w;_+=3){let M=_,E=_+1,R=_+2;s=yl(this,g,t,i,c,u,f,M,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,_=m+2;s=yl(this,o,t,i,c,u,f,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ux(n,t,e,i,s,r,o,a){let l;if(t.side===ri?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Us,a),l===null)return null;xl.copy(a),xl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:n}}function yl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,pl),n.getVertexPosition(l,ml),n.getVertexPosition(c,gl);let u=ux(n,t,e,i,pl,ml,gl,o0);if(u){let f=new D;cr.getBarycoord(o0,pl,ml,gl,f),s&&(u.uv=cr.getInterpolatedAttribute(s,a,l,c,f,new at)),r&&(u.uv1=cr.getInterpolatedAttribute(r,a,l,c,f,new at)),o&&(u.normal=cr.getInterpolatedAttribute(o,a,l,c,f,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new D,materialIndex:0};cr.getNormal(pl,ml,gl,h.normal),u.face=h,u.barycoord=f}return u}var fa=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function p(x,m,g,y,v,_,w,M,E,R,b){let S=_/E,I=w/R,F=_/2,N=w/2,k=M/2,X=E+1,G=R+1,Q=0,Y=0,O=new D;for(let j=0;j<G;j++){let it=j*I-N;for(let yt=0;yt<X;yt++){let re=yt*S-F;O[x]=re*y,O[m]=it*v,O[g]=k,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=M>0?1:-1,u.push(O.x,O.y,O.z),f.push(yt/E),f.push(1-j/R),Q+=1}}for(let j=0;j<R;j++)for(let it=0;it<E;it++){let yt=h+it+X*j,re=h+it+X*(j+1),K=h+(it+1)+X*(j+1),rt=h+(it+1)+X*j;l.push(yt,re,rt),l.push(re,K,rt),Y+=6}a.addGroup(d,Y,b),d+=Y,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $n(n){let t={};for(let e=0;e<n.length;e++){let i=fo(n[e]);for(let s in i)t[s]=i[s]}return t}function hx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fm(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var fx={clone:fo,merge:$n},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fo(t.uniforms),this.uniformsGroups=hx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Xl=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=as}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new D,a0=new at,l0=new at,Gn=class extends Xl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kh*2*Math.atan(Math.tan(Uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,a0,l0),e.subVectors(l0,a0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kr=-90,Jr=1,tf=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(Kr,Jr,t,e);s.layers=this.layers,this.add(s);let r=new Gn(Kr,Jr,t,e);r.layers=this.layers,this.add(r);let o=new Gn(Kr,Jr,t,e);o.layers=this.layers,this.add(o);let a=new Gn(Kr,Jr,t,e);a.layers=this.layers,this.add(a);let l=new Gn(Kr,Jr,t,e);l.layers=this.layers,this.add(l);let c=new Gn(Kr,Jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===as)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Yl=class extends Ln{constructor(t,e,i,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ao,super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ef=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fa(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:Gi});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=on),new tf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},eh=new D,mx=new D,gx=new pe,os=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=eh.subVectors(i,e).cross(mx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(eh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gx.getNormalMatrix(t),s=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new us,_l=new D,da=class{constructor(t=new os,e=new os,i=new os,s=new os,r=new os,o=new os){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=as){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],d=s[8],p=s[9],x=s[10],m=s[11],g=s[12],y=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,h-c,m-d,_-g).normalize(),i[1].setComponents(l+r,h+c,m+d,_+g).normalize(),i[2].setComponents(l+o,h+u,m+p,_+y).normalize(),i[3].setComponents(l-o,h-u,m-p,_-y).normalize(),i[4].setComponents(l-a,h-f,m-x,_-v).normalize(),e===as)i[5].setComponents(l+a,h+f,m+x,_+v).normalize();else if(e===kl)i[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(_l.x=s.normal.x>0?t.max.x:t.min.x,_l.y=s.normal.y>0?t.max.y:t.min.y,_l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vx(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var an=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*h-o;for(let v=0;v<c;v++){let _=v*f-r;p.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,_=y+c*(g+1),w=y+1+c*(g+1),M=y+1+c*g;d.push(v,_,M),d.push(_,w,M)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tx=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hx=`#define PI 3.141592653589793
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
} // validated`,Vx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ry=`#ifdef USE_GRADIENTMAP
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
}`,oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cy=`uniform bool receiveShadow;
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
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,my=`PhysicalMaterial material;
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
#endif`,gy=`struct PhysicalMaterial {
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
}`,vy=`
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
#endif`,xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_y=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,My=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ay=`#if defined( USE_POINTS_UV )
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
#endif`,Ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`#ifdef USE_MORPHTARGETS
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
#endif`,Uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ky=`#ifdef USE_NORMALMAP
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
#endif`,Hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n_=`float getShadowMask() {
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,U_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,N_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,k_=`#define PHONG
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
}`,H_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,W_=`#define TOON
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
}`,q_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,Z_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:xx,alphahash_pars_fragment:yx,alphamap_fragment:_x,alphamap_pars_fragment:Mx,alphatest_fragment:bx,alphatest_pars_fragment:wx,aomap_fragment:Sx,aomap_pars_fragment:Ex,batching_pars_vertex:Tx,batching_vertex:Ax,begin_vertex:Rx,beginnormal_vertex:Cx,bsdfs:Px,iridescence_fragment:Ix,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Nx,color_fragment:Ox,color_pars_fragment:zx,color_pars_vertex:Bx,color_vertex:kx,common:Hx,cube_uv_reflection_fragment:Vx,defaultnormal_vertex:Gx,displacementmap_pars_vertex:Wx,displacementmap_vertex:qx,emissivemap_fragment:Xx,emissivemap_pars_fragment:Yx,colorspace_fragment:$x,colorspace_pars_fragment:Zx,envmap_fragment:Kx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:jx,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:uy,envmap_vertex:ty,fog_vertex:ey,fog_pars_vertex:ny,fog_fragment:iy,fog_pars_fragment:sy,gradientmap_pars_fragment:ry,lightmap_pars_fragment:oy,lights_lambert_fragment:ay,lights_lambert_pars_fragment:ly,lights_pars_begin:cy,lights_toon_fragment:hy,lights_toon_pars_fragment:fy,lights_phong_fragment:dy,lights_phong_pars_fragment:py,lights_physical_fragment:my,lights_physical_pars_fragment:gy,lights_fragment_begin:vy,lights_fragment_maps:xy,lights_fragment_end:yy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:My,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:wy,map_fragment:Sy,map_pars_fragment:Ey,map_particle_fragment:Ty,map_particle_pars_fragment:Ay,metalnessmap_fragment:Ry,metalnessmap_pars_fragment:Cy,morphinstance_vertex:Py,morphcolor_vertex:Iy,morphnormal_vertex:Ly,morphtarget_pars_vertex:Dy,morphtarget_vertex:Uy,normal_fragment_begin:Fy,normal_fragment_maps:Ny,normal_pars_fragment:Oy,normal_pars_vertex:zy,normal_vertex:By,normalmap_pars_fragment:ky,clearcoat_normal_fragment_begin:Hy,clearcoat_normal_fragment_maps:Vy,clearcoat_pars_fragment:Gy,iridescence_pars_fragment:Wy,opaque_fragment:qy,packing:Xy,premultiplied_alpha_fragment:Yy,project_vertex:$y,dithering_fragment:Zy,dithering_pars_fragment:Ky,roughnessmap_fragment:Jy,roughnessmap_pars_fragment:jy,shadowmap_pars_fragment:Qy,shadowmap_pars_vertex:t_,shadowmap_vertex:e_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:u_,transmission_fragment:h_,transmission_pars_fragment:f_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:v_,background_frag:x_,backgroundCube_vert:y_,backgroundCube_frag:__,cube_vert:M_,cube_frag:b_,depth_vert:w_,depth_frag:S_,distanceRGBA_vert:E_,distanceRGBA_frag:T_,equirect_vert:A_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:P_,meshbasic_vert:I_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:U_,meshmatcap_vert:F_,meshmatcap_frag:N_,meshnormal_vert:O_,meshnormal_frag:z_,meshphong_vert:B_,meshphong_frag:k_,meshphysical_vert:H_,meshphysical_frag:V_,meshtoon_vert:G_,meshtoon_frag:W_,points_vert:q_,points_frag:X_,shadow_vert:Y_,shadow_frag:$_,sprite_vert:Z_,sprite_frag:K_},Ft={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Hi={basic:{uniforms:$n([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:$n([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ae(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:$n([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:$n([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:$n([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ae(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:$n([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:$n([Ft.points,Ft.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:$n([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:$n([Ft.common,Ft.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:$n([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:$n([Ft.sprite,Ft.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:$n([Ft.common,Ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:$n([Ft.lights,Ft.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Hi.physical={uniforms:$n([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ml={r:0,b:0,g:0},rr=new Wn,J_=new ye;function j_(n,t,e,i,s,r,o){let a=new ae(0),l=r===!0?0:1,c,u,f=null,h=0,d=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=p(y);_===null?g(a,l):_&&_.isColor&&(g(_,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){let _=p(v);_&&(_.isCubeTexture||_.mapping===fc)?(u===void 0&&(u=new ee(new fa(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:fo(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rr.copy(v.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(rr)),u.material.toneMapped=De.getTransfer(_.colorSpace)!==Ge,(f!==_||h!==_.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=_,h=_.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ee(new an(2,2),new je({name:"BackgroundMaterial",uniforms:fo(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=De.getTransfer(_.colorSpace)!==Ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||h!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,h=_.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,v){y.getRGB(Ml,fm(n)),i.buffers.color.setClear(Ml.r,Ml.g,Ml.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:x,addToRenderList:m}}function Q_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(S,I,F,N,k){let X=!1,G=f(N,F,I);r!==G&&(r=G,c(r.object)),X=d(S,N,F,k),X&&p(S,N,F,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(S,I,F,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function f(S,I,F){let N=F.wireframe===!0,k=i[S.id];k===void 0&&(k={},i[S.id]=k);let X=k[I.id];X===void 0&&(X={},k[I.id]=X);let G=X[N];return G===void 0&&(G=h(l()),X[N]=G),G}function h(S){let I=[],F=[],N=[];for(let k=0;k<e;k++)I[k]=0,F[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:N,object:S,attributes:{},index:null}}function d(S,I,F,N){let k=r.attributes,X=I.attributes,G=0,Q=F.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let j=k[Y],it=X[Y];if(it===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),j===void 0||j.attribute!==it||it&&j.data!==it.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function p(S,I,F,N){let k={},X=I.attributes,G=0,Q=F.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let j=X[Y];j===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));let it={};it.attribute=j,j&&j.data&&(it.data=j.data),k[Y]=it,G++}r.attributes=k,r.attributesNum=G,r.index=N}function x(){let S=r.newAttributes;for(let I=0,F=S.length;I<F;I++)S[I]=0}function m(S){g(S,0)}function g(S,I){let F=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;F[S]=1,N[S]===0&&(n.enableVertexAttribArray(S),N[S]=1),k[S]!==I&&(n.vertexAttribDivisor(S,I),k[S]=I)}function y(){let S=r.newAttributes,I=r.enabledAttributes;for(let F=0,N=I.length;F<N;F++)I[F]!==S[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function v(S,I,F,N,k,X,G){G===!0?n.vertexAttribIPointer(S,I,F,k,X):n.vertexAttribPointer(S,I,F,N,k,X)}function _(S,I,F,N){x();let k=N.attributes,X=F.getAttributes(),G=I.defaultAttributeValues;for(let Q in X){let Y=X[Q];if(Y.location>=0){let O=k[Q];if(O===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let j=O.normalized,it=O.itemSize,yt=t.get(O);if(yt===void 0)continue;let re=yt.buffer,K=yt.type,rt=yt.bytesPerElement,gt=K===n.INT||K===n.UNSIGNED_INT||O.gpuType===zf;if(O.isInterleavedBufferAttribute){let z=O.data,W=z.stride,dt=O.offset;if(z.isInstancedInterleavedBuffer){for(let ft=0;ft<Y.locationSize;ft++)g(Y.location+ft,z.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ft=0;ft<Y.locationSize;ft++)m(Y.location+ft);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ft=0;ft<Y.locationSize;ft++)v(Y.location+ft,it/Y.locationSize,K,j,W*rt,(dt+it/Y.locationSize*ft)*rt,gt)}else{if(O.isInstancedBufferAttribute){for(let z=0;z<Y.locationSize;z++)g(Y.location+z,O.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let z=0;z<Y.locationSize;z++)m(Y.location+z);n.bindBuffer(n.ARRAY_BUFFER,re);for(let z=0;z<Y.locationSize;z++)v(Y.location+z,it/Y.locationSize,K,j,it*rt,it/Y.locationSize*z*rt,gt)}}else if(G!==void 0){let j=G[Q];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(Y.location,j);break;case 3:n.vertexAttrib3fv(Y.location,j);break;case 4:n.vertexAttrib4fv(Y.location,j);break;default:n.vertexAttrib1fv(Y.location,j)}}}}y()}function w(){R();for(let S in i){let I=i[S];for(let F in I){let N=I[F];for(let k in N)u(N[k].object),delete N[k];delete I[F]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let F in I){let N=I[F];for(let k in N)u(N[k].object),delete N[k];delete I[F]}delete i[S.id]}function E(S){for(let I in i){let F=i[I];if(F[S.id]===void 0)continue;let N=F[S.id];for(let k in N)u(N[k].object),delete N[k];delete F[S.id]}}function R(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function t2(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let p=0;p<f;p++)d+=u[p];e.update(d,i,1)}function l(c,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],u[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x]*h[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Kn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==oi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Vi&&!R)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:M}}function n2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new os,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,v=y*4,_=g.clippingState||null;l.value=_,_=u(p,h,v,d);for(let w=0;w!==v;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function i2(n){let t=new WeakMap;function e(o,a){return a===la?o.mapping=ao:a===bh&&(o.mapping=lo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===la||a===bh)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ef(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var pa=class extends Xl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},to=4,c0=[.125,.215,.35,.446,.526,.582],ur=20,nh=new pa,u0=new ae,ih=null,sh=0,rh=0,oh=!1,ar=(1+Math.sqrt(5))/2,jr=1/ar,h0=[new D(-ar,jr,0),new D(ar,jr,0),new D(-jr,0,ar),new D(jr,0,ar),new D(0,ar,-jr),new D(0,ar,jr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],po=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ih,sh,rh),this._renderer.xr.enabled=oh,t.scissorTest=!1,bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ao||t.mapping===lo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:ms,format:Kn,colorSpace:_o,depthBuffer:!1},s=f0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=f0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s2(r)),this._blurMaterial=r2(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,nh)}_sceneToCubeUV(t,e,i,s){let a=new Gn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(u0),u.toneMapping=Ds,u.autoClear=!1;let d=new li({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),p=new ee(new fa,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(u0),x=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):y===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let v=this._cubeSize;bl(s,y*v,g>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ao||t.mapping===lo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=d0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,nh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=h0[(s-r-1)%h0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ee(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ur-1),x=r/p,m=isFinite(r)?1+Math.floor(u*x):ur;m>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ur}`);let g=[],y=0;for(let E=0;E<ur;++E){let R=E/x,b=Math.exp(-R*R/2);g.push(b),E===0?y+=b:E<m&&(y+=2*b)}for(let E=0;E<g.length;E++)g[E]=g[E]/y;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-i;let _=this._sizeLods[s],w=3*_*(s>v-to?s-v+to:0),M=4*(this._cubeSize-_);bl(e,w,M,3*_,2*_),l.setRenderTarget(e),l.render(f,nh)}};function s2(n){let t=[],e=[],i=[],s=n,r=n-to+1+c0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-to?l=c0[o-n+to-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*d),v=new Float32Array(m*p*d),_=new Float32Array(g*p*d);for(let M=0;M<d;M++){let E=M%3*2/3-1,R=M>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(b,x*p*M),v.set(h,m*p*M);let S=[M,M,M,M,M,M];_.set(S,g*p*M)}let w=new ve;w.setAttribute("position",new Je(y,x)),w.setAttribute("uv",new Je(v,m)),w.setAttribute("faceIndex",new Je(_,g)),t.push(w),s>to&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function f0(n,t,e){let i=new gi(n,t,e);return i.texture.mapping=fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function r2(n,t,e){let i=new Float32Array(ur),s=new D(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qf(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function d0(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qf(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function p0(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function qf(){return`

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
	`}function o2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===la||l===bh,u=l===ao||l===lo;if(c||u){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new po(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new po(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function a2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&na("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function l2(n,t,e,i){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);for(let p in h.morphAttributes){let x=h.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)t.update(h[p],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let x=d[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(f){let h=[],d=f.index,p=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let w=y[v+0],M=y[v+1],E=y[v+2];h.push(w,M,M,E,E,w)}}else if(p!==void 0){let y=p.array;x=p.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let w=v+0,M=v+1,E=v+2;h.push(w,M,M,E,E,w)}}else return;let m=new(um(h)?ql:Wl)(h,1);m.version=x;let g=r.get(f);g&&t.remove(g),r.set(f,m)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function c2(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*o,p),e.update(d,i,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,i,1)}function f(h,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)c(h[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,x,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y]*x[y];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function u2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function h2(n,t,e){let i=new WeakMap,s=new le;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*w*4*f),E=new Gl(M,_,w,f);E.type=Vi,E.needsUpdate=!0;let R=v*4;for(let S=0;S<f;S++){let I=m[S],F=g[S],N=y[S],k=_*w*4*S;for(let X=0;X<I.count;X++){let G=X*R;d===!0&&(s.fromBufferAttribute(I,X),M[k+G+0]=s.x,M[k+G+1]=s.y,M[k+G+2]=s.z,M[k+G+3]=0),p===!0&&(s.fromBufferAttribute(F,X),M[k+G+4]=s.x,M[k+G+5]=s.y,M[k+G+6]=s.z,M[k+G+7]=0),x===!0&&(s.fromBufferAttribute(N,X),M[k+G+8]=s.x,M[k+G+9]=s.y,M[k+G+10]=s.z,M[k+G+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:E,size:new at(_,w)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function f2(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var $l=class extends Ln{constructor(t,e,i,s,r,o,a,l,c,u=io){if(u!==io&&u!==uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===io&&(i=fr),i===void 0&&u===uo&&(i=co),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Jn,this.minFilter=l!==void 0?l:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pm=new Ln,m0=new $l(1,1),mm=new Gl,gm=new Qh,vm=new Yl,g0=[],v0=[],x0=new Float32Array(16),y0=new Float32Array(9),_0=new Float32Array(4);function wo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=g0[s];if(r===void 0&&(r=new Float32Array(s),g0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function pc(n,t){let e=v0[t];e===void 0&&(e=new Int32Array(t),v0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function d2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function p2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function m2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function g2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function v2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,i))return;_0.set(i),n.uniformMatrix2fv(this.addr,!1,_0),xn(e,i)}}function x2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,i))return;y0.set(i),n.uniformMatrix3fv(this.addr,!1,y0),xn(e,i)}}function y2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(vn(e,i))return;x0.set(i),n.uniformMatrix4fv(this.addr,!1,x0),xn(e,i)}}function _2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function M2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function b2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function S2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function E2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function T2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function A2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function R2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(m0.compareFunction=cm,r=m0):r=pm,e.setTexture2D(t||r,s)}function C2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gm,s)}function P2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vm,s)}function I2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||mm,s)}function L2(n){switch(n){case 5126:return d2;case 35664:return p2;case 35665:return m2;case 35666:return g2;case 35674:return v2;case 35675:return x2;case 35676:return y2;case 5124:case 35670:return _2;case 35667:case 35671:return M2;case 35668:case 35672:return b2;case 35669:case 35673:return w2;case 5125:return S2;case 36294:return E2;case 36295:return T2;case 36296:return A2;case 35678:case 36198:case 36298:case 36306:case 35682:return R2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return I2}}function D2(n,t){n.uniform1fv(this.addr,t)}function U2(n,t){let e=wo(t,this.size,2);n.uniform2fv(this.addr,e)}function F2(n,t){let e=wo(t,this.size,3);n.uniform3fv(this.addr,e)}function N2(n,t){let e=wo(t,this.size,4);n.uniform4fv(this.addr,e)}function O2(n,t){let e=wo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function z2(n,t){let e=wo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function B2(n,t){let e=wo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k2(n,t){n.uniform1iv(this.addr,t)}function H2(n,t){n.uniform2iv(this.addr,t)}function V2(n,t){n.uniform3iv(this.addr,t)}function G2(n,t){n.uniform4iv(this.addr,t)}function W2(n,t){n.uniform1uiv(this.addr,t)}function q2(n,t){n.uniform2uiv(this.addr,t)}function X2(n,t){n.uniform3uiv(this.addr,t)}function Y2(n,t){n.uniform4uiv(this.addr,t)}function $2(n,t,e){let i=this.cache,s=t.length,r=pc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pm,r[o])}function Z2(n,t,e){let i=this.cache,s=t.length,r=pc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gm,r[o])}function K2(n,t,e){let i=this.cache,s=t.length,r=pc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vm,r[o])}function J2(n,t,e){let i=this.cache,s=t.length,r=pc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mm,r[o])}function j2(n){switch(n){case 5126:return D2;case 35664:return U2;case 35665:return F2;case 35666:return N2;case 35674:return O2;case 35675:return z2;case 35676:return B2;case 5124:case 35670:return k2;case 35667:case 35671:return H2;case 35668:case 35672:return V2;case 35669:case 35673:return G2;case 5125:return W2;case 36294:return q2;case 36295:return X2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return $2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return K2;case 36289:case 36303:case 36311:case 36292:return J2}}var nf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=L2(e.type)}},sf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j2(e.type)}},rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ah=/(\w+)(\])?(\[|\.)?/g;function M0(n,t){n.seq.push(t),n.map[t.id]=t}function Q2(n,t,e){let i=n.name,s=i.length;for(ah.lastIndex=0;;){let r=ah.exec(i),o=ah.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){M0(e,c===void 0?new nf(a,n,t):new sf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new rf(a),M0(e,f)),e=f}}}var ro=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q2(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function b0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var tM=37297,eM=0;function nM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var w0=new pe;function iM(n){De._getMatrix(w0,De.workingColorSpace,n);let t=`mat3( ${w0.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case dc:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function S0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+nM(n.getShaderSource(t),o)}else return s}function sM(n,t){let e=iM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rM(n,t){let e;switch(t){case Pv:e="Linear";break;case Iv:e="Reinhard";break;case Lv:e="Cineon";break;case Dv:e="ACESFilmic";break;case Fv:e="AgX";break;case Nv:e="Neutral";break;case Uv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wl=new D;function oM(){De.getLuminanceCoefficients(wl);let n=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function lM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ia(n){return n!==""}function E0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function T0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uM=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(n){return n.replace(uM,fM)}var hM=new Map;function fM(n,t){let e=Jt[t];if(e===void 0){let i=hM.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return of(e)}var dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function A0(n){return n.replace(dM,pM)}function pM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function R0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function mM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===K0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hv?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===rs&&(t="SHADOWMAP_TYPE_VSM"),t}function gM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ao:case lo:t="ENVMAP_TYPE_CUBE";break;case fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vM(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case lo:t="ENVMAP_MODE_REFRACTION";break}return t}function xM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case J0:t="ENVMAP_BLENDING_MULTIPLY";break;case Rv:t="ENVMAP_BLENDING_MIX";break;case Cv:t="ENVMAP_BLENDING_ADD";break}return t}function yM(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _M(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mM(e),c=gM(e),u=vM(e),f=xM(e),h=yM(e),d=aM(e),p=lM(r),x=s.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ia).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ia).join(`
`),g.length>0&&(g+=`
`)):(m=[R0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),g=[R0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ds?"#define TONE_MAPPING":"",e.toneMapping!==Ds?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ds?rM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,sM("linearToOutputTexel",e.outputColorSpace),oM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),o=of(o),o=E0(o,e),o=T0(o,e),a=of(a),a=E0(a,e),a=T0(a,e),o=A0(o),a=A0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=y+m+o,_=y+g+a,w=b0(s,s.VERTEX_SHADER,v),M=b0(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(w).trim(),k=s.getShaderInfoLog(M).trim(),X=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,M);else{let Q=S0(s,w,"vertex"),Y=S0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+Q+`
`+Y)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||k==="")&&(G=!1);G&&(I.diagnostics={runnable:X,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:g}})}s.deleteShader(w),s.deleteShader(M),R=new ro(s,x),b=cM(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,tM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}var MM=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lf(t),e.set(t,i)),i}},lf=class{constructor(t){this.id=MM++,this.code=t,this.usedTimes=0}};function bM(n,t,e,i,s,r,o){let a=new ha,l=new af,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,I,F,N){let k=F.fog,X=N.geometry,G=b.isMeshStandardMaterial?F.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),Y=Q&&Q.mapping===fc?Q.image.height:null,O=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let j=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,it=j!==void 0?j.length:0,yt=0;X.morphAttributes.position!==void 0&&(yt=1),X.morphAttributes.normal!==void 0&&(yt=2),X.morphAttributes.color!==void 0&&(yt=3);let re,K,rt,gt;if(O){let Ce=Hi[O];re=Ce.vertexShader,K=Ce.fragmentShader}else re=b.vertexShader,K=b.fragmentShader,l.update(b),rt=l.getVertexShaderID(b),gt=l.getFragmentShaderID(b);let z=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),dt=N.isInstancedMesh===!0,ft=N.isBatchedMesh===!0,Nt=!!b.map,st=!!b.matcap,mt=!!Q,L=!!b.aoMap,Lt=!!b.lightMap,ht=!!b.bumpMap,Dt=!!b.normalMap,_t=!!b.displacementMap,Qt=!!b.emissiveMap,Vt=!!b.metalnessMap,P=!!b.roughnessMap,A=b.anisotropy>0,$=b.clearcoat>0,lt=b.dispersion>0,vt=b.iridescence>0,ct=b.sheen>0,kt=b.transmission>0,Tt=A&&!!b.anisotropyMap,Ot=$&&!!b.clearcoatMap,xe=$&&!!b.clearcoatNormalMap,Mt=$&&!!b.clearcoatRoughnessMap,Wt=vt&&!!b.iridescenceMap,Kt=vt&&!!b.iridescenceThicknessMap,te=ct&&!!b.sheenColorMap,Gt=ct&&!!b.sheenRoughnessMap,_e=!!b.specularMap,fe=!!b.specularColorMap,Re=!!b.specularIntensityMap,H=kt&&!!b.transmissionMap,Rt=kt&&!!b.thicknessMap,J=!!b.gradientMap,ut=!!b.alphaMap,Pt=b.alphaTest>0,Ut=!!b.alphaHash,ce=!!b.extensions,$e=Ds;b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&($e=n.toneMapping);let bn={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:K,defines:b.defines,customVertexShaderID:rt,customFragmentShaderID:gt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ft,batchingColor:ft&&N._colorsTexture!==null,instancing:dt,instancingColor:dt&&N.instanceColor!==null,instancingMorph:dt&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:_o,alphaToCoverage:!!b.alphaToCoverage,map:Nt,matcap:st,envMap:mt,envMapMode:mt&&Q.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:Lt,bumpMap:ht,normalMap:Dt,displacementMap:h&&_t,emissiveMap:Qt,normalMapObjectSpace:Dt&&b.normalMapType===kv,normalMapTangentSpace:Dt&&b.normalMapType===lm,metalnessMap:Vt,roughnessMap:P,anisotropy:A,anisotropyMap:Tt,clearcoat:$,clearcoatMap:Ot,clearcoatNormalMap:xe,clearcoatRoughnessMap:Mt,dispersion:lt,iridescence:vt,iridescenceMap:Wt,iridescenceThicknessMap:Kt,sheen:ct,sheenColorMap:te,sheenRoughnessMap:Gt,specularMap:_e,specularColorMap:fe,specularIntensityMap:Re,transmission:kt,transmissionMap:H,thicknessMap:Rt,gradientMap:J,opaque:b.transparent===!1&&b.blending===no&&b.alphaToCoverage===!1,alphaMap:ut,alphaTest:Pt,alphaHash:Ut,combine:b.combine,mapUv:Nt&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Lt&&x(b.lightMap.channel),bumpMapUv:ht&&x(b.bumpMap.channel),normalMapUv:Dt&&x(b.normalMap.channel),displacementMapUv:_t&&x(b.displacementMap.channel),emissiveMapUv:Qt&&x(b.emissiveMap.channel),metalnessMapUv:Vt&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:Tt&&x(b.anisotropyMap.channel),clearcoatMapUv:Ot&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:te&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(b.sheenRoughnessMap.channel),specularMapUv:_e&&x(b.specularMap.channel),specularColorMapUv:fe&&x(b.specularColorMap.channel),specularIntensityMapUv:Re&&x(b.specularIntensityMap.channel),transmissionMapUv:H&&x(b.transmissionMap.channel),thicknessMapUv:Rt&&x(b.thicknessMap.channel),alphaMapUv:ut&&x(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Dt||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Nt||ut),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:W,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:yt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Nt&&b.map.isVideoTexture===!0&&De.getTransfer(b.map.colorSpace)===Ge,decodeVideoTextureEmissive:Qt&&b.emissiveMap.isVideoTexture===!0&&De.getTransfer(b.emissiveMap.colorSpace)===Ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Pe,flipSided:b.side===ri,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ce&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&b.extensions.multiDraw===!0||ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return bn.vertexUv1s=c.has(1),bn.vertexUv2s=c.has(2),bn.vertexUv3s=c.has(3),c.clear(),bn}function g(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let S=p[b.type],I;if(S){let F=Hi[S];I=fx.clone(F.uniforms)}else I=b.uniforms;return I}function w(b,S){let I;for(let F=0,N=u.length;F<N;F++){let k=u[F];if(k.cacheKey===S){I=k,++I.usedTimes;break}}return I===void 0&&(I=new _M(n,S,b,r),u.push(I)),I}function M(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function E(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:R}}function wM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function SM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function C0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function P0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,h,d,p,x,m){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:h,material:d,groupOrder:p,renderOrder:f.renderOrder,z:x,group:m},n[t]=g):(g.id=f.id,g.object=f,g.geometry=h,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=x,g.group=m),t++,g}function a(f,h,d,p,x,m){let g=o(f,h,d,p,x,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(f,h,d,p,x,m){let g=o(f,h,d,p,x,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(f,h){e.length>1&&e.sort(f||SM),i.length>1&&i.sort(h||C0),s.length>1&&s.sort(h||C0)}function u(){for(let f=t,h=n.length;f<h;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function EM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new P0,n.set(i,[o])):s>=r.length?(o=new P0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function TM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ae};break;case"SpotLight":e={position:new D,direction:new D,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function AM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var RM=0;function CM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function PM(n){let t=new TM,e=AM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ye,o=new ye;function a(c){let u=0,f=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,v=0,_=0,w=0,M=0,E=0;c.sort(CM);for(let b=0,S=c.length;b<S;b++){let I=c[b],F=I.color,N=I.intensity,k=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=F.r*N,f+=F.g*N,h+=F.b*N;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],N);E++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,Y=e.get(I);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=I.shadow.matrix,y++}i.directional[d]=G,d++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(F).multiplyScalar(N),G.distance=k,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[x]=G;let Q=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,Q.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[x]=Q.matrix,I.castShadow){let Y=e.get(I);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=X,_++}x++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(F).multiplyScalar(N),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Q=I.shadow,Y=e.get(I);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=I.shadow.matrix,v++}i.point[p]=G,p++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(N),G.groundColor.copy(I.groundColor).multiplyScalar(N),i.hemi[g]=G,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let R=i.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==g||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,R.directionalLength=d,R.pointLength=p,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=g,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=E,i.version=RM++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,m=u.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let v=c[g];if(v.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function I0(n){let t=new PM(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function IM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new I0(n),t.set(s,[a])):r>=o.length?(a=new I0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cf=class extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uf=class extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`;function UM(n,t,e){let i=new da,s=new at,r=new at,o=new le,a=new cf({depthPacking:Bv}),l=new uf,c={},u=e.maxTextureSize,f={[Us]:ri,[ri]:Us,[Pe]:Pe},h=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:LM,fragmentShader:DM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=K0;let g=this.type;this.render=function(M,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Gi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=g!==rs&&this.type===rs,k=g===rs&&this.type!==rs;for(let X=0,G=M.length;X<G;X++){let Q=M[X],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let O=Y.getFrameExtents();if(s.multiply(O),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,Y.mapSize.y=r.y)),Y.map===null||N===!0||k===!0){let it=this.type!==rs?{minFilter:Jn,magFilter:Jn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new gi(s.x,s.y,it),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let j=Y.getViewportCount();for(let it=0;it<j;it++){let yt=Y.getViewport(it);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),F.viewport(o),Y.updateMatrices(Q,it),i=Y.getFrustum(),_(E,R,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===rs&&y(Y,R),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,I)};function y(M,E){let R=t.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new gi(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,R,h,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,R,d,x,null)}function v(M,E,R,b){let S=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)S=I;else if(S=R.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=S.uuid,N=E.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let X=k[N];X===void 0&&(X=S.clone(),k[N]=X,E.addEventListener("dispose",w)),S=X}if(S.visible=E.visible,S.wireframe=E.wireframe,b===rs?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:f[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=n.properties.get(S);F.light=R}return S}function _(M,E,R,b,S){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===rs)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let N=t.update(M),k=M.material;if(Array.isArray(k)){let X=N.groups;for(let G=0,Q=X.length;G<Q;G++){let Y=X[G],O=k[Y.materialIndex];if(O&&O.visible){let j=v(M,O,b,S);M.onBeforeShadow(n,M,E,R,N,j,Y),n.renderBufferDirect(R,null,N,j,M,Y),M.onAfterShadow(n,M,E,R,N,j,Y)}}}else if(k.visible){let X=v(M,k,b,S);M.onBeforeShadow(n,M,E,R,N,X,null),n.renderBufferDirect(R,null,N,X,M,null),M.onAfterShadow(n,M,E,R,N,X,null)}}let F=M.children;for(let N=0,k=F.length;N<k;N++)_(F[N],E,R,b,S)}function w(M){M.target.removeEventListener("dispose",w);for(let R in c){let b=c[R],S=M.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var FM={[mh]:gh,[vh]:_h,[xh]:Mh,[oo]:yh,[gh]:mh,[_h]:vh,[Mh]:xh,[yh]:oo};function NM(n,t){function e(){let H=!1,Rt=new le,J=null,ut=new le(0,0,0,0);return{setMask:function(Pt){J!==Pt&&!H&&(n.colorMask(Pt,Pt,Pt,Pt),J=Pt)},setLocked:function(Pt){H=Pt},setClear:function(Pt,Ut,ce,$e,bn){bn===!0&&(Pt*=$e,Ut*=$e,ce*=$e),Rt.set(Pt,Ut,ce,$e),ut.equals(Rt)===!1&&(n.clearColor(Pt,Ut,ce,$e),ut.copy(Rt))},reset:function(){H=!1,J=null,ut.set(-1,0,0,0)}}}function i(){let H=!1,Rt=!1,J=null,ut=null,Pt=null;return{setReversed:function(Ut){if(Rt!==Ut){let ce=t.get("EXT_clip_control");Rt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);let $e=Pt;Pt=null,this.setClear($e)}Rt=Ut},getReversed:function(){return Rt},setTest:function(Ut){Ut?z(n.DEPTH_TEST):W(n.DEPTH_TEST)},setMask:function(Ut){J!==Ut&&!H&&(n.depthMask(Ut),J=Ut)},setFunc:function(Ut){if(Rt&&(Ut=FM[Ut]),ut!==Ut){switch(Ut){case mh:n.depthFunc(n.NEVER);break;case gh:n.depthFunc(n.ALWAYS);break;case vh:n.depthFunc(n.LESS);break;case oo:n.depthFunc(n.LEQUAL);break;case xh:n.depthFunc(n.EQUAL);break;case yh:n.depthFunc(n.GEQUAL);break;case _h:n.depthFunc(n.GREATER);break;case Mh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=Ut}},setLocked:function(Ut){H=Ut},setClear:function(Ut){Pt!==Ut&&(Rt&&(Ut=1-Ut),n.clearDepth(Ut),Pt=Ut)},reset:function(){H=!1,J=null,ut=null,Pt=null,Rt=!1}}}function s(){let H=!1,Rt=null,J=null,ut=null,Pt=null,Ut=null,ce=null,$e=null,bn=null;return{setTest:function(Ce){H||(Ce?z(n.STENCIL_TEST):W(n.STENCIL_TEST))},setMask:function(Ce){Rt!==Ce&&!H&&(n.stencilMask(Ce),Rt=Ce)},setFunc:function(Ce,tn,yi){(J!==Ce||ut!==tn||Pt!==yi)&&(n.stencilFunc(Ce,tn,yi),J=Ce,ut=tn,Pt=yi)},setOp:function(Ce,tn,yi){(Ut!==Ce||ce!==tn||$e!==yi)&&(n.stencilOp(Ce,tn,yi),Ut=Ce,ce=tn,$e=yi)},setLocked:function(Ce){H=Ce},setClear:function(Ce){bn!==Ce&&(n.clearStencil(Ce),bn=Ce)},reset:function(){H=!1,Rt=null,J=null,ut=null,Pt=null,Ut=null,ce=null,$e=null,bn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,v=null,_=null,w=null,M=null,E=new ae(0,0,0),R=0,b=!1,S=null,I=null,F=null,N=null,k=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=Q>=2);let O=null,j={},it=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),re=new le().fromArray(it),K=new le().fromArray(yt);function rt(H,Rt,J,ut){let Pt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(H,Ut),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ce=0;ce<J;ce++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(Rt+ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return Ut}let gt={};gt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(oo),ht(!1),Dt(Up),z(n.CULL_FACE),L(Gi);function z(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function W(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function dt(H,Rt){return f[H]!==Rt?(n.bindFramebuffer(H,Rt),f[H]=Rt,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Rt),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ft(H,Rt){let J=d,ut=!1;if(H){J=h.get(Rt),J===void 0&&(J=[],h.set(Rt,J));let Pt=H.textures;if(J.length!==Pt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,ce=Pt.length;Ut<ce;Ut++)J[Ut]=n.COLOR_ATTACHMENT0+Ut;J.length=Pt.length,ut=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ut=!0);ut&&n.drawBuffers(J)}function Nt(H){return p!==H?(n.useProgram(H),p=H,!0):!1}let st={[lr]:n.FUNC_ADD,[fv]:n.FUNC_SUBTRACT,[dv]:n.FUNC_REVERSE_SUBTRACT};st[pv]=n.MIN,st[mv]=n.MAX;let mt={[gv]:n.ZERO,[ps]:n.ONE,[vv]:n.SRC_COLOR,[ph]:n.SRC_ALPHA,[wv]:n.SRC_ALPHA_SATURATE,[Mv]:n.DST_COLOR,[yv]:n.DST_ALPHA,[xv]:n.ONE_MINUS_SRC_COLOR,[Ii]:n.ONE_MINUS_SRC_ALPHA,[bv]:n.ONE_MINUS_DST_COLOR,[_v]:n.ONE_MINUS_DST_ALPHA,[Sv]:n.CONSTANT_COLOR,[Ev]:n.ONE_MINUS_CONSTANT_COLOR,[Tv]:n.CONSTANT_ALPHA,[Av]:n.ONE_MINUS_CONSTANT_ALPHA};function L(H,Rt,J,ut,Pt,Ut,ce,$e,bn,Ce){if(H===Gi){x===!0&&(W(n.BLEND),x=!1);return}if(x===!1&&(z(n.BLEND),x=!0),H!==ds){if(H!==m||Ce!==b){if((g!==lr||_!==lr)&&(n.blendEquation(n.FUNC_ADD),g=lr,_=lr),Ce)switch(H){case no:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFunc(n.ONE,n.ONE);break;case Fp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Np:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case no:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Fp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Np:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,v=null,w=null,M=null,E.set(0,0,0),R=0,m=H,b=Ce}return}Pt=Pt||Rt,Ut=Ut||J,ce=ce||ut,(Rt!==g||Pt!==_)&&(n.blendEquationSeparate(st[Rt],st[Pt]),g=Rt,_=Pt),(J!==y||ut!==v||Ut!==w||ce!==M)&&(n.blendFuncSeparate(mt[J],mt[ut],mt[Ut],mt[ce]),y=J,v=ut,w=Ut,M=ce),($e.equals(E)===!1||bn!==R)&&(n.blendColor($e.r,$e.g,$e.b,bn),E.copy($e),R=bn),m=H,b=!1}function Lt(H,Rt){H.side===Pe?W(n.CULL_FACE):z(n.CULL_FACE);let J=H.side===ri;Rt&&(J=!J),ht(J),H.blending===no&&H.transparent===!1?L(Gi):L(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let ut=H.stencilWrite;a.setTest(ut),ut&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Qt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):W(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(H){S!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),S=H)}function Dt(H){H!==cv?(z(n.CULL_FACE),H!==I&&(H===Up?n.cullFace(n.BACK):H===uv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):W(n.CULL_FACE),I=H}function _t(H){H!==F&&(G&&n.lineWidth(H),F=H)}function Qt(H,Rt,J){H?(z(n.POLYGON_OFFSET_FILL),(N!==Rt||k!==J)&&(n.polygonOffset(Rt,J),N=Rt,k=J)):W(n.POLYGON_OFFSET_FILL)}function Vt(H){H?z(n.SCISSOR_TEST):W(n.SCISSOR_TEST)}function P(H){H===void 0&&(H=n.TEXTURE0+X-1),O!==H&&(n.activeTexture(H),O=H)}function A(H,Rt,J){J===void 0&&(O===null?J=n.TEXTURE0+X-1:J=O);let ut=j[J];ut===void 0&&(ut={type:void 0,texture:void 0},j[J]=ut),(ut.type!==H||ut.texture!==Rt)&&(O!==J&&(n.activeTexture(J),O=J),n.bindTexture(H,Rt||gt[H]),ut.type=H,ut.texture=Rt)}function $(){let H=j[O];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Kt(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(H){re.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),re.copy(H))}function Gt(H){K.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function _e(H,Rt){let J=c.get(Rt);J===void 0&&(J=new WeakMap,c.set(Rt,J));let ut=J.get(H);ut===void 0&&(ut=n.getUniformBlockIndex(Rt,H.name),J.set(H,ut))}function fe(H,Rt){let ut=c.get(Rt).get(H);l.get(Rt)!==ut&&(n.uniformBlockBinding(Rt,ut,H.__bindingPointIndex),l.set(Rt,ut))}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},O=null,j={},f={},h=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,v=null,_=null,w=null,M=null,E=new ae(0,0,0),R=0,b=!1,S=null,I=null,F=null,N=null,k=null,re.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:W,bindFramebuffer:dt,drawBuffers:ft,useProgram:Nt,setBlending:L,setMaterial:Lt,setFlipSided:ht,setCullFace:Dt,setLineWidth:_t,setPolygonOffset:Qt,setScissorTest:Vt,activeTexture:P,bindTexture:A,unbindTexture:$,compressedTexImage2D:lt,compressedTexImage3D:vt,texImage2D:Wt,texImage3D:Kt,updateUBOMapping:_e,uniformBlockBinding:fe,texStorage2D:xe,texStorage3D:Mt,texSubImage2D:ct,texSubImage3D:kt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ot,scissor:te,viewport:Gt,reset:Re}}function L0(n,t,e,i){let s=OM(i);switch(e){case nm:return n*t;case sm:return n*t;case rm:return n*t*2;case Hf:return n*t/s.components*s.byteLength;case Vf:return n*t/s.components*s.byteLength;case om:return n*t*2/s.components*s.byteLength;case Gf:return n*t*2/s.components*s.byteLength;case im:return n*t*3/s.components*s.byteLength;case Kn:return n*t*4/s.components*s.byteLength;case Wf:return n*t*4/s.components*s.byteLength;case Dl:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fl:case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sh:case Th:return Math.max(n,16)*Math.max(t,8)/4;case wh:case Eh:return Math.max(n,8)*Math.max(t,8)/2;case Ah:case Rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case zh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ol:case Wh:case qh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case am:case Xh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yh:case $h:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function OM(n){switch(n){case oi:case Q0:return{byteLength:1,components:1};case ua:case tm:case ms:return{byteLength:2,components:1};case Bf:case kf:return{byteLength:2,components:4};case fr:case zf:case Vi:return{byteLength:4,components:1};case em:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function zM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return d?new OffscreenCanvas(P,A):Hl("canvas")}function x(P,A,$){let lt=1,vt=Vt(P);if((vt.width>$||vt.height>$)&&(lt=$/Math.max(vt.width,vt.height)),lt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(lt*vt.width),kt=Math.floor(lt*vt.height);f===void 0&&(f=p(ct,kt));let Tt=A?p(ct,kt):f;return Tt.width=ct,Tt.height=kt,Tt.getContext("2d").drawImage(P,0,0,ct,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ct+"x"+kt+")."),Tt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,A,$,lt,vt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ct=A;if(A===n.RED&&($===n.FLOAT&&(ct=n.R32F),$===n.HALF_FLOAT&&(ct=n.R16F),$===n.UNSIGNED_BYTE&&(ct=n.R8)),A===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ct=n.R8UI),$===n.UNSIGNED_SHORT&&(ct=n.R16UI),$===n.UNSIGNED_INT&&(ct=n.R32UI),$===n.BYTE&&(ct=n.R8I),$===n.SHORT&&(ct=n.R16I),$===n.INT&&(ct=n.R32I)),A===n.RG&&($===n.FLOAT&&(ct=n.RG32F),$===n.HALF_FLOAT&&(ct=n.RG16F),$===n.UNSIGNED_BYTE&&(ct=n.RG8)),A===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ct=n.RG8UI),$===n.UNSIGNED_SHORT&&(ct=n.RG16UI),$===n.UNSIGNED_INT&&(ct=n.RG32UI),$===n.BYTE&&(ct=n.RG8I),$===n.SHORT&&(ct=n.RG16I),$===n.INT&&(ct=n.RG32I)),A===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),$===n.UNSIGNED_INT&&(ct=n.RGB32UI),$===n.BYTE&&(ct=n.RGB8I),$===n.SHORT&&(ct=n.RGB16I),$===n.INT&&(ct=n.RGB32I)),A===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),$===n.UNSIGNED_INT&&(ct=n.RGBA32UI),$===n.BYTE&&(ct=n.RGBA8I),$===n.SHORT&&(ct=n.RGBA16I),$===n.INT&&(ct=n.RGBA32I)),A===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),A===n.RGBA){let kt=vt?dc:De.getTransfer(lt);$===n.FLOAT&&(ct=n.RGBA32F),$===n.HALF_FLOAT&&(ct=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ct=kt===Ge?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(P,A){let $;return P?A===null||A===fr||A===co?$=n.DEPTH24_STENCIL8:A===Vi?$=n.DEPTH32F_STENCIL8:A===ua&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fr||A===co?$=n.DEPTH_COMPONENT24:A===Vi?$=n.DEPTH_COMPONENT32F:A===ua&&($=n.DEPTH_COMPONENT16),$}function w(P,A){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jn&&P.minFilter!==on?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function M(P){let A=P.target;A.removeEventListener("dispose",M),R(A),A.isVideoTexture&&u.delete(A)}function E(P){let A=P.target;A.removeEventListener("dispose",E),S(A)}function R(P){let A=i.get(P);if(A.__webglInit===void 0)return;let $=P.source,lt=h.get($);if(lt){let vt=lt[A.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&b(P),Object.keys(lt).length===0&&h.delete($)}i.remove(P)}function b(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let $=P.source,lt=h.get($);delete lt[A.__cacheKey],o.memory.textures--}function S(P){let A=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let vt=0;vt<A.__webglFramebuffer[lt].length;vt++)n.deleteFramebuffer(A.__webglFramebuffer[lt][vt]);else n.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)n.deleteFramebuffer(A.__webglFramebuffer[lt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let $=P.textures;for(let lt=0,vt=$.length;lt<vt;lt++){let ct=i.get($[lt]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),o.memory.textures--),i.remove($[lt])}i.remove(P)}let I=0;function F(){I=0}function N(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function k(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function X(P,A){let $=i.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){let lt=P.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K($,P,A);return}}e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+A)}function G(P,A){let $=i.get(P);if(P.version>0&&$.__version!==P.version){K($,P,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+A)}function Q(P,A){let $=i.get(P);if(P.version>0&&$.__version!==P.version){K($,P,A);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+A)}function Y(P,A){let $=i.get(P);if(P.version>0&&$.__version!==P.version){rt($,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+A)}let O={[wi]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[ca]:n.MIRRORED_REPEAT},j={[Jn]:n.NEAREST,[Ov]:n.NEAREST_MIPMAP_NEAREST,[il]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Lu]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},it={[Hv]:n.NEVER,[Yv]:n.ALWAYS,[Vv]:n.LESS,[cm]:n.LEQUAL,[Gv]:n.EQUAL,[Xv]:n.GEQUAL,[Wv]:n.GREATER,[qv]:n.NOTEQUAL};function yt(P,A){if(A.type===Vi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===on||A.magFilter===Lu||A.magFilter===il||A.magFilter===Pi||A.minFilter===on||A.minFilter===Lu||A.minFilter===il||A.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,O[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,O[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,O[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,j[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,j[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,it[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Jn||A.minFilter!==il&&A.minFilter!==Pi||A.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function re(P,A){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",M));let lt=A.source,vt=h.get(lt);vt===void 0&&(vt={},h.set(lt,vt));let ct=k(A);if(ct!==P.__cacheKey){vt[ct]===void 0&&(vt[ct]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),vt[ct].usedTimes++;let kt=vt[P.__cacheKey];kt!==void 0&&(vt[P.__cacheKey].usedTimes--,kt.usedTimes===0&&b(A)),P.__cacheKey=ct,P.__webglTexture=vt[ct].texture}return $}function K(P,A,$){let lt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=n.TEXTURE_3D);let vt=re(P,A),ct=A.source;e.bindTexture(lt,P.__webglTexture,n.TEXTURE0+$);let kt=i.get(ct);if(ct.version!==kt.__version||vt===!0){e.activeTexture(n.TEXTURE0+$);let Tt=De.getPrimaries(De.workingColorSpace),Ot=A.colorSpace===Ls?null:De.getPrimaries(A.colorSpace),xe=A.colorSpace===Ls||Tt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Mt=x(A.image,!1,s.maxTextureSize);Mt=Qt(A,Mt);let Wt=r.convert(A.format,A.colorSpace),Kt=r.convert(A.type),te=v(A.internalFormat,Wt,Kt,A.colorSpace,A.isVideoTexture);yt(lt,A);let Gt,_e=A.mipmaps,fe=A.isVideoTexture!==!0,Re=kt.__version===void 0||vt===!0,H=ct.dataReady,Rt=w(A,Mt);if(A.isDepthTexture)te=_(A.format===uo,A.type),Re&&(fe?e.texStorage2D(n.TEXTURE_2D,1,te,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,te,Mt.width,Mt.height,0,Wt,Kt,null));else if(A.isDataTexture)if(_e.length>0){fe&&Re&&e.texStorage2D(n.TEXTURE_2D,Rt,te,_e[0].width,_e[0].height);for(let J=0,ut=_e.length;J<ut;J++)Gt=_e[J],fe?H&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Gt.width,Gt.height,Wt,Kt,Gt.data):e.texImage2D(n.TEXTURE_2D,J,te,Gt.width,Gt.height,0,Wt,Kt,Gt.data);A.generateMipmaps=!1}else fe?(Re&&e.texStorage2D(n.TEXTURE_2D,Rt,te,Mt.width,Mt.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Wt,Kt,Mt.data)):e.texImage2D(n.TEXTURE_2D,0,te,Mt.width,Mt.height,0,Wt,Kt,Mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){fe&&Re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,te,_e[0].width,_e[0].height,Mt.depth);for(let J=0,ut=_e.length;J<ut;J++)if(Gt=_e[J],A.format!==Kn)if(Wt!==null)if(fe){if(H)if(A.layerUpdates.size>0){let Pt=L0(Gt.width,Gt.height,A.format,A.type);for(let Ut of A.layerUpdates){let ce=Gt.data.subarray(Ut*Pt/Gt.data.BYTES_PER_ELEMENT,(Ut+1)*Pt/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Ut,Gt.width,Gt.height,1,Wt,ce)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Gt.width,Gt.height,Mt.depth,Wt,Gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,te,Gt.width,Gt.height,Mt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Gt.width,Gt.height,Mt.depth,Wt,Kt,Gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,te,Gt.width,Gt.height,Mt.depth,0,Wt,Kt,Gt.data)}else{fe&&Re&&e.texStorage2D(n.TEXTURE_2D,Rt,te,_e[0].width,_e[0].height);for(let J=0,ut=_e.length;J<ut;J++)Gt=_e[J],A.format!==Kn?Wt!==null?fe?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Gt.width,Gt.height,Wt,Gt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,te,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?H&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Gt.width,Gt.height,Wt,Kt,Gt.data):e.texImage2D(n.TEXTURE_2D,J,te,Gt.width,Gt.height,0,Wt,Kt,Gt.data)}else if(A.isDataArrayTexture)if(fe){if(Re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,te,Mt.width,Mt.height,Mt.depth),H)if(A.layerUpdates.size>0){let J=L0(Mt.width,Mt.height,A.format,A.type);for(let ut of A.layerUpdates){let Pt=Mt.data.subarray(ut*J/Mt.data.BYTES_PER_ELEMENT,(ut+1)*J/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,Mt.width,Mt.height,1,Wt,Kt,Pt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Wt,Kt,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,te,Mt.width,Mt.height,Mt.depth,0,Wt,Kt,Mt.data);else if(A.isData3DTexture)fe?(Re&&e.texStorage3D(n.TEXTURE_3D,Rt,te,Mt.width,Mt.height,Mt.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Wt,Kt,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,te,Mt.width,Mt.height,Mt.depth,0,Wt,Kt,Mt.data);else if(A.isFramebufferTexture){if(Re)if(fe)e.texStorage2D(n.TEXTURE_2D,Rt,te,Mt.width,Mt.height);else{let J=Mt.width,ut=Mt.height;for(let Pt=0;Pt<Rt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,te,J,ut,0,Wt,Kt,null),J>>=1,ut>>=1}}else if(_e.length>0){if(fe&&Re){let J=Vt(_e[0]);e.texStorage2D(n.TEXTURE_2D,Rt,te,J.width,J.height)}for(let J=0,ut=_e.length;J<ut;J++)Gt=_e[J],fe?H&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Wt,Kt,Gt):e.texImage2D(n.TEXTURE_2D,J,te,Wt,Kt,Gt);A.generateMipmaps=!1}else if(fe){if(Re){let J=Vt(Mt);e.texStorage2D(n.TEXTURE_2D,Rt,te,J.width,J.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Wt,Kt,Mt)}else e.texImage2D(n.TEXTURE_2D,0,te,Wt,Kt,Mt);m(A)&&g(lt),kt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function rt(P,A,$){if(A.image.length!==6)return;let lt=re(P,A),vt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+$);let ct=i.get(vt);if(vt.version!==ct.__version||lt===!0){e.activeTexture(n.TEXTURE0+$);let kt=De.getPrimaries(De.workingColorSpace),Tt=A.colorSpace===Ls?null:De.getPrimaries(A.colorSpace),Ot=A.colorSpace===Ls||kt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let xe=A.isCompressedTexture||A.image[0].isCompressedTexture,Mt=A.image[0]&&A.image[0].isDataTexture,Wt=[];for(let ut=0;ut<6;ut++)!xe&&!Mt?Wt[ut]=x(A.image[ut],!0,s.maxCubemapSize):Wt[ut]=Mt?A.image[ut].image:A.image[ut],Wt[ut]=Qt(A,Wt[ut]);let Kt=Wt[0],te=r.convert(A.format,A.colorSpace),Gt=r.convert(A.type),_e=v(A.internalFormat,te,Gt,A.colorSpace),fe=A.isVideoTexture!==!0,Re=ct.__version===void 0||lt===!0,H=vt.dataReady,Rt=w(A,Kt);yt(n.TEXTURE_CUBE_MAP,A);let J;if(xe){fe&&Re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,_e,Kt.width,Kt.height);for(let ut=0;ut<6;ut++){J=Wt[ut].mipmaps;for(let Pt=0;Pt<J.length;Pt++){let Ut=J[Pt];A.format!==Kn?te!==null?fe?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,0,0,Ut.width,Ut.height,te,Ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,_e,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,0,0,Ut.width,Ut.height,te,Gt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt,_e,Ut.width,Ut.height,0,te,Gt,Ut.data)}}}else{if(J=A.mipmaps,fe&&Re){J.length>0&&Rt++;let ut=Vt(Wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,_e,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(Mt){fe?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Wt[ut].width,Wt[ut].height,te,Gt,Wt[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,_e,Wt[ut].width,Wt[ut].height,0,te,Gt,Wt[ut].data);for(let Pt=0;Pt<J.length;Pt++){let ce=J[Pt].image[ut].image;fe?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,0,0,ce.width,ce.height,te,Gt,ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,_e,ce.width,ce.height,0,te,Gt,ce.data)}}else{fe?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,te,Gt,Wt[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,_e,te,Gt,Wt[ut]);for(let Pt=0;Pt<J.length;Pt++){let Ut=J[Pt];fe?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,0,0,te,Gt,Ut.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Pt+1,_e,te,Gt,Ut.image[ut])}}}m(A)&&g(n.TEXTURE_CUBE_MAP),ct.__version=vt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function gt(P,A,$,lt,vt,ct){let kt=r.convert($.format,$.colorSpace),Tt=r.convert($.type),Ot=v($.internalFormat,kt,Tt,$.colorSpace),xe=i.get(A),Mt=i.get($);if(Mt.__renderTarget=A,!xe.__hasExternalTextures){let Wt=Math.max(1,A.width>>ct),Kt=Math.max(1,A.height>>ct);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,ct,Ot,Wt,Kt,A.depth,0,kt,Tt,null):e.texImage2D(vt,ct,Ot,Wt,Kt,0,kt,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Dt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,vt,Mt.__webglTexture,0,ht(A)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,vt,Mt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function z(P,A,$){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let lt=A.depthTexture,vt=lt&&lt.isDepthTexture?lt.type:null,ct=_(A.stencilBuffer,vt),kt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=ht(A);Dt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,ct,A.width,A.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,ct,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ct,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,P)}else{let lt=A.textures;for(let vt=0;vt<lt.length;vt++){let ct=lt[vt],kt=r.convert(ct.format,ct.colorSpace),Tt=r.convert(ct.type),Ot=v(ct.internalFormat,kt,Tt,ct.colorSpace),xe=ht(A);$&&Dt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,Ot,A.width,A.height):Dt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,Ot,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function W(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=i.get(A.depthTexture);lt.__renderTarget=A,(!lt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);let vt=lt.__webglTexture,ct=ht(A);if(A.depthTexture.format===io)Dt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,vt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,vt,0);else if(A.depthTexture.format===uo)Dt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,vt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function dt(P){let A=i.get(P),$=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let lt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){let vt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",vt)};lt.addEventListener("dispose",vt),A.__depthDisposeCallback=vt}A.__boundDepthTexture=lt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");W(A.__webglFramebuffer,P)}else if($){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=n.createRenderbuffer(),z(A.__webglDepthbuffer[lt],P,!1);else{let vt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),z(A.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,vt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(P,A,$){let lt=i.get(P);A!==void 0&&gt(lt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&dt(P)}function Nt(P){let A=P.texture,$=i.get(P),lt=i.get(A);P.addEventListener("dispose",E);let vt=P.textures,ct=P.isWebGLCubeRenderTarget===!0,kt=vt.length>1;if(kt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=A.version,o.memory.textures++),ct){$.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[Tt]=[];for(let Ot=0;Ot<A.mipmaps.length;Ot++)$.__webglFramebuffer[Tt][Ot]=n.createFramebuffer()}else $.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)$.__webglFramebuffer[Tt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(kt)for(let Tt=0,Ot=vt.length;Tt<Ot;Tt++){let xe=i.get(vt[Tt]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Dt(P)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Tt=0;Tt<vt.length;Tt++){let Ot=vt[Tt];$.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Tt]);let xe=r.convert(Ot.format,Ot.colorSpace),Mt=r.convert(Ot.type),Wt=v(Ot.internalFormat,xe,Mt,Ot.colorSpace,P.isXRRenderTarget===!0),Kt=ht(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Wt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,$.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),z($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),yt(n.TEXTURE_CUBE_MAP,A);for(let Tt=0;Tt<6;Tt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)gt($.__webglFramebuffer[Tt][Ot],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ot);else gt($.__webglFramebuffer[Tt],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(A)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Tt=0,Ot=vt.length;Tt<Ot;Tt++){let xe=vt[Tt],Mt=i.get(xe);e.bindTexture(n.TEXTURE_2D,Mt.__webglTexture),yt(n.TEXTURE_2D,xe),gt($.__webglFramebuffer,P,xe,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,0),m(xe)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Tt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,lt.__webglTexture),yt(Tt,A),A.mipmaps&&A.mipmaps.length>0)for(let Ot=0;Ot<A.mipmaps.length;Ot++)gt($.__webglFramebuffer[Ot],P,A,n.COLOR_ATTACHMENT0,Tt,Ot);else gt($.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,Tt,0);m(A)&&g(Tt),e.unbindTexture()}P.depthBuffer&&dt(P)}function st(P){let A=P.textures;for(let $=0,lt=A.length;$<lt;$++){let vt=A[$];if(m(vt)){let ct=y(P),kt=i.get(vt).__webglTexture;e.bindTexture(ct,kt),g(ct),e.unbindTexture()}}}let mt=[],L=[];function Lt(P){if(P.samples>0){if(Dt(P)===!1){let A=P.textures,$=P.width,lt=P.height,vt=n.COLOR_BUFFER_BIT,ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(P),Tt=A.length>1;if(Tt)for(let Ot=0;Ot<A.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ot=0;Ot<A.length;Ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let xe=i.get(A[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,$,lt,0,0,$,lt,vt,n.NEAREST),l===!0&&(mt.length=0,L.length=0,mt.push(n.COLOR_ATTACHMENT0+Ot),P.depthBuffer&&P.resolveDepthBuffer===!1&&(mt.push(ct),L.push(ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Ot=0;Ot<A.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let xe=i.get(A[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,xe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ht(P){return Math.min(s.maxSamples,P.samples)}function Dt(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _t(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Qt(P,A){let $=P.colorSpace,lt=P.format,vt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==_o&&$!==Ls&&(De.getTransfer($)===Ge?(lt!==Kn||vt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=Y,this.rebindTextures=ft,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Dt}function BM(n,t){function e(i,s=Ls){let r,o=De.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===Bf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===em)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Q0)return n.BYTE;if(i===tm)return n.SHORT;if(i===ua)return n.UNSIGNED_SHORT;if(i===zf)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===ms)return n.HALF_FLOAT;if(i===nm)return n.ALPHA;if(i===im)return n.RGB;if(i===Kn)return n.RGBA;if(i===sm)return n.LUMINANCE;if(i===rm)return n.LUMINANCE_ALPHA;if(i===io)return n.DEPTH_COMPONENT;if(i===uo)return n.DEPTH_STENCIL;if(i===Hf)return n.RED;if(i===Vf)return n.RED_INTEGER;if(i===om)return n.RG;if(i===Gf)return n.RG_INTEGER;if(i===Wf)return n.RGBA_INTEGER;if(i===Dl||i===Ul||i===Fl||i===Nl)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wh||i===Sh||i===Eh||i===Th)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ah||i===Rh||i===Ch)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ah||i===Rh)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ch)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ph||i===Ih||i===Lh||i===Dh||i===Uh||i===Fh||i===Nh||i===Oh||i===zh||i===Bh||i===kh||i===Hh||i===Vh||i===Gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ph)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ih)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===Wh||i===qh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ol)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===am||i===Xh||i===Yh||i===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var hf=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},kM={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},HM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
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

}`,ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new je({vertexShader:HM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends Fs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=new ff,m=e.getContextAttributes(),g=null,y=null,v=[],_=[],w=new at,M=null,E=new Gn;E.viewport=new le;let R=new Gn;R.viewport=new le;let b=[E,R],S=new hf,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=v[K];return rt===void 0&&(rt=new sa,v[K]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=v[K];return rt===void 0&&(rt=new sa,v[K]=rt),rt.getGripSpace()},this.getHand=function(K){let rt=v[K];return rt===void 0&&(rt=new sa,v[K]=rt),rt.getHandSpace()};function N(K){let rt=_.indexOf(K.inputSource);if(rt===-1)return;let gt=v[rt];gt!==void 0&&(gt.update(K.inputSource,K.frame,c||o),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let K=0;K<v.length;K++){let rt=_[K];rt!==null&&(_[K]=null,v[K].disconnect(rt))}I=null,F=null,x.reset(),t.setRenderTarget(g),d=null,h=null,f=null,s=null,y=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new gi(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,gt=null,z=null;m.depth&&(z=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?uo:io,gt=m.stencil?co:fr);let W={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(W),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new gi(h.textureWidth,h.textureHeight,{format:Kn,type:oi,depthTexture:new $l(h.textureWidth,h.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(K){for(let rt=0;rt<K.removed.length;rt++){let gt=K.removed[rt],z=_.indexOf(gt);z>=0&&(_[z]=null,v[z].disconnect(gt))}for(let rt=0;rt<K.added.length;rt++){let gt=K.added[rt],z=_.indexOf(gt);if(z===-1){for(let dt=0;dt<v.length;dt++)if(dt>=_.length){_.push(gt),z=dt;break}else if(_[dt]===null){_[dt]=gt,z=dt;break}if(z===-1)break}let W=v[z];W&&W.connect(gt)}}let G=new D,Q=new D;function Y(K,rt,gt){G.setFromMatrixPosition(rt.matrixWorld),Q.setFromMatrixPosition(gt.matrixWorld);let z=G.distanceTo(Q),W=rt.projectionMatrix.elements,dt=gt.projectionMatrix.elements,ft=W[14]/(W[10]-1),Nt=W[14]/(W[10]+1),st=(W[9]+1)/W[5],mt=(W[9]-1)/W[5],L=(W[8]-1)/W[0],Lt=(dt[8]+1)/dt[0],ht=ft*L,Dt=ft*Lt,_t=z/(-L+Lt),Qt=_t*-L;if(rt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Qt),K.translateZ(_t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),W[10]===-1)K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Vt=ft+_t,P=Nt+_t,A=ht-Qt,$=Dt+(z-Qt),lt=st*Nt/P*Vt,vt=mt*Nt/P*Vt;K.projectionMatrix.makePerspective(A,$,lt,vt,Vt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function O(K,rt){rt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let rt=K.near,gt=K.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),S.near=R.near=E.near=rt,S.far=R.far=E.far=gt,(I!==S.near||F!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,F=S.far),E.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,S.layers.mask=E.layers.mask|R.layers.mask;let z=K.parent,W=S.cameras;O(S,z);for(let dt=0;dt<W.length;dt++)O(W[dt],z);W.length===2?Y(S,E,R):S.projectionMatrix.copy(E.projectionMatrix),j(K,S,z)};function j(K,rt,gt){gt===null?K.matrix.copy(rt.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Kh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let it=null;function yt(K,rt){if(u=rt.getViewerPose(c||o),p=rt,u!==null){let gt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let z=!1;gt.length!==S.cameras.length&&(S.cameras.length=0,z=!0);for(let dt=0;dt<gt.length;dt++){let ft=gt[dt],Nt=null;if(d!==null)Nt=d.getViewport(ft);else{let mt=f.getViewSubImage(h,ft);Nt=mt.viewport,dt===0&&(t.setRenderTargetTextures(y,mt.colorTexture,h.ignoreDepthValues?void 0:mt.depthStencilTexture),t.setRenderTarget(y))}let st=b[dt];st===void 0&&(st=new Gn,st.layers.enable(dt),st.viewport=new le,b[dt]=st),st.matrix.fromArray(ft.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ft.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),dt===0&&(S.matrix.copy(st.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),z===!0&&S.cameras.push(st)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")){let dt=f.getDepthInformation(gt[0]);dt&&dt.isValid&&dt.texture&&x.init(t,dt,s.renderState)}}for(let gt=0;gt<v.length;gt++){let z=_[gt],W=v[gt];z!==null&&W!==void 0&&W.update(z,rt,c||o)}it&&it(K,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}let re=new dm;re.setAnimationLoop(yt),this.setAnimationLoop=function(K){it=K},this.dispose=function(){}}},or=new Wn,GM=new ye;function WM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,fm(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ri&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ri&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,or.copy(_),or.x*=-1,or.y*=-1,or.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(or)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ri&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qM(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(p(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));let w=v.program;i.updateUBOMapping(y,w);let M=t.render.frame;r[y.id]!==M&&(h(y),r[y.id]=M)}function u(y){let v=f();y.__bindingPointIndex=v;let _=n.createBuffer(),w=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let v=s[y.id],_=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,E=_.length;M<E;M++){let R=Array.isArray(_[M])?_[M]:[_[M]];for(let b=0,S=R.length;b<S;b++){let I=R[b];if(d(I,M,b,w)===!0){let F=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],k=0;for(let X=0;X<N.length;X++){let G=N[X],Q=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,F+k,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,w){let M=y.value,E=v+"_"+_;if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:w[E]=M.clone(),!0;{let R=w[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return w[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function p(y){let v=y.uniforms,_=0,w=16;for(let E=0,R=v.length;E<R;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,I=b.length;S<I;S++){let F=b[S],N=Array.isArray(F.value)?F.value:[F.value];for(let k=0,X=N.length;k<X;k++){let G=N[k],Q=x(G),Y=_%w,O=Y%Q.boundary,j=Y+O;_+=O,j!==0&&w-j<Q.storage&&(_+=w-j),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=Q.storage}}}let M=_%w;return M>0&&(_+=w-M),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Zl=class{constructor(t={}){let{canvas:e=Zv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zn,this.toneMapping=Ds,this.toneMappingExposure=1;let _=this,w=!1,M=0,E=0,R=null,b=-1,S=null,I=new le,F=new le,N=null,k=new ae(0),X=0,G=e.width,Q=e.height,Y=1,O=null,j=null,it=new le(0,0,G,Q),yt=new le(0,0,G,Q),re=!1,K=new da,rt=!1,gt=!1,z=new ye,W=new ye,dt=new D,ft=new le,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function mt(){return R===null?Y:1}let L=i;function Lt(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),L===null){let V="webgl2";if(L=Lt(V,C),L===null)throw Lt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ht,Dt,_t,Qt,Vt,P,A,$,lt,vt,ct,kt,Tt,Ot,xe,Mt,Wt,Kt,te,Gt,_e,fe,Re,H;function Rt(){ht=new a2(L),ht.init(),fe=new BM(L,ht),Dt=new e2(L,ht,t,fe),_t=new NM(L,ht),Dt.reverseDepthBuffer&&h&&_t.buffers.depth.setReversed(!0),Qt=new u2(L),Vt=new wM,P=new zM(L,ht,_t,Vt,Dt,fe,Qt),A=new i2(_),$=new o2(_),lt=new vx(L),Re=new Q_(L,lt),vt=new l2(L,lt,Qt,Re),ct=new f2(L,vt,lt,Qt),te=new h2(L,Dt,P),Mt=new n2(Vt),kt=new bM(_,A,$,ht,Dt,Re,Mt),Tt=new WM(_,Vt),Ot=new EM,xe=new IM(ht),Kt=new j_(_,A,$,_t,ct,d,l),Wt=new UM(_,ct,Dt),H=new qM(L,Qt,Dt,_t),Gt=new t2(L,ht,Qt),_e=new c2(L,ht,Qt),Qt.programs=kt.programs,_.capabilities=Dt,_.extensions=ht,_.properties=Vt,_.renderLists=Ot,_.shadowMap=Wt,_.state=_t,_.info=Qt}Rt();let J=new df(_,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(G,Q,!1))},this.getSize=function(C){return C.set(G,Q)},this.setSize=function(C,V,tt=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,Q=V,e.width=Math.floor(C*Y),e.height=Math.floor(V*Y),tt===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(G*Y,Q*Y).floor()},this.setDrawingBufferSize=function(C,V,tt){G=C,Q=V,Y=tt,e.width=Math.floor(C*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(it)},this.setViewport=function(C,V,tt,et){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,V,tt,et),_t.viewport(I.copy(it).multiplyScalar(Y).round())},this.getScissor=function(C){return C.copy(yt)},this.setScissor=function(C,V,tt,et){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,V,tt,et),_t.scissor(F.copy(yt).multiplyScalar(Y).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){_t.setScissorTest(re=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(C=!0,V=!0,tt=!0){let et=0;if(C){let q=!1;if(R!==null){let bt=R.texture.format;q=bt===Wf||bt===Gf||bt===Vf}if(q){let bt=R.texture.type,zt=bt===oi||bt===fr||bt===ua||bt===co||bt===Bf||bt===kf,Zt=Kt.getClearColor(),St=Kt.getClearAlpha(),wt=Zt.r,Yt=Zt.g,It=Zt.b;zt?(p[0]=wt,p[1]=Yt,p[2]=It,p[3]=St,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=wt,x[1]=Yt,x[2]=It,x[3]=St,L.clearBufferiv(L.COLOR,0,x))}else et|=L.COLOR_BUFFER_BIT}V&&(et|=L.DEPTH_BUFFER_BIT),tt&&(et|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Ot.dispose(),xe.dispose(),Vt.dispose(),A.dispose(),$.dispose(),ct.dispose(),Re.dispose(),H.dispose(),kt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Zs),J.removeEventListener("sessionend",Cr),Oi.stop()};function ut(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=Qt.autoReset,V=Wt.enabled,tt=Wt.autoUpdate,et=Wt.needsUpdate,q=Wt.type;Rt(),Qt.autoReset=C,Wt.enabled=V,Wt.autoUpdate=tt,Wt.needsUpdate=et,Wt.type=q}function Ut(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){let V=C.target;V.removeEventListener("dispose",ce),$e(V)}function $e(C){bn(C),Vt.remove(C)}function bn(C){let V=Vt.get(C).programs;V!==void 0&&(V.forEach(function(tt){kt.releaseProgram(tt)}),C.isShaderMaterial&&kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,tt,et,q,bt){V===null&&(V=Nt);let zt=q.isMesh&&q.matrixWorld.determinant()<0,Zt=gu(C,V,tt,et,q);_t.setMaterial(et,zt);let St=tt.index,wt=1;if(et.wireframe===!0){if(St=vt.getWireframeAttribute(tt),St===void 0)return;wt=2}let Yt=tt.drawRange,It=tt.attributes.position,me=Yt.start*wt,ie=(Yt.start+Yt.count)*wt;bt!==null&&(me=Math.max(me,bt.start*wt),ie=Math.min(ie,(bt.start+bt.count)*wt)),St!==null?(me=Math.max(me,0),ie=Math.min(ie,St.count)):It!=null&&(me=Math.max(me,0),ie=Math.min(ie,It.count));let ge=ie-me;if(ge<0||ge===1/0)return;Re.setup(q,et,Zt,tt,St);let we,ne=Gt;if(St!==null&&(we=lt.get(St),ne=_e,ne.setIndex(we)),q.isMesh)et.wireframe===!0?(_t.setLineWidth(et.wireframeLinewidth*mt()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(q.isLine){let Ht=et.linewidth;Ht===void 0&&(Ht=1),_t.setLineWidth(Ht*mt()),q.isLineSegments?ne.setMode(L.LINES):q.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else q.isPoints?ne.setMode(L.POINTS):q.isSprite&&ne.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ne.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ne.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ht=q._multiDrawStarts,Se=q._multiDrawCounts,Bt=q._multiDrawCount,hn=St?lt.get(St).bytesPerElement:1,ei=Vt.get(et).currentProgram.getUniforms();for(let wn=0;wn<Bt;wn++)ei.setValue(L,"_gl_DrawID",wn),ne.render(Ht[wn]/hn,Se[wn])}else if(q.isInstancedMesh)ne.renderInstances(me,ge,q.count);else if(tt.isInstancedBufferGeometry){let Ht=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Se=Math.min(tt.instanceCount,Ht);ne.renderInstances(me,ge,Se)}else ne.render(me,ge)};function Ce(C,V,tt){C.transparent===!0&&C.side===Pe&&C.forceSinglePass===!1?(C.side=ri,C.needsUpdate=!0,Mi(C,V,tt),C.side=Us,C.needsUpdate=!0,Mi(C,V,tt),C.side=Pe):Mi(C,V,tt)}this.compile=function(C,V,tt=null){tt===null&&(tt=C),g=xe.get(tt),g.init(V),v.push(g),tt.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),C!==tt&&C.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights();let et=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let zt=0;zt<bt.length;zt++){let Zt=bt[zt];Ce(Zt,tt,q),et.add(Zt)}else Ce(bt,tt,q),et.add(bt)}),v.pop(),g=null,et},this.compileAsync=function(C,V,tt=null){let et=this.compile(C,V,tt);return new Promise(q=>{function bt(){if(et.forEach(function(zt){Vt.get(zt).currentProgram.isReady()&&et.delete(zt)}),et.size===0){q(C);return}setTimeout(bt,10)}ht.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let tn=null;function yi(C){tn&&tn(C)}function Zs(){Oi.stop()}function Cr(){Oi.start()}let Oi=new dm;Oi.setAnimationLoop(yi),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(C){tn=C,J.setAnimationLoop(C),C===null?Oi.stop():Oi.start()},J.addEventListener("sessionstart",Zs),J.addEventListener("sessionend",Cr),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(V),V=J.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,R),g=xe.get(C,v.length),g.init(V),v.push(g),W.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),K.setFromProjectionMatrix(W),gt=this.localClippingEnabled,rt=Mt.init(this.clippingPlanes,gt),m=Ot.get(C,y.length),m.init(),y.push(m),J.enabled===!0&&J.isPresenting===!0){let bt=_.xr.getDepthSensingMesh();bt!==null&&Pr(bt,V,-1/0,_.sortObjects)}Pr(C,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,j),st=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,st&&Kt.addToRenderList(m,C),this.info.render.frame++,rt===!0&&Mt.beginShadows();let tt=g.state.shadowsArray;Wt.render(tt,C,V),rt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,q=m.transmissive;if(g.setupLights(),V.isArrayCamera){let bt=V.cameras;if(q.length>0)for(let zt=0,Zt=bt.length;zt<Zt;zt++){let St=bt[zt];_i(et,q,C,St)}st&&Kt.render(C);for(let zt=0,Zt=bt.length;zt<Zt;zt++){let St=bt[zt];ue(m,C,St,St.viewport)}}else q.length>0&&_i(et,q,C,V),st&&Kt.render(C),ue(m,C,V);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,V),Re.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(g=v[v.length-1],rt===!0&&Mt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Pr(C,V,tt,et){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)tt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){et&&ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(W);let zt=ct.update(C),Zt=C.material;Zt.visible&&m.push(C,zt,Zt,tt,ft.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let zt=ct.update(C),Zt=C.material;if(et&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ft.copy(C.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),ft.copy(zt.boundingSphere.center)),ft.applyMatrix4(C.matrixWorld).applyMatrix4(W)),Array.isArray(Zt)){let St=zt.groups;for(let wt=0,Yt=St.length;wt<Yt;wt++){let It=St[wt],me=Zt[It.materialIndex];me&&me.visible&&m.push(C,zt,me,tt,ft.z,It)}}else Zt.visible&&m.push(C,zt,Zt,tt,ft.z,null)}}let bt=C.children;for(let zt=0,Zt=bt.length;zt<Zt;zt++)Pr(bt[zt],V,tt,et)}function ue(C,V,tt,et){let q=C.opaque,bt=C.transmissive,zt=C.transparent;g.setupLightsView(tt),rt===!0&&Mt.setGlobalState(_.clippingPlanes,tt),et&&_t.viewport(I.copy(et)),q.length>0&&oe(q,V,tt),bt.length>0&&oe(bt,V,tt),zt.length>0&&oe(zt,V,tt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function _i(C,V,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new gi(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?ms:oi,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));let bt=g.state.transmissionRenderTarget[et.id],zt=et.viewport||I;bt.setSize(zt.z,zt.w);let Zt=_.getRenderTarget();_.setRenderTarget(bt),_.getClearColor(k),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),st&&Kt.render(tt);let St=_.toneMapping;_.toneMapping=Ds;let wt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),rt===!0&&Mt.setGlobalState(_.clippingPlanes,et),oe(C,tt,et),P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let It=0,me=V.length;It<me;It++){let ie=V[It],ge=ie.object,we=ie.geometry,ne=ie.material,Ht=ie.group;if(ne.side===Pe&&ge.layers.test(et.layers)){let Se=ne.side;ne.side=ri,ne.needsUpdate=!0,Ir(ge,tt,et,we,ne,Ht),ne.side=Se,ne.needsUpdate=!0,Yt=!0}}Yt===!0&&(P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt))}_.setRenderTarget(Zt),_.setClearColor(k,X),wt!==void 0&&(et.viewport=wt),_.toneMapping=St}function oe(C,V,tt){let et=V.isScene===!0?V.overrideMaterial:null;for(let q=0,bt=C.length;q<bt;q++){let zt=C[q],Zt=zt.object,St=zt.geometry,wt=et===null?zt.material:et,Yt=zt.group;Zt.layers.test(tt.layers)&&Ir(Zt,V,tt,St,wt,Yt)}}function Ir(C,V,tt,et,q,bt){C.onBeforeRender(_,V,tt,et,q,bt),C.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(_,V,tt,et,C,bt),q.transparent===!0&&q.side===Pe&&q.forceSinglePass===!1?(q.side=ri,q.needsUpdate=!0,_.renderBufferDirect(tt,V,et,q,C,bt),q.side=Us,q.needsUpdate=!0,_.renderBufferDirect(tt,V,et,q,C,bt),q.side=Pe):_.renderBufferDirect(tt,V,et,q,C,bt),C.onAfterRender(_,V,tt,et,q,bt)}function Mi(C,V,tt){V.isScene!==!0&&(V=Nt);let et=Vt.get(C),q=g.state.lights,bt=g.state.shadowsArray,zt=q.state.version,Zt=kt.getParameters(C,q.state,bt,V,tt),St=kt.getProgramCacheKey(Zt),wt=et.programs;et.environment=C.isMeshStandardMaterial?V.environment:null,et.fog=V.fog,et.envMap=(C.isMeshStandardMaterial?$:A).get(C.envMap||et.environment),et.envMapRotation=et.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,wt===void 0&&(C.addEventListener("dispose",ce),wt=new Map,et.programs=wt);let Yt=wt.get(St);if(Yt!==void 0){if(et.currentProgram===Yt&&et.lightsStateVersion===zt)return de(C,Zt),Yt}else Zt.uniforms=kt.getUniforms(C),C.onBeforeCompile(Zt,_),Yt=kt.acquireProgram(Zt,St),wt.set(St,Yt),et.uniforms=Zt.uniforms;let It=et.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(It.clippingPlanes=Mt.uniform),de(C,Zt),et.needsLights=Ji(C),et.lightsStateVersion=zt,et.needsLights&&(It.ambientLightColor.value=q.state.ambient,It.lightProbe.value=q.state.probe,It.directionalLights.value=q.state.directional,It.directionalLightShadows.value=q.state.directionalShadow,It.spotLights.value=q.state.spot,It.spotLightShadows.value=q.state.spotShadow,It.rectAreaLights.value=q.state.rectArea,It.ltc_1.value=q.state.rectAreaLTC1,It.ltc_2.value=q.state.rectAreaLTC2,It.pointLights.value=q.state.point,It.pointLightShadows.value=q.state.pointShadow,It.hemisphereLights.value=q.state.hemi,It.directionalShadowMap.value=q.state.directionalShadowMap,It.directionalShadowMatrix.value=q.state.directionalShadowMatrix,It.spotShadowMap.value=q.state.spotShadowMap,It.spotLightMatrix.value=q.state.spotLightMatrix,It.spotLightMap.value=q.state.spotLightMap,It.pointShadowMap.value=q.state.pointShadowMap,It.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=Yt,et.uniformsList=null,Yt}function Ze(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=ro.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function de(C,V){let tt=Vt.get(C);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function gu(C,V,tt,et,q){V.isScene!==!0&&(V=Nt),P.resetTextureUnits();let bt=V.fog,zt=et.isMeshStandardMaterial?V.environment:null,Zt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:_o,St=(et.isMeshStandardMaterial?$:A).get(et.envMap||zt),wt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Yt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),It=!!tt.morphAttributes.position,me=!!tt.morphAttributes.normal,ie=!!tt.morphAttributes.color,ge=Ds;et.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ge=_.toneMapping);let we=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ne=we!==void 0?we.length:0,Ht=Vt.get(et),Se=g.state.lights;if(rt===!0&&(gt===!0||C!==S)){let dn=C===S&&et.id===b;Mt.setState(et,C,dn)}let Bt=!1;et.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Se.state.version||Ht.outputColorSpace!==Zt||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==St||et.fog===!0&&Ht.fog!==bt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==Mt.numPlanes||Ht.numIntersection!==Mt.numIntersection)||Ht.vertexAlphas!==wt||Ht.vertexTangents!==Yt||Ht.morphTargets!==It||Ht.morphNormals!==me||Ht.morphColors!==ie||Ht.toneMapping!==ge||Ht.morphTargetsCount!==ne)&&(Bt=!0):(Bt=!0,Ht.__version=et.version);let hn=Ht.currentProgram;Bt===!0&&(hn=Mi(et,V,q));let ei=!1,wn=!1,fn=!1,Me=hn.getUniforms(),Xn=Ht.uniforms;if(_t.useProgram(hn.program)&&(ei=!0,wn=!0,fn=!0),et.id!==b&&(b=et.id,wn=!0),ei||S!==C){_t.buffers.depth.getReversed()?(z.copy(C.projectionMatrix),Jv(z),jv(z),Me.setValue(L,"projectionMatrix",z)):Me.setValue(L,"projectionMatrix",C.projectionMatrix),Me.setValue(L,"viewMatrix",C.matrixWorldInverse);let zn=Me.map.cameraPosition;zn!==void 0&&zn.setValue(L,dt.setFromMatrixPosition(C.matrixWorld)),Dt.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Me.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,wn=!0,fn=!0)}if(q.isSkinnedMesh){Me.setOptional(L,q,"bindMatrix"),Me.setOptional(L,q,"bindMatrixInverse");let dn=q.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Me.setValue(L,"boneTexture",dn.boneTexture,P))}q.isBatchedMesh&&(Me.setOptional(L,q,"batchingTexture"),Me.setValue(L,"batchingTexture",q._matricesTexture,P),Me.setOptional(L,q,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",q._indirectTexture,P),Me.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",q._colorsTexture,P));let fi=tt.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&te.update(q,tt,hn),(wn||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,Me.setValue(L,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Xn.envMap.value=St,Xn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&V.environment!==null&&(Xn.envMapIntensity.value=V.environmentIntensity),wn&&(Me.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ht.needsLights&&vu(Xn,fn),bt&&et.fog===!0&&Tt.refreshFogUniforms(Xn,bt),Tt.refreshMaterialUniforms(Xn,et,Y,Q,g.state.transmissionRenderTarget[C.id]),ro.upload(L,Ze(Ht),Xn,P)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ro.upload(L,Ze(Ht),Xn,P),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Me.setValue(L,"center",q.center),Me.setValue(L,"modelViewMatrix",q.modelViewMatrix),Me.setValue(L,"normalMatrix",q.normalMatrix),Me.setValue(L,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let dn=et.uniformsGroups;for(let zn=0,Cn=dn.length;zn<Cn;zn++){let zi=dn[zn];H.update(zi,hn),H.bind(zi,hn)}}return hn}function vu(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Ji(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,V,tt){Vt.get(C.texture).__webglTexture=V,Vt.get(C.depthTexture).__webglTexture=tt;let et=Vt.get(C);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let tt=Vt.get(C);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,tt=0){R=C,M=V,E=tt;let et=!0,q=null,bt=!1,zt=!1;if(C){let St=Vt.get(C);if(St.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(L.FRAMEBUFFER,null),et=!1;else if(St.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(St.__hasExternalTextures)P.rebindTextures(C,Vt.get(C.texture).__webglTexture,Vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let It=C.depthTexture;if(St.__boundDepthTexture!==It){if(It!==null&&Vt.has(It)&&(C.width!==It.image.width||C.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let wt=C.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(zt=!0);let Yt=Vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[V])?q=Yt[V][tt]:q=Yt[V],bt=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?q=Vt.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?q=Yt[tt]:q=Yt,I.copy(C.viewport),F.copy(C.scissor),N=C.scissorTest}else I.copy(it).multiplyScalar(Y).floor(),F.copy(yt).multiplyScalar(Y).floor(),N=re;if(_t.bindFramebuffer(L.FRAMEBUFFER,q)&&et&&_t.drawBuffers(C,q),_t.viewport(I),_t.scissor(F),_t.setScissorTest(N),bt){let St=Vt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,St.__webglTexture,tt)}else if(zt){let St=Vt.get(C.texture),wt=V||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.__webglTexture,tt||0,wt)}b=-1},this.readRenderTargetPixels=function(C,V,tt,et,q,bt,zt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Zt=Zt[zt]),Zt){_t.bindFramebuffer(L.FRAMEBUFFER,Zt);try{let St=C.texture,wt=St.format,Yt=St.type;if(!Dt.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-et&&tt>=0&&tt<=C.height-q&&L.readPixels(V,tt,et,q,fe.convert(wt),fe.convert(Yt),bt)}finally{let St=R!==null?Vt.get(R).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(C,V,tt,et,q,bt,zt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Zt=Zt[zt]),Zt){let St=C.texture,wt=St.format,Yt=St.type;if(!Dt.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-et&&tt>=0&&tt<=C.height-q){_t.bindFramebuffer(L.FRAMEBUFFER,Zt);let It=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,It),L.bufferData(L.PIXEL_PACK_BUFFER,bt.byteLength,L.STREAM_READ),L.readPixels(V,tt,et,q,fe.convert(wt),fe.convert(Yt),0);let me=R!==null?Vt.get(R).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,me);let ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Kv(L,ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,It),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,bt),L.deleteBuffer(It),L.deleteSync(ie),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,tt=0){C.isTexture!==!0&&(na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let et=Math.pow(2,-tt),q=Math.floor(C.image.width*et),bt=Math.floor(C.image.height*et),zt=V!==null?V.x:0,Zt=V!==null?V.y:0;P.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,tt,0,0,zt,Zt,q,bt),_t.unbindTexture()},this.copyTextureToTexture=function(C,V,tt=null,et=null,q=0){C.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,C=arguments[1],V=arguments[2],q=arguments[3]||0,tt=null);let bt,zt,Zt,St,wt,Yt,It,me,ie,ge=C.isCompressedTexture?C.mipmaps[q]:C.image;tt!==null?(bt=tt.max.x-tt.min.x,zt=tt.max.y-tt.min.y,Zt=tt.isBox3?tt.max.z-tt.min.z:1,St=tt.min.x,wt=tt.min.y,Yt=tt.isBox3?tt.min.z:0):(bt=ge.width,zt=ge.height,Zt=ge.depth||1,St=0,wt=0,Yt=0),et!==null?(It=et.x,me=et.y,ie=et.z):(It=0,me=0,ie=0);let we=fe.convert(V.format),ne=fe.convert(V.type),Ht;V.isData3DTexture?(P.setTexture3D(V,0),Ht=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),Ht=L.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),Ht=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let Se=L.getParameter(L.UNPACK_ROW_LENGTH),Bt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hn=L.getParameter(L.UNPACK_SKIP_PIXELS),ei=L.getParameter(L.UNPACK_SKIP_ROWS),wn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,St),L.pixelStorei(L.UNPACK_SKIP_ROWS,wt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Yt);let fn=C.isDataArrayTexture||C.isData3DTexture,Me=V.isDataArrayTexture||V.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Xn=Vt.get(C),fi=Vt.get(V),dn=Vt.get(Xn.__renderTarget),zn=Vt.get(fi.__renderTarget);_t.bindFramebuffer(L.READ_FRAMEBUFFER,dn.__webglFramebuffer),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let Cn=0;Cn<Zt;Cn++)fn&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.get(C).__webglTexture,q,Yt+Cn),C.isDepthTexture?(Me&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.get(V).__webglTexture,q,ie+Cn),L.blitFramebuffer(St,wt,bt,zt,It,me,bt,zt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Me?L.copyTexSubImage3D(Ht,q,It,me,ie+Cn,St,wt,bt,zt):L.copyTexSubImage2D(Ht,q,It,me,ie+Cn,St,wt,bt,zt);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Me?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Ht,q,It,me,ie,bt,zt,Zt,we,ne,ge.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Ht,q,It,me,ie,bt,zt,Zt,we,ge.data):L.texSubImage3D(Ht,q,It,me,ie,bt,zt,Zt,we,ne,ge):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,q,It,me,bt,zt,we,ne,ge.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,q,It,me,ge.width,ge.height,we,ge.data):L.texSubImage2D(L.TEXTURE_2D,q,It,me,bt,zt,we,ne,ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ei),L.pixelStorei(L.UNPACK_SKIP_IMAGES,wn),q===0&&V.generateMipmaps&&L.generateMipmap(Ht),_t.unbindTexture()},this.copyTextureToTexture3D=function(C,V,tt=null,et=null,q=0){return C.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,C=arguments[2],V=arguments[3],q=arguments[4]||0),na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,tt,et,q)},this.initRenderTarget=function(C){Vt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),_t.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,_t.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var mo=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var dr=class extends Ln{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Jn,u=Jn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fs=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new ye,D0=new ye,Sl=[],U0=new cs,XM=new ye,jo=new ee,Qo=new us,Kl=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,XM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),U0.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(U0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),Qo.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),t.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),D0.multiplyMatrices(i,Qr),jo.matrixWorld=D0,jo.raycast(t,Sl);for(let o=0,a=Sl.length;o<a;o++){let l=Sl[o];l.instanceId=r,l.object=this,e.push(l)}Sl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,Hf,Vi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ma=class extends hs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jl=new D,jl=new D,F0=new ye,ta=new ho,El=new us,lh=new D,N0=new D,pf=class extends ai{constructor(t=new ve,e=new ma){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Jl.fromBufferAttribute(e,s-1),jl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Jl.distanceTo(jl);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(s),El.radius+=r,t.ray.intersectsSphere(El)===!1)return;F0.copy(s).invert(),ta.copy(t.ray).applyMatrix4(F0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=u.getX(x),y=u.getX(x+1),v=Tl(this,t,ta,l,g,y);v&&e.push(v)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Tl(this,t,ta,l,x,m);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Tl(this,t,ta,l,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=Tl(this,t,ta,l,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tl(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Jl.fromBufferAttribute(o,s),jl.fromBufferAttribute(o,r),e.distanceSqToSegment(Jl,jl,lh,N0)>i)return;lh.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(lh);if(!(l<t.near||l>t.far))return{distance:l,point:N0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var O0=new D,z0=new D,Ql=class extends pf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)O0.fromBufferAttribute(e,s),z0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+O0.distanceTo(z0);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mf=class extends hs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},B0=new ye,gf=new ho,Al=new us,Rl=new D,ga=class extends ai{constructor(t=new ve,e=new mf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,t.ray.intersectsSphere(Al)===!1)return;B0.copy(s).invert(),gf.copy(t.ray).applyMatrix4(B0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,x=d;p<x;p++){let m=c.getX(p);Rl.fromBufferAttribute(f,m),k0(Rl,m,l,s,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,x=d;p<x;p++)Rl.fromBufferAttribute(f,p),k0(Rl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function k0(n,t,e,i,s,r,o){let a=gf.distanceSqToPoint(n);if(a<e){let l=new D;gf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tc=class extends Ln{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,l=new ye;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(An(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(An(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},va=class extends Si{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vf=class extends va{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Cl=new D,ch=new Xf,uh=new Xf,hh=new Xf,Ns=class extends Si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Cl.subVectors(s[0],s[1]).add(s[0]),c=Cl);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Cl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),ch.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,x,m),uh.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,x,m),hh.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),uh.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),hh.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(ch.calc(l),uh.calc(l),hh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function H0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function YM(n,t){let e=1-n;return e*e*t}function $M(n,t){return 2*(1-n)*n*t}function ZM(n,t){return n*n*t}function ra(n,t,e,i){return YM(n,t)+$M(n,e)+ZM(n,i)}function KM(n,t){let e=1-n;return e*e*e*t}function JM(n,t){let e=1-n;return 3*e*e*n*t}function jM(n,t){return 3*(1-n)*n*n*t}function QM(n,t){return n*n*n*t}function oa(n,t,e,i,s){return KM(n,t)+JM(n,e)+jM(n,i)+QM(n,s)}var ec=class extends Si{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oa(t,s.x,r.x,o.x,a.x),oa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xf=class extends Si{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oa(t,s.x,r.x,o.x,a.x),oa(t,s.y,r.y,o.y,a.y),oa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nc=class extends Si{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yf=class extends Si{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends Si{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ra(t,s.x,r.x,o.x),ra(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends Si{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ra(t,s.x,r.x,o.x),ra(t,s.y,r.y,o.y),ra(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(H0(a,l.x,c.x,u.x,f.x),H0(a,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:vf,CatmullRomCurve3:Ns,CubicBezierCurve:ec,CubicBezierCurve3:xf,EllipseCurve:va,LineCurve:nc,LineCurve3:yf,QuadraticBezierCurve:ic,QuadraticBezierCurve3:sc,SplineCurve:rc}),_f=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new oc[s.type]().fromJSON(s))}return this}},pr=class extends _f{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new nc(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ic(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ec(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new rc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new va(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wi=class n extends ve{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=An(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new D,h=new at,d=new D,p=new D,x=new D,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let v=i+y*u*s,_=Math.sin(v),w=Math.cos(v);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*_,f.y=t[M].y,f.z=t[M].x*w,o.push(f.x,f.y,f.z),h.x=y/e,h.y=M/(t.length-1),a.push(h.x,h.y);let E=l[3*M+0]*_,R=l[3*M+1],b=l[3*M+0]*w;c.push(E,R,b)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,w=_,M=_+t.length,E=_+t.length+1,R=_+1;r.push(w,M,R),r.push(E,R,M)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ac=class n extends Wi{constructor(t=1,e=1,i=4,s=8){let r=new pr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Os=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,u=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],m=i/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function y(){let _=new D,w=new D,M=0,E=(e-t)/i;for(let R=0;R<=r;R++){let b=[],S=R/r,I=S*(e-t)+t;for(let F=0;F<=s;F++){let N=F/s,k=N*l+a,X=Math.sin(k),G=Math.cos(k);w.x=I*X,w.y=-S*i+m,w.z=I*G,f.push(w.x,w.y,w.z),_.set(X,E,G).normalize(),h.push(_.x,_.y,_.z),d.push(N,1-S),b.push(p++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let S=x[b][R],I=x[b+1][R],F=x[b+1][R+1],N=x[b][R+1];(t>0||b!==0)&&(u.push(S,I,N),M+=3),(e>0||b!==r-1)&&(u.push(I,F,N),M+=3)}c.addGroup(g,M,0),g+=M}function v(_){let w=p,M=new at,E=new D,R=0,b=_===!0?t:e,S=_===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*S,0),h.push(0,S,0),d.push(.5,.5),p++;let I=p;for(let F=0;F<=s;F++){let k=F/s*l+a,X=Math.cos(k),G=Math.sin(k);E.x=b*G,E.y=m*S,E.z=b*X,f.push(E.x,E.y,E.z),h.push(0,S,0),M.x=X*.5+.5,M.y=G*.5*S+.5,d.push(M.x,M.y),p++}for(let F=0;F<s;F++){let N=w+F,k=I+F;_===!0?u.push(k,k+1,N):u.push(k+1,k,N),R+=3}c.addGroup(g,R,_===!0?1:2),g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mf=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new D,_=new D,w=new D;for(let M=0;M<e.length;M+=3)d(e[M+0],v),d(e[M+1],_),d(e[M+2],w),l(v,_,w,y)}function l(y,v,_,w){let M=w+1,E=[];for(let R=0;R<=M;R++){E[R]=[];let b=y.clone().lerp(_,R/M),S=v.clone().lerp(_,R/M),I=M-R;for(let F=0;F<=I;F++)F===0&&R===M?E[R][F]=b:E[R][F]=b.clone().lerp(S,F/I)}for(let R=0;R<M;R++)for(let b=0;b<2*(M-R)-1;b++){let S=Math.floor(b/2);b%2===0?(h(E[R][S+1]),h(E[R+1][S]),h(E[R][S])):(h(E[R][S+1]),h(E[R+1][S+1]),h(E[R+1][S]))}}function c(y){let v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new D;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(_,1-w)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],w=o[y+4],M=Math.max(v,_,w),E=Math.min(v,_,w);M>.9&&E<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function p(){let y=new D,v=new D,_=new D,w=new D,M=new at,E=new at,R=new at;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),M.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),w.copy(y).add(v).add(_).divideScalar(3);let I=m(w);x(M,S+0,y,I),x(E,S+2,v,I),x(R,S+4,_,I)}}function x(y,v,_,w){w<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var xa=class extends pr{constructor(t){super(t),this.uuid=bo(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new pr().fromJSON(s))}return this}},tb={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=xm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,f,h,d;if(i&&(r=rb(n,t,r,e)),n.length>80*e){a=c=n[0],l=u=n[1];for(let p=e;p<s;p+=e)f=n[p],h=n[p+1],f<a&&(a=f),h<l&&(l=h),f>c&&(c=f),h>u&&(u=h);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return ya(r,o,e,a,l,d,0),o}};function xm(n,t,e,i,s){let r,o;if(s===gb(n,t,e,i)>0)for(r=t;r<e;r+=i)o=V0(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=V0(r,n[r],n[r+1],o);return o&&mc(o,o.next)&&(Ma(o),o=o.next),o}function mr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(mc(e,e.next)||nn(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ya(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ub(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?nb(n,i,s,r):eb(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Ma(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=ib(mr(n),t,e),ya(n,t,e,i,s,r,2)):o===2&&sb(n,t,e,i,s,r):ya(mr(n),t,e,i,s,r,1);break}}}function eb(n){let t=n.prev,e=n,i=n.next;if(nn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,h=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&eo(s,a,r,l,o,c,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function nb(n,t,e,i){let s=n.prev,r=n,o=n.next;if(nn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=a<l?a<c?a:c:l<c?l:c,p=u<f?u<h?u:h:f<h?f:h,x=a>l?a>c?a:c:l>c?l:c,m=u>f?u>h?u:h:f>h?f:h,g=bf(d,p,t,e,i),y=bf(x,m,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=g&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&eo(a,u,l,f,c,h,v.x,v.y)&&nn(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&eo(a,u,l,f,c,h,_.x,_.y)&&nn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&eo(a,u,l,f,c,h,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&eo(a,u,l,f,c,h,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ib(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!mc(s,r)&&ym(s,i,i.next,r)&&_a(s,r)&&_a(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Ma(i),Ma(i.next),i=n=r),i=i.next}while(i!==n);return mr(i)}function sb(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&db(o,a)){let l=_m(o,a);o=mr(o,o.next),l=mr(l,l.next),ya(o,t,e,i,s,r,0),ya(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function rb(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=xm(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(fb(c));for(s.sort(ob),r=0;r<s.length;r++)e=ab(s[r],e);return e}function ob(n,t){return n.x-t.x}function ab(n,t){let e=lb(n,t);if(!e)return t;let i=_m(e,n);return mr(i,i.next),mr(e,e.next)}function lb(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&eo(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),_a(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&cb(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function cb(n,t){return nn(n.prev,n,t.prev)<0&&nn(t.next,n,n.next)<0}function ub(n,t,e,i){let s=n;do s.z===0&&(s.z=bf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hb(s)}function hb(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function bf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function fb(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function eo(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function db(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!pb(n,t)&&(_a(n,t)&&_a(t,n)&&mb(n,t)&&(nn(n.prev,n,t.prev)||nn(n,t.prev,t))||mc(n,t)&&nn(n.prev,n,n.next)>0&&nn(t.prev,t,t.next)>0)}function nn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function mc(n,t){return n.x===t.x&&n.y===t.y}function ym(n,t,e,i){let s=Il(nn(n,t,e)),r=Il(nn(n,t,i)),o=Il(nn(e,i,n)),a=Il(nn(e,i,t));return!!(s!==r&&o!==a||s===0&&Pl(n,e,t)||r===0&&Pl(n,i,t)||o===0&&Pl(e,n,i)||a===0&&Pl(e,t,i))}function Pl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Il(n){return n>0?1:n<0?-1:0}function pb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ym(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _a(n,t){return nn(n.prev,n,n.next)<0?nn(n,t,n.next)>=0&&nn(n,n.prev,t)>=0:nn(n,t,n.prev)<0||nn(n,n.next,t)<0}function mb(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _m(n,t){let e=new wf(n.i,n.x,n.y),i=new wf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function V0(n,t,e,i){let s=new wf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wf(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gb(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var aa=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];G0(t),W0(i,t);let o=t.length;e.forEach(G0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,W0(i,e[l]);let a=tb.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function G0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function W0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var lc=class n extends ve{constructor(t=new xa([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:vb,v,_=!1,w,M,E,R;g&&(v=g.getSpacedPoints(u),_=!0,h=!1,w=g.computeFrenetFrames(u,!1),M=new D,E=new D,R=new D),h||(m=0,d=0,p=0,x=0);let b=a.extractPoints(c),S=b.shape,I=b.holes;if(!aa.isClockWise(S)){S=S.reverse();for(let st=0,mt=I.length;st<mt;st++){let L=I[st];aa.isClockWise(L)&&(I[st]=L.reverse())}}let N=aa.triangulateShape(S,I),k=S;for(let st=0,mt=I.length;st<mt;st++){let L=I[st];S=S.concat(L)}function X(st,mt,L){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(mt,L)}let G=S.length,Q=N.length;function Y(st,mt,L){let Lt,ht,Dt,_t=st.x-mt.x,Qt=st.y-mt.y,Vt=L.x-st.x,P=L.y-st.y,A=_t*_t+Qt*Qt,$=_t*P-Qt*Vt;if(Math.abs($)>Number.EPSILON){let lt=Math.sqrt(A),vt=Math.sqrt(Vt*Vt+P*P),ct=mt.x-Qt/lt,kt=mt.y+_t/lt,Tt=L.x-P/vt,Ot=L.y+Vt/vt,xe=((Tt-ct)*P-(Ot-kt)*Vt)/(_t*P-Qt*Vt);Lt=ct+_t*xe-st.x,ht=kt+Qt*xe-st.y;let Mt=Lt*Lt+ht*ht;if(Mt<=2)return new at(Lt,ht);Dt=Math.sqrt(Mt/2)}else{let lt=!1;_t>Number.EPSILON?Vt>Number.EPSILON&&(lt=!0):_t<-Number.EPSILON?Vt<-Number.EPSILON&&(lt=!0):Math.sign(Qt)===Math.sign(P)&&(lt=!0),lt?(Lt=-Qt,ht=_t,Dt=Math.sqrt(A)):(Lt=_t,ht=Qt,Dt=Math.sqrt(A/2))}return new at(Lt/Dt,ht/Dt)}let O=[];for(let st=0,mt=k.length,L=mt-1,Lt=st+1;st<mt;st++,L++,Lt++)L===mt&&(L=0),Lt===mt&&(Lt=0),O[st]=Y(k[st],k[L],k[Lt]);let j=[],it,yt=O.concat();for(let st=0,mt=I.length;st<mt;st++){let L=I[st];it=[];for(let Lt=0,ht=L.length,Dt=ht-1,_t=Lt+1;Lt<ht;Lt++,Dt++,_t++)Dt===ht&&(Dt=0),_t===ht&&(_t=0),it[Lt]=Y(L[Lt],L[Dt],L[_t]);j.push(it),yt=yt.concat(it)}for(let st=0;st<m;st++){let mt=st/m,L=d*Math.cos(mt*Math.PI/2),Lt=p*Math.sin(mt*Math.PI/2)+x;for(let ht=0,Dt=k.length;ht<Dt;ht++){let _t=X(k[ht],O[ht],Lt);z(_t.x,_t.y,-L)}for(let ht=0,Dt=I.length;ht<Dt;ht++){let _t=I[ht];it=j[ht];for(let Qt=0,Vt=_t.length;Qt<Vt;Qt++){let P=X(_t[Qt],it[Qt],Lt);z(P.x,P.y,-L)}}}let re=p+x;for(let st=0;st<G;st++){let mt=h?X(S[st],yt[st],re):S[st];_?(E.copy(w.normals[0]).multiplyScalar(mt.x),M.copy(w.binormals[0]).multiplyScalar(mt.y),R.copy(v[0]).add(E).add(M),z(R.x,R.y,R.z)):z(mt.x,mt.y,0)}for(let st=1;st<=u;st++)for(let mt=0;mt<G;mt++){let L=h?X(S[mt],yt[mt],re):S[mt];_?(E.copy(w.normals[st]).multiplyScalar(L.x),M.copy(w.binormals[st]).multiplyScalar(L.y),R.copy(v[st]).add(E).add(M),z(R.x,R.y,R.z)):z(L.x,L.y,f/u*st)}for(let st=m-1;st>=0;st--){let mt=st/m,L=d*Math.cos(mt*Math.PI/2),Lt=p*Math.sin(mt*Math.PI/2)+x;for(let ht=0,Dt=k.length;ht<Dt;ht++){let _t=X(k[ht],O[ht],Lt);z(_t.x,_t.y,f+L)}for(let ht=0,Dt=I.length;ht<Dt;ht++){let _t=I[ht];it=j[ht];for(let Qt=0,Vt=_t.length;Qt<Vt;Qt++){let P=X(_t[Qt],it[Qt],Lt);_?z(P.x,P.y+v[u-1].y,v[u-1].x+L):z(P.x,P.y,f+L)}}}K(),rt();function K(){let st=s.length/3;if(h){let mt=0,L=G*mt;for(let Lt=0;Lt<Q;Lt++){let ht=N[Lt];W(ht[2]+L,ht[1]+L,ht[0]+L)}mt=u+m*2,L=G*mt;for(let Lt=0;Lt<Q;Lt++){let ht=N[Lt];W(ht[0]+L,ht[1]+L,ht[2]+L)}}else{for(let mt=0;mt<Q;mt++){let L=N[mt];W(L[2],L[1],L[0])}for(let mt=0;mt<Q;mt++){let L=N[mt];W(L[0]+G*u,L[1]+G*u,L[2]+G*u)}}i.addGroup(st,s.length/3-st,0)}function rt(){let st=s.length/3,mt=0;gt(k,mt),mt+=k.length;for(let L=0,Lt=I.length;L<Lt;L++){let ht=I[L];gt(ht,mt),mt+=ht.length}i.addGroup(st,s.length/3-st,1)}function gt(st,mt){let L=st.length;for(;--L>=0;){let Lt=L,ht=L-1;ht<0&&(ht=st.length-1);for(let Dt=0,_t=u+m*2;Dt<_t;Dt++){let Qt=G*Dt,Vt=G*(Dt+1),P=mt+Lt+Qt,A=mt+ht+Qt,$=mt+ht+Vt,lt=mt+Lt+Vt;dt(P,A,$,lt)}}}function z(st,mt,L){l.push(st),l.push(mt),l.push(L)}function W(st,mt,L){ft(st),ft(mt),ft(L);let Lt=s.length/3,ht=y.generateTopUV(i,s,Lt-3,Lt-2,Lt-1);Nt(ht[0]),Nt(ht[1]),Nt(ht[2])}function dt(st,mt,L,Lt){ft(st),ft(mt),ft(Lt),ft(mt),ft(L),ft(Lt);let ht=s.length/3,Dt=y.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);Nt(Dt[0]),Nt(Dt[1]),Nt(Dt[3]),Nt(Dt[1]),Nt(Dt[2]),Nt(Dt[3])}function ft(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Nt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return xb(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oc[s.type]().fromJSON(s)),new n(i,t.options)}},vb={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-f),new at(h,1-p),new at(x,1-g)]:[new at(a,1-l),new at(u,1-f),new at(d,1-p),new at(m,1-g)]}};function xb(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ba=class n extends Mf{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var go=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new D,f=new D,h=new D;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,m=d/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(x,m,y),o.push(m,g,y)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var vo=class n extends ve{constructor(t=new sc(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new at,u=new D,f=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),y(),g()}function m(v){u=t.getPointAt(v/e,u);let _=o.normals[v],w=o.binormals[v];for(let M=0;M<=s;M++){let E=M/s*Math.PI*2,R=Math.sin(E),b=-Math.cos(E);l.x=b*_.x+R*w.x,l.y=b*_.y+R*w.y,l.z=b*_.z+R*w.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let w=(s+1)*(v-1)+(_-1),M=(s+1)*v+(_-1),E=(s+1)*v+_,R=(s+1)*(v-1)+_;p.push(w,M,R),p.push(M,E,R)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new oc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ke=class extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lm,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xe=class extends ke{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return An(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ll(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var xo=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sf=class extends xo{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Op,endingEnd:Op}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zp:r=t,a=2*e-i;break;case Bp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zp:o=t,l=2*i-e;break;case Bp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+y*o[c+w]+v*o[l+w]+_*o[f+w];return r}},Ef=class extends xo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Tf=class extends xo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ll(e,this.TimeBufferType),this.values=Ll(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ll(t.times,Array),values:Ll(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ef(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bl:e=this.InterpolantFactoryMethodDiscrete;break;case Zh:e=this.InterpolantFactoryMethodLinear;break;case Du:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bl;case this.InterpolantFactoryMethodLinear:return Zh;case this.InterpolantFactoryMethodSmooth:return Du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Du,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,h=o*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Zh;var gr=class extends Li{constructor(t,e,i){super(t,e,i)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Bl;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Af=class extends Li{};Af.prototype.ValueTypeName="color";var Rf=class extends Li{};Rf.prototype.ValueTypeName="number";var Cf=class extends xo{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},cc=class extends Li{InterpolantFactoryMethodLinear(t){return new Cf(this.times,this.values,this.getValueSize(),t)}};cc.prototype.ValueTypeName="quaternion";cc.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends Li{constructor(t,e,i){super(t,e,i)}};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=Bl;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pf=class extends Li{};Pf.prototype.ValueTypeName="vector";var If=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null}}},_b=new If,Lf=class{constructor(t){this.manager=t!==void 0?t:_b,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Lf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Df=class extends ai{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var fh=new ye,q0=new D,X0=new D,Uf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new da,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;q0.setFromMatrixPosition(t.matrixWorld),e.position.copy(q0),X0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(X0),e.updateMatrixWorld(),fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Y0=new ye,ea=new D,dh=new D,Ff=class extends Uf{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ea.setFromMatrixPosition(t.matrixWorld),i.position.copy(ea),dh.copy(i.position),dh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(dh),i.updateMatrixWorld(),s.makeTranslation(-ea.x,-ea.y,-ea.z),Y0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Y0)}},yo=class extends Df{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ff}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var uc=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Yf="\\[\\]\\.:\\/",Mb=new RegExp("["+Yf+"]","g"),$f="[^"+Yf+"]",bb="[^"+Yf.replace("\\.","")+"]",wb=/((?:WC+[\/:])*)/.source.replace("WC",$f),Sb=/(WCOD+)?/.source.replace("WCOD",bb),Eb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),Tb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),Ab=new RegExp("^"+wb+Sb+Eb+Tb+"$"),Rb=["material","materials","bones","map"],Nf=class{constructor(t,e,i){let s=i||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mb,"")}static parseTrackName(t){let e=Ab.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Nf;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LT=new Float32Array(1);var $0=new ye,hc=class{constructor(t,e,i=0,s=1/0){this.ray=new ho(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($0),this}intersectObject(t,e=!0,i=[]){return Of(t,this,i,e),i.sort(Z0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Of(t[s],this,i,e);return i.sort(Z0),i}};function Z0(n,t){return n.distance-t.distance}function Of(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Of(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var At=5.5,Et=8.8,Xt=2.3,Mm=Et-2.35,Cb=Et-1.05,bm=2*(At+Xt),vs=bm,zs=Et+Xt,Di={left:{x:0,y:0,w:Xt,h:Et},front:{x:Xt,y:0,w:At,h:Et},right:{x:Xt+At,y:0,w:Xt,h:Et},back:{x:2*Xt+At,y:0,w:At,h:Et},top:{x:Xt,y:Et,w:At,h:Xt},bottom:{x:2*Xt+At,y:Et,w:At,h:Xt}},Ea=n=>Mm+(Cb-Mm)*Math.min(1,Math.max(0,(Xt/2-n)/Xt)),Zf=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},wa=(n=0,t=.09,e=!1)=>vc(At,Xt,n,t,e);function vc(n,t,e,i,s,r=5){let o=2*(n+t),a=n/2-e,l=t/2-e,c=Math.max(.02,i-e),u=[],f=(m,g,y,v,_,w,M,E,R)=>{for(let b=0;b<=R;b++){let S=b/R;u.push({x:m+(y-m)*S,z:g+(v-g)*S,nx:_,nz:w,u:M+(E-M)*S})}},h=(m,g,y,v)=>{for(let _=1;_<r;_++){let w=y+Math.PI/2*(_/r),M=Math.cos(w),E=Math.sin(w);u.push({x:m+M*c,z:g+E*c,nx:M,nz:E,u:v-i+2*i*(_/r)})}},d=s?60:1,p=s?24:1;f(-a,-l+c,-a,l-c,-1,0,i,t-i,p);let x=(m,g,y,v,_)=>{let w=Math.atan2(y[1],y[0]),M=Math.atan2(v[1],v[0]);for(;M-w>Math.PI;)M-=2*Math.PI;for(;M-w<-Math.PI;)M+=2*Math.PI;for(let E=1;E<r;E++){let R=E/r,b=w+(M-w)*R,S=Math.cos(b),I=Math.sin(b);u.push({x:m+S*c,z:g+I*c,nx:S,nz:I,u:_-i+2*i*R})}};return x(-a+c,l-c,[-1,0],[0,1],t),f(-a+c,l,a-c,l,0,1,t+i,t+n-i,d),x(a-c,l-c,[0,1],[1,0],t+n),f(a,l-c,a,-l+c,1,0,t+n+i,2*t+n-i,p),x(a-c,-l+c,[1,0],[0,-1],2*t+n),f(a-c,-l,-a+c,-l,0,-1,2*t+n+i,o-i,d),x(-a+c,-l+c,[0,-1],[-1,0],o),u.push({x:-a,z:-l+c,nx:-1,nz:0,u:o+i}),u}var gs=class{constructor(){this.p=[],this.n=[],this.uv=[],this.t=[],this.c=[],this.e=[],this.i=[]}v(t,e,i,s,r,o,a,l,c,u,f,h=1,d=0){return this.p.push(t,e,i),this.n.push(s,r,o),this.uv.push(a,l),this.t.push(c,u,f),this.c.push(h,h,h),this.e.push(d),this.p.length/3-1}quad(t,e,i,s){this.i.push(t,e,i,t,i,s)}tri(t,e,i){this.i.push(t,e,i)}build(){let t=new ve;return t.setAttribute("position",new qt(this.p,3)),t.setAttribute("normal",new qt(this.n,3)),t.setAttribute("uv",new qt(this.uv,2)),t.setAttribute("aT",new qt(this.t,3)),t.setAttribute("color",new qt(this.c,3)),this.e.some(Boolean)&&t.setAttribute("aE",new qt(this.e,1)),t.setIndex(this.i),t}},xr=(n,t)=>[n/vs,1-t/zs];function xs({inset:n=0,y0:t,y1:e,capTop:i=!1,capBottom:s=!1,inside:r=!1,fine:o=!1,shade:a=null,skip:l=null,bevel:c=.07,rows:u=0}){let f=new gs,h=wa(n,.09,o),d=r?-1:1,p=[],x=w=>s?t(w)+c:t(w),m=w=>i?e(w)-c:e(w),g=w=>h.map(M=>{let E=w(M),[R,b]=xr(M.u,Et-E),S=a?a(M,E):1;return f.v(M.x,E,M.z,M.nx*d,0,M.nz*d,R,b,M.nz,0,-M.nx,S)}),y=u||(a?6:1);for(let w=0;w<=y;w++)p.push(g(M=>x(M)+(m(M)-x(M))*(w/y)));let v=(w,M)=>{for(let E=0;E+1<h.length;E++)l&&l(h[E],h[E+1])||(r?f.quad(w[E],M[E],M[E+1],w[E+1]):f.quad(w[E],w[E+1],M[E+1],M[E]))};for(let w=0;w<p.length-1;w++)v(p[w],p[w+1]);let _=w=>{let M=w?1:-1,E=w?Et-0:0,R=w?e(h[0]):t(h[0]),b=null,S=4;for(let G=0;G<=S;G++){let Q=Math.PI/2*(G/S),Y=c*(1-Math.cos(Q)),O=R-M*c*(1-Math.sin(Q)),j=h.map(it=>{let[yt,re]=xr(it.u,Et-O),K=[it.nx*Math.cos(Q),M*Math.sin(Q),it.nz*Math.cos(Q)];return f.v(it.x-it.nx*Y,O,it.z-it.nz*Y,K[0]*d,K[1]*d,K[2]*d,yt,re,it.nz,0,-it.nx)});b&&(w?v(b,j):v(j,b)),b=j}let I=w?Di.top:Di.bottom,F=h.map(G=>{let Q=G.x-G.nx*c,Y=G.z-G.nz*c,[O,j]=xr(I.x+Q+At/2,I.y+(w?Y+Xt/2:Xt/2-Y));return f.v(Q,R,Y,0,M*d,0,O,j,1,0,0)}),[N,k]=xr(I.x+At/2,I.y+Xt/2),X=f.v(0,R,0,0,M*d,0,N,k,1,0,0);for(let G=0;G+1<F.length;G++)w!==r?f.tri(X,F[G],F[G+1]):f.tri(X,F[G+1],F[G])};return i&&_(!0),s&&_(!1),f.build()}var gc=[0,.02,.045,.08,.125,.18,.25],Sa=.05,Pb=.085,Kf=n=>Sa*Math.max(0,1-n/.25)**2,Jf=n=>.3*Math.max(0,1-n/.06);function Ib(){let n=At/2,t=Xt/2,e=Pb,i=[],s=9,r=[[[-1,0],[0,1],Xt,0],[[0,1],[1,0],At,Xt],[[1,0],[0,-1],Xt,Xt+At],[[0,-1],[-1,0],At,2*Xt+At]],o=(l,c,u,f,h,d,p,x)=>i.push({x:l,z:c,bx:u[0]*Math.cos(d)+f[0]*Math.sin(d),bz:u[1]*Math.cos(d)+f[1]*Math.sin(d),nx:u[0]*Math.cos(h)+f[0]*Math.sin(h),nz:u[1]*Math.cos(h)+f[1]*Math.sin(h),u:p,e:x});for(let[l,c,u,f]of r){let h=l[0]*(l[0]?n:0)-c[0]*(u/2),d=l[1]*(l[1]?t:0)-c[1]*(u/2),p=u-2*e;for(let g of[...gc,p/2,...[...gc].reverse().map(y=>p-y)]){let y=Math.min(g,p-g),v=g<p/2?-1:1;o(h+c[0]*(e+g),d+c[1]*(e+g),l,c,v*Kf(y),0,f+e+g,Jf(y))}let x=h+c[0]*(u-e)-l[0]*e,m=d+c[1]*(u-e)-l[1]*e;for(let g=1;g<s;g++){let y=g/s,v=Math.PI/2*y;o(x+e*(l[0]*Math.cos(v)+c[0]*Math.sin(v)),m+e*(l[1]*Math.cos(v)+c[1]*Math.sin(v)),l,c,Sa+(Math.PI/2-2*Sa)*y,v,f+u-e+2*e*y,.3+.7*Math.sin(Math.PI*y))}}let a=i[0];return i.push({...a,u:bm+e}),i}function jf({y0:n,y1:t,top:e=!1}){let i=new gs,s=Ib(),r=.07,o=e?1:-1,a=e?t:n,l=e?n:t,c=a(s[0]),u=[],f=(y,v,_,w,M,E,R,b,S)=>i.v(v,_,w,y.nx*Math.cos(M),o*Math.sin(M),y.nz*Math.cos(M),E,R,y.nz,0,-y.nx,b,S),h=(y,v,_,w,M=0)=>s.map(E=>f(E,E.x-E.bx*M,y(E),E.z-E.bz*M,v,...xr(E.u,Et-y(E)),_,Math.max(E.e,w)));for(let[y,v]of[[0,.1],[.008,.3],[.02,.74],[.045,.94],[.09,1]])u.push(h(_=>l(_)+o*y,0,v,0));for(let y of[...gc].reverse())u.push(h(()=>c-o*(r+y),Kf(y),1,Jf(y)));for(let y=1;y<=8;y++){let v=y/8,_=Math.PI/2*v;u.push(h(()=>c-o*r*(1-Math.sin(_)),Sa+(Math.PI/2-2*Sa)*v,1,.3+.7*Math.sin(Math.PI*v),r*(1-Math.cos(_))))}let d=(y,v)=>{for(let _=0;_+1<s.length;_++)e?i.quad(y[_],y[_+1],v[_+1],v[_]):i.quad(y[_],v[_],v[_+1],y[_+1])};for(let y=0;y+1<u.length;y++)d(u[y],u[y+1]);let p=e?Di.top:Di.bottom,x=y=>s.map(v=>{let _=r+y,w=Math.max(-At/2+_,Math.min(At/2-_,v.x)),M=Math.max(-Xt/2+_,Math.min(Xt/2-_,v.z)),E=y?{...v,nx:v.nx,nz:v.nz}:v;return f(E,w,c,M,Math.PI/2-Kf(y),...xr(p.x+w+At/2,p.y+(e?M+Xt/2:Xt/2-M)),1,Jf(y))}),m=null;for(let y of gc){let v=x(y);m&&d(m,v),m=v}let g=i.v(0,c,0,0,o,0,...xr(p.x+At/2,p.y+Xt/2),1,0,0);for(let y=0;y+1<m.length;y++)e?i.tri(g,m[y],m[y+1]):i.tri(g,m[y+1],m[y]);return i.build()}function xc({a:n,b:t,y:e,up:i=!0,fine:s=!1,skip:r=null}){let o=new gs,a=wa(n,.09,s),l=wa(t,.09,s),c=i?1:-1,u=a.map(h=>o.v(h.x,e(h),h.z,0,c,0,0,0,1,0,0)),f=l.map((h,d)=>o.v(h.x,e(a[d]),h.z,0,c,0,0,0,1,0,0));for(let h=0;h+1<a.length;h++)r&&r(a[h],a[h+1])||(i?o.quad(u[h],u[h+1],f[h+1],f[h]):o.quad(u[h],f[h],f[h+1],u[h+1]));return o.build()}var wm=(n,t)=>n.nz<-.5&&t.nz<-.5,yc=n=>n.nz>.5?Et-.78-1.02*(1-Zf(1.72,2.3,Math.abs(n.x))):Math.abs(n.nx)>.5?Et-.78-.5*Zf(.2,-1.1,n.z):Et-.78,Lb=n=>.035*Math.sin(n*23.1)+.025*Math.sin(n*61.7+1.3)+.018*Math.sin(n*139.3),Qf=n=>{let t=n.nz>.5?Et-2:n.nz<-.5?Et-.42:Et-2+1.5*Zf(.95,-.1,n.z);return Math.min(Et-.32,t+(n.nz<-.5?0:Lb(n.u)))};function _c(n,t,e){return xs({inset:e,y0:()=>n-t/2,y1:()=>n+t/2,fine:!0})}function Sm(n){let t=String(n).padStart(7,"0").slice(0,7).split("").map(Number),e=t.reduce((r,o,a)=>r+o*(a%2?1:3),0);t.push((10-e%10)%10);let i=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],s=i.map(r=>r.replace(/./g,o=>o==="0"?"1":"0"));return{digits:t.join(""),bits:"101"+t.slice(0,4).map(r=>i[r]).join("")+"01010"+t.slice(4).map(r=>s[r]).join("")+"101"}}var Db=[{n:16,data:12,ecc:12},{n:18,data:18,ecc:14},{n:20,data:22,ecc:18}];function Em(n){let t=[];for(let y=0;y<n.length;y++)/\d/.test(n[y])&&/\d/.test(n[y+1]||"")?(t.push(130+ +n.substr(y,2)),y++):t.push(n.charCodeAt(y)+1);let e=Db.find(y=>y.data>=t.length);if(!e)return null;for(t.length<e.data&&t.push(129);t.length<e.data;){let y=t.length+1,v=149*y%253+1,_=129+v;t.push(_<=254?_:_-254)}let i=[],s=[];for(let y=0,v=1;y<255;y++)i[y]=v,s[v]=y,v<<=1,v&256&&(v^=301);let r=(y,v)=>y&&v?i[(s[y]+s[v])%255]:0,o=[1];for(let y=1;y<=e.ecc;y++){let v=Array(o.length+1).fill(0);o.forEach((_,w)=>{v[w]^=_,v[w+1]^=r(_,i[y])}),o=v}let a=Array(e.ecc).fill(0);for(let y of t){let v=y^a.shift();a.push(0);for(let _=0;_<e.ecc;_++)a[_]^=r(o[_+1],v)}let l=t.concat(a),c=e.n-2,u=Array.from({length:c},()=>Array(c).fill(null)),f=(y,v,_,w)=>{y<0&&(y+=c,v+=4-(c+4)%8),v<0&&(v+=c,y+=4-(c+4)%8),u[y][v]=l[_]>>7-w&1},h=(y,v,_)=>[[-2,-2],[-2,-1],[-1,-2],[-1,-1],[-1,0],[0,-2],[0,-1],[0,0]].forEach(([w,M],E)=>f(y+w,v+M,_,E)),d=(y,v)=>y.forEach(([_,w],M)=>f(_,w,v,M)),p=4,x=0,m=0;do{p===c&&x===0&&d([[c-1,0],[c-1,1],[c-1,2],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],m++),p===c-2&&x===0&&c%4&&d([[c-3,0],[c-2,0],[c-1,0],[0,c-4],[0,c-3],[0,c-2],[0,c-1],[1,c-1]],m++),p===c-2&&x===0&&c%8===4&&d([[c-3,0],[c-2,0],[c-1,0],[0,c-2],[0,c-1],[1,c-1],[2,c-1],[3,c-1]],m++),p===c+4&&x===2&&!(c%8)&&d([[c-1,0],[c-1,c-1],[0,c-3],[0,c-2],[0,c-1],[1,c-3],[1,c-2],[1,c-1]],m++);do p<c&&x>=0&&u[p][x]===null&&h(p,x,m++),p-=2,x+=2;while(p>=0&&x<c);p+=1,x+=3;do p>=0&&x<c&&u[p][x]===null&&h(p,x,m++),p+=2,x-=2;while(p<c&&x>=0);p+=3,x+=1}while(p<c||x<c);u[c-1][c-1]===null&&(u[c-1][c-1]=u[c-2][c-2]=1,u[c-1][c-2]=u[c-2][c-1]=0);let g=e.n;return Array.from({length:g},(y,v)=>Array.from({length:g},(_,w)=>w===0||v===g-1?1:v===0?w%2?0:1:w===g-1?v%2?1:0:u[v-1][w-1]))}var bc=4.4,kT=Math.sqrt(At*Et*100/4831.75),yr=.03528,Ta='"Gothic","Hiragino Kaku Gothic ProN",sans-serif',wc='"Title","Times New Roman",serif',Mc='"Code",monospace',Tm='"Num","Futura",sans-serif',Xi=["\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5468\u308A\u306E|\u4EBA\u306E|\u5065\u5EB7\u306B|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u5065\u5EB7\u5897\u9032\u6CD5\u3067|\u7981\u3058\u3089\u308C\u3066\u3044\u308B|\u5834\u6240\u3067\u306F|\u55AB\u7159\u3067\u304D\u307E\u305B\u3093\u3002","\u671B\u307E\u306A\u3044|\u53D7\u52D5\u55AB\u7159\u304C|\u751F\u3058\u306A\u3044\u3088\u3046\u3001|\u5C4B\u5916\u3084|\u5BB6\u5EAD\u3067\u3082|\u5468\u56F2\u306E|\u72B6\u6CC1\u306B|\u914D\u616E\u3059\u308B\u3053\u3068\u304C\u3001|\u5065\u5EB7\u5897\u9032\u6CD5\u4E0A\u3001|\u7FA9\u52D9\u4ED8\u3051\u3089\u308C\u3066|\u3044\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u3042\u306A\u305F\u3060\u3051\u3067\u306A\u304F\u3001|\u5468\u308A\u306E\u4EBA\u304C|\u80BA\u304C\u3093\u3001|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3001|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3082|\u9AD8\u3081\u307E\u3059\u3002","\u305F\u3070\u3053\u306E\u7159\u306F\u3001|\u5B50\u4F9B\u306E|\u5065\u5EB7\u306B\u3082|\u60AA\u5F71\u97FF\u3092|\u53CA\u307C\u3057\u307E\u3059\u3002|\u305F\u3070\u3053\u306E|\u8AA4\u98F2\u3092|\u9632\u3050\u305F\u3081\u3001|\u4E73\u5E7C\u5150\u306E|\u624B\u304C|\u5C4A\u304B\u306A\u3044|\u6240\u306B|\u4FDD\u7BA1\u30FB\u5EC3\u68C4\u3092\u3002","\u598A\u5A20\u4E2D\u306E|\u55AB\u7159\u306F\u3001|\u80CE\u5150\u306E|\u767A\u80B2\u4E0D\u5168\u306E|\u307B\u304B\u3001|\u65E9\u7523\u3084|\u51FA\u751F\u4F53\u91CD\u306E|\u6E1B\u5C11\u3001|\u4E73\u5E7C\u5150|\u7A81\u7136\u6B7B|\u75C7\u5019\u7FA4\u306E|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],Yi=["\u55AB\u7159\u306F\u3001|\u69D8\u3005\u306A|\u75BE\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u3001|\u3042\u306A\u305F\u306E|\u5065\u5EB7\u5BFF\u547D\u3092|\u77ED\u304F\u3059\u308B|\u304A\u305D\u308C\u304C|\u3042\u308A\u307E\u3059\u3002|\u30CB\u30B3\u30C1\u30F3\u306B\u306F|\u4F9D\u5B58\u6027\u304C|\u3042\u308A\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u80BA\u304C\u3093\u3092|\u306F\u3058\u3081\u3001|\u3042\u306A\u305F\u304C|\u69D8\u3005\u306A|\u304C\u3093\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u52D5\u8108\u786C\u5316\u3084|\u8840\u6813\u5F62\u6210\u50BE\u5411\u3092|\u5F37\u3081\u3001|\u3042\u306A\u305F\u304C|\u5FC3\u7B4B\u6897\u585E\u306A\u3069|\u865A\u8840\u6027\u5FC3\u75BE\u60A3\u3084|\u8133\u5352\u4E2D\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u80BA\u6C17\u816B\u306A\u3069|\u6162\u6027\u9589\u585E\u6027|\u80BA\u75BE\u60A3|\uFF08\uFF23\uFF2F\uFF30\uFF24\uFF09\u306B|\u306A\u308A\u3001|\u547C\u5438\u56F0\u96E3\u3068\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002","\u55AB\u7159\u306F\u3001|\u3042\u306A\u305F\u304C|\u6B6F\u5468\u75C5\u306B\u306A\u308B|\u5371\u967A\u6027\u3092|\u9AD8\u3081\u307E\u3059\u3002"],$i="20\u6B73\u672A\u6E80\u306E|\u8005\u306E|\u55AB\u7159\u306F\u3001|\u6CD5\u5F8B\u3067|\u7981\u3058\u3089\u308C\u3066|\u3044\u307E\u3059\u3002",Ub=["\u30CB\u30B3\u30C1\u30F3\u30FB\u30BF\u30FC\u30EB\u306E","\u6442\u53D6\u91CF\u306F\u3001\u5438\u3044\u65B9\u306B\u3088\u308A","\u88FD\u54C1\u306B\u8868\u793A\u3055\u308C\u305F","\u5024\u3068\u306F\u7570\u306A\u308A\u307E\u3059\u3002"],Ue=(n,t)=>{let e=document.createElement("canvas");return e.width=Math.round(n),e.height=Math.round(t),e},Fb=n=>{let t=parseInt(n.slice(1),16),e=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);return .2126*e(t>>16)+.7152*e(t>>8&255)+.0722*e(t&255)},Mr=n=>Fb(n)>.2?"#0b0b0d":"#ffffff",td={gold:"#ff0000",silver:"#00ff00",holo:"#0000ff",none:"#000000",emboss:"#000000"},Aa=class{constructor(t,e=null){this.S=t,this.only=e;let i=(e?Di[e].w:vs)*t,s=(e?Di[e].h:zs)*t;this.color=Ue(i,s),this.foil=Ue(i,s),this.relief=Ue(i/2,s/2)}close(){for(let t of[this.color,this.foil,this.relief])t.width=t.height=0}panel(t,e){if(this.only&&this.only!==t)return;let i=Di[t],s=this.S,r=this.only?i.x:0,o=this.only?i.y:0;for(let[a,l,c]of[["color",this.color,s],["foil",this.foil,s],["relief",this.relief,s/2]]){let u=l.getContext("2d");u.save(),u.setTransform(c,0,0,c,(i.x-r)*c,(i.y-o)*c),u.beginPath(),u.rect(0,0,i.w,i.h),u.clip(),u.imageSmoothingQuality="high",e(u,a,i),u.restore()}}stamp(t,e,i){let s=i.img.width*i.k*(i.kx||1),r=i.img.height*i.k,o=i.x-s/2,a=i.y-r/2;if(e==="color"){i.fx!=="emboss"&&t.drawImage(i.img,o,a,s,r);return}if(e==="relief"){if(i.fx!=="emboss")return;t.drawImage(this.tint(i,"#ff0000"),o,a,s,r);return}i.fx!=="emboss"&&t.drawImage(i.plate&&i.fx==="auto"?i.plate:i.edgePlate&&i.fx!=="none"?i.edgePlate:this.tint(i,td[i.fx]||"#000"),o,a,s,r)}tint(t,e){let i=e;if(t.cache||={},t.cache[i])return t.cache[i];let s=Math.min(1,1e3/t.img.width),r=Ue(t.img.width*s,t.img.height*s),o=r.getContext("2d");return o.drawImage(t.img,0,0,r.width,r.height),o.globalCompositeOperation="source-in",o.fillStyle=e,o.fillRect(0,0,r.width,r.height),t.cache={[i]:r},r}draw(t,e,i){let s=t.base,r=e.ink?.(t)||Mr(s),o=e.title||wc,a=(h,d,p)=>{h.fillStyle=d==="color"?s:"#000",h.fillRect(0,0,p.w,p.h)},l=(h,d,p,x,m,g,y={})=>{let v=y.fx||"none";h.font=`${y.weight||500} ${g}px ${y.font||Ta}`,h.textAlign=y.align||"left",h.textBaseline=y.baseline||"alphabetic","letterSpacing"in h&&(h.letterSpacing=(y.track||0)*g+"px");let _=y.max,w=1,M=h.measureText(p).width;return _&&M>_&&(w=_/M),h.save(),h.translate(x,m),h.scale(w,y.keep?1:w),h.fillStyle=d==="color"?v==="none"?y.color||r:v==="gold"?"#e9c877":"#dfe6ee":d==="foil"?td[v]:v==="none"?"#000":"#b00000",(d!=="relief"||v!=="none")&&h.fillText(p,0,0),h.restore(),"letterSpacing"in h&&(h.letterSpacing="0px"),Math.min(M,_||M)},c=(h,d,p,x,m,g,y={})=>l(h,d,t.brand,p,x,m,{font:o,weight:700,fx:t.brandFx,align:"center",track:.04,max:g,...y}),u=(h,d,p)=>{h.fillStyle=h.strokeStyle=d==="color"?t.brandFx==="gold"?"#e9c877":"#e6edf5":d==="foil"?td[t.brandFx]:"#b00000",p(h)},f=(h,d,p)=>({g:h,plate:d,p,sheet:this,S:this.S,cfg:t,base:s,ink:r,art:i,put:x=>this.stamp(h,d,x),text:(...x)=>l(h,d,...x),brand:(...x)=>c(h,d,...x),logo:(...x)=>sn(h,...x),plated:x=>u(h,d,x),notice:(x,m,g,y)=>this.block(h,d,x,m,g,y)});this.panel("front",(h,d,p)=>{a(h,d,p),e.front(f(h,d,p))}),this.panel("back",(h,d,p)=>{a(h,d,p),e.back(f(h,d,p))}),this.panel("left",(h,d,p)=>{a(h,d,p),e.side(f(h,d,p),"left"),h.translate(Xt,0),h.rotate(Math.PI/2),Ub.forEach((x,m)=>l(h,d,x,2.5,.665+m*.35,7.7*yr,{track:.02})),l(h,d,"\u30BF\u30FC\u30EB",6.3,.98,7.7*yr),l(h,d,t.tar+"mg",8.52,.98,7.7*yr,{align:"right"}),l(h,d,"\u30CB\u30B3\u30C1\u30F3",6.3,1.36,7.7*yr),l(h,d,t.nic.toFixed(1)+"mg",8.52,1.36,7.7*yr,{align:"right"}),t.filter&&l(h,d,t.filter,6.3,1.74,7.7*yr,{max:2.22})}),this.panel("right",(h,d,p)=>{if(a(h,d,p),e.side(f(h,d,p),"right"),d==="color"&&(Rm(h,.52,.56,r,"\u7D19","\u7BB1"),Rm(h,1.42,.56,r,"\u30D7\u30E9","\u30D5\u30A3\u30EB\u30E0")),h.translate(0,Et),h.rotate(-Math.PI/2),d==="color"){let y=Sm(t.jan),v=.0264,_=y.bits.length*v,w=.52,M=.42;h.fillStyle="#fff",h.fillRect(w-.17,M-.07,_+.34,1.12),h.fillStyle="#0b0b0d",[...y.bits].forEach((E,R)=>{E==="1"&&h.fillRect(w+R*v,M,v*1.02,R<3||R>63||R>30&&R<36?.86:.76)});for(let[E,R]of[[0,y.digits.slice(0,4)],[1,y.digits.slice(4)]])[...R].forEach((b,S)=>l(h,d,b,w+(E?36:3)*v+(S+.5)*7*v,M+.97,.235,{font:Tm,align:"center",color:"#0b0b0d"}))}l(h,d,"\u304A\u554F\u3044\u5408\u308F\u305B\u5148  0120-000-000",.36,1.86,.19,{max:2.15}),e.mark(f(h,d,p),"side");let[x,m,g]=t.pack?[1.25,1.54,1.85]:[1.3,1.3,1.66];t.pack&&l(h,d,t.kana,2.92,x,.22,{max:3.5}),l(h,d,(t.pack||(t.kana?t.kana+"\u30FB":"")+"\u30DC\u30C3\u30AF\u30B9")+"  "+t.count+"\u672C\u5165",2.92,m,.22,{max:3.4}),l(h,d,t.maker,2.92,g,.2,{font:o,weight:700,track:.08,max:3.4})}),this.panel("top",(h,d,p)=>{a(h,d,p),e.top(f(h,d,p))}),this.panel("bottom",(h,d,p)=>{if(a(h,d,p),e.bottom?.(f(h,d,p)),d==="color"){let y=t.code?Em(t.code):[],v=.92/y.length;h.fillStyle=r,y.forEach((_,w)=>_.forEach((M,E)=>{M&&(h.beginPath(),h.arc(.42+(E+.5)*v,.42+(w+.5)*v,v*.46,0,7),h.fill())}))}let x=t.code.replace(/(...)(?=.)/g,"$1 ");e.tidy?[x.slice(0,7),x.slice(8)].forEach((y,v)=>l(h,d,y,.41,1.62+v*.26,.24,{font:Mc,max:.94,keep:!0})):l(h,d,x,.4,1.68,.24,{font:Mc,max:1.6,keep:!0}),e.mark(f(h,d,p),"bottom"),l(h,d,"BOX",e.tidy?2.66:2.78,e.tidy?1.92:1.5,.2,{font:Tm,align:"center",track:.2});let[m,g]=e.tidy?[4.52,.42]:[4.45,0];l(h,d,"\u8CDE\u5473\u671F\u9650",m,.72+g,.25,{align:"center",fx:t.brandFx}),l(h,d,t.best,m,1.13+g,.33,{font:Mc,align:"center"}),l(h,d,t.lot,m,1.5+g,.33,{font:Mc,align:"center"})})}block(t,e,i,s,r,{ink:o,glow:a,edge:l=.055,edgeInk:c=a,blur:u=1}){if(e!=="color")return;let f=.34,h=At-.46,d=r-s,p=null;for(let m=0;m<=1.5;m+=.125){let g=i.flatMap(([v,_],w)=>{let M=(_-m)*yr;return t.font=`400 ${M}px ${Ta}`,Nb(t,v,h,M).map((E,R)=>({ln:E,s:M,gap:w&&!R?M*.34:0}))}),y=g.reduce((v,_)=>v+_.s*1.2+_.gap,0);(!p||p.h>d&&y<p.h||y<=d&&g.length<p.lines.length)&&(p={lines:g,h:y,pt:i[0][1]-m})}this.typePt=p.pt;let x=Math.min(1,d/p.h);t.textAlign="left",t.textBaseline="alphabetic",t.lineJoin="round";for(let m of[0,1,2]){let g=r-p.h*x;t.shadowColor=a,t.shadowBlur=[.34,.1,0][m]*this.S*u,t.fillStyle=o,t.globalAlpha=1;for(let y of p.lines)g+=(y.s*1.2+y.gap)*x,t.font=`400 ${y.s}px ${Ta}`,m===2&&(t.strokeStyle=c,t.lineWidth=y.s*l,t.strokeText(y.ln,f,g-y.s*.24)),t.fillText(y.ln,f,g-y.s*.24)}t.shadowBlur=0,t.shadowColor="transparent"}},Am=new WeakMap,Bs=(n,t)=>{let e=Am.get(n),i;if(e||Am.set(n,e={}),i=e[t])return i;i=e[t]=Ue(n.width,n.height);let s=i.getContext("2d");return s.drawImage(n,0,0),s.globalCompositeOperation="source-in",s.fillStyle=t,s.fillRect(0,0,i.width,i.height),i},_r=null,ed=new Map,nd=n=>{_r=n,ed.clear()};function sn(n,t,e,i){if(!_r)return 0;let s=String(n.fillStyle),r=s[0]==="#"?ed.get(s):null;if(!r){r=Ue(_r.width,_r.height);let a=r.getContext("2d");a.drawImage(_r,0,0),a.globalCompositeOperation="source-in",a.fillStyle=s[0]==="#"?s:"#e9c877",a.fillRect(0,0,r.width,r.height),s[0]==="#"&&ed.set(s,r)}let o=i*_r.height/_r.width;return n.drawImage(r,t-i/2,e-o*.46,i,o),o}function Nb(n,t,e,i){let s=t.split("|"),r=a=>n.measureText(a).width-(/[、。]$/.test(a)?i*.3:0),o=Array(s.length+1).fill(null);o[s.length]=[0,0,[]];for(let a=s.length-1;a>=0;a--)for(let l=a+1,c="";l<=s.length;l++){c+=s[l-1];let u=r(c);if(u>e&&l>a+1)break;let f=o[l];if(!f)continue;let h=[f[0]+1,f[1]+(l===s.length?0:((e-u)/i)**2),[c,...f[2]]];(!o[a]||h[0]<o[a][0]||h[0]===o[a][0]&&h[1]<o[a][1])&&(o[a]=h)}return o[0][2]}var ks=n=>{let t=parseInt(n.slice(1),16);return e=>`rgba(${t>>16},${t>>8&255},${t&255},${e})`};function Rm(n,t,e,i,s,r){let a=s==="\u30D7\u30E9";n.save(),n.translate(t,e),n.rotate(-Math.PI/2),n.strokeStyle=n.fillStyle=i,n.lineWidth=.05,n.lineJoin="round";for(let l of[0,Math.PI])n.save(),n.rotate(l),n.beginPath(),a?(n.moveTo(-.26,.06),n.lineTo(-.26,-.26),n.lineTo(.26-.1,-.26)):n.arc(0,0,.26,Math.PI*.98,Math.PI*1.78),n.stroke(),n.beginPath(),a?(n.moveTo(.26+.03,-.26),n.lineTo(.26-.12,-.26-.09),n.lineTo(.26-.12,-.26+.09)):(n.translate(.26*Math.cos(Math.PI*1.78),.26*Math.sin(Math.PI*1.78)),n.rotate(Math.PI*.28),n.moveTo(.12,0),n.lineTo(-.03,-.09),n.lineTo(-.03,.09)),n.closePath(),n.fill(),n.restore();n.textAlign="center",n.textBaseline="middle",n.font=`700 ${a?.2:.25}px ${Ta}`,n.fillText(s,0,.015),n.font=`500 0.12px ${Ta}`,n.fillText(r,0,.26+.12),n.restore()}function So(n,t,e,i){n.beginPath(),n.lineWidth=i*.13,n.lineCap="round";for(let s=0;s<6;s++){let r=s*Math.PI/3,o=Math.cos(r),a=Math.sin(r);n.moveTo(t,e),n.lineTo(t+o*i,e+a*i);for(let[l,c]of[[.5,.34],[.76,.22]])for(let u of[-1,1]){let f=r+u*.95;n.moveTo(t+o*i*l,e+a*i*l),n.lineTo(t+o*i*l+Math.cos(f)*i*c,e+a*i*l+Math.sin(f)*i*c)}}n.stroke()}var Ra=(n,t=0,e=12)=>{let i=Array.from({length:10},(r,o)=>{let a=o*Math.PI/5-Math.PI/2+t,l=n*(o%2?.545:1.14);return[Math.cos(a)*l,Math.sin(a)*l]}),s=[];return i.forEach((r,o)=>{let a=i[(o+9)%10],l=i[(o+1)%10],c=o%2?.22:.4,u=[r[0]+(a[0]-r[0])*c,r[1]+(a[1]-r[1])*c],f=[r[0]+(l[0]-r[0])*c,r[1]+(l[1]-r[1])*c];for(let h=0;h<=e;h++){let d=h/e,p=1-d;s.push([p*p*u[0]+2*p*d*r[0]+d*d*f[0],p*p*u[1]+2*p*d*r[1]+d*d*f[1]])}}),s};function qi(n,t,e,i,s=0){n.beginPath(),Ra(i,s,5).forEach(([r,o],a)=>n[a?"lineTo":"moveTo"](t+r,e+o)),n.closePath(),n.fill()}function Cm(n,t,e,i){let s=Ue(256,256),r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.fillStyle=r.strokeStyle=e,r.globalAlpha=i;for(let[o,a,l]of[[64,64,40],[192,192,40],[192,64,9],[64,192,9]])n(r,o,a,l);return s}var Pm=(n,t,e)=>{let i=o=>[1,3,5].map(a=>parseInt(o.slice(a,a+2),16)),s=i(n),r=i(t);return"#"+s.map((o,a)=>Math.round(o+(r[a]-o)*e).toString(16).padStart(2,"0")).join("")},id=(n,t)=>n.tip!=="theme"?"#fbfaf6":t.paper||Pm(n.base,"#ffffff",.9);function Im(n,t,e){let r=Math.round(2284.8),o=3.15*272,a=Ue(640,r),l=Ue(640,r),c=a.getContext("2d"),u=l.getContext("2d"),f=n.tip==="theme",h={gold:["#c08a35","#ffe9ac","#e2b458"],silver:["#aeb9c6","#ffffff","#cfd8e2"],none:null}[n.ring],d=id(n,t),p=(_,w=!0)=>{_(c,"c"),w&&_(u,"f")},x=(_,w,M)=>{if(!h)return Pm(n.base,"#ffffff",.5);let E=_.createLinearGradient(0,0,640,0);for(let R=0;R<=8;R++)E.addColorStop(R/8,h[[0,1,2,1][R%4]]);return E},m=(_,w)=>w==="c"?x(_):h?"#0044bb":"#00c800";c.fillStyle=d,c.fillRect(0,0,640,r),u.fillStyle="#00c800",u.fillRect(0,0,640,r);for(let _=o;_<r;_+=7)c.fillStyle=`rgba(110,112,120,${_%14<7?.045:.085})`,c.fillRect(0,_,640,3);c.fillStyle={theme:n.base,cork:"#d98f45",white:"#fdfcf8",black:"#16161a"}[n.tip],c.fillRect(0,0,640,o);let g=7,y=()=>(g=g*16807%2147483647)/2147483647;if(n.tip==="cork")for(let _=0;_<620;_++)c.fillStyle=y()<.68?"rgba(255,214,150,.42)":"rgba(142,78,28,.3)",c.beginPath(),c.ellipse(y()*640,y()*o,4+y()*14,4+y()*10,y()*3,0,7),c.fill();if(f){let _={g:c,f:u,both:p,foil:m,metal:h,light:d,cw:640,tip:o,art:e,cfg:n};t.cigTip(_),t.cigBand(_);for(let w=0;w<9;w++)for(let M=0;M<4;M++)c.globalAlpha=.1,c.fillStyle=c.strokeStyle=n.base,t.motif(c,(M+w%2/2)*640/4+60,o+210+w*142,30),c.globalAlpha=1}else h&&p((_,w)=>{_.fillStyle=m(_,w),_.fillRect(0,o-40,640,20),_.fillRect(0,o-12,640,6)});c.fillStyle="rgba(0,0,0,.09)",c.fillRect(640/2,0,2,r),c.fillStyle=f||n.tip==="black"?"rgba(255,255,255,.4)":"rgba(60,36,14,.5)";for(let[_,w]of(t.holes||[1.22,1.32]).entries())for(let M=6;M<640;M+=20)c.beginPath(),c.arc(M+(_%2?10:0),w*272,2.1,0,7),c.fill();let v=f?n.base:"#27406e";return c.textAlign="center",c.fillStyle=v,t.cigName({g:c,both:p,foil:m,metal:h,name:v,cw:640,tip:o,theme:f,art:e,cfg:n}),{color:a,foil:l}}function Lm(n,t,e){let i=e/2,s=e/256;t.fillStyle="#8080ff",qi(t,i,i,58*s,0);let r=n.createRadialGradient(i,i-6*s,6*s,i,i,62*s);r.addColorStop(0,"#3a2f2a"),r.addColorStop(.7,"#7d6c60"),r.addColorStop(1,"#b9aa9b"),n.save(),n.shadowColor="rgba(255,255,255,.9)",n.shadowOffsetY=3*s,n.shadowBlur=2*s,n.fillStyle=r,qi(n,i,i,54*s,0),n.restore()}var Dm=n=>()=>(n=n*16807%2147483647)/2147483647,ci=(n,t,e)=>new D(n,t,e),Sc=class{constructor(){this.position=[],this.normal=[],this.uv=[],this.color=[]}tri(t,e,i,s=null,r=null){let o=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])),a=o.dot(e)<0?[0,2,1]:[0,1,2];a[1]===2&&o.negate(),o.normalize();for(let l of a){this.position.push(t[l].x,t[l].y,t[l].z);let c=r?r[l]:o;this.normal.push(c.x,c.y,c.z),this.color.push(...Array.isArray(i[0])?i[l]:i),this.uv.push(...s?s[l]:[.75,.5])}}quad(t,e,i,s,r,o,a,l){let c=(f,h)=>f&&h.map(d=>f[d]),u=Array.isArray(o[0]);this.tri([t,e,i],r,u?c(o,[0,1,2]):o,c(a,[0,1,2]),c(l,[0,1,2])),this.tri([t,i,s],r,u?c(o,[0,2,3]):o,c(a,[0,2,3]),c(l,[0,2,3]))}geometry(t=!1,e=0){let i=new ve;for(let[s,r]of[["position",3],["normal",3],["uv",2],["color",3]])i.setAttribute(s,new qt(this[s],r));return t&&i.rotateX(Math.PI),i.translate(0,e,0)}};function Um(n,t){let e=new Sc,i=36,s=[1,1,1],r=[[1,0],[.962,0],[.958,-.05],[.93,-.03],[.86,-.016],[.66,-.006],[.36,.002],[0,0]],o=(u,f)=>.01*(Math.sin(u*4.1+1)*Math.sin(f*3.7+2)+.5*Math.sin(u*9.3+f*7.1)),a=(u,f)=>{let[h,d]=r[u],p=f/i*2*Math.PI,x=h*Math.cos(p),m=h*Math.sin(p);return ci(x*n,(d+(u>2?o(x,m):0))*n,m*n)},l=(u,f)=>{let h=u===2?.98:r[u][0],d=f/i*2*Math.PI;return[.5+.5*h*Math.cos(d),.5-.5*h*Math.sin(d)]},c=(u,f)=>{let d=a(u,f).divideScalar(n),p=Math.hypot(d.x,d.z),x=(r[Math.min(u+1,7)][1]-r[u-1][1])/(r[Math.min(u+1,7)][0]-r[u-1][0]),m=(o(d.x+.02,d.z)-o(d.x-.02,d.z))/(2*.02),g=(o(d.x,d.z+.02)-o(d.x,d.z-.02))/(2*.02);return ci(-(p?d.x/p*x:0)-m,1,-(p?d.z/p*x:0)-g).normalize()};for(let u=0;u<r.length-1;u++)for(let f=0;f<i;f++){let h=f+1,d=u===1?ci(-Math.cos(f/i*2*Math.PI),0,-Math.sin(f/i*2*Math.PI)):ci(0,1,0),p=u>2?[c(u,f),c(u,h),c(u+1,h),c(u+1,f)]:null;e.quad(a(u,f),a(u,h),a(u+1,h),a(u+1,f),d,s,[l(u,f),l(u,h),l(u+1,h),l(u+1,f)],p)}return e.geometry(!1,t)}function Fm(n){let e=Dm(11),i=m=>{let g=Float32Array.from({length:102400},e);for(let v=0;v<2;v++)for(let[_,w]of[[1,320],[320,1]]){let M=new Float32Array(102400);for(let E=0;E<320;E++){let R=0;for(let b=-m;b<=m;b++)R+=g[E*w+(b+320)%320*_];for(let b=0;b<320;b++)M[E*w+b*_]=R/(2*m+1),R+=g[E*w+(b+m+1)%320*_]-g[E*w+(b-m+320)%320*_]}g=M}let y=0;for(let v of g)y+=(v-.5)**2;return y=Math.sqrt(y/g.length),g.map(v=>(v-.5)/y)},s=i(0),r=i(1),o=i(4),a=i(15),l=new Float32Array(320*320);for(let m=0;m<l.length;m++)l[m]=.3*s[m]+.75*r[m]+1.3*o[m]+2.2*a[m];let c=Ue(320,320),u=Ue(320,320),f=c.getContext("2d"),h=u.getContext("2d"),d=f.createImageData(320,320),p=h.createImageData(320,320),x=(m,g)=>l[(g+320)%320*320+(m+320)%320];for(let m=0;m<320;m++)for(let g=0;g<320;g++){let y=m*320+g,v=Math.hypot(g+.5-320/2,m+.5-320/2)/(320/2),_=v>.955,w=Math.min(1,Math.max(0,(.955-v)/.1)),M=_?.97:(.925+.016*s[y]+.02*r[y]+.016*o[y]+.022*a[y])*(.6+.4*Math.sqrt(w))+(r[y]>2.6?.05:0),E=_?0:x(g+1,m)-x(g-1,m),R=_?0:x(g,m+1)-x(g,m-1),b=Math.hypot(E*.22,R*.22,1);d.data.set([M*250,M*250,M*246,255],y*4),p.data.set([128-E*.22/b*127,128+R*.22/b*127,1/b*127+128,255],y*4)}return f.putImageData(d,0,0),h.putImageData(p,0,0),n?.(f,h,320),{color:c,normal:u}}function Nm(n){let t=Ue(2,1),e=t.getContext("2d");return e.fillStyle="#fff",e.fillRect(0,0,2,1),e.fillStyle=n,e.fillRect(0,0,1,1),t}function Om(n,t){let e=new Sc,i=Array(4).fill([.25,.5]),s=Dm(29),r=40,o=.11,a=m=>.03+.97*Math.exp((m+.01)/.026),l=m=>{let g=.94*Math.min(1,a(m*.6));return[g,g*(.93+.05*g),g*(.8+.18*g)]},c=(m,g,y)=>{let v=y/r*2*Math.PI;return ci(m*n*Math.cos(v),g,m*n*Math.sin(v))},u=Array.from({length:r},()=>.964+.01*s());u.push(u[0]);for(let m=0;m<r;m++){let g=(m+.5)/r*2*Math.PI,y=ci(-Math.cos(g),0,-Math.sin(g)),v=[u[m],u[m+1]];e.quad(c(1,0,m),c(1,0,m+1),c(v[1],0,m+1),c(v[0],0,m),ci(0,1,0),[.95,.94,.92],i);for(let[_,w]of[[0,-.03],[-.03,-o]])e.quad(c(v[0],_,m),c(v[1],_,m+1),c(v[1],w,m+1),c(v[0],w,m),y,[l(_),l(_),l(w),l(w)],i);e.tri([ci(0,-o+.01,0),c(.97,-o+.01,m),c(.97,-o+.01,m+1)],ci(0,1,0),[.03,.012,.005])}let f=[[.27,.112,.036],[.35,.162,.056],[.2,.078,.025],[.43,.222,.086],[.15,.055,.018],[.31,.132,.042],[.5,.29,.125],[.24,.094,.03]],h=[-1,-.5,0,.5,1],d=n*.955,p=(m,g,y,v,_,w,M)=>{let E=s()*6.283,R=ci(Math.cos(E),0,Math.sin(E)),b=ci(-Math.sin(E),0,Math.cos(E)),S=(s()-.5)*(s()<.2?1.6:.55)*v,I=ci((s()-.5)*.3,0,(s()-.5)*.3),F=(s()-.5)*.06,N=M?.006:o,k=(Q,Y,O)=>{let j=ci(m,y-N*O,g).addScaledVector(R,v*Q).addScaledVector(b,Y*_*(1-.35*Q*Q)+S*(1-Q*Q)).addScaledVector(I,N*O);O||(j.y+=F*v*Q);let it=Math.hypot(j.x,j.z);return it>d&&(j.x*=d/it,j.z*=d/it),j.y>-.004&&(j.y=-.004),j},X=(Q,Y=1)=>{let O=Math.min(1.1,a(Q.y))*Y;return[w[0]*O,w[1]*O,w[2]*O]},G=ci(0,1,0);for(let Q=0;Q<4;Q++){let Y=h[Q],O=h[Q+1];for(let it of[1,-1]){let yt=[k(Y,it,0),k(O,it,0),k(O,it,1),k(Y,it,1)];e.quad(...yt,b.clone().multiplyScalar(it),yt.map(re=>X(re,.8)))}let j=[k(Y,1,0),k(O,1,0),k(O,-1,0),k(Y,-1,0)];e.quad(...j,G,j.map(it=>X(it)))}for(let Q of[-1,1]){let Y=[k(Q,1,0),k(Q,-1,0),k(Q,-1,1),k(Q,1,1)];e.quad(...Y,R.clone().multiplyScalar(Q),Y.map(O=>X(O,.8)))}},x=260;for(let m=0;m<x;m++){let g=n*.92*Math.sqrt((m+.5)/x),y=m*2.39996+s()*.4,v=f[s()*f.length|0],_=.75+.5*s();p(g*Math.cos(y),g*Math.sin(y),-.008-.016*s()**1.8,.018+.026*s(),.0052+.0048*s(),v.map(w=>w*_))}for(let m=0;m<9;m++){let g=n*.75*Math.sqrt(s()),y=s()*6.283,v=f[s()*f.length|0];p(g*Math.cos(y),g*Math.sin(y),-.005,.022+.022*s(),.013+.01*s(),v.map(_=>_*1.05),!0)}return e.geometry(!0,t)}function Ec(n,...t){let e=new ve,i=[n,...t],s=i.reduce((a,l)=>a+l.attributes.position.count,0),r=[],o=0;for(let[a,l]of[["position",3],["normal",3],["uv",2],["color",3]]){let c=new Float32Array(s*l).fill(1),u=0;for(let f of i)f.attributes[a]&&c.set(f.attributes[a].array,u),u+=f.attributes.position.count*l;e.setAttribute(a,new Je(c,l))}return i.forEach((a,l)=>{let c=r.length,u=a.index?a.index.count:a.attributes.position.count;for(let f=0;f<u;f++)r.push(o+(a.index?a.index.getX(f):f));e.addGroup(c,u,l),o+=a.attributes.position.count}),e.setIndex(r),e}var br={value:null};{let t=new Uint8Array(262144),e=1234567;for(let s=0;s<t.length;s++)e=Math.imul(e,1103515245)+12345&2147483647,t[s]=e>>16;let i=br.value=new dr(t,256,256);i.wrapS=i.wrapT=wi,i.minFilter=i.magFilter=on,i.needsUpdate=!0}var Ui={value:1},Eo=`
uniform sampler2D uGrit; uniform float uCalm; vec3 mh3(vec2 p){ return texelFetch(uGrit, ivec2(p) & 255, 0).rgb; }
float mn(vec2 p){ vec2 i = floor(p), f = p - i; return textureLod(uGrit, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r; }
float mn3(vec3 p){ float k = floor(p.z), f = p.z - k; f = f * f * (3. - 2. * f); return mix(mn(p.xy + k * 17.3), mn(p.xy + (k + 1.) * 17.3), f); }
vec3 sandAt(vec2 p){ vec2 c = floor(p), f = p - c, id = c; float d = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), r = o + mh3(c + o).xy - f; float e = dot(r, r); if (e < d) { d = e; id = c + o; } } return mh3(id + 71.) * 2. - 1.; }
vec3 sand(vec2 q){ // q\uFF1A\u5398\u7C73\u3002\u4E00\u7C92\u5927\u7EA6 0.1 \u6BEB\u7C73\uFF1B\u79BB\u8FDC\u4E86\u5C31\u5E76\u6210\u5927\u4E00\u70B9\u7684\u7C92\uFF0C\u4E0D\u4F1A\u95EA\u6210\u96EA\u82B1
 float s = .0085, l = max(log2(max(length(dFdx(q)), length(dFdy(q))) * 1.25 / s), 0.), k = floor(l); return mix(sandAt(q / (s * exp2(k))), sandAt(q / (s * exp2(k + 1.)) + 17.), l - k); }
float hair(vec2 q, float px){ // \u62C9\u4E1D\uFF1Aq.x \u987A\u7740\u7EB9\uFF0Cq.y \u6A2A\u8FC7\u7EB9\uFF0C\u5398\u7C73\u3002\u4E09\u79CD\u7C97\u7EC6\uFF0C\u7EC6\u5230\u770B\u4E0D\u6E05\u5C31\u6DE1\u6389\u3002px\uFF1A\u4E00\u4E2A\u50CF\u7D20\u591A\u5BBD\uFF0C\u5199\u5728 if \u91CC\u9762\u7684\u8981\u5148\u5728\u5916\u9762\u7B97\u597D
 float v = 0., w = 60., k = .55; for (int i = 0; i < 3; i++) { v += (mn(vec2(q.x * (.5 + float(i) * .9) + float(i) * 7.3, q.y * w)) - .5) * k * (1. - smoothstep(.3, .9, px * w)); w *= 2.3; k = .8; } return v; }
float hair(vec2 q){ return hair(q, max(length(vec2(dFdx(q.y), dFdy(q.y))), 1e-5)); }`,Ob=`
 { vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .16), a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary + (1. - uCalm) * .006, .25)); }`,zb=(n,t)=>`
 { float L = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (L > ${n.toFixed(2)}) outgoingLight *= (${n.toFixed(2)} + ${(t-n).toFixed(2)} * (1. - exp((${n.toFixed(2)} - L) / ${(t-n).toFixed(2)}))) / L; }
#include <opaque_fragment>`,zm=n=>n.replace("varying vec3 vNormal","centroid varying vec3 vNormal");function Ye(n,{key:t,cm:e=[1,1],dir:i="u",hair:s=0,run:r=1,from:o=.62,to:a=1.2,pars:l="",shade:c="",light:u="",after:f="",vertex:h="",vpars:d=""}={}){return s&&(n.defines={...n.defines,USE_UV:""}),n.onBeforeCompile=p=>{p.uniforms.uGrit=br,p.uniforms.uCalm=Ui,p.vertexShader=p.vertexShader.replace("#include <normal_pars_vertex>",zm(Jt.normal_pars_vertex)).replace("#include <common>",`#include <common>
varying vec3 vPos;`+d).replace("#include <begin_vertex>",`#include <begin_vertex>
 vPos = position;`+h),p.fragmentShader=p.fragmentShader.replace("#include <normal_pars_fragment>",zm(Jt.normal_pars_fragment)).replace("#include <common>",`#include <common>
varying vec3 vPos;${Eo}${l}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${s?`{ vec2 q = vUv * vec2(${e[0].toFixed(3)}, ${e[1].toFixed(3)}) * vec2(${(i==="u"?r:1).toFixed(2)}, ${(i==="u"?1:r).toFixed(2)}); float b = hair(${i==="u"?"q":"q.yx"}); mat3 fr = getTangentFrame(-vViewPosition, nonPerturbedNormal, vUv); normal = normalize(normal + fr[${i==="u"?1:0}] * b * ${s.toFixed(3)}); roughnessFactor *= 1. + b * .5; diffuseColor.rgb *= 1. + b * .16; }`:""}${c}`).replace("#include <lights_physical_fragment>","#include <lights_physical_fragment>"+Ob+u).replace("#include <opaque_fragment>",f+zb(o,a))},n.customProgramCacheKey=()=>"metal-"+t,n}var Tc=(n,t,e=.26)=>`
 { float sv = ${t}; if (sv > .02) { vec3 g = sand(${n}); normal = normalize(normal + g * ${e.toFixed(2)} * sv); roughnessFactor = mix(roughnessFactor, .27 + .12 * g.x, sv); diffuseColor.rgb *= 1. + (.16 * g.y - .05) * sv; } }`;var Ca=[["matte","\u54D1\u5149"],["gloss","\u4EAE\u819C"],["pearl","\u73E0\u5149"],["rainbow","\u6781\u5149"],["star","\u661F\u5C18"]],sd={value:0};function Bm(){let n={uPlate:{value:null},uFilm:{value:1},uAmt:{value:.6}},t=new Xe({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.06,vertexColors:!0});return t.userData.u=n,t.onBeforeCompile=e=>{Object.assign(e.uniforms,n,{uCalm:Ui,uGrit:br,uGild:sd});let i=s=>s.replace("varying vec3 vNormal","centroid varying vec3 vNormal");e.vertexShader=e.vertexShader.replace("#include <normal_pars_vertex>",i(Jt.normal_pars_vertex)).replace("#include <common>",`#include <common>
attribute vec3 aT; attribute float aE; centroid varying vec3 vT; centroid varying float vE;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vT = normalMatrix * aT; vE = aE;`),e.fragmentShader=e.fragmentShader.replace("#include <normal_pars_fragment>",i(Jt.normal_pars_fragment)).replace("#include <common>",`#include <common>
${Eo}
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
   vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 g = sign(det) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(det) * normal - g); }${Tc("vMapUv * vec2(15.6, 11.1)","paleK")}`).replace("#include <clearcoat_normal_fragment_maps>","clearcoatNormal = mix(clearcoatNormal, normal, step(.001, up)); clearcoatNormal = normalize(clearcoatNormal);").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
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
#include <opaque_fragment>`)},t}var rd={value:1};function km(n){return()=>new je({transparent:!0,depthWrite:!1,side:Pe,toneMapped:!1,blending:ds,blendSrc:ps,blendDst:Ii,uniforms:{uCalm:Ui,uGlare:rd,uS:{value:n},uCr:{value:0},uFade:{value:1}},vertexShader:`attribute vec3 aT; varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform float uCr;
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
 float veil = .0012 * two + uCr * .03 + fo.g * .008; spec = min(spec, 1.7); gl_FragColor = vec4((vec3(.95, .975, 1.) * spec + vec3(.82, .88, .96) * veil) * uFade, clamp(veil * 2. + spec * .55, 0., .92) * uFade); }`})}var Bb="smokesager",Ao=typeof Te>"u"?{}:Te,Hm="",od=n=>Hm=n,Hs=n=>n+(Ao[n]?"?v="+Ao[n][0]:""),Ia=(n,t=Hm)=>{let e="assets/"+t+"/"+n;return Hs(Ao[e]?e:"assets/"+n)},Ro=n=>Ia(n+".webp"),To=n=>new URL(n,location.href).href,kb=n=>new Promise(t=>setTimeout(t,n)),Pa=new Map,Vm=new Set,Ac=import.meta.url,Rc=globalThis.caches?caches.open(Bb).catch(()=>null):Promise.resolve(null);async function Cc(n){let t=await Rc,e=new Set(t?(await t.keys()).map(i=>i.url):[]);return Object.keys(Ao).filter(i=>(!/^assets\/[^/]+\//.test(i)||i.startsWith("assets/"+n+"/"))&&!e.has(To(Hs(i))))}async function Gm(n,t){for(let e=0;;e++){let i=0,s,r=new AbortController,o=()=>{clearTimeout(s),s=setTimeout(()=>r.abort(),15e3)};try{o();let a=await fetch(n,{signal:r.signal}),l=a.headers.get("content-type")||"";if(!a.ok||l.includes("text/html"))throw Error(n+" "+a.status);let c=[];if(a.body)for(let h=a.body.getReader();;){let{done:d,value:p}=await h.read();if(d)break;o(),c.push(p),i+=p.length,t(p.length)}else c.push(await a.arrayBuffer());let u=new Blob(c,{type:l}),f=await Rc;if(!u.size)throw Error(n+" \u7A7A\u7684");return f&&await f.put(To(n),new Response(u,{headers:{"content-type":l}})).then(()=>Vm.add(n),()=>{}),u}catch(a){if(t(-i),e>=3)throw a;await kb(500*2**e)}finally{clearTimeout(s)}}}function Pc(n,t){let e=n.reduce((o,a)=>o+Ao[a][1],0)||1,i=[],s=0,r=o=>{s+=o,t(Math.min(1,s/e))};for(let o of n){let a=Hs(o);Pa.set(a,new Promise((l,c)=>i.push(()=>Gm(a,r).then(l,c)))),Pa.get(a).catch(()=>{})}for(let o=0;o<6;o++)(async()=>{for(;i.length;)await i.shift()()})();return Promise.all(Pa.values()).then(()=>{for(let o of Vm)Pa.delete(o)})}async function Fi(n){let t=Pa.get(n);if(t)return t;let e=await(await Rc)?.match(To(n));return e?e.blob():Gm(n,()=>{})}async function ad(){let n=await Rc;if(!n)return;let t=await fetch("./",{cache:"no-cache"});if(!t.ok||!(await t.clone().text()).includes(new URL(Ac).search.slice(1)))return;await n.match(Ac)||await n.add(Ac),await n.put(To("./"),t);let e=new Set([Ac,...Object.keys(Ao).map(i=>To(Hs(i)))]);for(let i of await n.keys())i.url!==To("./")&&!e.has(i.url)&&await n.delete(i);navigator.storage?.persist?.().catch(()=>{})}async function ld(n){let t=await Fi(Ro(n));try{return await createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let e=new Image,i=URL.createObjectURL(t);return e.src=i,await e.decode(),URL.revokeObjectURL(i),e}}async function Lc(n){let t=await ld(n),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0),t.close?.();let{data:s,width:r,height:o}=i.getImageData(0,0,e.width,e.height),a=new Uint8Array(r*o);for(let l=0;l<a.length;l++)a[l]=s[l*4];return{w:r,h:o,v:a}}var Ic=n=>(n.wrapS=n.wrapT=wi,n.repeat.set(1,-1),n.offset.set(0,1),n);async function _n(n,{mips:t=!0,srgb:e=!0,aniso:i=4}={}){let s=await ld(n),r=new Ln(s);return r.flipY=!1,e&&(r.colorSpace=Zn),r.generateMipmaps=t,t||(r.minFilter=on),r.anisotropy=i,r.aspect=s.height/s.width,r.needsUpdate=!0,r.onUpdate=()=>{s.close?.(),r.onUpdate=null},Ic(r)}function yn(n,{srgb:t=!0,up:e=!0}={}){let i=new tc(n);return t&&(i.colorSpace=Zn),i.anisotropy=4,i.wrapS=i.wrapT=wi,e&&(i.flipY=!1,Ic(i)),i}var Co=n=>{n&&(n.userData.rt?.dispose(),n.dispose())};function Wm(n,t){let e=`uniform sampler2D t; uniform vec2 px; float q(vec2 o){ vec2 p = vec2(v.x, V) * .5; p = clamp(p, px * .5, .5 - px * .5); return texture2D(t, p + o * .5).r; }
`,i=l=>e.replace("V)",l?"1. - v.y)":"v.y)"),s={normal:t.mat(i(!0)+"float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(vec2(-d(q(vec2(0.))), d(q(vec2(1., 0.)))) * .5 + .5, 1., 1.); }",{t:{value:null},px:{value:new at}}),orm:t.mat(i(!0)+"void main(){ gl_FragColor = vec4(q(vec2(1.)), q(vec2(0., 1.)), 1., 1.); }",{t:{value:null},px:{value:new at}}),planes:t.mat(i(!1)+"void main(){ gl_FragColor = vec4(q(vec2(0.)), q(vec2(1., 0.)), q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new at}}),slopes:t.mat(i(!1)+"float d(vec2 c, vec2 o){ float a = texture2D(t, clamp(v * .5 + o * px, px * .5, .5 - px * .5) + c * .5).r * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ vec2 g = vec2(0.); float n = 0.; for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) { vec2 o = vec2(float(x), float(y)); float w = exp(-dot(o, o) / 4.5); g += vec2(d(vec2(0.), o), d(vec2(1., 0.), o)) * w; n += w; } gl_FragColor = vec4(g / n, q(vec2(0., 1.)), q(vec2(1.))); }",{t:{value:null},px:{value:new at}}),mask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ float m = texture2D(t, vec2(v.x, v.y)).r; gl_FragColor = vec4(m, mix(.80, .24, m), m, 1.); }",{t:{value:null},px:{value:new at}}),merge:t.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 a = texture2D(t, v).rgb, b = texture2D(u, v).rgb; gl_FragColor = vec4(a.g, a.b, b.r, b.g); }",{t:{value:null},u:{value:null},px:{value:new at}}),wear:t.mat("uniform sampler2D t, u; uniform vec2 px; float g(vec2 o){ return texture2D(u, v + o).r; } float k(vec2 e){ return texture2D(t, v + vec2(e.x, 0.)).x - texture2D(t, v - vec2(e.x, 0.)).x + texture2D(t, v + vec2(0., e.y)).y - texture2D(t, v - vec2(0., e.y)).y; } void main(){ float a = k(px * 1.2) * 2.2, b = k(px * 4.8) * 1.3; vec2 w = px * 6.; gl_FragColor = vec4(clamp(max(-a, -b), 0., 1.), clamp(a, 0., 1.), g(vec2(0.)) * (1. - .25 * (g(vec2(w.x, 0.)) + g(vec2(-w.x, 0.)) + g(vec2(0., w.y)) + g(vec2(0., -w.y)))), 1.); }",{t:{value:null},u:{value:null},px:{value:new at}}),fall:t.mat("uniform sampler2D t, u; uniform vec2 px; float g(vec2 o){ return texture2D(u, v + o).r; } void main(){ vec2 w = px * 6.; gl_FragColor = vec4(vec2(g(vec2(w.x, 0.)) - g(vec2(-w.x, 0.)), g(vec2(0., w.y)) - g(vec2(0., -w.y))) * .5 + .5, 0., 1.); }",{t:{value:null},u:{value:null},px:{value:new at}}),cigmask:t.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb; gl_FragColor = vec4(c.b / .733, c.g, c.b / .733, 1.); }",{t:{value:null},px:{value:new at}})},r=(l,c,u,f=!0)=>new gi(l,c,{type:u?ms:oi,format:Kn,depthBuffer:!1,generateMipmaps:f,minFilter:f?Pi:on,magFilter:on,wrapS:wi,wrapT:wi,anisotropy:4}),o=(l,c,u,f)=>{let h=s[l];h.uniforms.t.value=c;let d=c.image;return h.uniforms.px.value.set(1/d.width,1/d.height),f&&(h.uniforms.u.value=f),t.run(h,u),n.setRenderTarget(null),u.texture.userData.rt=u,u.texture},a=async l=>{let c=await ld(l),u=new Ln(c);return u.flipY=!1,u.generateMipmaps=!1,u.minFilter=u.magFilter=on,u.needsUpdate=!0,{t:u,w:c.width,h:c.height,done:()=>{u.dispose(),c.close?.()}}};return{raw:a,out:r,pass:o,async relief(l){let c=await a(l),u=o("normal",c.t,r(c.w/2,c.h/2,!0)),f=o("orm",c.t,r(c.w/2,c.h/2,!1));return c.done(),[u,f]},async planes(l){let c=await a(l),u=o("planes",c.t,r(c.w/2,c.h/2,!1));return c.done(),u},async slopes(l){let c=await a(l),u=o("slopes",c.t,r(c.w/2,c.h/2,!0,!1));return c.done(),u},async mask(l){let c=await a(l),u=o("mask",c.t,r(c.w,c.h,!1));return c.done(),Ic(u)},wear(l,c){let u=(f,h)=>o(f,l,r(l.image.width/h,l.image.height/h,!1),c);return[u("wear",1),u("fall",2)]},merge(l,c){let u=yn(l,{srgb:!1}),f=yn(c,{srgb:!1}),h=o("merge",u,r(l.width,l.height,!1),f);return u.dispose(),f.dispose(),h},cigmask(l){let c=yn(l,{srgb:!1}),u=o("cigmask",c,r(l.width,l.height,!1));return c.dispose(),Ic(u)}}}Jt.opaque_fragment=`{ uvec3 bits = floatBitsToUint(outgoingLight) & 0x7f800000u; if (bits.x == 0x7f800000u || bits.y == 0x7f800000u || bits.z == 0x7f800000u) outgoingLight = vec3(0.); outgoingLight = clamp(outgoingLight, 0., 8.); }
`+Jt.opaque_fragment;var qm=`vec3 sane(vec3 c){ uvec3 b = floatBitsToUint(c) & 0x7f800000u; return b.x == 0x7f800000u || b.y == 0x7f800000u || b.z == 0x7f800000u ? vec3(0.) : clamp(c, 0., 10.); }
`,Hb="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",Zi=(n,t,e={})=>new gi(Math.max(1,n|0),Math.max(1,t|0),{type:ms,format:Kn,depthBuffer:!1,minFilter:on,magFilter:on,generateMipmaps:!1,...e});function Xm(n){let t=new ee(new an(2,2)),e=new mo,i=new pa(-1,1,1,-1,0,1);return t.frustumCulled=!1,e.add(t),{mat:(s,r)=>new je({vertexShader:Hb,fragmentShader:`precision highp float; varying vec2 v;
`+s,uniforms:r,depthTest:!1,depthWrite:!1,toneMapped:!1}),run(s,r){t.material=s,n.setRenderTarget(r),n.render(e,i)},geo:t.geometry}}var cd="float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }";function Ym(n,t){let e=(a,l)=>Zi(a,a,{type:oi,generateMipmaps:!0,minFilter:Pi,wrapS:l,wrapT:l,anisotropy:4}),i=e(1024,ca),s=e(256,wi),r=t.mat(cd+`float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.5 + sn(p*2.03+3.7)*.27 + sn(p*4.1+7.1)*.15 + sn(p*8.3+1.9)*.08; }
void main(){ vec2 q = (v - .5) * 40.; float grain = sf(q * .55 + 3.), vein = pow(1. - abs(sf(q * .32 + sf(q * .8) * 1.4) * 2. - 1.), 9.) * smoothstep(.35, .75, sf(q * .21 + 9.)); gl_FragColor = vec4(grain, vein, sn(q * 11.) * .6 + h(floor(q * 25.6)) * .4, 1.); }`,{}),o=t.mat(cd+`float pn(vec2 p, float w, float s){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 a = mod(i, w) + s, c = mod(i + 1., w) + s; return mix(mix(h(a), h(vec2(c.x, a.y)), f.x), mix(h(vec2(a.x, c.y)), h(c), f.x), f.y); } float pf(float w, float s){ float r = 0., k = .5; for (int i = 0; i < 5; i++) { r += pn(v * w, w, s) * k; w *= 2.; k *= .5; s += 17.3; } return r / .97; }
void main(){ gl_FragColor = vec4(pf(4., 1.), pf(5., 41.), pf(8., 83.), pf(3., 127.)); }`,{});return t.run(r,i),t.run(o,s),r.dispose(),o.dispose(),n.setRenderTarget(null),{stone:i,cloud:s}}async function Dc(n,t,e,i="env"){let s=await e.raw(i),r=Zi(s.w,s.h),o=t.mat("uniform sampler2D t; void main(){ vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); gl_FragColor = vec4(c / (1. - c * .985), 1.); }",{t:{value:s.t}});t.run(o,r),r.texture.mapping=la;let a=new po(n),l=a.fromEquirectangular(r.texture);return a.dispose(),r.dispose(),o.dispose(),s.done(),n.setRenderTarget(null),l}var Uc=new D(-6.2,8.2,9);async function $m(n,t,e,i){let s=await _n("cave",{mips:!1}),r=new Ae;r.matrixAutoUpdate=!1,t.add(r);let o=new ee(new an(150,120),new je({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Gi,uniforms:{t:{value:s},uHide:{value:0},uDim:{value:1},uBeam:{value:new D}},vertexShader:"varying vec2 p; varying vec3 eye, dir; void main(){ p = position.xy; eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; dir = position - eye; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 p; varying vec3 eye, dir; uniform sampler2D t; uniform float uDim, uHide; uniform vec3 uBeam; void main(){ if (uHide > .999 && dir.y < 0.) { vec2 q = (eye - dir * eye.y / dir.y).xz + vec2(0., -30.); if (length(q * vec2(.62, 1.)) < 8.9) { gl_FragColor = vec4(0., 0., 0., 1.); return; } } float y = abs(p.y) + .2, x = p.x / 34. + .5; float low = smoothstep(.5, -.9, p.y); vec3 c = vec3(0.); if (low < .002) c = 7. * texture2D(t, vec2(1. - abs(mod(x, 2.) - 1.), .998 - min(y / 25.4, .995))).rgb; else for (int i = 0; i < 5; i++) { float k = (float(i) - 2.) * 1.5, yy = max(y + k * low * (.28 + y * .13), .05), xx = x + (mod(float(i), 2.) - .5) * low * .012 * k; c += 1.4 * texture2D(t, vec2(1. - abs(mod(xx, 2.) - 1.), .998 - min(yy / 25.4, .995))).rgb; } c *= mix(1., .40 * exp(-y * .16), low) / 7.; /* \u5730\u5E73\u7EBF\u4EE5\u4E0B\u662F\u5730\u9762\u6620\u51FA\u6765\u7684\uFF1A\u6697\u3001\u7AD6\u7740\u7CCA\u5F00\uFF0C\u5F80\u4E0B\u6CA1\u8FDB\u9ED1\u91CC */ c *= mix(1.22, .46, smoothstep(2., 30., y)) * mix(.42, 1., smoothstep(1.25, .25, abs(x - .5) * 1.6)); vec2 d = normalize(vec2(.62, -.78)), o = p - vec2(-17., 30.); float al = dot(o, d), ac = dot(o, vec2(-d.y, d.x)); float beam = exp(-ac * ac / (3. + al * al * .035)) * smoothstep(0., 9., al) * smoothstep(46., 10., al); gl_FragColor = vec4((c * .60 + uBeam * beam * .75) * uDim, 1.); }"}));o.position.z=-30,o.renderOrder=-3,r.add(o);let a=()=>Array.from({length:3},()=>new le(0,0,0,0)),l={tR:{value:null},tA:{value:null},tB:{value:null},tC:{value:null},tS:{value:i.texture},uRes:{value:new at(1,1)},uA:{value:1},uDim:{value:1},uFoot:{value:a()},uTurn:{value:a()},uTall:{value:new D},uKey:{value:Uc.clone()},uAmb:{value:new D},uDark:{value:new D},uPale:{value:new D},uVein:{value:new D},uFire:{value:new le(0,0,0,0)},uEmber:{value:new le(0,0,0,0)}},c=new ee(new an(130,110).rotateX(-Math.PI/2),new je({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:l,vertexShader:"varying vec3 p; varying vec3 w; varying vec3 n; void main(){ p = position; n = normalMatrix * vec3(0., 1., 0.); vec4 m = modelViewMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 p; varying vec3 w; varying vec3 n; uniform sampler2D tR, tA, tB, tC, tS; uniform vec2 uRes; uniform float uA, uDim; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber; uniform vec3 uKey, uTall, uAmb, uDark, uPale, uVein;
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
 gl_FragColor = vec4(c, uA * smoothstep(27., 9., far)); }`}));c.renderOrder=-2,r.add(c);let u=n.getContext(),f=u.getInternalformatParameter(u.RENDERBUFFER,u.RGBA16F,u.SAMPLES)||[],h=Math.min(4,f.length?Math.max(...f):0),d=!0,p,x,m,g,y=[],v=[],_={w:1,h:1},w={w:0,h:0},M=()=>({value:new at}),E=()=>({value:null}),R=e.mat(qm+"uniform sampler2D t; uniform vec2 px, uK; void main(){ vec3 s = vec3(0.); float n = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 c = sane(texture2D(t, min(v * uK + (vec2(x, y) * 2. - 1.) * px, uK - px * .5)).rgb); float l = mix(max(c.r, max(c.g, c.b)), dot(c, vec3(.3, .59, .11)), .55), k = 1. / (1. + l * .4); /* \u989C\u8272\u5F88\u6B63\u7684\u6A59\u3001\u7C89\uFF0C\u5355\u770B\u6700\u4EAE\u7684\u901A\u9053\u4F1A\u7B97\u5F97\u592A\u4EAE\uFF0C\u7EB8\u76D2\u7684\u89D2\u81EA\u5DF1\u53D1\u5149 */ s += c * (smoothstep(.85, 2.2, l) + .012) * k; n += k; } gl_FragColor = vec4(s / n, 1.); }",{t:E(),px:M(),uK:{value:new at(1,1)}}),b=e.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = texture2D(t, v).rgb * 4.; s += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(s / 8., 1.); }",{t:E(),px:M()}),S=e.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 s = 2. * (texture2D(u, v + px).rgb + texture2D(u, v - px).rgb + texture2D(u, v + vec2(px.x, -px.y)).rgb + texture2D(u, v - vec2(px.x, -px.y)).rgb) + texture2D(u, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(0., px.y) * 2.).rgb + texture2D(u, v - vec2(0., px.y) * 2.).rgb; gl_FragColor = vec4(texture2D(t, v).rgb + s / 12., 1.); }",{t:E(),u:E(),px:M()}),I=e.mat(qm+cd+`uniform sampler2D t, b, m, i, d; uniform float uT, uM, uI, uShow; uniform vec4 uRod; uniform vec3 uRr; uniform vec2 uK, px;
vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)), s = .8 - .04; if (p < s) return c; float d = 1. - s, n = 1. - d * d / (p + d - s); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
void main(){ vec3 c = sane(texture2D(t, min(v * uK, uK - px * .5)).rgb); c += texture2D(b, v).rgb * .16; if (uM > .5) { vec4 s = texture2D(m, v); c = c * (1. - s.a) + s.rgb; } if (uI > .5) { float veil = 1. - min(.62, 1.5 * dot(texture2D(m, v).rgb, vec3(.33))) * uM; vec2 q = (v - uRod.xy) * vec2(uRr.z, 1.), r = (uRod.zw - uRod.xy) * vec2(uRr.z, 1.); float k = dot(q, r) / dot(r, r), a = texture2D(d, v).r * veil * max(smoothstep(-.0012, .0012, length(q - r * k) - mix(uRr.x, uRr.y, clamp(k, 0., 1.))), max(smoothstep(1., 1.012, k), smoothstep(0., -.012, k))); c = mix(c, vec3(.0028, .0052, .0066), a * .80); if (uShow > .004) { vec4 s = texture2D(i, v); float L = s.r / max(s.a, .004); c = mix(c, vec3(.0009, .0018, .0023) + vec3(.42, .82, 1.) * L * L, s.g * veil * uShow); } } vec2 e = v - .5; c *= 1. - .58 * smoothstep(.25, .95, length(e * vec2(.9, 1.05)) * 1.25); c = neutral(max(c * 1.16, 0.));
 c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c = mix(c, c * c * (3. - 2. * c), .16); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c += (h(v * 911. + fract(uT)) - .5) * .012; gl_FragColor = vec4(c, 1.); }`,{t:E(),b:E(),m:E(),i:E(),d:E(),uM:{value:0},uI:{value:0},uShow:{value:0},uRod:{value:new le},uRr:{value:new D},uT:{value:0},px:M(),uK:{value:new at(1,1)}}),F=[],N=e.mat(`uniform sampler2D p, i; uniform vec4 uA, uB; uniform vec3 uK; uniform float uT, uS, uAsp; uniform vec2 px;
vec2 curl(vec2 q, float t){ q += .55 * sin(q.yx * .9 + vec2(t * .31, -t * .27)); vec2 w = cos(dot(q, vec2(.9, .5)) + t * .6) * vec2(.5, -.9); w += cos(dot(q, vec2(-.84, 1.54)) - t * .5 + 2.) * vec2(.88, .48); w += cos(dot(q, vec2(2.99, -.92)) + t * .9 + 4.) * vec2(-.2, -.65); w += cos(dot(q, vec2(1.1, 4.4)) - t * 1.1 + 1.) * vec2(.42, -.11); return w; }
void main(){ vec2 e = vec2(uAsp, 1.), d = (uB.xy - uA.xy) * e; float k = clamp(dot((v - uA.xy) * e, d) / max(dot(d, d), 1e-5), 0., 1.); vec2 w = mix(uA.zw, uB.zw, k) + curl(v * e * 27., uT) * uS / e; float a = texture2D(p, v - w * uK.x).r * uK.y; if (uK.z > 0.) { vec2 o = px * .75; float n = .25 * (texture2D(i, v + o).a + texture2D(i, v - o).a + texture2D(i, v + vec2(o.x, -o.y)).a + texture2D(i, v - vec2(o.x, -o.y)).a); a += (1. - a) * n * uK.z; } gl_FragColor = vec4(a < .002 ? 0. : a, 0., 0., 1.); }`,{p:E(),i:E(),uA:{value:new le},uB:{value:new le},uK:{value:new D},uT:{value:0},uS:{value:0},uAsp:{value:1},px:M()}),k=(K,rt)=>{O=K;let gt=I.uniforms,z=N.uniforms,W=rt.flow;if(F.length||(F=[0,1].map(()=>Zi(_.w*.8,_.h*.8)),W.wipe=!0),W.wipe){W.wipe=!1;for(let dt of F)n.setRenderTarget(dt),n.clear()}rt.ink.visible&&(gt.i.value=Y(rt.ink,g||=Zi(w.w,w.h,{type:oi,depthBuffer:!0}))),W.dt>0&&(z.p.value=F[0].texture,z.i.value=gt.i.value,z.uA.value.copy(W.A),z.uB.value.copy(W.B),z.uK.value.set(W.dt,Math.exp(-W.fade*W.dt),rt.ink.visible?1-Math.exp(-W.feed*W.dt):0),z.uT.value=W.t,z.uS.value=W.swirl,z.uAsp.value=w.w/w.h,z.px.value.set(1/F[0].width,1/F[0].height),e.run(N,F[1]),F.reverse(),W.dt=0),gt.d.value=F[0].texture,gt.uShow.value=rt.ink.visible?W.show:0,gt.uRod.value.copy(W.rod),gt.uRr.value.set(W.r[0],W.r[1],w.w/w.h)},X=()=>{F.forEach(K=>K.dispose()),F=[],p?.dispose(),x?.dispose(),m?.dispose(),g?.dispose(),g=null,[...y,...v.flat()].forEach(K=>K.dispose()),y=[],v=[]},G=new ye,Q=new ye,Y=(K,rt)=>{K.visible=!0;let gt=t.children.map(W=>W.visible),z=r.children.map(W=>W.visible);return t.children.forEach(W=>W.visible=W===r),r.children.forEach(W=>W.visible=W===K),n.setClearColor(0,0),n.setRenderTarget(rt),n.render(t,O),n.setClearColor(0,1),r.children.forEach((W,dt)=>W.visible=z[dt]),t.children.forEach((W,dt)=>W.visible=gt[dt]),rt.texture},O=null,j=(K,rt,gt)=>{K.uniforms.t.value=rt.texture,K.uniforms.px.value.set(1/rt.width,1/rt.height),e.run(K,gt)},it=({beam:K=[.075,.115,.15],amb:rt=[.2,.3,.4],stone:gt=[.01,.0125,.017,.036,.046,.06,.03,.046,.062]},z)=>{o.material.uniforms.uBeam.value.fromArray(K),l.uAmb.value.fromArray(rt),l.uDark.value.fromArray(gt),l.uPale.value.fromArray(gt,3),l.uVein.value.fromArray(gt,6),z&&(o.material.uniforms.t.value.dispose(),o.material.uniforms.t.value=z)},yt=1,re=K=>{if(yt=K,!p)return;let rt=Math.round(w.w*K),gt=Math.round(w.h*K);p.viewport.set(0,0,rt,gt),l.uRes.value.set(rt,gt);let z=[rt/w.w,gt/w.h];R.uniforms.uK.value.set(...z),I.uniforms.uK.value.set(...z)};return{world:r,U:l,back:o,table:c,last:I,res:w,dress:it,inkOn:k,get full(){return p},size(K,rt,gt){let z=Math.round(K*gt),W=Math.round(rt*gt);if(z===w.w&&W===w.h)return!1;n.setPixelRatio(1),n.setSize(z,W,!1),w.w=z,w.h=W,_={w:K,h:rt},X(),p=Zi(z,W,{depthBuffer:!0,samples:h,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),x=Zi(z/2,W/2,{depthBuffer:!0}),d=!0,m=Zi(z/3,W/3),y=[4,8,16].map(dt=>Zi(z/dt,W/dt));for(let dt=0,ft=z/2,Nt=W/2;dt<5;dt++,ft/=2,Nt/=2)v.push([Zi(ft,Nt),Zi(ft,Nt)]);return l.uRes.value.set(z,W),[l.tR.value,l.tA.value,l.tB.value,l.tC.value]=[x,...y].map(dt=>dt.texture),re(yt),!0},scale:re,render(K,rt,gt,{mirror:z=!0,hide:W=[],fog:dt=null,ink:ft=null}={}){O=K,d&&(z=!0,d=!1),G.makeRotationX(rt),r.matrix.copy(G),c.position.y=o.position.y=gt;let Nt=Math.max(0,Math.min(1,(rt+.1)/.13));if(l.uA.value=Nt,o.material.uniforms.uHide.value=0,c.visible=Nt>.01,n.setClearColor(0,1),z&&Nt>.01&&rt>.005){Q.makeScale(1,-1,1),Q.elements[13]=2*gt,r.matrix.multiply(Q),c.visible=!1;let ht=W.map(_t=>_t.visible);W.forEach(_t=>_t.visible=!1),t.updateMatrixWorld(!0),n.setRenderTarget(x),n.render(t,K),W.forEach((_t,Qt)=>_t.visible=ht[Qt]),c.visible=!0,r.matrix.copy(G);let Dt=x;for(let _t of y)j(b,Dt,_t),Dt=_t}o.material.uniforms.uHide.value=Nt;let st=!!dt?.visible,mt=!!ft?.on,L=mt&&ft.ink.visible;st&&(dt.visible=!1),L&&(ft.ink.visible=!1),t.updateMatrixWorld(!0),n.setRenderTarget(p),n.render(t,K),I.uniforms.uM.value=st?1:0,st&&(I.uniforms.m.value=Y(dt,m)),I.uniforms.uI.value=mt?1:0,L&&(ft.ink.visible=!0),mt&&k(K,ft),j(R,p,v[0][0]);for(let ht=1;ht<5;ht++)j(b,v[ht-1][0],v[ht][0]);let Lt=v[4][0];for(let ht=3;ht>=0;ht--)S.uniforms.t.value=v[ht][0].texture,S.uniforms.u.value=Lt.texture,S.uniforms.px.value.set(1/Lt.width,1/Lt.height),e.run(S,v[ht][1]),Lt=v[ht][1];I.uniforms.t.value=p.texture,I.uniforms.px.value.set(1/w.w,1/w.h),I.uniforms.b.value=Lt.texture,e.run(I,null)}}}var vi=56,Fc=5.6,Nc=48,Oc=class{constructor(t,e){let i=this.g=new ve,s=[];this.pos=new Je(new Float32Array(vi*6),3).setUsage(Mo),this.k=new Je(new Float32Array(vi*8),4).setUsage(Mo),i.setAttribute("position",this.pos),i.setAttribute("k",this.k),this.m=new Je(new Float32Array(vi*2),1).setUsage(Mo),i.setAttribute("m",this.m);for(let l=0;l<vi-1;l++)s.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);i.setIndex(s);let r={transparent:!0,depthWrite:!1,toneMapped:!1,side:Pe,blending:ds,blendSrc:ps,blendDst:Ii};this.u={t:{value:e.texture},uT:{value:0},uGlow:{value:0},uTint:{value:new D(1,1,1)}},this.line=new ee(i,new je({...r,uniforms:this.u,vertexShader:"attribute vec4 k; attribute float m; varying vec4 q; varying float far; void main(){ q = k; far = m; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec4 q; varying float far; uniform sampler2D t; uniform float uT, uGlow; uniform vec3 uTint;
void main(){ float w = q.w, x = q.x / w, a = q.y, e = uT - a, lim = q.z * smoothstep(.05, .7, far) * smoothstep(${Fc.toFixed(1)}, 1.8, a); if (lim < .006) discard; float old = smoothstep(.25, 1.7, a); // e\uFF1A\u8FD9\u4E00\u6BB5\u662F\u54EA\u4E00\u523B\u5192\u51FA\u6765\u7684\uFF0C\u7EB9\u8DEF\u8DDF\u7740\u5B83\u8D70
 vec4 n = textureLod(t, vec2(x * .10 + .3, e * .115), 2.4); float bend = (n.r - .5) * 1.5 + (textureLod(t, vec2(x * .22 + .7, e * .27 + a * .03), 2.4).g - .5) * .8; float y = x + bend * old;
 float line = exp(-pow(x * w / (.030 + a * .022), 2.)) * (1. - smoothstep(.5, 1.6, a) * .75);
 float r = textureLod(t, vec2(y * .30 + .1, e * .085 + .4), 2.4).b, r2 = textureLod(t, vec2(y * .52 - a * .02, e * .16), 2.4).a; float silk = pow(1. - abs(r * 2. - 1.), 7.) + .55 * pow(1. - abs(r2 * 2. - 1.), 9.);
 float body = exp(-y * y * 3.4) * smoothstep(1., .55, abs(x)); float d = line * .62 + old * body * (.13 + silk * .62); d *= q.z * smoothstep(.05, .7, far) * smoothstep(0., .95, far - y * y * .45 + (n.a - .5) * 1.3 * old) * /* \u65AD\u53E3\uFF1A\u79BB\u65AD\u5F00\u5904\u8D8A\u8FD1\u8D8A\u6DE1\uFF0C\u4E24\u8FB9\u5148\u6CA1\u3001\u4E2D\u95F4\u540E\u6CA1\uFF0C\u518D\u88AB\u4E91\u7EB9\u54AC\u788E\uFF0C\u4E0D\u4F1A\u662F\u4E00\u5200\u5207\u5E73 */ smoothstep(${Fc.toFixed(1)}, 1.8, a) * smoothstep(0., .05, a);
 vec3 c = mix(vec3(.34, .42, .54), vec3(.55, .62, .72), clamp(silk * .6 + line, 0., 1.)) * uTint + vec3(1., .30, .07) * uGlow * exp(-a * 7.); d = min(d, .8); gl_FragColor = vec4(c * d, d); }`})),this.line.frustumCulled=!1,this.line.renderOrder=6,this.line.visible=!1,t.add(this.line);let o=this.pg=new uc,a=new an(1,1);o.index=a.index,o.setAttribute("position",a.attributes.position),o.setAttribute("uv",a.attributes.uv),this.a=new fs(new Float32Array(Nc*4),4).setUsage(Mo),this.b=new fs(new Float32Array(Nc*4),4).setUsage(Mo),o.setAttribute("A",this.a),o.setAttribute("B",this.b),this.cloud=new ee(o,new je({...r,uniforms:{t:{value:e.texture},uTint:this.u.uTint},vertexShader:"attribute vec4 A, B; varying vec2 v; varying vec3 q; void main(){ v = uv; q = B.yzw; vec4 m = modelViewMatrix * vec4(A.xyz, 1.); float c = cos(B.x), s = sin(B.x); m.xy += mat2(c, s, -s, c) * position.xy * A.w; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying vec3 q; uniform sampler2D t; uniform vec3 uTint; // q\uFF1A\u6D53\u5EA6\u3001\u6D3B\u4E86\u591A\u5C11\u3001\u968F\u673A\u6570
void main(){ vec2 p = v - .5; float r = length(p) * 2.; if (r >= 1. || q.x < .002) discard; vec2 s = vec2(q.z, q.z * 1.7); vec4 a = textureLod(t, p * vec2(.30, .24) + s + q.y * .06, 1.6); vec4 b = textureLod(t, p * vec2(.62, .46) + s * 2.3 - q.y * .12 + (a.rg - .5) * .34, 1.);
 float n = a.r * .55 + b.g * .45, m = 1. - r; float e = mix(.34, .60, q.y), silk = pow(1. - abs(b.b * 2. - 1.), 3.); float d = smoothstep(e, e + .62, n * .70 + m * .42) * smoothstep(0., .75, m) * (.55 + .75 * silk); d *= q.x; float lit = clamp(.45 + (textureLod(t, p * vec2(.30, .24) + s + q.y * .06 + vec2(-.030, .040), 1.6).r - a.r) * -2.4 + p.y * .3, 0., 1.); vec3 c = mix(vec3(.17, .24, .34), vec3(.52, .60, .70), lit) * uTint; gl_FragColor = vec4(c * d, d); }`})),this.cloud.frustumCulled=!1,this.cloud.renderOrder=7,this.cloud.visible=!1,t.add(this.cloud),this.path=[],this.p=[],this.row=Array.from({length:vi},()=>({a:0,x:0,y:0,z:0,w:0,s:0}))}trail(t,e,i){let s=this.path;for(s.length||(this.born=t),i*=Math.min(1,(t-this.born)/1.1),!s.length||t-s[0].t>.05?s.unshift({t,x:e.x,y:e.y,z:e.z,s:i}):Object.assign(s[0],{x:e.x,y:e.y,z:e.z,s:i});s.length>2&&t-s[s.length-1].t>Fc+.2;)s.pop()}puff(t,e,i,s,r,o,a,l,c,u){this.p.length>=Nc&&this.p.shift(),this.p.push({x:t,y:e,z:i,vx:s,vy:r,vz:o,size:a,grow:l,life:c,dens:u,age:0,r:Math.random()*6.3,w:(Math.random()-.5)*.35,k:Math.random()})}step(t,e){let i=t/1e3,s=this.path,r=!1;if(this.u.uT.value=e,s.length>1&&s.some(o=>o.s>.01)){r=!0;for(let l=0,c=0;l<vi;l++){let u=(l/(vi-1))**1.25*Fc,f=e-u;for(;c<s.length-2&&s[c+1].t>f;)c++;let h=s[c],d=s[c+1],p=Math.max(0,Math.min(1,(h.t-f)/Math.max(1e-4,h.t-d.t))),x=Math.min(1,u/2.2),m=f,g=h.x+(d.x-h.x)*p+x*x*(Math.sin(m*.9+u*.7)*.75+Math.sin(m*1.9+1.3)*.42+Math.sin(m*3.7+u)*.16*x),y=h.y+(d.y-h.y)*p+u*(2.7-.15*u)+.03,v=h.z+(d.z-h.z)*p,_=.16+1.75*x**1.7+u*.1,w=f<s[s.length-1].t?0:h.s+(d.s-h.s)*p;Object.assign(this.row[l],{a:u,x:g,y,z:v,w:_,s:w})}let o=this.row,a=(l,c,u)=>{let f=Math.max(0,Math.min(1,(l-c)/(u-c)));return f*f*(3-2*f)};for(let l=0;l<5;l++)for(let c=1;c<vi-1;c++){let u=o[c],f=o[c-1],h=o[c+1],d=Math.min(.5,u.a*.45),p=(u.a-f.a)/(h.a-f.a);u.x+=(f.x+(h.x-f.x)*p-u.x)*d,u.y+=(f.y+(h.y-f.y)*p-u.y)*d}for(let l=0;l<vi;l++){let c=o[l],u=o[Math.max(0,l-1)],f=o[Math.min(vi-1,l+1)],h=(f.y-u.y)/(f.a-u.a),d=1-a(c.w,.22,.6)*(1-a(h,.5,2));c.k=c.s*Math.min(1,Math.sqrt(3.4/Math.max(Math.hypot(h,(f.x-u.x)/(f.a-u.a)),.1))),c.m=3*Math.min(d,Math.min(1,c.s*4)),c.l=l?Math.hypot(c.x-u.x,c.y-u.y)/(c.w*.8+.12):0}for(let l=1;l<vi;l++)o[l].m=Math.min(o[l].m,o[l-1].m+o[l].l);for(let l=vi-2;l>=0;l--)o[l].m=Math.min(o[l].m,o[l+1].m+o[l+1].l);for(let l=0;l<vi;l++){let c=o[l];for(let u of[0,1])this.pos.setXYZ(l*2+u,c.x+(u?c.w:-c.w),c.y,c.z),this.k.setXYZW(l*2+u,u?c.w:-c.w,c.a,c.k,c.w),this.m.setX(l*2+u,c.m)}this.m.needsUpdate=!0,this.pos.needsUpdate=this.k.needsUpdate=!0}if(this.line.visible=r,this.p=this.p.filter(o=>(o.age+=i)<o.life),this.shades?.step(i,e,this.p)&&(r=!0),this.cloud.visible=this.p.length>0,this.p.length){r=!0;for(let o=0;o<Nc;o++){let a=this.p[o];if(!a){this.b.setXYZW(o,0,0,1,0),this.a.setXYZW(o,0,0,0,0);continue}let l=Math.exp(-i*1.05),c=a.age/a.life;a.vx=a.vx*l+Math.sin(e*.8+a.k*9+a.y*.4)*i*.55,a.vy=a.vy*l+.62*i,a.vz*=l,a.x+=a.vx*i,a.y+=a.vy*i,a.z+=a.vz*i,a.r+=a.w*i,this.a.setXYZW(o,a.x,a.y,a.z,a.size+a.grow*(1-Math.exp(-a.age*.9))),this.b.setXYZW(o,a.r,a.dens*Math.min(1,c*9)*(1-c)**1.15,c,a.k)}this.a.needsUpdate=this.b.needsUpdate=!0}return r}clear(){this.path.length=0,this.p.length=0,this.shades?.clear(),this.line.visible=this.cloud.visible=!1}};var ud=async n=>{let t=new Image;t.src=await n,await t.decode();let e=Ue(t.naturalWidth,t.naturalHeight);return e.getContext("2d").drawImage(t,0,0),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),e};function Vb(n){let e=Math.round(100*n.height/n.width),i=Ue(100,e),s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,100,e);let r=s.getImageData(0,0,100,e).data,o=100,a=0,l=e,c=0;for(let u=3;u<r.length;u+=4)if(r[u]>24){let f=(u-3)/4%100,h=(u-3)/4/100|0;o=Math.min(o,f),a=Math.max(a,f),l=Math.min(l,h),c=Math.max(c,h)}return[o/100,l/e,(a+1)/100,(c+1)/e]}var hd=async n=>nd(await ud(n("logo"))),Zm=async(n,t)=>n.bottom?{foot:{img:await ud(t("foot"))}}:null;async function Km(n,t){let e=await Promise.all(n.sources.map(async s=>{let r=await ud(t(s));return[s,{img:r,box:Vb(r)}]})),i=Object.fromEntries(e);return nd(i.logo.img),i}var fd={};qo(fd,{COLORS:()=>qb,FIXED:()=>Wb,LOOK:()=>Gb,back:()=>tw,cigBand:()=>lw,cigName:()=>cw,cigTip:()=>aw,frame:()=>$b,front:()=>Qb,label:()=>Zb,mark:()=>iw,motif:()=>Yb,set:()=>Kb,side:()=>ew,sources:()=>Xb,top:()=>nw});var Gb={film:"gloss",amt:.42,base:"#0c2247",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"silver",liner:"silver",tape:"silver"},Wb={brand:"FROZEN QUEEN",kana:"\u30D5\u30ED\u30FC\u30BA\u30F3\u30FB\u30AF\u30A4\u30FC\u30F3",from:"BROWN DUST II",maker:"BROWN DUST II TOBACCO",tar:8,nic:.7,count:20,jan:"2000213",brandFx:"silver"},qb=[["#0c2247","\u591C\u84DD"],["#1d4f8f","\u51B0\u84DD"],["#2b1f55","\u7D2B"],["#0d0d11","\u9ED1"],["#a9cdec","\u6D45\u84DD"],["#f2f4f7","\u767D"]],Xb=["bg","arch","queen","queen-fx","sign","logo"],Yb=So,$b="#e6eef8",Zb="\u51B0\u96EA\u5973\u738B",Kb={tray:3107764,trayInk:"#e8eef6"},Jm=n=>({...n,fx:"none",k:Math.max(Et/n.img.height,At/n.img.width),x:At/2,y:Et/2}),Jb=n=>({...n.arch,fx:"silver",k:.00465,x:2.75,y:5.59}),jm=n=>({...n.queen,fx:"auto",plate:n["queen-fx"].img,k:.0033,x:2.96,y:5.945});function jb(n,t){let e=n.sign,i=e.img.width,s=e.img.height,[r,o,a,l]=e.box,c=t.warnB?[4.3,2.7,2.05]:[4.8,4,4],u=Math.min(c[0]/((a-r)*i),c[1]/((l-o)*s));return{...e,fx:"silver",k:u,x:At/2-((r+a)/2-.5)*i*u,y:c[2]-((o+l)/2-.5)*s*u}}var Qm=(n,t)=>{if(n.plate!=="color")return;let{g:e}=n,i=n.art.bg.img,s=Math.max(Et/i.height,At/i.width),r=i.width*s,o=i.height*s;e.save(),e.globalAlpha=.32,e.translate(t,0),e.scale(-1,1),e.drawImage(i,At/2-r/2,Et/2-o/2,r,o),e.restore()};function Qb(n){let{g:t,plate:e,base:i,cfg:s,art:r}=n;if(n.put(Jm(r.bg)),n.put(Jb(r)),n.put(jm(r)),e==="color"){let a=ks(i),l=t.createLinearGradient(0,0,0,2.7);l.addColorStop(0,a(.94)),l.addColorStop(.5,a(.62)),l.addColorStop(1,a(0)),t.fillStyle=l,t.fillRect(0,0,At,2.7)}n.plated(a=>rw(a,s,At/2,.56,1));let o=Et-3.1;if(e==="relief"&&s.warnF){let a=c=>`rgba(0,255,0,${c})`,l=t.createLinearGradient(0,o-.5,0,Et);l.addColorStop(0,a(0)),l.addColorStop(.2,a(.9)),l.addColorStop(1,a(1)),t.fillStyle=l,t.fillRect(0,o-.5,At,4)}s.warnF&&n.notice([[Xi[s.nf],14]],o-.9,Et-.27,{ink:"#ffffff",glow:i})}function tw(n){let{cfg:t,art:e,base:i}=n,s=Jm(e.bg);n.put(s),n.put(jb(e,t)),sw(n,s,t.warnB?bc:Et-.6,t.warnB?1:.8);let r=t.warnB?bc-.12:Et-.45;n.plated(o=>sn(o,At/2,r-.2,1.5)),t.warnB&&n.notice([[Yi[t.nb],14],[$i,13]],bc+.1,Et-.27,{ink:"#ffffff",glow:i})}function ew(n,t){Qm(n,Xt),!n.cfg.warnF&&(n.g.save(),n.g.translate(t==="left"?Xt:-At,0),n.put(jm(n.art)),n.g.restore())}function nw(n){let{g:t,plate:e,cfg:i}=n;Qm(n,Xt*2+1),n.brand(At/2,Xt/2-.02,.6,At-1),n.plated(s=>sn(s,At/2,Xt/2+.36,1.3)),e!=="relief"&&(t.fillStyle=e==="color"?"#dfe6ee":"#00ff00",t.fillRect(.45,.42,At-.9,.025),t.fillRect(.45,Xt-.445,At-.9,.025))}var iw=(n,t)=>t==="side"?n.brand(2.9,.92,.47,3.4,{align:"left"}):n.brand(2.78,1.12,.36,1.75);function sw(n,t,e,i){let{g:s,plate:r,S:o,base:a,sheet:l}=n,c=l.tmp||=Ue(At*o,Et*o),u=c.getContext("2d"),f=(h,d,p)=>{let x=h.createLinearGradient(0,e-i,0,Et);for(let[m,g]of d)x.addColorStop(Math.min(1,Math.max(0,(m-(e-i))/(Et-e+i))),p(g));return x};if(r!=="color"){s.fillStyle=f(s,[[e-i,0],[e,.66],[Et,1]],h=>r==="relief"?`rgba(0,255,0,${h})`:`rgba(0,0,0,${h})`),s.fillRect(0,e-i,At,Et);return}u.setTransform(o,0,0,o,0,0),u.globalCompositeOperation="source-over",u.clearRect(0,0,At,Et),u.imageSmoothingQuality="high",l.stamp(u,r,t),u.globalCompositeOperation="destination-in",u.fillStyle=f(u,[[e-i,0],[e-i*.3,.05],[e+.6,.16],[Et-.9,.3],[Et,.72]],h=>`rgba(0,0,0,${h})`),u.fillRect(0,0,At,Et),u.globalCompositeOperation="source-over",s.drawImage(c,0,0,At,Et),s.fillStyle=f(s,[[e-i,0],[e-i*.35,.16],[e+.25,.36],[Et-.8,.46],[Et,.76]],ks(a)),s.fillRect(0,e-i,At,Et)}function rw(n,t,e,i,s){let r="letterSpacing"in n,o=.69*s,a=.018*o;n.font=`${o}px ${wc}`,n.textAlign="left",n.textBaseline="alphabetic",r&&(n.letterSpacing=a+"px");let l=n.measureText(t.brand).width-(r?a:0),c=4.82*s/l;n.save(),n.translate(e-2.41*s,i+.46*s),n.scale(c,c),n.fillText(t.brand,0,0),n.restore(),r&&(n.letterSpacing="0px");let u=1.62*s,f=i+.98*s;sn(n,e,f,u);for(let h of[-1,1]){let d=e+h*1.08*s,p=e+h*2.41*s;n.fillRect(Math.min(d,p),f-.0065*s,Math.abs(p-d),.013*s),ow(n,e+h*.98*s,f,.06*s)}}function ow(n,t,e,i){n.beginPath(),n.moveTo(t,e-i),n.quadraticCurveTo(t+i*.1,e-i*.1,t+i,e),n.quadraticCurveTo(t+i*.1,e+i*.1,t,e+i),n.quadraticCurveTo(t-i*.1,e+i*.1,t-i,e),n.quadraticCurveTo(t-i*.1,e-i*.1,t,e-i),n.fill()}function aw({both:n,foil:t,cw:e}){n((i,s)=>{i.fillStyle=t(i,s),i.fillRect(0,20,e,12),i.fillRect(0,40,e,3)});for(let i=0;i<4;i++)for(let s=0;s<6;s++)n((r,o)=>{r.globalAlpha=o==="c"?.5:.6,r.fillStyle=r.strokeStyle=t(r,o),So(r,(s+i%2/2)*e/6+26,96+i*62,13),r.globalAlpha=1});for(let i of[e*.25,e*.75])n((s,r)=>{s.fillStyle=s.strokeStyle=t(s,r),So(s,i,480,62)})}function lw({both:n,foil:t,metal:e,light:i,cw:s,tip:r,art:o}){n((c,u)=>{c.fillStyle=t(c,u),c.fillRect(0,622,s,5),c.fillRect(0,765,s,5),e&&c.fillRect(0,r-40,s,40)}),n((c,u)=>{let f=Ue(480,82),h=f.getContext("2d");h.translate(0,82),h.rotate(-Math.PI/2),h.drawImage(o.arch.img,102,460,84,480,0,0,82,480),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-in",h.fillStyle=u==="c"?e?"#f2f6fb":i:t(c,u),h.fillRect(0,0,480,82);for(let d=0;d<2;d++)c.drawImage(f,0,640,s,112)})}function cw({g:n,both:t,foil:e,metal:i,name:s,cw:r,tip:o,theme:a,art:l,cfg:c}){n.textAlign="center",n.fillStyle=s;for(let u of[r*.25,r*.75])n.font=`700 44px ${wc}`,n.fillText(c.brand,u,o+66,286),sn(n,u,o+112,140),n.textAlign="center",a&&t((f,h)=>{let d=l.sign,p=d.box,x=(p[2]-p[0])*d.img.width,m=(p[3]-p[1])*d.img.height,g=470,y=Math.min(180,g*m/x),v=Ue(g,y),_=v.getContext("2d");_.drawImage(d.img,p[0]*d.img.width,p[1]*d.img.height,x,m,0,0,g,y),_.globalCompositeOperation="source-in",_.fillStyle=h==="c"?i?i[2]:s:e(f,h),_.fillRect(0,0,g,y),f.save(),f.translate(u+y/2,o+190),f.rotate(Math.PI/2),f.drawImage(v,0,0),f.restore()})}var gd={};qo(gd,{COLORS:()=>fw,FIXED:()=>hw,LOOK:()=>uw,back:()=>Rw,cigBand:()=>Fw,cigName:()=>Nw,cigTip:()=>Uw,emblem:()=>Sw,faceOut:()=>_w,frame:()=>gw,front:()=>Aw,holes:()=>Lw,hollow:()=>yw,ink:()=>tg,inside:()=>xw,label:()=>bw,light:()=>Mw,liner:()=>vw,mark:()=>Iw,motif:()=>mw,paper:()=>Dw,set:()=>ww,side:()=>Cw,sources:()=>dw,title:()=>md,titleFile:()=>pw,top:()=>Pw});var uw={film:"gloss",amt:.42,base:"#f7a8bf",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"silver",tape:"gold"},hw={brand:"KIRBY",kana:"\u661F\u306E\u30AB\u30FC\u30D3\u30A3\u30FB\u30AF\u30EA\u30FC\u30E0\u30FB1",maker:"DREAM LAND TOBACCO",tar:1,nic:.1,count:20,jan:"2000220",brandFx:"gold"},fw=[["#f7a8bf","\u7C89"],["#fbf0df","\u5976\u6CB9"],["#e2506f","\u8349\u8393"],["#9fd3f2","\u5929\u84DD"],["#c3b1ee","\u6DE1\u7D2B"],["#1b1557","\u591C\u84DD"]],dw=["logo","logo-c","logo-fx","face","crowd"],md='"Round","Hiragino Maru Gothic ProN",sans-serif',pw=["Round","round.woff2"],mw=(n,t,e,i)=>qi(n,t,e,i,.15),gw="#f0c458",vw="#eab8c6",xw="#e9bb55",yw=!0,_w=!0,Mw=.72,bw="\u661F\u4E4B\u5361\u6BD4",ww={smoke:[1.16,1.03,.98],tray:16292532,trayInk:"#ffe2a8",beam:[.16,.085,.115],amb:[.36,.22,.34],stone:[.014,.0105,.016,.052,.04,.058,.058,.038,.056]},Sw="star",pd="#241a6e",tg=n=>Mr(n.base)==="#ffffff"?"#ffffff":pd,dd=(n,t,e,i,s={})=>({...n,fx:"none",k:t/n.img.width,x:e,y:i+t*n.img.height/n.img.width/2,...s}),zc=(n,t)=>{n.plate==="color"&&(n.g.save(),t(n.g),n.g.restore())},eg=(n,t,e)=>n.notice(t,e,Et-.27,tg(n.cfg)===pd?{ink:pd,glow:"#ffe9ef",edge:.03,blur:.7}:{ink:"#ffffff",glow:n.base,edge:.05}),ng=(n,t)=>n.plated(e=>{for(let[i,s,r,o]of t)qi(e,i,s,r,o||0)}),Ew=(n,t,e,i,s)=>{let r=n.createRadialGradient(t,e,0,t,e,i),o=ks("#ffe9ee");r.addColorStop(0,o(s)),r.addColorStop(.45,o(s*.55)),r.addColorStop(1,o(0)),n.fillStyle=r,n.fillRect(t-i,e-i,2*i,2*i)};function Tw(n,t,e,i){let s=n,r=()=>(s=s*16807%2147483647)/2147483647,o=[];for(let a=0;a<t*30&&o.length<t;a++){let l=.05+.08*r()**2.2,c=.1+(e-.2)*r(),u=.1+(i-.2)*r();o.some(f=>Math.hypot(f[0]-c,f[1]-u)<f[2]+l+.28)||o.push([c,u,l,(r()-.5)*.9])}return o}var ig=(n,t,e,i)=>zc(n,s=>{s.fillStyle="rgba(255,255,255,.30)";for(let[r,o,a,l]of Tw(i,26,t,e))qi(s,r,o,a,l)});function Aw(n){let{cfg:t,art:e,plate:i}=n;zc(n,l=>Ew(l,2.2,3.4,6,.7));let s=dd(e.face,4.15,At/2,2.86);n.put(s),i==="relief"&&n.put({...s,fx:"emboss"});let r=3.7,o=r*e["logo-c"].img.height/e["logo-c"].img.width,a=1.02;n.put({...dd(e["logo-c"],r,At/2,a-o/2),fx:"auto",plate:e["logo-fx"].img}),i==="relief"&&n.put({...dd(e.logo,r,At/2,a-o/2),fx:"emboss"}),n.text("CREAM 1",At/2+.02,2.72,.2,{font:md,weight:800,align:"center",track:.14,fx:"gold"}),ng(n,[[At/2-.78,2.655,.065,.2],[At/2+.78,2.655,.065,-.2]]),t.warnF&&eg(n,[[Xi[t.nf],14]],5.72)}function Rw(n){let{cfg:t,art:e,base:i,plate:s}=n,r=e.crowd.img;if(zc(n,o=>{let a=At/r.width;o.drawImage(r,0,-.35,At,r.height*a)}),!!t.warnB){if(zc(n,o=>{let a=ks(i),l=o.createLinearGradient(0,3.45,0,4.8);l.addColorStop(0,a(0)),l.addColorStop(.55,a(.82)),l.addColorStop(1,a(1)),o.fillStyle=l,o.fillRect(0,3.45,At,Et)}),s==="relief"){let o=n.g,a=c=>`rgba(0,255,0,${c})`,l=o.createLinearGradient(0,4.1,0,4.8);l.addColorStop(0,a(0)),l.addColorStop(1,a(1)),o.fillStyle=l,o.fillRect(0,4.1,At,Et)}eg(n,[[Yi[t.nb],14],[$i,13]],4.5)}}function Cw(n,t){ig(n,Xt,Et,t==="left"?5:77)}function Pw(n){ig(n,At,Xt,31),n.plated(t=>sn(t,At/2,Xt/2,2.6)),ng(n,[[.75,Xt/2,.13,.2],[At-.75,Xt/2,.13,-.2]])}function Iw(n,t){n.plated(e=>t==="side"?sn(e,3.8,.68,1.75):sn(e,2.78,.98,1.2))}var Lw=[1.18,1.27,1.36,1.45],Dw="#fff5e4";function Uw({g:n,both:t,foil:e,cw:i,art:s}){let r=s.face.img,o=250,a=o*r.height/r.width;t((l,c)=>{l.fillStyle=e(l,c),l.fillRect(0,20,i,12)});for(let l of[i*.25,i*.75])n.drawImage(r,l-o/2,104,o,a);t((l,c)=>{l.globalAlpha=c==="c"?.9:1,l.fillStyle=e(l,c);for(let u=0;u<3;u++)for(let f=0;f<6;f++)qi(l,(f+u%2/2)*i/6+30,436+u*72,14,.2);l.globalAlpha=1})}function Fw({g:n,f:t,both:e,foil:i,cw:s,tip:r,cfg:o}){let a=[96,172,70,132,206,84,150,110],l=a.length,c=s/l,u=r+26,f=h=>{h.beginPath(),h.moveTo(-4,r-40),h.lineTo(-4,u);for(let d=0;d<l;d++){let p=d*c,x=c*.36,m=r+a[d];h.lineTo(p+c*.14,m-x),h.arc(p+c/2,m-x,x,Math.PI,0,!0),h.lineTo(p+c*.86,u),h.arc(p+c,u,c*.14,Math.PI,0)}h.lineTo(s+4,r-40),h.closePath()};e((h,d)=>{f(h),h.strokeStyle=i(h,d),h.lineWidth=9,h.stroke()}),f(n),n.fillStyle=o.base,n.fill(),f(t),t.fillStyle="#00c800",t.fill(),n.fillRect(0,r-48,s,16),t.fillRect(0,r-48,s,16)}function Nw({both:n,foil:t,cw:e,tip:i}){n((s,r)=>{s.fillStyle=t(s,r),s.textAlign="center",s.font=`800 25px ${md}`;for(let o of[e*.25,e*.75])sn(s,o,i+290,190),s.fillText("CREAM 1",o,i+380),[[0,430,20],[30,486,14],[-20,536,11],[11,582,8],[-7,620,6]].forEach(([a,l,c],u)=>qi(s,o+a,i+l,c,u*.5))})}var yd={};qo(yd,{COLORS:()=>zw,FIXED:()=>Ow,LOOK:()=>og,back:()=>tS,cigBand:()=>rS,cigName:()=>oS,cigTip:()=>sS,emblem:()=>Ww,frame:()=>Vw,front:()=>Qw,holes:()=>qw,ink:()=>ag,inside:()=>Gw,label:()=>Yw,light:()=>Xw,mark:()=>iS,motif:()=>Zw,paper:()=>ug,set:()=>$w,side:()=>eS,sources:()=>Bw,title:()=>kw,titleFile:()=>Hw,top:()=>nS});var og={film:"gloss",amt:.42,base:"#234a1f",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"gold",tape:"gold"},Ow={brand:"SNAKE EATER",kana:"\u30B9\u30CD\u30FC\u30AF\u30A4\u30FC\u30BF\u30FC\u30FB21",maker:"FOX UNIT TOBACCO",tar:21,nic:1.9,count:20,jan:"2000237",brandFx:"silver"},zw=[["#234a1f","\u4E1B\u6797"],["#6a5a2c","\u67AF\u8349"],["#8b7a58","\u6C99\u6F20"],["#3a4a55","\u96E8\u6797\u591C"],["#5a2a26","\u7EA2\u571F"],["#26282a","\u591C\u6218"]],Bw=["logo","logo-c","three","face","duo","camo","strokes"],kw='"Slab",sans-serif',Hw=["Slab","slab.woff2"],Vw="#c9b45e",Gw="#b9c79a",Ww="shell",qw=[],Xw=1.25,Yw="\u98DF\u86C7\u8005",$w={smoke:[1,1,.97],tray:4672324,trayInk:3092780,beam:[.085,.095,.07],amb:[.2,.235,.19],stone:[.011,.0135,.008,.044,.05,.032,.046,.058,.034]},ag=n=>Mr(n.base)==="#ffffff"?"#f3f4e8":"#12160d",Zw=(n,t,e,i)=>{n.save(),n.translate(t,e),n.rotate(.5+t*.7+e*.3),n.beginPath(),n.moveTo(-i,.1*i),n.quadraticCurveTo(-.35*i,-.62*i,.55*i,-.34*i),n.quadraticCurveTo(.95*i,-.2*i,i,.12*i),n.quadraticCurveTo(.3*i,.42*i,-i,.1*i),n.fill(),n.restore()},sg="#0f2210",Kw="#aebd12",Bc=(n,t)=>{n.plate==="color"&&(n.g.save(),t(n.g),n.g.restore())},vd=(n,t,e,i,s)=>Bc(n,r=>{let o=ks(i),a=r.createLinearGradient(0,t,0,e);for(let[l,c]of s)a.addColorStop(l,o(c));r.fillStyle=a,r.fillRect(0,t,At,Et-t)}),lg=(n,t,e)=>n.notice(t,e,Et-.27,{ink:"#ffffff",glow:"#12210d",edge:.05}),Jw=(n,t)=>"#"+[1,3,5].map(e=>Math.round(parseInt(n.slice(e,e+2),16)*t).toString(16).padStart(2,"0")).join(""),rg=new Map,jw=(n,t,e,i,s,r,o)=>{let a=rg.get(o);if(!a){a=Ue(t.width,t.height);let l=a.getContext("2d");l.drawImage(t,0,0),l.globalCompositeOperation="source-in",l.fillStyle=o,l.fillRect(0,0,a.width,a.height),rg.set(o,a)}n.drawImage(a,e,i,s,r)};function cg(n,t,e,i){let{g:s,plate:r,art:o}=n,a=o["logo-c"].img,l=i*a.height/a.width;s.save(),r==="color"?s.drawImage(a,t-i/2,e,i,l):(s.fillStyle=r==="foil"?"#00ff00":"#b00000",sn(s,t,e+l*.46,i)),s.restore()}var xd=(n,t,e,i,s,r,o)=>{n.save(),o!==og.base&&(n.fillStyle=o,n.fillRect(e,i,s,r),n.globalAlpha=.82,n.globalCompositeOperation="luminosity"),n.drawImage(t,e,i,s,r),n.restore()};function Qw(n){let t=n.art.face,e=At/t.img.width;n.put({...t,fx:"none",k:e,x:At/2,y:t.img.height*e/2}),vd(n,0,2.6,sg,[[0,.72],[.6,.5],[1,0]]),cg(n,At/2,.52,4.76),vd(n,5,Et,sg,[[0,0],[.25,.34],[1,.5]]),n.cfg.warnF&&lg(n,[[Xi[n.cfg.nf],14]],5.72)}function tS(n){let{cfg:t,art:e}=n,i=e.duo.img,s=At/883,r=-61*s,o=i.width*s,a=i.height*s;Bc(n,l=>{let c=Ue(i.width,i.height),u=c.getContext("2d");u.fillStyle="#fff",u.fillRect(0,0,c.width,c.height),u.globalCompositeOperation="destination-out",u.drawImage(i,0,0),l.fillStyle="#cfdcb4",l.fillRect(0,0,At,Et),l.globalCompositeOperation="multiply",l.drawImage(i,r,.1,o,a),l.globalCompositeOperation="source-over",l.drawImage(c,r,.1,o,a)}),t.warnB&&(vd(n,3.7,Et,Jw(t.base,.78),[[0,0],[.24,.62],[.5,.84],[1,.95]]),lg(n,[[Yi[t.nb],14],[$i,13]],4.5))}function eS(n){Bc(n,t=>xd(t,n.art.camo.img,0,0,3.283,Et,n.base))}function nS(n){Bc(n,t=>{t.translate(0,Xt),t.rotate(-Math.PI/2),xd(t,n.art.camo.img,0,0,Xt,At*1.12,n.base)}),cg(n,At/2,.66,3.7)}function iS(n,t){n.plate==="color"&&(n.g.fillStyle=ag(n.cfg),t==="side"?sn(n.g,3.98,.72,2.12):sn(n.g,2.78,.98,1.4))}var ug="#583419";function sS({g:n,both:t,foil:e,cw:i,tip:s,art:r,cfg:o}){let a=21,l=()=>(a=a*16807%2147483647)/2147483647,c=2300;n.save(),n.beginPath(),n.rect(0,s,i,c),n.clip(),n.fillStyle=ug,n.fillRect(0,s,i,c);for(let f=0;f<1500;f++){let h=l()*i,d=s+l()*(c-s),p=20+l()*90;n.strokeStyle=l()<.5?`rgba(38,20,8,${.05+l()*.12})`:`rgba(196,140,86,${.04+l()*.1})`,n.lineWidth=.6+l()*1.6,n.beginPath(),n.moveTo(h,d),n.quadraticCurveTo(h+p*.4,d+p*.62,h+p*.8,d+p*1.5),n.stroke()}let u=(f,h,d,p)=>{n.strokeStyle=d,n.lineWidth=p,n.beginPath(),n.moveTo(0,f),n.lineTo(i,h),n.stroke()};for(let f=-3;f<9;f++){let h=s+f*330;u(h,h+330,"rgba(30,15,6,.55)",3),u(h+4,h+334,"rgba(214,160,104,.28)",2);for(let d=1;d<6;d++){let p=d*54+l()*14;n.strokeStyle="rgba(40,21,9,.26)",n.lineWidth=1.6+l(),n.beginPath(),n.moveTo(0,h+p),n.bezierCurveTo(i*.3,h+p+74,i*.7,h+p+250,i,h+p+316),n.stroke()}}n.restore();for(let[f,h]of[[0,1],[i,-1]])n.save(),n.translate(f,0),n.scale(h,1),xd(n,r.strokes.img,0,0,i/2+1,s,o.base),n.restore();t((f,h)=>{f.fillStyle=e(f,h),f.fillRect(0,20,i,10)})}function rS({g:n,f:t,both:e,foil:i,cw:s,tip:r}){let o=r-70,a=r+96,l=(c,u)=>{c.beginPath();for(let f of[0,1])for(let h=0;h<=80;h++){let d=f?1-h/80:h/80,p=Math.max(0,Math.cos(d*Math.PI*4+Math.PI))**.8*46;c[!f&&!h?"moveTo":"lineTo"](d*s,f?a+p+u:o-p-u)}c.closePath()};e((c,u)=>{l(c,12),c.fillStyle=i(c,u),c.fill()}),l(n,0),n.fillStyle="#0d120a",n.fill(),l(t,0),t.fillStyle="#00c800",t.fill(),e((c,u)=>{l(c,-7),c.strokeStyle=i(c,u),c.lineWidth=2.5,c.stroke()})}function oS({g:n,both:t,foil:e,cw:i,tip:s,theme:r,art:o}){let a=o.logo.img,l=196,c=l*a.height/a.width;for(let u of[i*.25,i*.75])r?(t((f,h)=>{f.fillStyle=h==="c"?"#e9c877":e(f,h),sn(f,u,s+13-c*.04,l)}),jw(n,o.three.img,u-l/2,s+13-c/2,l,c,Kw)):(n.fillStyle="#1c2a14",sn(n,u,s+150,200))}var Md={};qo(Md,{COLORS:()=>cS,FIXED:()=>lS,LOOK:()=>aS,back:()=>ES,bottom:()=>RS,bright:()=>xS,cigBand:()=>US,cigName:()=>FS,cigTip:()=>DS,emblem:()=>dS,faceOut:()=>gS,frame:()=>hS,front:()=>SS,high:()=>pS,holes:()=>IS,ink:()=>bS,inside:()=>fS,insideW:()=>vS,label:()=>_S,liner:()=>yS,mark:()=>CS,motif:()=>wS,paper:()=>PS,pin:()=>mS,set:()=>MS,side:()=>TS,sources:()=>uS,top:()=>AS});var aS={film:"matte",amt:.42,base:"#f7f6f3",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"silver",liner:"silver",tape:"silver"},lS={brand:"RYU GA GOTOKU",kana:"\u9F8D\u304C\u5982\u304F\u30FB14",maker:"KAMUROCHO TOBACCO",tar:14,nic:1.2,filter:"\u30C1\u30E3\u30B3\u30FC\u30EB\u30D5\u30A3\u30EB\u30BF\u30FC",count:20,jan:"2000244",brandFx:"none"},cS=[["#f7f6f3","\u767D"],["#efe4cf","\u751F\u6210"],["#d8dadb","\u94F6\u7070"],["#c9d3d6","\u9752\u78C1"]],uS=["logo","wrap","kick","foot","line"],hS="#55585c",fS="#8d9196",dS="seal",pS=!0,mS=[-.92,3.2,.5,.055],gS=Math.PI/2,vS=1.62,xS=[1.6,.8,.4],yS="#c3c5c8",_S="\u9F99\u5982",MS={smoke:[1.02,1,.97],tray:1710620,trayInk:"#aeb2b8",glass:[.16,.13,.12],lamp:[16775924,1.06],beam:[.085,.052,.054],amb:[.23,.205,.21],stone:[.0085,.0075,.009,.038,.03,.034,.055,.03,.03]},kc="#0d0c0d",bS=()=>kc,wS=()=>{},La=(n,t)=>{n.plate==="color"&&(n.g.save(),t(n.g),n.g.restore())},_d=(n,t,e)=>La(n,i=>i.drawImage(n.art.wrap.img,t,e,10.1,11.1));function SS(n){_d(n,-Xt,-Xt),n.cfg.warnF&&n.notice([[Xi[n.cfg.nf],14]],5.72,Et-.27,{ink:kc,glow:n.base,edge:.07,blur:.55})}function ES(n){let{cfg:t,art:e}=n,i=n.S,s=[[Yi[t.nb],14],[$i,13]],r=o=>({ink:o,glow:n.base,edge:.012,blur:.01});La(n,o=>o.drawImage(e.kick.img,0,0,At,Et)),t.warnB&&(n.notice(s,4.5,Et-.27,r(kc)),La(n,o=>{let a=Ue(At*i,Et*i),l=a.getContext("2d");l.setTransform(i,0,0,i,0,0),n.sheet.block(l,"color",s,4.5,Et-.27,r(n.base)),l.globalCompositeOperation="destination-in",l.drawImage(e.kick.img,0,0,At,Et),o.drawImage(a,0,0,At,Et)}))}function TS(n,t){_d(n,t==="left"?0:-Xt-At,-Xt)}function AS(n){_d(n,-Xt,0)}function RS(n){La(n,t=>t.drawImage(n.art.foot.img,0,0,At,Xt))}function CS(n,t){t!=="side"&&La(n,e=>{e.fillStyle=kc,sn(e,2.78,.76,1.06)})}var PS="#faf9f6",IS=[1.22,1.32],hg=(n,t)=>{for(let[e,i]of[[n.g,"#121011"],[n.f,"#00c800"]])e.save(),e.beginPath(),e.rect(0,0,n.cw,n.tip),e.clip(),t(e,i),e.restore()},LS=(n,t)=>{let e=n.createLinearGradient(0,0,t,0);for(let i=0;i<=8;i++)e.addColorStop(i/8,["#bcbdbf","#ffffff","#dadbdc","#ffffff"][i%4]);return e};function DS(n){let{both:t,foil:e,cw:i,tip:s,art:r,cfg:o}=n,a=r.line.img,l=540,c=l*a.height/a.width;t((u,f)=>{u.fillStyle=f==="c"&&o.ring==="silver"?LS(u,i):e(u,f),u.fillRect(0,0,i,s)}),hg(n,(u,f)=>{for(let h of[290,290-i])u.drawImage(Bs(a,f),h,12,l,c)})}function US(n){hg(n,(t,e)=>{t.fillStyle=e,t.fillRect(0,n.tip-8,n.cw,8)})}function FS(){}var Ed={};qo(Ed,{COLORS:()=>zS,FIXED:()=>OS,LOOK:()=>NS,arch:()=>KS,back:()=>lE,capsule:()=>wd,card:()=>VS,cigBand:()=>xE,cigName:()=>yE,cigTip:()=>vE,collar:()=>dE,dish:()=>QS,emblem:()=>qS,faceOut:()=>$S,frame:()=>kS,front:()=>aE,gild:()=>YS,glare:()=>XS,high:()=>ZS,holes:()=>mE,ink:()=>iE,inside:()=>HS,insideS:()=>WS,insideW:()=>GS,label:()=>eE,liner:()=>tE,mark:()=>hE,motif:()=>sE,neck:()=>pg,paper:()=>pE,set:()=>nE,shut:()=>JS,side:()=>cE,sources:()=>BS,strip:()=>jS,tidy:()=>fE,top:()=>uE});var NS={film:"matte",amt:.42,base:"#fe7700",warnF:!0,warnB:!0,nf:0,nb:0,tip:"theme",ring:"gold",liner:"gold",tape:"theme"},OS={brand:"DEATH STRANDING",kana:"\u30C7\u30B9\u30FB\u30B9\u30C8\u30E9\u30F3\u30C7\u30A3\u30F3\u30B0\u30FB\u6D77\u5869\u30B7\u30C8\u30E9\u30B9\u30FB8",pack:"\u30AB\u30D7\u30BB\u30EB\u30FB\u30DC\u30C3\u30AF\u30B9",maker:"HOMO DEMENS TOBACCO",tar:8,nic:.7,count:20,jan:"2000251",brandFx:"none"},zS=[["#fe7700","\u6A59"],["#101012","\u9ED1"],["#f3f2ee","\u6D77\u76D0\u767D"]],BS=["logo","front","face","hang","void","kojima","small","band","taste","capsule"],kS="#8d7a4a",HS="#17120c",VS="#f27d1c",GS=2.6,WS=130,qS="mask",XS=.5,YS=.75,$S=Math.PI/2,ZS="flat",KS=!0,JS=!0,pg=[.6,3.2],jS={top:2.08,h:.3,per:3.12,from:2.55,dot:"#fe7700"},wd={u:.715,y:378,w:376,h:376*557/384,at:2.35},QS="pail",tE="#c3c5c8",eE="\u6401\u6D45",nE={smoke:[1,1,1],tray:1710620,trayInk:"#aeb2b8",lamp:[16775924,1.06],beam:[.06,.066,.072],amb:[.2,.215,.23],stone:[.0085,.009,.0105,.032,.036,.04,.04,.046,.05]},iE=n=>Mr(n.base),sE=()=>{},fg="#fbf9f4",rE="#0b0b0c",Sd=n=>"#"+Math.round(n*255).toString(16).padStart(2,"0")+"0000",Da=(n,t,e,i,s,r,o)=>{n.plate!=="foil"&&n.g.drawImage(Bs(t,n.plate==="color"?e:Sd(i)),s,r,o,o*t.height/t.width)},oE=(n,t,e,i,s)=>{let r=s/2359,o=n.art.hang.img;Da(n,o,t,.7,e-212*r,i-1631*r,o.width*r)},mg=(n,t,e,i)=>{n.plate!=="foil"&&(n.g.fillStyle=n.plate==="color"?n.ink:Sd(.6),sn(n.g,t,e+i*.524*.46,i))},gg=(n,t,e,i)=>n.drawImage(t.front.img,e,i,At,Et);function aE(n){let{g:t,art:e,plate:i}=n;i==="color"?gg(t,e,0,0):t.drawImage(Bs(e.face.img,i==="foil"?"#00ff00":Sd(.2)),0,0,At,Et),oE(n,fg,.67,.7,4.4),Da(n,e.taste.img,"#ff7a10",.7,.67,1.74,4.4),n.cfg.warnF&&n.notice([[Xi[n.cfg.nf],14]],5.72,Et-.27,{ink:fg,glow:"rgba(11,11,12,.38)",edgeInk:rE,edge:.035,blur:.35})}function lE(n){Da(n,n.art.void.img,n.ink,1,1.53,.6,2.44),Da(n,n.art.capsule.img,n.ink,.8,.36,3.38,4.78),n.cfg.warnB&&n.notice([[Yi[n.cfg.nb],14],[$i,13]],4.5,Et-.27,{ink:n.ink,glow:n.base,edge:.05,blur:.9})}function cE(n,t){t==="right"&&Da(n,n.art.kojima.img,n.ink,.6,.15,2.83,.86)}function uE(n){mg(n,At/2,.21,3.6)}function hE(n,t){if(t!=="side")for(let[e,i]of[[0,0],[.01,0],[0,.01],[.01,.01]])mg(n,2.655+e,.32+i,2.4)}var fE=!0;function dE(n,t){let[i,s]=pg,r=Ue(2*(At+Xt)*160,(s-i)*160),o=r.getContext("2d");return o.fillStyle=n.base,o.fillRect(0,0,r.width,r.height),o.setTransform(160,0,0,160,0,0),gg(o,t,Xt,-i),r}var pE="#ebe6da",mE=[1.22,1.32],bd=wd.u,gE="#004a00",dg="#007400";function vE({g:n,f:t,cw:e,tip:i,art:s}){n.fillStyle="#ff6d00",n.fillRect(0,0,e,i),t.fillStyle="#008c00",t.fillRect(0,0,e,i);let r=s.hang.img,o=.76*e/2828,a=r.width*o,l=r.height*o;for(let c of[-e,0,e])for(let[u,f]of[[-.6,0],[.6,0],[0,0],[0,.6]])for(let[h,d]of[[n,"#0b0a0b"],[t,gE]])h.drawImage(Bs(r,d),bd*e-1391*o+u+c,f-6,a,l)}function xE({g:n,f:t,cw:e,tip:i,art:s}){let r=s.band.img,o=e*r.height/r.width;n.fillStyle="#121212",n.fillRect(0,i,e,o),t.fillStyle="#008c00",t.fillRect(0,i,e,o);for(let f of[-e,0,e])for(let[h,d]of[[n,"#ff6400"],[t,dg]])h.drawImage(Bs(r,d),(bd-.5)*e+f,i,e,o);let{w:a,y:l}=wd,c=s.small.img,u=a*c.height/c.width;for(let f of[-e,0])for(let[h,d]of[[n,"#ffffff"],[t,dg]])h.drawImage(Bs(c,d),bd*e-a/2+f,l,a,u)}function yE(){}var ys={queen:{id:"queen",...fd},kirby:{id:"kirby",...gd},snake:{id:"snake",...yd},ryu:{id:"ryu",...Md},ds:{id:"ds",...Ed}},Hc=n=>ys[n?.theme]?n.theme:n?.cfg&&!n.packs?"queen":"ds";var _E=.0475,vg=.2,wr=60*_E,_s=1.12,Ad=.54,Vc=n=>Ad+.055*Math.min(1,n/2.1)**2,Gc=3.26,ME=.31,Wc=.4,xg=.09,yg=.6,_g=n=>n*n*(3-2*n),qc=n=>Math.min(1,Math.max(0,n)),Rd=n=>{let t=[];return n.forEach(([e,i,s=0],r)=>{let o=n[r-1],a=n[r+1];if(!s||!o||!a)return t.push([e,i]);let l=Math.hypot(o[0]-e,o[1]-i),c=Math.hypot(a[0]-e,a[1]-i),u=Math.min(s,l*.49,c*.49),f=[e+(o[0]-e)/l*u,i+(o[1]-i)/l*u],h=[e+(a[0]-e)/c*u,i+(a[1]-i)/c*u];for(let d=0;d<=4;d++){let p=d/4,x=1-p;t.push([x*x*f[0]+2*x*p*e+p*p*h[0],x*x*f[1]+2*x*p*i+p*p*h[1]])}}),t},Td=(n,t,e,i,s)=>{for(let r=0;r<t;r++)for(let[o,a,l,c]of[[1,i,s,i],[i,s,i,1]]){let u=new Float32Array(n.length);for(let f=0;f<l;f++){let h=0;for(let d=-e;d<a+e;d++)d+e<a&&(h+=n[f*c+(d+e)*o]||0),d-e-1>=0&&(h-=n[f*c+(d-e-1)*o]),d>=0&&d<a&&(u[f*c+d*o]=h/(2*e+1))}n=u}return n},Ua=(n,t,e,i)=>{let s=new ve;return s.setAttribute("position",new qt(n,3)),e&&s.setAttribute("normal",new qt(e,3)),s.setAttribute("uv",new qt(i||new Float32Array(n.length/3*2),2)),s.setIndex(t),e||s.computeVertexNormals(),s};function Mg(n,t,e,{map:i,normal:s,orm:r,high:o}){let a=o.w/2,l=o.h,c=new Float32Array(a*l),u=new Float32Array(a*l);for(let z=0;z<l;z++)for(let W=0;W<a;W++)c[z*a+W]=o.v[z*o.w+W]/255,u[z*a+W]=o.v[z*o.w+a+W]/255;let f=Gc*l/a,h=30,d=a+2*h,p=l+2*h,x=(z,W,dt,ft=0)=>{let Nt=a+2*ft,st=(W/Gc+.5)*a-.5+ft,mt=(dt/f+.5)*l-.5+ft,L=Math.floor(st),Lt=Math.floor(mt);if(L<0||Lt<0||L>=Nt-1||Lt>=l+2*ft-1)return 0;let ht=st-L,Dt=mt-Lt,_t=Lt*Nt+L;return(z[_t]*(1-ht)+z[_t+1]*ht)*(1-Dt)+(z[_t+Nt]*(1-ht)+z[_t+Nt+1]*ht)*Dt},m=new Float32Array(d*p);for(let z=0;z<l;z++)for(let W=0;W<a;W++)m[(z+h)*d+W+h]=u[z*a+W];let g=Td(m,4,11,d,p),y=(z,W)=>ME*qc(.5-W/f)*_g(qc(x(g,z,W,h)*1.5)*_g(qc((1.96-Math.hypot(z,W))/.42))),v=(z,W)=>x(c,z,W)*vg*qc(x(u,z,W)*2),_=(z,W)=>Vc(Math.min(2.1,Math.hypot(z,W)))+y(z,W)+v(z,W),w=Rd([[0,0],[wr-.24,0,.06],[wr,.24,.14],[wr,_s-.01,.13],[wr-.12,_s,.08],[2.4,_s,.1],[2.28,_s-.1,.14],[2.2,.7,.2],[1.93,Vc(1.93),.2]]).filter(([z,W],dt,ft)=>!dt||Math.hypot(z-ft[dt-1][0],W-ft[dt-1][1])>.006);for(let z=1.84;z>.05;z-=.075)w.push([z,Vc(z)]);w.push([0,Ad]);let M=[0,.1,.19,.27,.325,.36,.383,.4,.418,.445,.5,yg],E=[...M.slice(1).reverse().map(z=>-z),...M],R=[];for(let z=0;z<4;z++){let W=z*Math.PI/2;for(let dt of E)R.push(ft=>W+Math.asin(dt/Math.max(ft,1.93)));for(let dt=1;dt<24;dt++)R.push(ft=>{let Nt=Math.asin(yg/Math.max(ft,1.93));return W+Nt+(Math.PI/2-2*Nt)*(dt/24)})}R.push(z=>R[0](z)+2*Math.PI);let b=[],S=[],I=w.length,F=(z,W,dt)=>{let ft=Math.max(dt-Math.abs(z-W),0)/dt;return Math.min(z,W)-ft*ft*dt*.25};for(let z of R)for(let[W,dt]of w){let ft=z(W),Nt=Math.cos(ft)*W,st=Math.sin(ft)*W,mt=dt;if(mt>.78&&W>2.12){let L=Math.min(Math.abs(Nt),Math.abs(st));mt=F(mt,L<Wc?_s+xg-Math.sqrt(Wc*Wc-L*L)+(dt-_s)*.1:_s+xg+(L-Wc)*6,.07)}else W<1.95&&mt>=Ad&&(mt+=y(Nt,st));b.push(Nt,mt,st)}for(let z=0;z+1<R.length;z++)for(let W=0;W+1<I;W++){let dt=z*I+W,ft=dt+I;S.push(dt,dt+1,ft,ft,dt+1,ft+1)}let N=Ua(b,S);{let z=N.attributes.normal,W=(R.length-1)*I;for(let dt=0;dt<I;dt++){let ft=[0,1,2].map(st=>z.getComponent(dt,st)+z.getComponent(W+dt,st)),Nt=Math.hypot(...ft)||1;for(let st of[dt,W+dt])z.setXYZ(st,ft[0]/Nt,ft[1]/Nt,ft[2]/Nt)}}let k=Td(u,1,2,a,l),X=[],G=[],Q=[],Y=[],O=new Int32Array(a*l).fill(-1),j=(z,W)=>{let dt=W*a+z;if(O[dt]<0){let ft=((z+.5)/a-.5)*Gc,Nt=((W+.5)/l-.5)*f;O[dt]=X.length/3,X.push(ft,Vc(Math.hypot(ft,Nt))+y(ft,Nt)+c[dt]*vg-.006,Nt),G.push(0,1,0),Q.push((z+.5)/a,1-(W+.5)/l)}return O[dt]};for(let z=0;z+1<l;z++)for(let W=0;W+1<a;W++){let dt=z*a+W;if(Math.max(k[dt],k[dt+1],k[dt+a],k[dt+a+1])<.02)continue;let ft=j(W,z),Nt=j(W+1,z),st=j(W+1,z+1),mt=j(W,z+1);Y.push(ft,mt,st,ft,st,Nt)}let it=Td(u,4,3,a,l),yt=new Uint8Array(a*l*4);for(let z=0;z<it.length;z++)yt[z*4]=it[z]*255,yt[z*4+3]=255;let re=new dr(yt,a,l);re.minFilter=re.magFilter=on,re.needsUpdate=!0;let K=Ye(new Xe({color:16777215,roughness:.5,metalness:.82,ior:1.5,envMap:e,envMapIntensity:1.5,side:Pe}),{key:"iron",from:.6,to:1.1,pars:`
uniform sampler2D uNear; vec3 mv3(vec3 p){ float k = floor(p.z), f = p.z - k; f = f * f * (3. - 2. * f); vec2 a = p.xy + k * 17.3, b = a + 17.3, i = floor(a), j = floor(b); a -= i; b -= j; a = a * a * (3. - 2. * a); b = b * b * (3. - 2. * b); return mix(textureLod(uGrit, (i + a + .5) / 256., 0.).rgb, textureLod(uGrit, (j + b + .5) / 256., 0.).rgb, f) - .5; } // \u4E00\u6B21\u67E5\u51FA\u4E09\u4E2A\u4E92\u4E0D\u76F8\u5E72\u7684\u968F\u673A\u6570\uFF0C\u76F4\u63A5\u5F53\u6CD5\u7EBF\u5F80\u54EA\u6B6A\uFF0C\u6BD4\u4E00\u5904\u67E5\u516D\u6B21\u6C42\u5761\u5EA6\u7701\u5F97\u591A`,shade:`
 float dull = 1.; { float rr = length(vPos.xz), px = max(length(dFdx(vPos)), length(dFdy(vPos))), far = smoothstep(.030, .012, px); // far\uFF1A\u79BB\u8FDC\u4E86\uFF0C\u4E00\u4E2A\u50CF\u7D20\u91CC\u597D\u51E0\u7C92\uFF0C\u5C31\u4E0D\u9010\u7C92\u7B97\u4E86
 vec3 grain = mv3(vPos * 30.), lump = mv3(vPos * 5.5); float big = mn3(vPos * 1.6 + 2.) * .6 + (lump.r + .5) * .4, g1 = grain.r + .5, g2 = mix(.5, mv3(vPos * 61. + 5.).g + .5, far); vec3 lean = grain.gbr * .22 + lump * .085;
 diffuseColor.rgb = mix(vec3(.030, .029, .030), vec3(.046, .041, .037), big) * (.45 + g1 * g1 + .25 * g2); roughnessFactor = .44 + .20 * g2 + .10 * big; normal = normalize(normal + (viewMatrix * vec4(lean, 0.)).xyz);
 vec2 k = vPos.xz / vec2(${Gc.toFixed(3)}, ${f.toFixed(3)}) + .5; float inn = step(rr, 2.2) * step(.3, vPos.y), on = texture2D(uNear, clamp(k, 0., 1.)).r * step(0., k.x) * step(k.x, 1.) * step(0., k.y) * step(k.y, 1.) * inn;
 float slot = smoothstep(2.18, 2.30, rr) * smoothstep(${(wr-.02).toFixed(3)}, ${(wr-.16).toFixed(3)}, rr) * smoothstep(.03, .24, ${_s.toFixed(3)} - vPos.y) * smoothstep(.41, .33, min(abs(vPos.x), abs(vPos.z))) * step(.75, vPos.y); // \u69FD\u91CC\u6697\u4E00\u70B9\uFF0C\u53EA\u5230\u69FD\u9762\u4E3A\u6B62\uFF0C\u5916\u5899\u4E0D\u8DDF\u7740\u9ED1
 float ao = 1. - .42 * slot - inn * (.62 * smoothstep(.0, .75, on) + .38 * smoothstep(1.35, 2.15, rr) * smoothstep(1.02, .60, vPos.y)); diffuseColor.rgb *= ao; roughnessFactor = mix(roughnessFactor, .92, (1. - ao) * .9); dull = 1. - .6 * slot; }`,light:`
 material.specularF90 *= dull; material.specularColor *= dull;`}),rt=K.onBeforeCompile;K.onBeforeCompile=z=>{rt(z),z.uniforms.uNear={value:re}},n.add(new ee(N,K)),i.anisotropy=16,s.anisotropy=8,n.add(new ee(Ua(X,Y,G,Q),Ye(new Xe({map:i,normalMap:s,normalScale:new at(.85,.85),roughness:1,roughnessMap:r,metalness:1,alphaToCoverage:!0,envMap:e,envMapIntensity:1.4,side:Pe}),{key:"mask",from:.72,to:1.45,shade:`
 { float cov = texture2D(roughnessMap, vRoughnessMapUv).r; diffuseColor.a = clamp((cov - .5) / max(fwidth(cov), .001) + .5, 0., 1.); if (diffuseColor.a < .03) discard; diffuseColor.rgb *= smoothstep(.35, .95, cov) * .75 + .25; float a = mn(vPos.xz * 60.) - .5, c = mn(vPos.xz * 9.) - .5; roughnessFactor = clamp(roughnessFactor + .10 * a + .10 * c, .12, 1.); diffuseColor.rgb *= 1. + .10 * a + .12 * c; }`}))),Sr(n,1.8,0);{let z=n.children[n.children.length-1],W=new an(3.6,3.6,110,110).rotateX(-Math.PI/2),dt=W.attributes.position;for(let ft=0;ft<dt.count;ft++)dt.setY(ft,_(dt.getX(ft),dt.getZ(ft))+.004);z.geometry.dispose(),z.geometry=W,z.position.y=0}let gt=0;for(let z=-3;z<=3;z++)for(let W=-3;W<=3;W++)gt=Math.max(gt,_(-.42+z*.1,-.22+W*.1));Object.assign(n.userData,{r:2.5,reach:wr,rim:_s,floor:gt-.04,at:_})}var Pd=3.36,Id=22,bE=.05,wE=.045,Un=2.97,Vs=.6,Er=1.64,Fa=.15,Ld=n=>1.8+.42*(n/Pd),bg=(n,t,e,i,s,r)=>Array.from({length:r+1},(o,a)=>{let l=(i+(s-i)*a/r)*Math.PI/180;return[n+Math.cos(l)*e,t+Math.sin(l)*e]}),Cd=Math.PI/180,Sg=(n,t)=>{let e=n.attributes.normal,i=e.count-t;for(let s=0;s<t;s++){let r=[0,1,2].map(a=>e.getComponent(s,a)+e.getComponent(i+s,a)),o=Math.hypot(...r)||1;for(let a of[s,i+s])e.setXYZ(a,r[0]/o,r[1]/o,r[2]/o)}return n},wg=(n,t)=>{let e=[],i=[],s=[],r=n.length,o=0,a=n.map((l,c)=>o+=c?Math.hypot(l[0]-n[c-1][0],l[1]-n[c-1][1]):0);for(let l=0;l<=t;l++){let c=l/t*2*Math.PI;n.forEach(([u,f],h)=>{e.push(Math.sin(c)*u,f,Math.cos(c)*u),i.push(c*2,a[h])})}for(let l=0;l<t;l++)for(let c=0;c+1<r;c++){let u=l*r+c,f=u+r;s.push(u,f,u+1,f,f+1,u+1)}return Sg(Ua(e,s,null,i),r)};function SE(){let n=[0,.05,.1,.125,.33,.535,.56,.61,.66,.69,.83,.97],t=p=>p<.1?p/.1:p<=.56?1:p<.66?(.66-p)/.1:0,e=p=>Math.max(0,1-Math.abs(p-.33)/.23),i=p=>p.map(([x,m])=>()=>[x,m]),s=(p,x=0)=>[Ld(p)+x,p],r=[...i([[0,.1],[1.7,.1],...bg(1.795,.07,.07,-150,80,9),s(.17),s(.3),s(.43),...[-1,-.8,-.45,0,.45,.8,1].map(p=>s(.52+.07*p,.05*Math.sqrt(1-p*p))),s(.66)])],o=.72,a=2.36,l=p=>bE*t(p)-wE*(1-t(p));for(let[p,x]of[[0,0],[1,1]])r.push(m=>s(o+.11*(1-e(m))+.08*p,l(m)*x));for(let p=1;p<8;p++)r.push(x=>{let m=o+.11*(1-e(x))+.08,g=a-.11*(1-e(x))-.08;return s(m+(g-m)*p/8,l(x))});for(let[p,x]of[[1,1],[0,0]])r.push(m=>s(a-.11*(1-e(m))-.08*p,l(m)*x));r.push(...i([s(2.42),...[-1,-.85,-.55,-.2,.2,.55,.85,1].map(p=>s(2.58+.13*p,.075*Math.sqrt(1-p*p))),s(2.76),s(2.92),s(3.08),s(3.17),...bg(Ld(3.27)+.02,3.27,.09,-65,205,14)]));let c=[],u=[],f=[],h=r.length,d=Id*n.length;for(let p=0;p<=d;p++){let x=n[p%n.length],m=(Math.floor(p/n.length)+x)/Id*2*Math.PI;for(let g of r){let[y,v]=g(x);c.push(Math.sin(m)*y,v,Math.cos(m)*y),u.push(m*2,v)}}for(let p=0;p<d;p++)for(let x=0;x+1<h;x++){let m=p*h+x,g=m+h;f.push(m,g,m+1,g,g+1,m+1)}return Sg(Ua(c,f,null,u),h)}var EE="vec3 mv3(vec3 p){ float k = floor(p.z), f = p.z - k; f = f * f * (3. - 2. * f); vec2 a = p.xy + k * 17.3, b = a + 17.3, i = floor(a), j = floor(b); a -= i; b -= j; a = a * a * (3. - 2. * a); b = b * b * (3. - 2. * b); return mix(textureLod(uGrit, (i + a + .5) / 256., 0.).rgb, textureLod(uGrit, (j + b + .5) / 256., 0.).rgb, f) - .5; }";function Eg(n,t,e,{mark:i}){let[s,r,o]=t.logoAt||[2.2,1.53,[.3,.3,.27]],a=s*i.aspect,l=y=>y.toFixed(4);i.anisotropy=8;let c=`${EE}
vec3 bead(vec2 q, float size, float many){ vec2 g = q / size, c = floor(g), f = g - c - .5; vec3 h = mh3(c + 40.); float r = .13 + .24 * h.z * h.z; vec2 d = (f - (h.xy - .5) * .46) * vec2(1., .86) / r; float l = dot(d, d); return l < 1. && fract(h.x * 7.31 + h.y * 3.17) < many ? vec3(d, 1. - l) : vec3(0.); } // \u4E00\u9897\u6C34\u73E0\uFF1A\u5F80\u54EA\u8FB9\u6B6A\u3001\u591A\u539A`,u=(y,v,_,w)=>`
 { float D_ = ${y}, R_ = ${v}, W_ = ${_}, U_ = ${w}; vec3 c = vec3(.205, .238, .250) * (.66 + .68 * U_); c = mix(c, vec3(.112, .045, .018), R_ * .8); c = mix(c, vec3(.011, .012, .012), D_ * .90); diffuseColor.rgb = c * mix(1., .72, W_); metalnessFactor = mix(.94, .10, clamp(D_ * .75 + R_ * .9, 0., 1.)); roughnessFactor = mix(mix(.44 + .18 * (1. - U_), .80, max(D_, R_)), .17, W_ * .85); }`,f=Ye(new Xe({color:16777215,metalness:1,roughness:.5,envMap:e,envMapIntensity:.78,side:Pe}),{key:"pail",from:.4,to:.85,pars:`
uniform sampler2D uMark; uniform vec3 uPaint; ${c}`,shade:`
 { float a = atan(vPos.x, vPos.z), s = a * 2.05, y = vPos.y; vec3 bow = mv3(vPos * .85), dent = mv3(vPos * 2.3 + 7.), fine = mv3(vPos * 13.), big = mv3(vPos * 1.15 + 31.);
 float p = fract(a * ${l(Id/(2*Math.PI))} + 1.), rib = step(.74, y) * step(y, 2.34), root = rib * max(smoothstep(.07, .0, abs(p - .675)), smoothstep(.07, .0, min(p, 1. - p))), seam = max(smoothstep(.07, .0, abs(y - .445)), max(smoothstep(.07, .0, abs(y - .60)), max(smoothstep(.08, .0, abs(y - 2.435)), max(smoothstep(.07, .0, abs(y - 2.73)), smoothstep(.09, .0, abs(y - 3.17))))));
 float run1 = mn(vec2(s * 5.5, y * .50 + 3.)), run2 = mn(vec2(s * 17., y * .9 + 9.)), tear = smoothstep(.46, .80, run1 * .6 + run2 * .4), below = max(exp((y - 2.45) * 1.7) * step(y, 2.45), max(exp((y - 3.17) * 2.4) * step(y, 3.17), exp((y - .45) * 3.) * step(y, .45))), age = big.r + .5, spot = fine.g + .5; // tear\uFF1A\u5F80\u4E0B\u6DCC\u7684\u4E00\u9053\u4E00\u9053\uFF1Bbelow\uFF1A\u5728\u7B8D\u4E0B\u9762\u591A\u8FDC
 float dirt = clamp(seam * (.55 + .7 * age) + root * (.35 + .5 * age) + tear * below * 1.05 + smoothstep(1.0, .0, y) * (.30 + .5 * spot) + .55 * smoothstep(.52, .80, age * .7 + spot * .3), 0., 1.), rust = clamp(smoothstep(.50, .78, (big.g + .5) * .55 + spot * .25 + seam * .25 + tear * below * .35) * .9, 0., 1.), wet = smoothstep(.40, .70, run1 * .45 + (big.b + .5) * .45 + .22 * smoothstep(1.8, .0, y));
 normal = normalize(normal + (viewMatrix * vec4(bow * .085 + dent * .035 + fine * .05 * (1. - wet), 0.)).xyz);${u("dirt","rust","wet","clamp(dent.g + .5 + .3 * (spot - .5), 0., 1.)")}
 vec2 kx = dFdx(vPos.xy) / vec2(${l(s)}, -${l(a)}), ky = dFdy(vPos.xy) / vec2(${l(s)}, -${l(a)}), k = vec2(vPos.x / ${l(s)} + .5, (y - ${l(r)}) / ${l(a)} + .5); if (vPos.z > 0. && k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1.) { float ink = smoothstep(.30, .70, textureGrad(uMark, vec2(k.x, 1. - k.y), kx, ky).a), old = (mv3(vPos * 6.).r + .5) * .55 + (mv3(vPos * 21.).b + .5) * .45, edge = rib * max(smoothstep(.05, .0, abs(p - .11)), smoothstep(.05, .0, abs(p - .55))); ink *= 1. - .85 * smoothstep(.70, .82, old + .17 * edge);
 diffuseColor.rgb = mix(diffuseColor.rgb, uPaint * (.62 + .5 * spot) * (1. - .72 * max(dirt * .8, tear * .5)), ink * .94); metalnessFactor *= 1. - ink; roughnessFactor = mix(roughnessFactor, mix(.74, .30, wet), ink); }
 vec3 T = vec3(cos(a), 0., -sin(a)); for (int i = 0; i < 2; i++) { vec3 b = bead(vec2(s, y) + float(i) * 3.7, i == 0 ? .26 : .14, (i == 0 ? .16 : .30) * smoothstep(.10, .70, wet)); if (b.z > 0.) { float e = smoothstep(0., .5, b.z); normal = normalize(normal + (viewMatrix * vec4((T * b.x + vec3(0., b.y, 0.)) * .62, 0.)).xyz); roughnessFactor = mix(roughnessFactor, .10, e); diffuseColor.rgb = diffuseColor.rgb * mix(1., .86, e) + .030 * e * smoothstep(.2, -.8, b.y); metalnessFactor = max(metalnessFactor, .6 * e); } } diffuseColor.rgb *= mix(.42, 1., smoothstep(-.1, 1.5, y)); // \u8D8A\u5F80\u4E0B\u8D8A\u6C89\u8FDB\u9ED1\u91CC
 }`}),h=f.onBeforeCompile;f.onBeforeCompile=y=>{h(y),y.uniforms.uMark={value:i},y.uniforms.uPaint={value:f.userData.paint}},f.userData.paint=new D(...o),n.add(new ee(SE(),f));let d=Ye(new Xe({color:16777215,metalness:.95,roughness:.5,envMap:e,envMapIntensity:.8,side:Pe,alphaToCoverage:!0}),{key:"zinc",from:.4,to:.85,pars:`
${c}
vec2 cell(vec2 p){ vec2 c = floor(p), f = p - c, id = c; float d = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), r = o + mh3(c + o).xy - f; float q = dot(r, r); if (q < d) { d = q; id = c + o; } } return mh3(id + 31.).xy; }`,shade:`
 { vec2 q = vPos.xz; float rr = length(q), a = atan(q.x, q.y), t = (fract(a * ${l(8/(2*Math.PI))} + .5) - .5) * ${l(2*Math.PI/8)}, d = length(vec2(rr * cos(t) - ${l(Er)}, rr * sin(t))) - ${l(Fa)}, px = fwidth(d); if (vPos.y > ${l(Un-.05)}) { diffuseColor.a = clamp(d / max(px, .0005) + .5, 0., 1.); if (diffuseColor.a < .02) discard; }
 vec2 c = cell(q * 4.2 + mv3(vPos * 3.).xy * .8); vec3 g1 = mv3(vPos * 1.4), g2 = mv3(vPos * 15.); float n1 = g1.x + .5, n2 = g2.x + .5, near = max(smoothstep(.34, .0, d), smoothstep(.62, .0, rr - ${l(Vs)}) * .9), edge = max(smoothstep(.07, .0, d), smoothstep(.10, .0, abs(rr - ${l(Vs+.03)}))), wall = smoothstep(.22, .0, 2.17 - rr) * step(1.7, rr);
 float dirt = clamp(near * (.35 + .75 * n1) + wall * (.45 + .6 * n2) + .70 * smoothstep(.38, .76, n1 * .7 + n2 * .3), 0., 1.), rust = clamp(edge * (.40 + .8 * n2) + .5 * smoothstep(.62, .84, (g1.y + .5) * .7 + n2 * .3), 0., 1.), wet = smoothstep(.40, .56, (g1.z + .5) * .85 + wall * .25);
 normal = normalize(normal + (viewMatrix * vec4(vec3((c.x - .5) * .10 + g1.x * .05, 0., (c.y - .5) * .10 + g1.y * .05) * (1. - .7 * wet), 0.)).xyz);${u("dirt","rust","wet",".22 + .34 * c.x")}
 vec3 b = bead(q, .20, .26 * wet); if (b.z > 0. && d > .05) { float e = smoothstep(0., .5, b.z); normal = normalize(normal + (viewMatrix * vec4(b.x * .5, 0., b.y * .5, 0.)).xyz); roughnessFactor = mix(roughnessFactor, .10, e); diffuseColor.rgb *= mix(1., .85, e); } }`}),p=[-1,-.6,0,.6,1].map(y=>[1.09-.075*y,Un+.032*(1-y*y)]);n.add(new ee(wg(Rd([[2.2,3.3],[2.175,Un,.16],[1.95,Un],[1.72,Un],[1.48,Un],[1.25,Un],...p,[.85,Un],[Vs+.05,Un],[Vs+.01,Un-.018],[Vs,Un-.05],[Vs,Un-.14]]),160),d));let x=Ye(new ke({color:3814440,metalness:.6,roughness:.7,envMap:e,envMapIntensity:.12,side:Pe}),{key:"pailin",shade:`
 diffuseColor.rgb *= .03 + .75 * smoothstep(1.2, 3.1, vPos.y) * (.6 + .8 * mn(vec2(atan(vPos.x, vPos.z) * 9., vPos.y * 2.)));`});n.add(new ee(wg([[0,.13],[1.72,.13],[1.8,.4],[2.12,Un-.03]],48),x));for(let y=0;y<8;y++){let v=y*Math.PI/4,_=new ee(new jn(Fa,Fa,.07,24,1,!0),x);_.position.set(Math.sin(v)*Er,Un-.034,Math.cos(v)*Er),n.add(_)}let m=Ye(new Xe({color:5001814,metalness:.9,roughness:.42,envMap:e,envMapIntensity:.7}),{key:"wire",from:.4,to:.85,shade:`
 { float n = mn(vPos.xy * 9.), m = mn(vPos.yx * 23. + 5.), r = smoothstep(.45, .8, n * .7 + m * .3); diffuseColor.rgb = mix(diffuseColor.rgb * (.5 + .6 * m), vec3(.050, .024, .012), r); metalnessFactor *= 1. - .7 * r; roughnessFactor += .30 * r; }`});for(let y of[-1,1]){let v=new Ae,_=2.58,w=Ld(_)+.1,M=new ee(new ac(.075,.26,4,14).rotateZ(Math.PI/2).scale(1,1.5,.5),m),E=new ee(new go(.34,.042,14,56),m);E.position.set(0,-.36,.05),E.rotation.x=.04,v.add(M,E),v.position.set(Math.sin(y*80*Cd)*w,_,Math.cos(y*80*Cd)*w),v.rotation.y=y*80*Cd,n.add(v)}Sr(n,1.98,Un+.006);{let y=n.children[n.children.length-1].material,v=y.map.image,_=v.getContext("2d"),w=v.width/(2*1.98);_.setTransform(w,0,0,w,v.width/2,v.width/2),_.globalCompositeOperation="destination-out";for(let[M,E,R]of[[0,0,Vs+.03],...Array.from({length:8},(b,S)=>[Math.sin(S*Math.PI/4)*Er,Math.cos(S*Math.PI/4)*Er,Fa+.01])])_.beginPath(),_.arc(M,E,R,0,7),_.fill();y.map.needsUpdate=!0}let g=(y,v)=>{if(Math.hypot(y,v)<Vs)return!0;let w=Math.round(Math.atan2(y,v)/(Math.PI/4))*(Math.PI/4);return Math.hypot(y-Math.sin(w)*Er,v-Math.cos(w)*Er)<Fa};Object.assign(n.userData,{r:1.75,reach:2.36,rim:Pd,floor:Un+.012,spot:[-.86,-.62],tall:Pd,at:(y,v)=>g(y,v)?.2:Un+.006})}var Ud=(n,t,e,i,s={})=>{let o=Ue(640,640),a=o.getContext("2d");a.scale(640/(2*t),640/(2*t)),i(a,t);let l=new ee(new Os(t,64).rotateX(-Math.PI/2),new ke({map:yn(o,{up:!1}),transparent:!0,metalness:.9,roughness:.25,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,...s}));return l.position.y=e,n.add(l),l},Sr=(n,t,e)=>{let i=41,s=()=>(i=i*16807%2147483647)/2147483647,r=Ud(n,t,e,o=>{for(let a=0;a<26;a++){let l=s()*6.283,c=t*.55*Math.sqrt(s()),u=t+Math.cos(l)*c,f=t+Math.sin(l)*c,h=t*(.1+s()*.26),d=o.createRadialGradient(u,f,0,u,f,h),p=70+s()*60;d.addColorStop(0,`rgba(${p},${p*.98},${p*.95},.34)`),d.addColorStop(1,`rgba(${p},${p},${p},0)`),o.fillStyle=d,o.fillRect(0,0,2*t,2*t)}for(let a=0;a<2600;a++){let l=s()*6.283,c=t*.92*s()**.8,u=60+s()*150,f=.004+s()**4*.026;o.fillStyle=`rgba(${u},${u*.985},${u*.96},${.4+s()*.5})`,o.save(),o.translate(t+Math.cos(l)*c,t+Math.sin(l)*c),o.rotate(s()*6),o.fillRect(-f,-f*.4,2*f,.8*f),o.restore()}},{metalness:0,roughness:1,opacity:0,polygonOffsetFactor:-3});r.renderOrder=2,n.userData.dust=r.material};function Ag(n,t=144){let e=[];n.forEach(([l,c,u=0],f)=>{let h=n[f-1],d=n[f+1];if(!u||!h||!d)return e.push([l,c]);let p=Math.hypot(h[0]-l,h[1]-c),x=Math.hypot(d[0]-l,d[1]-c),m=Math.min(u,p*.49,x*.49),g=[l+(h[0]-l)/p*m,c+(h[1]-c)/p*m],y=[l+(d[0]-l)/x*m,c+(d[1]-c)/x*m];for(let v=0;v<=4;v++){let _=v/4,w=1-_;e.push([w*w*g[0]+2*w*_*l+_*_*y[0],w*w*g[1]+2*w*_*c+_*_*y[1]])}});let i=new Wi(e.map(([l,c])=>new at(l,c)),t),s=i.attributes.uv,r=e.length,o=0,a=e.map((l,c)=>o+=c?Math.hypot(l[0]-e[c-1][0],l[1]-e[c-1][1]):0);for(let l=0;l<=t;l++)for(let c=0;c<r;c++)s.setXY(l*r+c,l/t*12,a[c]);return i}function TE(n,t,e){let{tray:i,trayInk:s}=t.set,r=152,o=Ag([[0,0],[2.34,0,.03],[2.44,.1,.03],[2.44,.2,.02],[2.57,.24,.02],[2.57,.3,.01],[2.53,.32,.01],[2.53,.36,.01],[2.56,.38,.01],[2.56,.84,.01],[2.53,.86,.01],[2.53,.9,.01],[2.57,.92,.01],[2.57,1.1,.02],[2.47,1.2,.02],[2.27,1.2,.02],[2.2,1.13,.02],[2.12,.62,.06],[2.06,.58,.03],[1.94,.36,.1],[1.74,.255,.1],[1.3,.255,.01],[1.28,.235,.01],[1.24,.235,.01],[1.22,.255,.01],[0,.255]],208),a=o.attributes.position;for(let u=0;u<a.count;u++){let f=a.getX(u),h=a.getY(u),d=a.getZ(u);if(h<.93||Math.hypot(f,d)<2.1)continue;let p=9;for(let m=0;m<4;m++){let g=Math.PI/4+m*Math.PI/2;f*Math.cos(g)+d*Math.sin(g)>0&&(p=Math.min(p,Math.abs(-f*Math.sin(g)+d*Math.cos(g))))}let x=.93+.05*Math.min(1,p/.4)**2;p<.44&&a.setY(u,Math.min(h,x+(h-.93)*.04))}o.computeVertexNormals();{let u=o.attributes.normal,f=a.count/209;for(let h=0;h<f;h++){let d=h,p=208*f+h,x=[0,1,2].map(g=>u.getComponent(d,g)+u.getComponent(p,g)),m=Math.hypot(...x)||1;for(let g of[d,p])u.setXYZ(g,x[0]/m,x[1]/m,x[2]/m)}}let l=new ae(s),c=`vec3(${l.r.toFixed(4)}, ${l.g.toFixed(4)}, ${l.b.toFixed(4)})`;n.add(new ee(o,Ye(new Xe({color:i,metalness:.92,roughness:.52,side:Pe,anisotropy:.35,anisotropyRotation:Math.PI/2,envMap:e,envMapIntensity:.95}),{key:"gunmetal",hair:.05,run:.05,from:.55,to:1.15,shade:`
 { float rr = length(vPos.xz), out0 = step(2.3, rr), a = atan(vPos.z, vPos.x); vec3 p3 = vPos * 3.1; float big = mn3(p3) * .6 + mn3(p3 * 2.7 + 3.) * .4, fine = mn3(vPos * 95.);
 diffuseColor.rgb *= .86 + .22 * big + .16 * (fine - .5); roughnessFactor += .16 * (fine - .5) + .10 * (big - .5);
 float inn = smoothstep(2.24, 2.12, rr) * step(.24, vPos.y); diffuseColor.rgb = mix(diffuseColor.rgb, ${c} * (.8 + .4 * big), inn * smoothstep(1.15, .5, vPos.y)); // \u91CC\u9762\u7528\u4E45\u4E86\uFF0C\u718F\u5F97\u66F4\u9ED1
 float band = smoothstep(.375, .395, vPos.y) * smoothstep(.845, .825, vPos.y) * step(2.45, rr), wear = 0.;
 if (band > 0.) { vec2 k = vec2(a * ${(r/6.283185).toFixed(5)}, vPos.y * ${(r/(6.283185*2.56)).toFixed(5)}), d = abs(fract(vec2(k.x + k.y, k.x - k.y) * .5) - .5) * 2.; float hh = min(1. - d.x, 1. - d.y); hh = 1. - max(d.x, d.y); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); normal = normalize(abs(det) * normal - sign(det) * (dFdx(hh) * r1 + dFdy(hh) * r2) * .075 * band); diffuseColor.rgb *= mix(1., mix(.30, 1.12, smoothstep(.0, .35, hh)), band); wear += band * smoothstep(.72, .95, hh) * (.35 + .5 * big); }
 float lip = max(smoothstep(.034, .0, abs(vPos.y - 1.115)) * step(2.5, rr), max(smoothstep(.030, .0, abs(vPos.y - 1.19)) * out0 * step(1.1, vPos.y), smoothstep(.022, .0, abs(rr - 2.565)) * (smoothstep(.02, .0, abs(vPos.y - .245)) + smoothstep(.018, .0, abs(vPos.y - .925))))); vec4 slot = vec4(0.); float cr = abs(abs(vPos.x) - abs(vPos.z)) * .70711, edge = smoothstep(.050, .0, abs(cr - .455)) * smoothstep(.93, 1.0, vPos.y) * out0; wear += max(lip, edge) * smoothstep(.22, .62, big * .75 + fine * .35); wear += .10 * smoothstep(.76, .84, mn3(vPos * vec3(7., 40., 7.))) * out0 * (1. - band);
 wear = clamp(wear, 0., 1.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .57, .56), wear * .85); roughnessFactor = mix(roughnessFactor, .30, wear);
 float groove = smoothstep(.030, .0, abs(vPos.y - .34)) + smoothstep(.030, .0, abs(vPos.y - .88)); diffuseColor.rgb *= 1. - .6 * min(groove, 1.) * step(2.4, rr); diffuseColor.rgb *= mix(.4, 1., smoothstep(-.02, .20, vPos.y)); }`}))),Object.assign(n.userData,{r:2,reach:2.6,rim:1.2,floor:.265}),Sr(n,1.68,.262)}var Dd=16,AE=`
varying vec3 vCam, vNo;
vec3 sky(vec3 o, float r){ return textureCubeUV(envMap, envMapRotation * normalize(mat3(uTurn) * o), r).rgb; }
vec3 cutOf(vec3 p){ // \u5BF9\u9762\u90A3\u5757\u523B\u9762\u671D\u54EA
 float row = floor(clamp(p.y, 0., .77) / .385), a = atan(p.z, p.x) * ${(Dd/6.283185).toFixed(5)} + .5 * mod(row, 2.), f = fract(a), up = fract(clamp(p.y, 0., .77) / .385), tip = step(abs(f - .5) * 2., 1. - up); float c = (floor(a) + mix(step(.5, f), .5, tip) - .5 * mod(row, 2.)) * ${(6.283185/Dd).toFixed(5)};
 return normalize(vec3(cos(c), mix(-.95, -.42, row) + .22 * tip, sin(c))); }
vec3 through(vec3 p, vec3 d){
 float ty = d.y < 0. ? -p.y / d.y : 9., a = dot(d.xz, d.xz), b = dot(p.xz, d.xz), c = dot(p.xz, p.xz) - 6.1, tr = (-b + sqrt(max(b * b - a * c, 0.))) / max(a, 1e-4), t = min(ty, tr); vec3 q = p + d * t, n;
 float blur = clamp(length(fwidth(q)) * 1.2, .06, .5);
 if (ty < tr) { float r = length(q.xz), s = atan(q.z, q.x) * 3.8197; float k = (abs(fract(s) - .5) - .25) * 2.6; n = normalize(vec3(-q.z, 0., q.x) / max(r, .01) * k * smoothstep(.1, .5, r) * (1. - smoothstep(.05, .22, length(fwidth(q)))) + vec3(q.x, 0., q.z) / max(r, .01) * .22 + vec3(0., -1., 0.)); } else n = cutOf(q);
 vec3 o = refract(d, -n, 1.53), tone = exp(-t * uTone), col, back = reflect(d, n); if (back.y < 0.) back.y = -back.y; float c0 = dot(d, n), over = smoothstep(-.10, .14, 2.341 * (1. - c0 * c0) - 1.); col = sky(back, blur) * over; // \u5168\u53CD\u5C04\uFF1A\u4EAE
 if (over < 1.) { o = dot(o, o) < .001 ? normalize(d - n * c0) : o; vec3 bend = (o - d) * .045; vec3 m = sky(o, blur); vec3 out1 = .62 * vec3(sky(o - bend, blur).r, m.g, sky(o + bend, blur).b); col += mix(vec3(dot(out1, vec3(.3, .59, .11))), out1, .75) * (1. - over); } // \u6298\u51FA\u53BB\uFF1A\u8FB9\u4E0A\u5E26\u4E00\u70B9\u70B9\u5F69
 return tone * col; }`;function Tg(n,t,e,i=[.46,.15,.05]){let s={value:new ye},r=Ye(new Xe({color:329741,metalness:0,roughness:.035,ior:1.54,envMap:n,envMapIntensity:1.1,side:Pe}),{key:e,from:.55,to:1.15,vpars:`
varying vec3 vCam, vNo;`,vertex:`
 vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vNo = normal;`,pars:`
uniform mat4 uTurn; uniform vec3 uTone;`,after:`
 { vec3 I = normalize(vPos - vCam), n = ${t?"normalize(cross(dFdx(vPos), dFdy(vPos)))":"normalize(vNo)"}; n *= dot(n, I) > 0. ? -1. : 1.; float f = .045 + .955 * pow(1. - max(dot(n, -I), 0.), 5.);
 outgoingLight += through(vPos, refract(I, n, .650)) * (1. - f) * 1.1; }`}),o=r.onBeforeCompile;return r.onBeforeCompile=a=>{o(a),a.uniforms.uTurn=s,a.uniforms.uTone={value:new D(...i)},a.fragmentShader=a.fragmentShader.replace("void main() {",AE+`
void main() {`)},r.userData.turn=s,r}function RE(n,t,e){let i=Dd,s=[],r=(p,x,m)=>s.push(...p,...x,...m),o=(p,x,m)=>{let g=m/i*2*Math.PI;return[Math.cos(g)*p,x,Math.sin(g)*p]},a=[[1.8,0,0],[2.4,.385,.5],[2.615,.77,0]];for(let p=0;p<2;p++){let[x,m,g]=a[p],[y,v,_]=a[p+1],w=_>g?0:1;for(let M=0;M<i;M++){let E=o(x,m,M+g),R=o(x,m,M+1+g),b=o(y,v,M+_+w),S=o(y,v,M-1+_+w);r(E,b,R),r(E,S,b)}}for(let p=0;p<i;p++)r([0,0,0],o(1.8,0,p),o(1.8,0,p+1));let l=new ve;l.setAttribute("position",new qt(s,3)),l.computeVertexNormals(),l.setAttribute("uv",new qt(new Float32Array(s.length/3*2),2));let c=Ag([[2.55,.74],[2.6,.79,.02],[2.62,1.03,.06],[2.55,1.1,.05],[2.3,1.1,.07],[2.18,.98,.16],[1.88,.34,.22],[1.62,.22,.25],[.8,.22],[0,.22]],192),u=c.attributes.position;for(let p=0;p<u.count;p++){let x=u.getX(p),m=u.getY(p),g=u.getZ(p);if(Math.hypot(x,g)<1.9||m<.75)continue;let v=9;for(let w=0;w<4;w++){let M=Math.PI/4+w*Math.PI/2;x*Math.cos(M)+g*Math.sin(M)>0&&(v=Math.min(v,Math.abs(-x*Math.sin(M)+g*Math.cos(M))))}let _=1.1-.27*Math.sqrt(Math.max(0,1-(v/.42)**2))*Math.min(1,Math.max(0,(.46-v)/.08));m>_&&u.setY(p,_-(1.1-m)*.25)}c.computeVertexNormals();{let p=c.attributes.normal,x=u.count/193;for(let m=0;m<x;m++){let g=m,y=192*x+m,v=p.getX(g)+p.getX(y),_=p.getY(g)+p.getY(y),w=p.getZ(g)+p.getZ(y),M=Math.hypot(v,_,w)||1;for(let E of[g,y])p.setXYZ(E,v/M,_/M,w/M)}}let{glass:f}=t.set,h=Tg(e,!0,"gemcut",f),d=Tg(e,!1,"gemlip",f);for(let[p,x]of[[l,h],[c,d]]){let m=new ee(p,x);m.onBeforeRender=()=>x.userData.turn.value.copy(m.matrixWorld),n.add(m)}f||Ud(n,1.55,.228,(p,x)=>{p.strokeStyle=t.set.trayInk,p.globalAlpha=.85,So(p,x,x,.85)},{metalness:.2,roughness:.7}),Object.assign(n.userData,{r:1.95,reach:2.64,rim:1.1,floor:.235}),Sr(n,1.55,.236)}function CE(n,t,e){let{tray:i}=t.set,s=3.05,r=.2,o=Ra(1,r,16),a=o.length,l=[[.62,0,.55],[.74,.05,.32],[.86,.34,.14],[.95,.78,.04],[.99,.98,0],[1,1.06,0],[.985,1.13,0],[.95,1.16,0],[.915,1.13,0],[.89,1.04,0],[.83,.72,.05],[.75,.42,.18],[.66,.28,.4],[.52,.24,.7],[.02,.235,1]],c=new Ns(l.map(R=>new D(...R)),!1,"centripetal"),u=(l.length-1)*4,f=Array.from({length:u+1},(R,b)=>c.getPoint(b/u)),h=[],d=[],p=[],x=new ae(i),m=new ae(16773341),g=x.clone().multiply(new ae(.86,.58,.7)),y=x.clone().lerp(new ae(16770026),.45);f.forEach(({x:R,y:b,z:S},I)=>{let F=I<=28,N=new ae;F?N.copy(x).lerp(g,Math.max(0,1-b/.42)*.85).lerp(y,Math.max(0,(b-.86)/.3)*.8):N.copy(m).multiplyScalar(1-.2*Math.exp(-(((R-.68)/.13)**2)));for(let[k,X]of o){let G=Math.hypot(k,X),Q=s*R*(G*(1-S)+.76*S)/G;h.push(k*Q,Math.max(b,0),X*Q),d.push(N.r,N.g,N.b)}});for(let R=0;R+1<f.length;R++)for(let b=0;b<a;b++){let S=R*a+b,I=R*a+(b+1)%a;p.push(S,S+a,I,I,S+a,I+a)}let v=new ve;v.setAttribute("position",new qt(h,3)),v.setAttribute("color",new qt(d,3)),v.setIndex(p),v.computeVertexNormals(),n.add(new ee(v,Ye(new Xe({vertexColors:!0,roughness:.42,clearcoat:1,clearcoatRoughness:.035,side:Pe}),{key:"china",from:.85,to:1.45,light:`
 { vec3 q = vPos * 2.1; vec3 wob = vec3(mn(q.xy) - mn(q.xy + vec2(.35, 0.)), mn(q.yz) - mn(q.yz + vec2(.35, 0.)), mn(q.zx) - mn(q.zx + vec2(.35, 0.))); clearcoatNormal = normalize(clearcoatNormal + wob * .06); vec3 cx = dFdx(clearcoatNormal), cy = dFdy(clearcoatNormal); float cr = material.clearcoatRoughness * material.clearcoatRoughness; material.clearcoatRoughness = min(1., pow(cr * cr + min(.5 * (dot(cx, cx) + dot(cy, cy)), .12), .25)); }`,after:`
 outgoingLight += diffuseColor.rgb * diffuseColor.rgb * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5) * .10;`})));let _=new Ns(o.filter((R,b)=>b%3===0).map(([R,b])=>new D(R*s*.952,1.155,b*s*.952)),!0),w=new vo(_,320,.045,12,!0),M=w.attributes.position,E=w.attributes.normal;for(let R=0;R<M.count;R++){let b=.006*Math.sin(Math.floor(R/13)*.21)+.004*Math.sin(Math.floor(R/13)*.57);M.setXYZ(R,M.getX(R)+E.getX(R)*b,M.getY(R)+E.getY(R)*b,M.getZ(R)+E.getZ(R)*b)}n.add(new ee(w,Ye(new ke({color:15908181,metalness:1,roughness:.2,envMap:e,envMapIntensity:.8}),{key:"gilt",from:.7,to:1.4,shade:`
 { float w = mn(vPos.xz * 9.) * .6 + mn(vPos.xz * 31.) * .4; roughnessFactor *= .75 + .7 * w; diffuseColor.rgb *= .84 + .3 * w; }`}))),Ud(n,1.45,.25,(R,b)=>{R.fillStyle="#e0a83e",sn(R,b,b,1.75);for(let[S,I,F,N]of[[.62,.72,.13,.2],[2.3,.62,.1,-.3],[2.24,2.18,.14,.3],[.7,2.24,.09,0],[1.45,2.42,.08,.4]])qi(R,S,I,F,N)}),Object.assign(n.userData,{r:2.1,reach:3.35,rim:1.2,floor:.255}),Sr(n,1.5,.256)}async function Rg(n,t){if(t.dish==="pail")return{mark:await _n("void",{srgb:!1})};if(t.emblem!=="mask")return null;let[e,[i,s],r]=await Promise.all([_n("ash-c"),n.relief("ash-d"),Lc("ash-h")]);return{map:e,normal:i,orm:s,high:r}}function Cg(n,t,e){let i=new Ae;return({shell:TE,star:CE,mask:Mg,pail:Eg}[n.dish||n.emblem]||RE)(i,n,t,e),i}var ln={uC:{value:0},uS:{value:0},uH:{value:0},tP:{value:null},uBox:{value:new le(0,0,1,1)},uAt:{value:new D(0,0,1)},uInk:{value:new ae(591881)}},PE=`#ifdef BEAD
uniform float uS; uniform vec3 uAt;
#endif
`,IE=`#ifdef BEAD
uniform float uC, uH; uniform sampler2D tP; uniform vec4 uBox; uniform vec3 uInk;
#endif
`,LE=`#include <beginnormal_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11), k = dot(objectNormal.xz, uAt.yz); objectNormal.y -= uS * 1.9 * d * g * k * k; objectNormal = normalize(objectNormal); }
#endif`,DE=`#include <begin_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11); vec2 e = uAt.yz, f = vec2(-e.y, e.x); float a = dot(transformed.xz, e), b = dot(transformed.xz, f); transformed.xz = e * a * (1. - .28 * uS * g) + f * b * (1. + .11 * uS * g); }
#endif`,UE=`#include <map_fragment>
 float inkP = 0.;
#ifdef BEAD
 { vec2 k = vec2(fract(vMapUv.x - uBox.x + .5) - .5, vMapUv.y - uBox.y) / uBox.zw + vec2(.5, 0.); if (uC + uH > 0. && k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1.) { vec3 p = texture2D(tP, k).rgb; inkP = p.r * smoothstep(p.g * .95, p.g * .95 + .05, uC); diffuseColor.rgb = mix(diffuseColor.rgb, uInk, inkP); diffuseColor.rgb += p.b * uH; } }
#endif`,FE=`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .22, inkP); // \u58A8\u662F\u6E7F\u7684`;function Xc(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey;return n.onBeforeCompile=i=>{t(i),Object.assign(i.uniforms,ln),i.vertexShader=PE+i.vertexShader.replace("#include <beginnormal_vertex>",LE).replace("#include <begin_vertex>",DE),i.fragmentShader=IE+i.fragmentShader.replace("#include <map_fragment>",UE).replace("#include <roughnessmap_fragment>",FE)},n.customProgramCacheKey=()=>e()+"-bead",n}var Fd=(n,t)=>{!!n.defines?.BEAD!==t&&(n.defines={...n.defines},t?n.defines.BEAD=1:delete n.defines.BEAD,n.needsUpdate=!0)};var Pg=[[1,1,1],[1,.42,.2],[.88,.09,.05]];async function Nd({top:n,h:t,per:e,from:i}){let s=Et-n,r=await _n("tape",{aniso:8}),o=h=>(h-i)/e,a=_c(s,t,-.02),l=a.attributes.position,c=a.attributes.uv;for(let h=0;h<c.count;h++)c.setXY(h,o(c.getX(h)*vs),(l.getY(h)-s)/t+.5);let u=new ke({map:r,roughness:.4,metalness:0,vertexColors:!0,transparent:!0,side:Pe,forceSinglePass:!0});u.customProgramCacheKey=()=>"tape",u.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 if (!gl_FrontFacing) diffuseColor.rgb = mix(vec3(.74, .15, .004), diffuseColor.rgb, .30);`)};let f=new an(1,1,24,1);return f.setAttribute("color",new qt(new Float32Array(150).fill(1),3)),{y:s,h:t,m:u,geo:a,pull:f,dye(h,d){let p=f.attributes.uv,x=f.attributes.color;for(let m=0;m<=24;m++){let g=m/24*d,y=Math.min(1.999,.35+g*1.05),v=Pg[Math.floor(y)],_=Pg[Math.floor(y)+1],w=y%1;for(let M of[0,1])p.setXY(m+M*25,o(h-g),1-M),x.setXYZ(m+M*25,...v.map((E,R)=>E+(_[R]-E)*w))}p.needsUpdate=x.needsUpdate=!0},drop(){for(let h of[a,f,u,r])h.dispose()}}}var Ig="float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }",ze=8.4,We=.374,Kc=5,Na=77,Fe=()=>{Na=Na+1831565813|0;let n=Math.imul(Na^Na>>>15,1|Na);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},Oa=class{constructor(){this.p=[],this.n=[],this.o=[],this.s=[],this.i=[]}add(t,e,i,s){let o=this.p.length/3,a=Fe(),l=new D,c=new D,u=new D,f=new D,h=(Fe()-.5)*2.4,d=(Fe()-.5)*1.1;for(let p=0;p<=7;p++){let x=p/7-.5;l.set(...t(x-.04)[0]),c.set(...t(x+.04)[0]);let[m,g]=t(x);c.sub(l).normalize(),f.set(...g).normalize().applyAxisAngle(c,d+h*x),u.crossVectors(c,f).normalize(),f.crossVectors(u,c);let y=i*(.5-.28*(2*Math.abs(x))**3);for(let v of[-1,1])this.p.push(m[0]+u.x*y*v,m[1]+u.y*y*v,m[2]+u.z*y*v),this.n.push(f.x+u.x*v*.35,f.y+u.y*v*.35,f.z+u.z*v*.35),this.o.push(...s),this.s.push(a)}for(let p=0;p<7;p++){let x=o+p*2;this.i.push(x,x+1,x+2,x+1,x+3,x+2)}}build(){let t=new ve;t.userData.each=42;for(let[e,i,s]of[["position",this.p,3],["normal",this.n,3],["aO",this.o,3],["aS",this.s,1]])t.setAttribute(e,new qt(i,s));return t.setIndex(this.i),t}},NE=()=>{let n=new Oa,t=1500,e=-ze/2-.05;for(let i=0;i<t;i++){let s=e+(i+Fe())/t*(Kc+.4),r=i*2.39996+Fe(),o=We*(.8+.15*Fe()),a=.09+Fe()**2*.24,l=(Fe()-.5)*2.9,c=.004+Fe()**3*.05,u=(Fe()-.5)*.08;n.add(f=>{let h=r+f*a*Math.sin(l)/o+u*Math.sin(f*9),d=o+c*(4*f*f-.3);return[[Math.cos(h)*d,s+f*a*Math.cos(l),Math.sin(h)*d],[Math.cos(h),0,Math.sin(h)]]},a,.02+Fe()*.03,[Math.cos(r)*o*.9,s,Math.sin(r)*o*.9])}return n.build()},OE=()=>{let n=new Oa;for(let t=0;t<190;t++){let e=Fe()*6.283,i=We*.84*Math.sqrt(Fe()),s=.06+Fe()**2*.17,r=new D(Fe()-.5,(Fe()-.62)*.9,Fe()-.5).normalize(),o=[Math.cos(e)*i,.03-.1*Fe()*(1-(i/We)**2)-Fe()*.03,Math.sin(e)*i],a=new D(Fe()-.5,Fe()-.5,Fe()-.5).multiplyScalar(.35*s);n.add(l=>{let c=1-4*l*l;return[[o[0]+r.x*s*l+a.x*c,o[1]+r.y*s*l+a.y*c,o[2]+r.z*s*l+a.z*c],[o[0]*2+.01,-.5,o[2]*2]]},s,.02+Fe()*.028,o)}return n.build()};function Ug(){let n=new ba(.72,3),t=n.attributes.position,e=new D,i=[],s=[],r=[],o=(u,f,h)=>Math.sin(u*5.1+f*3.3)*Math.sin(f*4.7+h*6.1)*Math.sin(h*5.3-u*2.9),a=u=>{let f=u.index?u.toNonIndexed():u,h=f.attributes;for(let d=0;d<h.position.count;d++){i.push(h.position.getX(d),h.position.getY(d),h.position.getZ(d)),s.push(h.normal.getX(d),h.normal.getY(d),h.normal.getZ(d));let p=h.aS?h.aS.getX(d):.25+.3*o(i.at(-3)*2,i.at(-2)*2,i.at(-1)*2),x=(h.aS?p<.12?.12:.3+.26*p:.2+.16*Math.max(0,p))*(.62+.5*Math.min(1,Math.max(0,i.at(-2)+.6)));r.push(x,x*.985,x*.965)}};for(let u=0;u<t.count;u++){e.fromBufferAttribute(t,u);let f=1+.42*o(e.x*1.6,e.y*1.6,e.z*1.6)+.22*o(e.z*4,e.x*4,e.y*4);t.setXYZ(u,e.x*f*1.15,e.y*f*.72,e.z*f)}n.computeVertexNormals(),a(n);let l=new Oa;for(let u=0;u<120;u++){let f=new D(Fe()-.5,Fe()-.42,Fe()-.5).normalize(),h=.92+.26*Fe(),d=[f.x*.92*h,f.y*.58*h,f.z*.8*h],p=.28+Fe()**2*.7,x=new D(Fe()-.5,Fe()-.5,Fe()-.5).cross(f).normalize(),m=-.22+Fe()*.34;l.add(g=>{let y=m*4*g*g;return[[d[0]+x.x*p*g+f.x*y,d[1]+x.y*p*g+f.y*y,d[2]+x.z*p*g+f.z*y],[f.x,f.y,f.z]]},p,.07+Fe()*.11,d)}a(l.build());let c=new ve;for(let[u,f]of[["position",i],["normal",s],["color",r]])c.setAttribute(u,new qt(f,3));return c}var zE=`uniform float uB, uE, uG, uL, uT, uK;
vec3 coal(float d, float gap){ float pull = smoothstep(.35, 1.05, uG), live = smoothstep(.03, .19, uG); float h = exp(-max(d, 0.) * mix(7.5, 3.4, pull)) * live; float t = clamp(h * (.42 + .85 * pull) * mix(.55, 1.15, gap), 0., 1.3);
 return mix(vec3(.85, .045, .004), mix(vec3(1., .20, .018), vec3(1., .50, .13), smoothstep(.55, 1.15, t)), smoothstep(.08, .55, t)) * t * (.62 + 3.3 * pull * t); }`,BE=Jt.lights_fragment_begin.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",`getPointLightInfo( pointLight, geometryPosition, directLight );
		if ( UNROLLED_LOOP_INDEX == 2 ) directLight.color = vec3( 0. ); // \u70DF\u5934\u90A3\u76CF\u706F\u53EA\u7167\u522B\u7684\u4E1C\u897F\uFF1A\u79BB\u70DF\u8EAB\u592A\u8FD1\uFF0C\u4F1A\u7167\u51FA\u4E00\u4E2A\u5706\u6591`),Yc=1,Po=.62,Lg=`uniform vec4 uW, uF;
vec3 warp(vec3 p, inout vec3 n, float y){ if (uK < .001) return p; float s = y - uB, near = 1. - smoothstep(0., 1.15, s); p.y += uW.w * near * near; p.xz *= 1. + uK * near * .055 * sin(s * 31. + 2. * sin(p.x * 9.));
 float d = max(${Yc.toFixed(2)} - (p.y - uB), 0.), A = uW.z, a = A * min(d / ${Po}, 1.), rest = max(d - ${Po}, 0.); vec3 c = vec3(0., p.y, 0.), e = vec3(uW.x, 0., uW.y), w = vec3(-uW.y, 0., uW.x);
 if (d > 0. && A > .001) { float R = ${Po} / A, side = R * (1. - cos(a)) + rest * sin(A), down = R * sin(a) + rest * cos(A); c = e * side + vec3(0., uB + ${Yc.toFixed(2)} - down, 0.); vec3 u = e * cos(a) + vec3(0., sin(a), 0.), up = -e * sin(a) + vec3(0., cos(a), 0.); p = c + u * dot(p, e) + w * dot(p, w); n = u * dot(n, e) + w * dot(n, w) + up * n.y; }
 float h = dot(p, uF.xyz) - uF.w; if (h < .05) { float lift = .05 * exp(h / .05 - 1.) - h; p += uF.xyz * lift; vec3 o = p - c; o -= uF.xyz * dot(o, uF.xyz); p += o * min(lift * 1.1, .5); } return p; }`,Dg="transformed.x += pow(max(uB - AT, 0.), 2.) * .05 * uL;",kE="smoothstep(.3, .7, metalnessFactor) * (1. - smoothstep(.30, .55, (max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))) / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), .001)))",Fg=Tc(`vMapUv * vec2(${(2*Math.PI*We).toFixed(3)}, ${ze.toFixed(1)})`,kE),Jc={value:1},Ng=`#include <aomap_fragment>
 reflectedLight.indirectDiffuse *= mix(uPaper, 1., metalnessFactor);`;function Od(n){return n.onBeforeCompile=t=>{t.uniforms.uGrit=br,t.uniforms.uCalm=Ui,t.uniforms.uPaper=Jc,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uPaper;
`+Eo).replace("#include <aomap_fragment>",Ng).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef USE_MAP
${Fg}
#endif`)},n.customProgramCacheKey=()=>"foiled",n}function Og(n,t,e,i){let s={uB:{value:-ze/2},uE:{value:-ze/2-1},uG:{value:0},uL:{value:0},uT:{value:0},uK:{value:0},uW:{value:new le(1,0,0,0)},uF:{value:new le(0,1,0,-99)}},r=new Ae,o=(v,_,w,M)=>(v.onBeforeCompile=E=>{Object.assign(E.uniforms,s,{uGrit:br,uCalm:Ui}),w(E),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
${zE}
${Ig}`).replace("#include <lights_fragment_begin>",BE),M(E)},v.customProgramCacheKey=()=>_,v),a=Xc(o(new ke({roughness:1,metalness:1}),"rod",v=>{v.uniforms.uPaper=Jc,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL, uK; varying float vY, vA; varying float vC; ${Ig}
${Lg}`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); vec2 dir = vec2(cos(vA), sin(vA)); float past = smoothstep(uB + .02, uB - .07, position.y) * uL; transformed.xz *= 1. - past * (.17 + .05 * sn(dir * 2.4 + position.y * 4.));
 vC = uK * mix(smoothstep(uB + 1.7, uB + .7, position.y) * .34, 1., smoothstep(uB + 1.0, uB + .05, position.y)); float fold = sn(dir * 1.6 + vec2(4., position.y * 5.)) - .5, ridge = abs(sn(vec2(vA * 1.9, position.y * 7.)) - .5); transformed.xz *= 1. + vC * (.16 + .55 * fold - .5 * ridge); ${Dg.replace("AT","position.y")} vec3 wn = objectNormal; transformed = warp(transformed, wn, position.y); vNormal = normalize(normalMatrix * wn);`)},v=>{v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
#include <common_>
varying float vY, vA, vC; uniform float uPaper;`).replace("#include <aomap_fragment>",Ng).replace("#include <map_fragment>",`#include <map_fragment>
 vec2 ap = vec2(cos(vA), sin(vA)) * 1.7; float line = uB + .075 * (sf(ap * 1.6 + 4.) - .5) + .018 * (sn(ap * 9.) - .5); if (uL > .5 && vY < uE + .05) discard; float d = line - vY, ash = uL * step(0., d), rim = -d;
 float brown = uL * smoothstep(.30, .02, rim + .10 * (sn(ap * 2.6 + vY * 2.) - .5)), black = uL * smoothstep(.085, .012, rim + .035 * (sn(ap * 6.) - .5)); // \u5F80\u5916\uFF1A\u4E00\u5708\u9ED1\u8FB9\uFF0C\u518D\u662F\u4E00\u70B9\u7126\u9EC4
 diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.40, .23, .12) + vec3(.012, .005, .001), brown * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .010, .009), black);
 float crumb = sf(vec2(vA * 5., vY * 16.)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.030, .028, .028), vec3(.27, .265, .255), smoothstep(.05, .5, d) * (.30 + .70 * crumb)), ash); diffuseColor.rgb *= 1. - .55 * vC * smoothstep(.75, 0., rim);
 vec3 fireK = ash * coal(d, .55 + .75 * crumb) + (1. - ash) * uL * vec3(1., .19, .02) * exp(-max(rim, 0.) * 13.) * smoothstep(.45, 1.1, uG) * .30; // \u5438\u7684\u65F6\u5019\uFF0C\u70ED\u4ECE\u7EB8\u91CC\u900F\u51FA\u6765\u4E00\u70B9`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 if (vC > .01) { vec3 crease = normalize(cross(dFdx(-vViewPosition), dFdy(-vViewPosition))); normal = normalize(mix(normal, crease, min(vC * 1.3, .9))); }
#ifdef USE_MAP
`+Fg+`
#endif`).replace("#include <common_>",Eo).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, 1., max(ash, brown));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor *= 1. - max(ash, max(brown, black));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += fireK;`)})),l=v=>o(new ke({roughness:1,side:Pe}),v?"crown":"shreds",_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uL, uG, uK; attribute vec3 aO; attribute float aS; varying float vY, vS;`).replace("#include <begin_vertex>",v?`#include <begin_vertex>
 vS = aS; vY = uE + position.y; float on = uL * step(uE + .03, uB) * (1. - smoothstep(.0, .35, uK)); transformed = mix(aO, transformed, on * mix(.8, 1.15, aS)); transformed.x += pow(max(uB - uE, 0.), 2.) * .05;`:`#include <begin_vertex>
 vS = aS; vY = position.y; float old = smoothstep(0., 1.4, uB - aO.y), on = uL * step(uE - .02 + .09 * aS, aO.y) * smoothstep(uB + .01, uB - .05, aO.y) * (1. - smoothstep(.0, .35, uK)); transformed = aO + (transformed - aO) * on; transformed.xz *= (1. - .07 * old + .05 * old * (aS - .5)) * mix(.55, 1., on); ${Dg.replace("AT","position.y")}`)},_=>{_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying float vY, vS;`).replace("#include <color_fragment>",`#include <color_fragment>
 float d = uB - vY + .05 * (vS - .5), burntOut = smoothstep(.03, .34, d); float tone = fract(vS * 7.31), pale = mix(.24, .52, tone * tone) * (tone < .16 ? .34 : 1.); diffuseColor.rgb = mix(vec3(.045, .040, .038), vec3(pale, pale * .985, pale * .955), burntOut) * (.82 + .36 * sn(vec2(vS * 40., vY * 30.)));
 vec3 fireK = coal(d, fract(vS * 3.7)) * mix(.34, 1., smoothstep(.4, 1.1, uG));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += fireK;`)}),c=new ee(new jn(We,We,ze,40,150,!0),a),u=new ee(NE(),l(!1)),f=new ee(OE(),l(!0)),h=new ee(e,t),d=new ee(i,null),p=new ee(new Os(We*.84,24).rotateX(Math.PI/2),o(new ke({roughness:1,color:2894377}),"plug",v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform float uB, uE, uK;
`+Lg).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x += pow(max(uB - uE, 0.), 2.) * .05; vec3 wn = objectNormal; transformed.y += uE + .055; transformed = warp(transformed, wn, uE + .055); vNormal = normalize(normalMatrix * wn);`)},v=>{v.fragmentShader=v.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += coal(uB - uE, .8) * .8;`)}));u.frustumCulled=f.frustumCulled=p.frustumCulled=c.frustumCulled=!1,r.add(c,u,f,p,h,d),r.visible=!1;let x={burnt:0,ash:0,lit:!1,heat:0,crush:0,bend:0,short:0},m=new gn,g=new D,y=(v,_)=>{let w=-ze/2+x.burnt;if(x.crush<.001)return _.set(0,v,0);let M=Math.min(1,Math.max(0,(v-w)/1.15)),E=1-M*M*(3-2*M),R=v+x.short*E*E,b=Math.max(Yc-(R-w),0),S=x.bend;if(!b||S<.001)return _.set(0,R,0);let I=S*Math.min(b/Po,1),F=Math.max(b-Po,0),N=Po/S,k=N*(1-Math.cos(I))+F*Math.sin(S);return _.set(s.uW.value.x*k,w+Yc-N*Math.sin(I)-F*Math.cos(S),s.uW.value.y*k)};return{group:r,rod:c,rodM:a,S:x,fluff:[u,f],middle:y,settle(v){m.copy(r.quaternion).invert(),g.set(0,-1,0).applyQuaternion(m);let _=Math.hypot(g.x,g.z)||1;s.uW.value.set(g.x/_,g.z/_,x.bend,x.short),s.uF.value.set(-g.x,-g.y,-g.z,v-r.position.y)},tipOf:v=>y(-ze/2+x.burnt-x.ash,v),dress(v){a.map=n.map,a.metalnessMap=a.roughnessMap=a.bumpMap=n.metalnessMap,a.bumpScale=n.bumpScale,a.needsUpdate=!0,d.material=v},update(v){s.uT.value=v,s.uL.value=x.lit||x.burnt>0?1:0,s.uB.value=-ze/2+x.burnt,s.uE.value=s.uB.value-x.ash,s.uG.value=x.heat,s.uK.value=x.crush;let _=x.burnt>0;p.visible=_;{let w=u.geometry.index.count/42,M=b=>Math.max(0,Math.min(w,Math.floor((b+ze/2+.05)/(Kc+.4)*w))),E=M(s.uE.value-.12),R=M(s.uB.value+.06);u.geometry.setDrawRange(E*42,(R-E)*42)}u.visible=f.visible=_&&x.crush<.35,f.position.y=s.uE.value+.02,d.visible=!_},end(v){return r.localToWorld(x.crush?y(s.uE.value,v):v.set(0,s.uE.value-.05,0))},coal(v){return r.localToWorld(x.crush?y(s.uB.value,v):v.set(0,s.uB.value-.1,0))}}}var $c=class{constructor(t){let e=this.N=22;this.o=new Kl(new ba(1,0).scale(1.5,.55,.7),new li({toneMapped:!1}),e),this.o.instanceColor=new fs(new Float32Array(e*3),3),this.o.frustumCulled=!1,this.o.visible=!1,t.add(this.o),this.p=[],this.m=new ye,this.q=new gn,this.v=new D,this.k=new D,this.e=new Wn}spill(t,e,i){this.floor=i;for(let s=0;s<e&&this.p.length<this.N;s++){let r=Math.random()*6.283,o=1.2+Math.random()*4.2;this.p.push({x:t.x+Math.cos(r)*.12,y:i+.04,z:t.z+Math.sin(r)*.12,vx:Math.cos(r)*o,vy:.6+Math.random()*2.2,vz:Math.sin(r)*o,r:Math.random()*6,s:.018+Math.random()**2*.034,hot:Math.random()<.4?.5+Math.random()*.5:0,tone:.5+Math.random()})}this.o.visible=!0,this.live=!0}step(t,e=0){if(!this.o.visible||!this.live&&!e)return!1;let i=t/1e3,s=!1;for(let r=0;r<this.N;r++){let o=this.p[r];if(!o){this.o.setMatrixAt(r,this.m.makeScale(0,0,0));continue}o.vy-=26*i,o.x+=o.vx*i,o.y+=o.vy*i,o.z+=o.vz*i;let a=this.floor+o.s*.5;if(o.y<a){o.y=a,o.vy=Math.abs(o.vy)>.8?-o.vy*.25:0;let c=Math.exp(-i*16);o.vx*=c,o.vz*=c}o.hot=Math.max(0,o.hot-i*.75),(o.hot>0||Math.abs(o.vx)+Math.abs(o.vz)>.03)&&(s=!0);let l=o.hot*o.hot;this.o.setMatrixAt(r,this.m.compose(this.v.set(o.x-(this.dx||0),o.y,o.z),this.q.setFromEuler(this.e.set(0,o.r+o.x*3,0)),this.k.setScalar(o.s))),this.o.instanceColor.setXYZ(r,.03*o.tone+l*3.2,.019*o.tone+l*.62,.011*o.tone+l*.05)}return this.o.instanceMatrix.needsUpdate=this.o.instanceColor.needsUpdate=!0,this.live=s,s}clear(){this.p.length=0,this.dx=0,this.o.visible=this.live=!1}},Zc=class{constructor(t){this.p=[];let e=this.N=60,i=new ve;this.a=new Je(new Float32Array(e*6),3),this.c=new Je(new Float32Array(e*6),3),i.setAttribute("position",this.a),i.setAttribute("color",this.c),this.o=new Ql(i,new ma({vertexColors:!0,transparent:!0,blending:zl,depthWrite:!1,toneMapped:!1})),this.o.frustumCulled=!1,this.o.renderOrder=9,t.add(this.o)}burst(t,e,i=1,s=-1){for(let r=0;r<e;r++)this.p.push({x:t.x,y:t.y,z:t.z,vx:(s*(2+Math.random()*7)+(Math.random()-.5)*5)*i,vy:(1.5+Math.random()*7)*i,vz:(Math.random()-.3)*7*i,age:0,life:.12+Math.random()*.34});for(;this.p.length>this.N;)this.p.shift()}step(t){let e=t/1e3;this.p=this.p.filter(i=>(i.age+=e)<i.life);for(let i=0;i<this.N;i++){let s=this.p[i],r=i*2;if(!s){this.a.setXYZ(r,0,0,-99),this.a.setXYZ(r+1,0,0,-99);continue}s.vy-=22*e;let o=s.x,a=s.y,l=s.z;s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let c=1-s.age/s.life;this.a.setXYZ(r,o-s.vx*.012,a-s.vy*.012,l),this.a.setXYZ(r+1,s.x,s.y,s.z),this.c.setXYZ(r,3*c,c,.05),this.c.setXYZ(r+1,9*c,5.5*c,2*c)}return this.a.needsUpdate=this.c.needsUpdate=!0,this.o.visible=this.p.length>0,this.o.visible}};var za=24,jc=.8,HE=4,VE=2,zg=null,kg=()=>zg||=Fi(Ia("bt.bin")).then(n=>n.arrayBuffer()).then(GE).catch(n=>{throw zg=null,n}),Bg=[{navel:[.021,.1,.055],limbs:[[-.136,.254,-.42,-.907,.162,.1,-.95,-.15],[-.175,-.271,-.078,-.997,.229,.085,-.35,.05],[.019,-.229,-.139,-.99,.267,.07,0,.35],[.15,.2,.8,-.6,.1,.1,-.2,.7]],tips:[[.239,.214,-.02,.9,-.1],[-.139,.286,.01,-.7,.7],[-.246,.214,.05,-1,.1],[.146,.343,0,.8,.6],[-.132,-.071,.02,-.95,.1],[.146,-.179,-.01,1,-.1],[-.239,-.286,.04,-.95,.2],[.039,-.321,-.01,.95,-.2],[.096,.479,0,.8,.5],[-.046,.479,0,-.7,.6]]},{navel:[-.028,.196,.045],limbs:[[.122,.035,.598,-.8,.231,.09,-.3,.6],[-.044,-.161,.34,-.94,.197,.05,-.1,.3],[-.115,-.196,.127,-.992,.511,.07,-.3,.1],[-.166,.184,-1,0,.184,.07,-.6,.5]],tips:[[-.224,.38,0,-.9,.5],[.237,.415,0,.9,-.3],[.283,.207,-.03,1,0],[-.2,-.104,.03,-1,0],[.007,-.08,.03,.8,-.4],[.295,-.023,-.05,.5,.85],[.053,-.59,-.03,.95,-.3],[-.143,-.438,0,-1,.1]]}];function GE(n){let t=new DataView(n),[e,i,s]=[4,8,12].map(d=>t.getUint32(d,!0)),r=16,o=91,a=()=>(o=o*16807%2147483647)/2147483647,l=(d,p)=>{let x=new ve;for(let[m,g,y]of p)x.setAttribute(m,new Je(y.subarray(0,d*g),g));return x},c=d=>{let p=d*3,x=new Float32Array(p*3),m=new Float32Array(p*3),g=new Float32Array(p*4),y=new Float32Array(p*4),v=0,_=(w,M,E,R)=>{x.set(w,v*3),m.set(M,v*3),g.set(E,v*4),y.set(R,v*4),v++};for(let w=0;w<d;w++,r+=14){let M=t.getUint8(r+11),E=M>>6,R=[0,2,4].map(N=>t.getInt16(r+N,!0)/16e3),b=t.getInt8(r+6)/127,S=t.getInt8(r+7)/127,I=Math.sqrt(Math.max(0,1-b*b-S*S)),F=[t.getUint8(r+8)/256*Math.PI,t.getUint8(r+9)/4e3,t.getUint8(r+10)/16e3,(M&63)/63];if(_(R,E===1?[0,0,1]:[b,S,I],F,[E,t.getUint8(r+13)/255,a(),a()]),!E&&I<.8&&I>.08){let N=t.getUint8(r+12)/2e3,k=Math.min(.09,N/I),X=Math.hypot(b,S);for(let G of[-1.2*a(),.2+.9*a()]){let Q=k*(Math.cos(G)-X);_([R[0]+b/X*Q,R[1]+S/X*Q,R[2]-N+k*Math.sin(G)],[b/X*Math.cos(G),S/X*Math.cos(G),Math.sin(G)],F,[4,0,a(),a()])}}}return l(v,[["position",3,x],["aN",3,m],["aR",4,g],["aK",4,y]])},u=[c(e),c(i)],f=new Float32Array(s*4),h=new Float32Array(s*3);for(let d=0;d<s;d++,r+=8)f.set([t.getUint16(r,!0)/65535,t.getInt8(r+2)/2e3,t.getUint8(r+3)/256*Math.PI,a()],d*4),h.set([t.getUint8(r+4)/4e3,t.getUint8(r+5)/16e3,t.getUint8(r+6)/255],d*3);return{bodies:u,cord:l(s,[["position",3,new Float32Array(s*3)],["aC",4,f],["aS",3,h]])}}var Hg=`#define KN ${za}
vec3 flow(vec3 p, float t){ return vec3(sin(p.y * 1.7 + t) + sin(p.z * 2.3 - t * 1.3 + 1.), sin(p.z * 1.9 + t * .8 + 2.) + sin(p.x * 2.1 + t * 1.1), sin(p.x * 1.6 - t * .9 + 4.) + sin(p.y * 2.4 + t * .7)) * .5; }
uniform vec3 uN[KN]; vec3 chain(float f){ float x = clamp(f, 0., 1.) * float(KN - 1); int i = int(min(floor(x), float(KN - 2))); float u = x - float(i); vec3 a = uN[max(i - 1, 0)], b = uN[i], c = uN[i + 1], d = uN[min(i + 2, KN - 1)]; return .5 * (2. * b + (c - a) * u + (2. * a - 5. * b + 4. * c - d) * u * u + (3. * b - a - 3. * c + d) * u * u * u); }
// \u4E00\u7B14\u753B\u591A\u5927\uFF1A\u534A\u957F\u3001\u534A\u5BBD\u662F\u4E16\u754C\u91CC\u7684\u957F\u5EA6\uFF0Ck \u662F\u671D\u7740\u955C\u5934\u770B\u77ED\u4E86\u591A\u5C11
#define DAB(l, w, k) { float W = 2. * (w), Q = max(2. * (l) * (k), W); vS = Q / W; gl_PointSize = projectionMatrix[1][1] * uPx / -m.z * Q; if (gl_PointSize < 1.7) { vA *= gl_PointSize / 1.7; gl_PointSize = 1.7; } }`,WE=`attribute vec3 aN; attribute vec4 aR, aK; uniform float uT, uAge, uScale, uSeed, uPx, uMir, uBlow, uTaper; uniform vec3 uNavel, uVel; uniform mat3 uRot; uniform vec4 uWarp, uTip[5], uPull[5], uLimb[4], uLong[4]; uniform vec2 uSwing[4]; varying float vA, vF, vL, vS, vE; varying vec2 vD;
// aR\uFF1A\u671D\u5411\u3001\u534A\u957F\u3001\u534A\u5BBD\u3001\u6DF1\u6D45\u3002aK\uFF1A\u79CD\u7C7B\uFF080 \u8EAB\u4E0A\u7684\uFF0C1 \u6E85\u51FA\u53BB\u7684\uFF0C2 \u6655\u5F00\u7684\u6DE1\u58A8\uFF0C3 \u58A8\u91CC\u5934\u7684\u4EAE\u4E1D\uFF0C4 \u4FA7\u9762\u8865\u7684\uFF09\u3001\u79BB\u8EAB\u5B50\u591A\u8FDC\u3001\u4E24\u4E2A\u968F\u673A\u6570
${Hg}
vec3 ry(vec3 p, float a){ float s = sin(a), c = cos(a); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
// \u4E0D\u6210\u4EBA\u5F62\u7684\u90A3\u4E9B\uFF1A\u5C16\u523A\u662F\u4E00\u5C0F\u5757\u76AE\u88AB\u63EA\u4F4F\u5F80\u5916\u626F\uFF0C\u6839\u90E8\u81EA\u7136\u50CF\u4E00\u7247\u819C\uFF1B\u624B\u811A\u8D8A\u5F80\u672B\u7AEF\u626F\u5F97\u8D8A\u957F\u3001\u8D8A\u7EC6\uFF0C\u8FD8\u4E00\u6298\u4E00\u6298\u7684\uFF1B\u8EAF\u5E72\u62E7\u7740\u3002\u6700\u540E\u6574\u4E2A\u4EBA\u50CF\u6CE1\u5728\u6C34\u91CC\uFF0C\u8D8A\u5F80\u624B\u811A\u6643\u5F97\u8D8A\u5F00
vec3 alive(vec3 p){ float t = uT + uSeed * 40.; vec3 o = vec3(0.); for (int i = 0; i < 5; i++) { float r = length((p - uTip[i].xyz) * vec3(1., 1., .55)) / uTip[i].w, k = exp(-r); o += uPull[i].xyz * k + vec3(-uPull[i].y, uPull[i].x, 0.) * uPull[i].w * k * k; }
 for (int i = 0; i < 4; i++) { vec2 a = uLimb[i].zw, b = vec2(-a.y, a.x), q = p.xy - uLimb[i].xy; float u = dot(q, a) / uLong[i].x, e = dot(q, b), m = smoothstep(uLong[i].y, uLong[i].y * .5, abs(e)) * smoothstep(0., .30, u), z = uLong[i].z * m * min(u * u, 2.2); o.xy += m * (q * uSwing[i].x + vec2(-q.y, q.x) * uSwing[i].y) + a * uLong[i].x * z + b * (sin(z * 7. + uLong[i].w) * .020 * min(1., z * 1.5) - e * .55 * min(1., z)); o.z += cos(z * 6. + uLong[i].w * 1.7) * .018 * min(1., z * 1.5); }
 p.x *= 1. - .26 * exp(-pow((p.y - .385) / .045, 2.)); p += o; p = ry(p, uWarp.x * (p.y - .10)); p.x += uWarp.y * sin(p.y * 6. + uWarp.z); p.z += uWarp.w * sin(p.y * 5. + uWarp.z * 1.7);
 float r = .22 + smoothstep(.06, .55, length(p.xy - vec2(0., .13))); p += (flow(p * vec3(2.3, 1.9, 2.) + uSeed * 20., t * .55) * vec3(.050, .030, .056) + flow(p * 5. + uSeed * 7., t * .8) * vec3(.013, .010, .015)) * r;
 p -= uNavel; float lo = smoothstep(.04, -.52, p.y) * uTaper; p.xz *= 1. - .78 * lo; p.y *= 1. + .42 * lo; p.x *= uMir; return p; } // \u809A\u8110\u662F\u539F\u70B9\u3002\u521A\u5192\u51FA\u6765\u7684\u65F6\u5019\u4E0B\u534A\u8EAB\u6536\u6210\u4E00\u6761\u5C3E\u5DF4\uFF0C\u63A5\u7740\u8110\u5E26\uFF0C\u6162\u6162\u624D\u5206\u51FA\u4E24\u6761\u817F
void main(){ float t = uT + uSeed * 40., kind = aK.x, far = aK.y, z1 = aK.z, z2 = aK.w, loose = step(.5, kind) * step(kind, 1.5), fog = step(1.5, kind) * step(kind, 2.5); gl_Position = vec4(9.); gl_PointSize = 1.; vA = vF = vL = vE = 0.; vS = 1.; vD = vec2(1., 0.);
 vec3 p = alive(position), W = uN[0] + uRot * p * uScale, w1 = flow(W * .42 + uSeed * 9., uT * .9), w2 = flow(W * 1.25 + uSeed * 5., uT * 1.3); float patchy = .5 + .5 * flow(position * vec3(4.2, 3.2, 4.2) + uSeed * 13., uSeed * 30.).x;
 // \u4ECE\u8110\u5E26\u91CC\u6D41\u8FC7\u6765\uFF0C\u5148\u5230\u809A\u8110\uFF0C\u518D\u5F80\u5934\u548C\u624B\u811A\u94FA\u5F00
 float ta = .10 + .40 * smoothstep(0., .62, length(position.xy - uNavel.xy)) + .26 * z1, e = clamp((uAge - ta + .16) / .48, 0., 1.), s = e * e * (3. - 2. * e), f0 = (.04 + .55 * z2) * (1. - s); float td = ta + .28 + .62 * smoothstep(.18, .95, patchy * .62 + .52 * smoothstep(-.12, .30, position.y)), off = max(0., uAge - td), gone = smoothstep(-.06, .22 + .16 * z2, uAge - td); // \u8FD9\u4E00\u7B14\u4EC0\u4E48\u65F6\u5019\u5316\u6389\uFF1A\u4E1C\u4E00\u5757\u897F\u4E00\u5757\uFF0C\u817F\u5148\u5316\uFF0C\u5934\u548C\u80A9\u7559\u5F97\u4E45\u4E00\u70B9\u3002\u6765\u7684\u6765\u3001\u5316\u7684\u5316\uFF0C\u6240\u4EE5\u4EFB\u4F55\u65F6\u5019\u90FD\u51D1\u4E0D\u6210\u4E00\u4E2A\u5B8C\u6574\u7684\u4EBA
 vec3 P = mix(chain(f0) + (w2 * .10 + (vec3(z1, z2, fract(z1 * 7.)) - .5) * .28) * uScale * .16, W, s) + w2 * sin(3.1416 * s) * .30;
 P += (w1 * (.45 + .55 * z1) + w2 * .40 * z2 + vec3(0., .30 * z1, 0.)) * uBlow * (1. + .6 * far) - uVel * (.012 + .070 * z2 * z2) * (1. + far) + (w1 * 1.1 + w2 * .7 - uVel * .16) * off; // \u98CE\u8D8A\u5439\u8D8A\u6563\uFF1B\u8F7B\u7684\u58A8\u8DDF\u4E0D\u4E0A\uFF0C\u62D6\u5728\u540E\u9762
 float a = step(f0 * ${jc.toFixed(2)}, uAge) * smoothstep(0., .12, uAge - ta + .16); vec4 m = modelViewMatrix * vec4(P, 1.); gl_Position = projectionMatrix * m;
 vec3 d0 = vec3(cos(aR.x), sin(aR.x), 0.); d0.z = loose > .5 ? 0. : clamp(-dot(aN.xy, d0.xy) / max(abs(aN.z), .25) * sign(aN.z), -1.5, 1.5); vec3 n = ry(aN, uWarp.x * (position.y - .10)); n.x *= uMir; vec3 d3 = normalize(alive(position + d0 * .006) - p); mat3 V = mat3(modelViewMatrix) * uRot; vec3 v = normalize(V * n), dv = mix(mat3(modelViewMatrix) * normalize(chain(f0 + .02) - chain(f0) + 1e-4), V * d3, s); vD = normalize(dv.xy + vec2(1e-4, 0.));
 gl_Position.z = gl_Position.w * .9999; vF = (1. - fog) * smoothstep(-.02, .16, uAge - ta) * (1. - smoothstep(-.30, .02, uAge - td)); vA = a * (1. - gone) * (fog > .5 ? .30 : .92) * (loose > .5 ? mix(1., .65, far) : smoothstep(-.38, -.06, v.z) * (kind > 3.5 ? smoothstep(.05, .28, (uRot * n).z - aN.z) : 1.));
 vL = aR.w + .16 * smoothstep(.55, 1., dot(v, vec3(-.46, .70, .54))) * z2; vE = max(fog, .8 * (1. - vF)); float g = uScale * (1.10 + .55 * (1. - vF) * (1. - fog)); /* \u8D8A\u5316\u8D8A\u7CCA\uFF0C\u4E0D\u7559\u4E00\u7C92\u4E00\u7C92\u7684\u8FB9 */ DAB(aR.y * g, aR.z * g * (1. + .10 * uBlow) * (1. + fog), length(dv.xy))
 if (vA < .004) gl_Position = vec4(9.); }`,qE=`attribute vec4 aC; attribute vec3 aS; uniform float uT, uAge, uSeed, uPx, uSize; varying float vA, vF, vL, vS, vE; varying vec2 vD;
${Hg}
void main(){ float f = aC.x, s = uAge - f * ${jc.toFixed(2)}, e = clamp((uAge - .60 - (1. - f) * .38 - .34 * aC.w) / .55, 0., 1.), fat = .80 * smoothstep(1.03, .45, f) + .16; vec3 p = chain(f), d = chain(f + .012) - chain(f - .012), w = flow(p * 1.25 + uSeed * 5., uT * 1.3); p += w * (.05 + .55 * e) + vec3(0., .30 * e * e, 0.);
 vec4 m = modelViewMatrix * vec4(p, 1.); vec2 a = normalize((mat3(modelViewMatrix) * d).xy + vec2(1e-4, 0.)), b = vec2(-a.y, a.x); m.xy += b * aC.y * uSize * fat * (1. + 2.2 * e); gl_Position = projectionMatrix * m; gl_Position.z = gl_Position.w * .9999; vD = a * cos(aC.z) - b * sin(aC.z); vE = 0.; vL = aS.z; vF = .7 * (1. - smoothstep(.0, .25, e)) * (1. - smoothstep(.80, 1.20, uAge)); vA = step(0., s) * smoothstep(0., .10, s) * pow(1. - e, 1.5) * mix(.55, .92, fract(aC.w * 7.)); DAB(aS.x * fat * uSize, aS.y * fat * uSize * 1.05, 1.) if (vA < .004) gl_Position = vec4(9.); }`,XE=`varying float vA, vF, vL, vS, vE; varying vec2 vD; void main(){ vec2 q = (gl_PointCoord - .5) * 2.; q.y = -q.y; q = vec2(dot(q, vD), dot(q, vec2(-vD.y, vD.x))); float y = q.y * vS, x = max(abs(q.x) - (1. - 1. / vS), 0.) * vS, a = vA * smoothstep(1., mix(.60, .0, vE), length(vec2(x, y))); if (a < .003) discard; // \u4E00\u7B14\uFF1A\u4E24\u5934\u5706\u7684\u77ED\u9053\u5B50\uFF1B\u6DE1\u58A8\u662F\u6655\u5F00\u7684
 gl_FragColor = vec4(sqrt(pow(max(vL, 0.) * .4545, 2.2)) * a, vF * a, 0., a); }`,YE=(n,t,e,i,s)=>(s[0]=(Math.sin(t*1.7+i)+Math.sin(e*2.3-i*1.3+1))*.5,s[1]=(Math.sin(e*1.9+i*.8+2)+Math.sin(n*2.1+i*1.1))*.5,s[2]=(Math.sin(n*1.6-i*.9+4)+Math.sin(t*2.4+i*.7))*.5,s),Tr=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),Qc=class{constructor(t,e){this.bodies=e.bodies,this.ink=new Ae,this.ink.visible=!1,t.add(this.ink);let i=()=>({value:new D}),s=l=>({value:Array.from({length:l},()=>new le(0,0,0,1))}),r=l=>({value:l}),o={transparent:!0,depthWrite:!1,toneMapped:!1,blending:ds,blendSrc:ps,blendDst:Ii,fragmentShader:XE},a=this.u={uT:r(0),uAge:r(0),uScale:r(1),uSeed:r(0),uMir:r(1),uBlow:r(0),uTaper:r(1),uPx:r(1),uSize:r(1),uNavel:i(),uVel:i(),uRot:{value:new pe},uN:{value:new Float32Array(za*3)},uWarp:{value:new le},uTip:s(5),uPull:s(5),uLimb:s(4),uLong:s(4),uSwing:{value:Array.from({length:4},()=>new at)}};this.cord=new ga(e.cord,new je({...o,vertexShader:qE,uniforms:a})),this.body=new ga(this.bodies[0],new je({...o,vertexShader:WE,uniforms:a})),[this.cord,this.body].forEach((l,c)=>{l.frustumCulled=!1,l.renderOrder=7+c,this.ink.add(l)}),this.rod=new ee(new jn(We,We,1,24),new li({colorWrite:!1})),this.rod.renderOrder=-1,this.rod.frustumCulled=!1,this.ink.add(this.rod),this.q=null,this.left=0,this.flow={dt:0,t:0,A:new le,B:new le,feed:0,fade:1,swirl:0,show:0,lag:1,rod:new le,r:[0,0]}}behind({group:t,S:e},i,s,r){let o=ze-e.burnt+e.ash,{flow:a,q:l,rod:c}=this,u=new D,f=(x,m,g)=>(u.set(x,m,g).applyMatrix4(s.matrixWorld).project(i),[u.x/2+.5,u.y/2+.5]),h=x=>{u.set(0,x,0).applyQuaternion(t.quaternion).add(t.position);let{x:m,y:g,z:y}=u;u.applyMatrix4(s.matrixWorld).applyMatrix4(i.matrixWorldInverse);let v=We*i.projectionMatrix.elements[5]/-u.z/2;return[...f(m,g,y),v]};this.u.uPx.value=r/2,c.quaternion.copy(t.quaternion),c.scale.y=o,c.position.set(0,(ze-o)/2,0).applyQuaternion(t.quaternion).add(t.position);let d=h(ze/2),p=h(ze/2-o);if(a.rod.set(d[0],d[1],p[0],p[1]),a.r=[d[2],p[2]],l){let x=l.n.filter(g=>g.v),m=(g,y)=>{let[v,_]=f(...g.p),w=.05*a.lag,[M,E]=f(g.p[0]+g.v[0]*w,g.p[1]+g.v[1]*w,g.p[2]+g.v[2]*w);y.set(v,_,(M-v)/.05,(E-_)/.05)};x.length&&(m(x[x.length-1],a.A),m(x[0],a.B))}}call(t,e){let i=()=>Math.random()-.5;if(this.q&&this.q.t<1.2)return;this.on?this.hurry=.7:this.flow.wipe=!0;let s;do s=Math.floor(Math.random()*2*Bg.length);while(s===this.was);this.was=s;let r=s>>1,o=Bg[r],a=o.tips.map(p=>[Math.random(),p]).sort((p,x)=>p[0]-x[0]).slice(0,5).map(p=>p[1]);this.body.geometry=this.bodies[r];let l=.88+.24*t,c=Math.random(),u=[(.4+i()*8)*l,(16.6+i()*2)*l,(-10.6+i()*1.6)*l],f=s&1?-1:1;e={...e,z:3.2};let h=5.4+1.3*t;this.q={F:o,tips:a,k:c,t:0,from:e,v0:u,size:h,up:new D(u[0],u[1],u[2]*.2).normalize(),roll:i()*.9,spin:(Math.random()<.5?-1:1)*(.3+.42*Math.random()),yaw:[.4+.3*Math.random(),.8+.5*Math.random(),Math.random()*6.283],n:Array.from({length:za},()=>({p:[e.x,e.y,e.z],v:null})),mine:0};let d=this.u;d.uSeed.value=c,d.uMir.value=f,d.uNavel.value.set(...o.navel),d.uSize.value=h}step(t,e,i){let s=this.q,r=this.flow,o=Math.min(.05,t);if(r.t=e,r.dt+=t,this.hurry=Math.max(0,(this.hurry||0)-t),s?(s.t+=o,this.left=.4,s.t>=HE&&(this.q=null)):this.left=Math.max(0,this.left-t),this.on=this.left>0,!this.q)return this.ink.visible=!1,this.on;let a=[0,0,0],{u:l}=this,c=l.uN.value,u=s.k*9,f=s.t;s.n.forEach((y,v)=>{let _=v/(za-1)*jc;if(f<_)return;if(!y.v){let b=1-.58*(_/jc),S=_*7+u;y.v=[s.v0[0]*b+Math.sin(S)*.9,s.v0[1]*b,s.v0[2]*b+Math.cos(S*.8)*.6],y.p[0]+=Math.sin(S*1.3)*.08}let w=y.p,M=y.v,E=Math.exp(-o*2),R=4.2*Tr(.15,1.1,f-_);YE(w[0]*.42+u,w[1]*.42+u,w[2]*.42+u,e*1.05,a),M[0]=M[0]*E+a[0]*R*o,M[1]=M[1]*E+(.75+a[1]*R*.55)*o,M[2]=M[2]*E+a[2]*R*.7*o;for(let b=0;b<3;b++)w[b]+=M[b]*o});for(let y=za-2;y>0;y--)if(s.n[y+1].v)for(let v=0;v<3;v++){let _=s.n[y].p;_[v]+=((s.n[y-1].p[v]+s.n[y+1].p[v])/2-_[v])*Math.min(.5,o*5)}s.n.forEach((y,v)=>c.set(y.p,v*3));let h=s.n[0].v||s.v0,d=(this.tmp||=new D).set(h[0],h[1]+1.4,h[2]*.2).normalize();s.up.lerp(d,1-Math.exp(-o*1.5)).normalize(),s.roll+=o*(s.spin+.45*Math.sin(e*.9+u));let p=new D(0,0,1),x=s.up.clone().applyAxisAngle(p,s.roll),m=p.addScaledVector(x,-x.z).normalize().applyAxisAngle(x,s.yaw[0]*Math.sin(s.yaw[1]*f+s.yaw[2])),g=x.clone().cross(m);for(l.uRot.value.set(g.x,x.x,m.x,g.y,x.y,m.y,g.z,x.z,m.z),l.uT.value=e,l.uAge.value=f,l.uVel.value.set(...h),l.uScale.value=s.size*(.22+.78*(1-Math.exp(-2.5*f)))*(1+.05*Math.max(0,f-1)),l.uBlow.value=.12+.3*Math.max(0,f-.95)**1.4,l.uTaper.value=1-.95*Tr(.35,1.05,f),this.warp(s,l,e),this.ink.visible=f<VE,r.feed=5,r.show=.72*Tr(.3,.65,f),r.fade=.45+.55*Tr(1.3,2.8,f)+5*Math.min(1,this.hurry*2),r.swirl=(22+34*Tr(.2,1.4,f))/714,r.lag=.72+.28*Tr(.6,1.6,f);s.mine<14&&f>s.mine*.055;){let y=s.mine++,v=[0,0,1,0,2,1,3,0,4,2,5,7,9,12][y],_=()=>Math.random()-.5;i.length>=48&&i.shift(),i.push({x:s.from.x,y:s.from.y,z:s.from.z,vx:0,vy:0,vz:0,size:2,grow:4.6+Math.random()*2,life:4.4+Math.random(),dens:.46,age:0,r:Math.random()*6.3,w:_()*.5,k:Math.random(),of:s,j:v,off:[_()*4.4,_()*5.2+(v?-.6:1.4),_()-.9]})}for(let y of i)if(y.of===this.q&&y.of){let{p:v,v:_}=s.n[y.j],w=1-Math.exp(-1.6*y.age);y.x=v[0]+y.off[0]*w,y.y=v[1]+y.off[1]*w,y.z=v[2]+y.off[2]*w,_&&(y.vx=_[0],y.vy=_[1],y.vz=_[2])}return!0}warp(t,e,i){let s=t.d||=Array.from({length:14},()=>({b:Math.random()-.5,f:[.43,.67,1.1].map(a=>a*(.8+.4*Math.random())),p:[0,0,0].map(()=>Math.random()*6.283)})),r=a=>{let{f:l,p:c}=s[a];return .55*Math.sin(i*l[0]+c[0])+.3*Math.sin(i*l[1]+c[1])+.15*Math.sin(i*l[2]+c[2])};t.long??=Math.floor(Math.random()*3);let o=Tr(.6,3.4,t.t);e.uWarp.value.set(s[0].b*.9+.35*r(0),.014+.012*r(1)+.03*o,s[2].b*6.283+.7*r(2),.02+.014*r(3)+.03*o),t.F.limbs.forEach(([a,l,c,u,f,h,d,p],x)=>{let m=d+(p-d)*Math.min(1,Math.max(0,.5+.8*s[(x+5)%14].b+.35*r(3-x)));e.uSwing.value[x].set(Math.cos(m)-1,Math.sin(m)),e.uLimb.value[x].set(a,l,c,u),e.uLong.value[x].set(f,h,Math.max(0,(x===t.long?.42+.44*s[4+x].b:.06+.2*s[4+x].b)+.14*r(4+x)+.8*o),s[4+x].p[0])}),t.tips.forEach(([a,l,c,u,f],h)=>{let d=.5+.5*r(8+h),p=.03+.13*d*d*(3-2*d),x=s[8+h].b*.8,m=u*Math.cos(x)-f*Math.sin(x),g=u*Math.sin(x)+f*Math.cos(x);e.uTip.value[h].set(a,l,c,.02+.014*(.5+s[8+h].b)),e.uPull.value[h].set(m*p,g*p,s[13].b*p,s[8+h].b*.9)})}clear(){this.q=null,this.left=0,this.flow.wipe=!0,this.ink.visible=this.on=!1}warm(t,e){for(let i of this.bodies)this.body.geometry=i,this.ink.visible=!0,this.flow.dt=.001,t.inkOn(e,this);this.clear()}};var $E={hinge:137,open:359,close:203,spring:92,scrape:335,tooth:82,clasp:107,flap:275,crease:320,tick:100,flick:100,rip:435,strip:1101,wrap:740,fold:840,crush:530,rub:970,drag:290,glass:165,china:159,base:150,knock:80,inlet:610,outlet:830,coal:62,pop:64,dust:80,stone:353,ceramic:450,stock:372,insert:680,wheel:231,wheel2:305,breath:740,brass:230,patina:258,chime0:243,chime1:243,chime2:243};function Vg(n){let t=new DataView(n);if(t.getUint16(20,!0)!==1||t.getUint16(22,!0)!==1||t.getUint32(24,!0)!==16e3||t.getUint16(34,!0)!==16||t.getUint32(36)!==1684108385)throw Error("foley.wav \u683C\u5F0F\u4E0D\u7B26");let e=new Int16Array(n,44),i={},s=0;for(let[r,o]of Object.entries($E)){let a=s+o*16e3/1e3;i[r]=e.subarray(s,a),s=a}if(s!==e.length)throw Error("foley.wav \u957F\u5EA6\u4E0D\u7B26");return i}var Ms=n=>Math.round(n*16e3/1e3),xi=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Rn=n=>Math.sin(Math.PI*n),ZE=(n,t)=>{let e=Math.floor(t);return(n[e]+(n[e+1]-n[e])*(t-e))/32768};function Gg(n,t,e){let i=new Float32Array(Ms(t));function s(a,l,c,u=1,f=0,h=t,d=null){let p=n[a],x=Ms(l),m=Ms(f),g=Math.min(Ms(h),Math.floor((p.length-m-1)/u)),y=Math.min(i.length-x,g);for(let v=0;v<y;v++){let _=xi(v/32)*xi((y-1-v)/120);i[x+v]+=ZE(p,m+v*u)*c*_*(d?d(v/g):1)}}function r(a,l,c,u){let f=Ms(a),h=Math.min(i.length-f,Ms(u*6)),d=2*Math.PI*l/16e3;for(let p=0;p<h;p++)i[f+p]+=c*xi(p/36)*Math.sin(p*d)*Math.exp(-p/Ms(u))}function o(a,l,c){let u=0,f=0,h=1-Math.exp(-2*Math.PI*a/16e3);for(let d=0;d<i.length;d++){let p=e()*2-1;f+=(p-f)*h,u+=(f-u)*.065,i[d]+=(f-u)*l*c(d/i.length)}}return{out:i,layer:s,ring:r,air:o,random:e}}function Wg(n,t,e){let i=0,s=0,r=0,o=Ms(50);for(let l=0;l<n.length;l++)i+=n[l]*n[l],l>=o&&(i-=n[l-o]*n[l-o]),s=Math.max(s,i),r=Math.max(r,Math.abs(n[l]));if(!r)throw Error("\u7A7A\u767D\u97F3\u6548");let a=Math.min(t/Math.sqrt(s/o),e/r);for(let l=0;l<n.length;l++)n[l]*=a;return n}function Ba(n,t,e){return({layer:i,ring:s,random:r})=>{i("rub",0,.22,e,60*r(),t,a=>xi(a*10)*(1-a)**1.6);let o={glass:"stone",china:"ceramic",brass:"patina",hinge:"drag",flick:"insert"}[n];i(o,0,.63,e*(.84+r()*.08),0,t,a=>xi(a*7)*(1-a)**.8),i(n,t-45,.22,.95+r()*.06),s(t-36,320,.035,9)}}function zd(n,t){return[2,295,.02,.095,({layer:e,random:i})=>{e(n,0,.078,.88,0,106,s=>xi(9*s)*(1-s)),e(t,8,.073,.95,62+i()*24,206,s=>Rn(s)*(1-s)),e("rub",6,.21,.53,190+i()*145,270,s=>xi(6*s)*(1-s)**1.7)}]}var tu={tape:[2,1190,.08,.39,({layer:n,random:t})=>{n("strip",0,.92,.92,0,1150,e=>.18+.82*Rn(e)**2),n("stock",300+t()*35,.49,.73,0,515,Rn),n("tick",1086,.27,.94)}],film:[3,895,.058,.32,({layer:n,random:t},e)=>{n(["wrap","fold","crush"][e],0,.7,.94+t()*.06,0,880,i=>xi(i*12)*(1-i)**.55),n("strip",170,.28,.89,t()*390,685,Rn)}],foil:[2,690,.077,.38,({layer:n,random:t})=>{n("rip",0,.37,.88+t()*.09),n("fold",80,.72,1,170+t()*90,555,Rn)}],lidLift:[3,285,.053,.27,({layer:n,random:t})=>{n("flap",0,.8,1+t()*.07),n("tick",8,.19,.8),n("rub",26,.23,.83,t()*480,220,Rn)}],lidStop:[2,145,.03,.17,({layer:n,ring:t,random:e})=>{n("flick",0,.42,.75+e()*.09),t(14,510,.15,6)}],lidShut:[3,220,.061,.32,({layer:n,ring:t,random:e})=>{n("clasp",0,.7,.92),n("flap",5,.23,1,150+e()*35),t(9,355+e()*40,.22,8),t(12,730,.1,5)}],slide:[3,360,.023,.109,({layer:n,random:t})=>{n("stock",45,.36,.65,24+t()*64,305,e=>Rn(e)**1.6),n("rub",56,.13,.72,160+t()*240,278,Rn)}],slideIn:[2,398,.056,.28,({layer:n,random:t})=>{n("insert",0,.66,1.04,90+t()*120,300,Rn),n("flick",262,.22,.73)}],put:[3,235,.05,.28,({layer:n,ring:t,random:e})=>{n("base",0,.5,.85),n("tick",12+e()*12,.3,.78),t(16,265,.19,13)}],pick:[2,272,.046,.26,({layer:n,random:t})=>{n("flick",0,.14,.89),n("crease",0,.42,1.06,t()*30),n("rub",22,.32,.8,t()*620,230,Rn)}],zipLift:[3,135,.062,.36,({layer:n,ring:t,random:e})=>{n("hinge",0,.77,1.04,28),n("spring",4+e()*3,.29,1.02,39),n("tooth",9,.12,.97,15),t(5,1720,.083,6),t(6,3940,.069,4)}],zipStop:[3,418,.092,.46,({layer:n,ring:t,random:e},i)=>{n("open",0,.54,1,10),n("knock",0,.11,1,7),n("chime"+i,3,.61);let s=1+(e()-.5)*.008;t(4,2420*s,.135,65),t(5,2433*s,.062,51),t(3,3025*s,.094,43),t(4,4230*s,.105,26),t(3,5560*s,.066,10)}],zipShut:[3,220,.071,.45,({layer:n,ring:t,random:e})=>{n("close",0,.52,1,11),n("spring",7+e()*3,.32,1,40),n("hinge",9,.29,1.02,28,27),n("knock",0,.31,.92,6),t(5,760,.192,12),t(6,1370,.139,12),t(4,2270,.17,16),t(3,3780,.133,9),t(10,3150,.078,8)}],zipGlide:[2,730,.057,.3,Ba("hinge",620,.86)],packGlide:[2,730,.051,.28,Ba("flick",620,.71)],dish_glass:[2,1040,.049,.25,Ba("glass",900,.79)],dish_brass:[2,1110,.048,.25,Ba("brass",900,.74)],dish_china:[2,1040,.049,.25,Ba("china",900,.68)],dish_tin:[2,1120,.044,.22,({layer:n,ring:t,random:e})=>{n("rub",0,.22,.7,60*e(),900,i=>xi(i*10)*(1-i)**1.6),n("patina",0,.5,.42+e()*.04,0,615,i=>xi(i*7)*(1-i)**.8),n("drag",60,.1,.46,0,620,i=>Rn(i)*(1-i)),n("base",851,.3,.88),t(858,236,.105,24),t(859,497,.046,19),t(860,912,.017,14),n("hinge",918+e()*14,.04,.66,28,70,i=>(1-i)**1.5),t(924,1480,.009,15)}],flint:[4,230,.061,.3,({layer:n,ring:t,random:e},i)=>{n(i%2?"wheel":"wheel2",0,.69,i%2?1.06:1.19,i%2?12:40),n("scrape",0,.24,1.05,75,147,Rn);for(let s=0;s<7;s++)n("tooth",15*s-s*s*.6+e()*2,.09+s*.012,.96+e()*.12,13);t(i%2?135:139,3290,.068,6)}],whoomp:[3,350,.063,.3,({air:n,layer:t})=>{n(790,.48,e=>xi(e*13)*Math.exp(-e*3.4)*(1-e)),t("breath",2,.28,.93,80,335,e=>Rn(e)*(1-e)**2),t("coal",6,.054,.73)}],snuff:[2,165,.035,.17,({air:n})=>n(890,.43,t=>Rn(t)*(1-t)**2)],catchFire:[3,1040,.028,.15,({air:n})=>n(1530,.072,t=>Rn(t)**1.5)],tap:[3,65,.021,.145,({layer:n,random:t})=>{n("flick",0,.34,.67+t()*.06,15,60,e=>(1-e)**1.4),n("knock",2,.22,1.08,0,45,e=>(1-e)**1.5),n("rub",2,.13,.56,170+t()*140,56,e=>xi(6*e)*(1-e)**2)}],ash:[3,280,.022,.11,({layer:n,random:t})=>{for(let e=0;e<7;e++)n("dust",e*24+t()*14,.32*(1-e/7),.8+t()*.28)}],stub_glass:zd("glass","stone"),stub_brass:zd("brass","patina"),stub_china:zd("china","ceramic"),stub_tin:[2,295,.02,.095,({layer:n,ring:t,random:e})=>{n("knock",0,.07,.94,5,60,i=>(1-i)**1.3),t(3,430+e()*24,.014,13),t(4,905,.005,9),n("patina",8,.062,.9,52+e()*24,190,i=>Rn(i)*(1-i)),n("rub",6,.21,.53,190+e()*145,270,i=>xi(6*i)*(1-i)**1.7)}],bead:[3,150,.028,.16,({layer:n,ring:t,random:e})=>{n("pop",0,.25,.68+e()*.08,6,52,i=>(1-i)**1.7),n("knock",1,.34,1.3+e()*.1,4,46,i=>(1-i)**1.8),t(3,930+e()*130,.052,5),t(4,410,.08,8),n("crush",24,.07,.58,150+e()*130,110,i=>Rn(i)*(1-i))}]},qg=["flame","inhale","exhale"];function KE(n,t,e){let{out:s,air:r,layer:o}=Gg(n,4900,e);if(t==="flame")r(460,.58,c=>.68+.13*Math.sin(89*c)+.11*Math.sin(227*c+.8)+.08*Math.sin(354*c)),r(1160,.06,c=>.64+.3*Math.sin(143*c));else{let c=t==="inhale",u=c?440:625;for(let f=-u/2;f<4900;f+=u/2){let h=.88+e()*.13,d=Math.max(0,-f);o(c?"inlet":"outlet",f+d,.54+e()*.11,h,e()*140+d*h,u-d,p=>Math.sin(Math.PI*(d+p*(u-d))/u))}if(!c)for(let f=0;f<4900;f+=330)o("breath",f,.33,.86+e()*.12,e()*70,660,Rn);r(c?1600:1020,.069,f=>.75+.18*Math.sin(31*f))}let a=Ms(300),l=s.slice(a);for(let c=0;c<a;c++){let u=l.length-a+c,f=c/(a-1)*Math.PI/2;l[u]=l[u]*Math.cos(f)+s[c]*Math.sin(f)}return Wg(l,.14,.64)}var iA=[...Object.entries(tu).flatMap(([n,[t]])=>Array.from({length:t},(e,i)=>n+i)),...qg];function Xg(n,t){let e=42;for(let c of n)e=Math.imul(e,31)+c.charCodeAt(0);let i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;if(qg.includes(n))return KE(t,n,i);let[,s,r,o,a]=tu[n.replace(/\d+$/,"")],l=Gg(t,s,i);return a(l,Number(n.match(/\d+$/)[0])),Wg(l.out,r,o)}var Yg=`(()=>{var E={hinge:137,open:359,close:203,spring:92,scrape:335,tooth:82,clasp:107,flap:275,crease:320,tick:100,flick:100,rip:435,strip:1101,wrap:740,fold:840,crush:530,rub:970,drag:290,glass:165,china:159,base:150,knock:80,inlet:610,outlet:830,coal:62,pop:64,dust:80,stone:353,ceramic:450,stock:372,insert:680,wheel:231,wheel2:305,breath:740,brass:230,patina:258,chime0:243,chime1:243,chime2:243};function A(t){let s=new DataView(t);if(s.getUint16(20,!0)!==1||s.getUint16(22,!0)!==1||s.getUint32(24,!0)!==16e3||s.getUint16(34,!0)!==16||s.getUint32(36)!==1684108385)throw Error("foley.wav \\u683C\\u5F0F\\u4E0D\\u7B26");let n=new Int16Array(t,44),o={},i=0;for(let[f,r]of Object.entries(E)){let h=i+r*16e3/1e3;o[f]=n.subarray(i,h),i=h}if(i!==n.length)throw Error("foley.wav \\u957F\\u5EA6\\u4E0D\\u7B26");return o}var k=t=>Math.round(t*16e3/1e3),M=t=>t<=0?0:t>=1?1:t*t*(3-2*t),l=t=>Math.sin(Math.PI*t),v=(t,s)=>{let n=Math.floor(s);return(t[n]+(t[n+1]-t[n])*(s-n))/32768};function P(t,s,n){let o=new Float32Array(k(s));function i(h,c,e,p=1,a=0,g=s,u=null){let b=t[h],_=k(c),d=k(a),L=Math.min(k(g),Math.floor((b.length-d-1)/p)),I=Math.min(o.length-_,L);for(let w=0;w<I;w++){let z=M(w/32)*M((I-1-w)/120);o[_+w]+=v(b,d+w*p)*e*z*(u?u(w/L):1)}}function f(h,c,e,p){let a=k(h),g=Math.min(o.length-a,k(p*6)),u=2*Math.PI*c/16e3;for(let b=0;b<g;b++)o[a+b]+=e*M(b/36)*Math.sin(b*u)*Math.exp(-b/k(p))}function r(h,c,e){let p=0,a=0,g=1-Math.exp(-2*Math.PI*h/16e3);for(let u=0;u<o.length;u++){let b=n()*2-1;a+=(b-a)*g,p+=(a-p)*.065,o[u]+=(a-p)*c*e(u/o.length)}}return{out:o,layer:i,ring:f,air:r,random:n}}function R(t,s,n){let o=0,i=0,f=0,r=k(50);for(let c=0;c<t.length;c++)o+=t[c]*t[c],c>=r&&(o-=t[c-r]*t[c-r]),i=Math.max(i,o),f=Math.max(f,Math.abs(t[c]));if(!f)throw Error("\\u7A7A\\u767D\\u97F3\\u6548");let h=Math.min(s/Math.sqrt(i/r),n/f);for(let c=0;c<t.length;c++)t[c]*=h;return t}function m(t,s,n){return({layer:o,ring:i,random:f})=>{o("rub",0,.22,n,60*f(),s,h=>M(h*10)*(1-h)**1.6);let r={glass:"stone",china:"ceramic",brass:"patina",hinge:"drag",flick:"insert"}[t];o(r,0,.63,n*(.84+f()*.08),0,s,h=>M(h*7)*(1-h)**.8),o(t,s-45,.22,.95+f()*.06),i(s-36,320,.035,9)}}function S(t,s){return[2,295,.02,.095,({layer:n,random:o})=>{n(t,0,.078,.88,0,106,i=>M(9*i)*(1-i)),n(s,8,.073,.95,62+o()*24,206,i=>l(i)*(1-i)),n("rub",6,.21,.53,190+o()*145,270,i=>M(6*i)*(1-i)**1.7)}]}var O={tape:[2,1190,.08,.39,({layer:t,random:s})=>{t("strip",0,.92,.92,0,1150,n=>.18+.82*l(n)**2),t("stock",300+s()*35,.49,.73,0,515,l),t("tick",1086,.27,.94)}],film:[3,895,.058,.32,({layer:t,random:s},n)=>{t(["wrap","fold","crush"][n],0,.7,.94+s()*.06,0,880,o=>M(o*12)*(1-o)**.55),t("strip",170,.28,.89,s()*390,685,l)}],foil:[2,690,.077,.38,({layer:t,random:s})=>{t("rip",0,.37,.88+s()*.09),t("fold",80,.72,1,170+s()*90,555,l)}],lidLift:[3,285,.053,.27,({layer:t,random:s})=>{t("flap",0,.8,1+s()*.07),t("tick",8,.19,.8),t("rub",26,.23,.83,s()*480,220,l)}],lidStop:[2,145,.03,.17,({layer:t,ring:s,random:n})=>{t("flick",0,.42,.75+n()*.09),s(14,510,.15,6)}],lidShut:[3,220,.061,.32,({layer:t,ring:s,random:n})=>{t("clasp",0,.7,.92),t("flap",5,.23,1,150+n()*35),s(9,355+n()*40,.22,8),s(12,730,.1,5)}],slide:[3,360,.023,.109,({layer:t,random:s})=>{t("stock",45,.36,.65,24+s()*64,305,n=>l(n)**1.6),t("rub",56,.13,.72,160+s()*240,278,l)}],slideIn:[2,398,.056,.28,({layer:t,random:s})=>{t("insert",0,.66,1.04,90+s()*120,300,l),t("flick",262,.22,.73)}],put:[3,235,.05,.28,({layer:t,ring:s,random:n})=>{t("base",0,.5,.85),t("tick",12+n()*12,.3,.78),s(16,265,.19,13)}],pick:[2,272,.046,.26,({layer:t,random:s})=>{t("flick",0,.14,.89),t("crease",0,.42,1.06,s()*30),t("rub",22,.32,.8,s()*620,230,l)}],zipLift:[3,135,.062,.36,({layer:t,ring:s,random:n})=>{t("hinge",0,.77,1.04,28),t("spring",4+n()*3,.29,1.02,39),t("tooth",9,.12,.97,15),s(5,1720,.083,6),s(6,3940,.069,4)}],zipStop:[3,418,.092,.46,({layer:t,ring:s,random:n},o)=>{t("open",0,.54,1,10),t("knock",0,.11,1,7),t("chime"+o,3,.61);let i=1+(n()-.5)*.008;s(4,2420*i,.135,65),s(5,2433*i,.062,51),s(3,3025*i,.094,43),s(4,4230*i,.105,26),s(3,5560*i,.066,10)}],zipShut:[3,220,.071,.45,({layer:t,ring:s,random:n})=>{t("close",0,.52,1,11),t("spring",7+n()*3,.32,1,40),t("hinge",9,.29,1.02,28,27),t("knock",0,.31,.92,6),s(5,760,.192,12),s(6,1370,.139,12),s(4,2270,.17,16),s(3,3780,.133,9),s(10,3150,.078,8)}],zipGlide:[2,730,.057,.3,m("hinge",620,.86)],packGlide:[2,730,.051,.28,m("flick",620,.71)],dish_glass:[2,1040,.049,.25,m("glass",900,.79)],dish_brass:[2,1110,.048,.25,m("brass",900,.74)],dish_china:[2,1040,.049,.25,m("china",900,.68)],dish_tin:[2,1120,.044,.22,({layer:t,ring:s,random:n})=>{t("rub",0,.22,.7,60*n(),900,o=>M(o*10)*(1-o)**1.6),t("patina",0,.5,.42+n()*.04,0,615,o=>M(o*7)*(1-o)**.8),t("drag",60,.1,.46,0,620,o=>l(o)*(1-o)),t("base",851,.3,.88),s(858,236,.105,24),s(859,497,.046,19),s(860,912,.017,14),t("hinge",918+n()*14,.04,.66,28,70,o=>(1-o)**1.5),s(924,1480,.009,15)}],flint:[4,230,.061,.3,({layer:t,ring:s,random:n},o)=>{t(o%2?"wheel":"wheel2",0,.69,o%2?1.06:1.19,o%2?12:40),t("scrape",0,.24,1.05,75,147,l);for(let i=0;i<7;i++)t("tooth",15*i-i*i*.6+n()*2,.09+i*.012,.96+n()*.12,13);s(o%2?135:139,3290,.068,6)}],whoomp:[3,350,.063,.3,({air:t,layer:s})=>{t(790,.48,n=>M(n*13)*Math.exp(-n*3.4)*(1-n)),s("breath",2,.28,.93,80,335,n=>l(n)*(1-n)**2),s("coal",6,.054,.73)}],snuff:[2,165,.035,.17,({air:t})=>t(890,.43,s=>l(s)*(1-s)**2)],catchFire:[3,1040,.028,.15,({air:t})=>t(1530,.072,s=>l(s)**1.5)],tap:[3,65,.021,.145,({layer:t,random:s})=>{t("flick",0,.34,.67+s()*.06,15,60,n=>(1-n)**1.4),t("knock",2,.22,1.08,0,45,n=>(1-n)**1.5),t("rub",2,.13,.56,170+s()*140,56,n=>M(6*n)*(1-n)**2)}],ash:[3,280,.022,.11,({layer:t,random:s})=>{for(let n=0;n<7;n++)t("dust",n*24+s()*14,.32*(1-n/7),.8+s()*.28)}],stub_glass:S("glass","stone"),stub_brass:S("brass","patina"),stub_china:S("china","ceramic"),stub_tin:[2,295,.02,.095,({layer:t,ring:s,random:n})=>{t("knock",0,.07,.94,5,60,o=>(1-o)**1.3),s(3,430+n()*24,.014,13),s(4,905,.005,9),t("patina",8,.062,.9,52+n()*24,190,o=>l(o)*(1-o)),t("rub",6,.21,.53,190+n()*145,270,o=>M(6*o)*(1-o)**1.7)}],bead:[3,150,.028,.16,({layer:t,ring:s,random:n})=>{t("pop",0,.25,.68+n()*.08,6,52,o=>(1-o)**1.7),t("knock",1,.34,1.3+n()*.1,4,46,o=>(1-o)**1.8),s(3,930+n()*130,.052,5),s(4,410,.08,8),t("crush",24,.07,.58,150+n()*130,110,o=>l(o)*(1-o))}]},U=["flame","inhale","exhale"];function F(t,s,n){let{out:i,air:f,layer:r}=P(t,4900,n);if(s==="flame")f(460,.58,e=>.68+.13*Math.sin(89*e)+.11*Math.sin(227*e+.8)+.08*Math.sin(354*e)),f(1160,.06,e=>.64+.3*Math.sin(143*e));else{let e=s==="inhale",p=e?440:625;for(let a=-p/2;a<4900;a+=p/2){let g=.88+n()*.13,u=Math.max(0,-a);r(e?"inlet":"outlet",a+u,.54+n()*.11,g,n()*140+u*g,p-u,b=>Math.sin(Math.PI*(u+b*(p-u))/p))}if(!e)for(let a=0;a<4900;a+=330)r("breath",a,.33,.86+n()*.12,n()*70,660,l);f(e?1600:1020,.069,a=>.75+.18*Math.sin(31*a))}let h=k(300),c=i.slice(h);for(let e=0;e<h;e++){let p=c.length-h+e,a=e/(h-1)*Math.PI/2;c[p]=c[p]*Math.cos(a)+i[e]*Math.sin(a)}return R(c,.14,.64)}var j=[...Object.entries(O).flatMap(([t,[s]])=>Array.from({length:s},(n,o)=>t+o)),...U];function x(t,s){let n=42;for(let e of t)n=Math.imul(n,31)+e.charCodeAt(0);let o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;if(U.includes(t))return F(s,t,o);let[,i,f,r,h]=O[t.replace(/\\d+$/,"")],c=P(s,i,o);return h(c,Number(t.match(/\\d+$/)[0])),R(c.out,f,r)}onmessage=({data:t})=>{let s=A(t);for(let n of j){let o=x(n,s);postMessage([n,o],[o.buffer])}close()};})();
`;var ka=new Map,$g=new Map,iu=()=>null,su,Bd,eu,kd,Zg=n=>iu=n;async function Kg(){let n=await(await Fi(Hs("assets/foley.wav"))).arrayBuffer();su=Vg(n);let t=URL.createObjectURL(new Blob([Yg],{type:"text/javascript"}));try{let e=new Worker(t);e.onmessage=({data:[i,s]})=>{ka.has(i)||ka.set(i,s)},e.onerror=()=>e.terminate(),e.postMessage(n)}catch{}finally{URL.revokeObjectURL(t)}}function Jg(n,t){if(n!==Bd&&(Bd=n,eu=new Map,kd=new Map),!eu.has(t)){ka.has(t)||ka.set(t,Xg(t,su));let e=ka.get(t),i=n.createBuffer(1,e.length,16e3);i.copyToChannel(e,0),eu.set(t,i)}return eu.get(t)}var QE=new Set(["zipLift","zipStop","zipShut","flint"]),Hd=n=>1+(Math.random()*2-1)*n;function Qe(n,t=1,e=0){let i=iu();if(!i||!su||t<=0)return;let{ctx:s}=i,r=s.currentTime,o=QE.has(n)?i.metal:i.out;if(s===Bd&&r-(kd.get(n)??-1)<.035)return;let[a]=tu[n],l=Math.floor(Math.random()*a);l===$g.get(n)&&(l=(l+1)%a),$g.set(n,l);let c=s.createBufferSource(),u=s.createGain();c.buffer=Jg(s,n+l),kd.set(n,r),c.playbackRate.value=Hd(n==="zipStop"?.006:.018),u.gain.value=t*Hd(.05),c.connect(u);let f=s.createStereoPanner?.();f?(f.pan.value=e,u.connect(f).connect(o)):u.connect(o),c.onended=()=>{u.disconnect(),f?.disconnect()},c.start(r)}var tT={flame:{key:"flame",vol:.23,lo:520,hi:1150},in:{key:"inhale",vol:.34,lo:1150,hi:2750},out:{key:"exhale",vol:.36,lo:720,hi:2150}},eT={set(){},stop(){},dead:!0};function Vd(n){let t=iu();if(!t||!su)return eT;let{ctx:e,out:i}=t,s=tT[n],r=!1,o=0,a=0,l=e.createBufferSource();l.buffer=Jg(e,s.key),l.loop=!0,l.playbackRate.value=Hd(.028);let c=e.createBiquadFilter();c.type="lowpass",c.Q.value=-3,c.frequency.value=s.lo;let u=e.createGain();return u.gain.value=0,l.connect(c).connect(u).connect(i),l.onended=()=>{c.disconnect(),u.disconnect()},l.start(0,Math.random()*l.buffer.duration),{get dead(){return r||iu()?.ctx!==e},set(f,h=f){r||(f=Math.min(1,Math.max(0,f)),h=Math.min(1,Math.max(0,h)),!(Math.abs(f-o)+Math.abs(h-a)<.01&&f!==0)&&(o=f,a=h,u.gain.setTargetAtTime(f*s.vol,e.currentTime,.08),c.frequency.setTargetAtTime(s.lo+(s.hi-s.lo)*h,e.currentTime,.12)))},stop(){r||(r=!0,e.state!=="closed"&&(u.gain.setTargetAtTime(0,e.currentTime,.045),l.stop(e.currentTime+.36)))}}}var nu=(n,t)=>Math.min(1,Math.max(0,n/t))**.8,Be={tape:()=>Qe("tape"),film:()=>Qe("film",1,Math.random()*.32-.16),foil:()=>Qe("foil"),lidLift:()=>Qe("lidLift"),lidStop:n=>Qe("lidStop",nu(n,2.4)),lidShut:n=>Qe("lidShut",nu(n,6)),slide:()=>Qe("slide"),slideIn:()=>Qe("slideIn"),put:()=>Qe("put"),pick:()=>Qe("pick"),zipLift:()=>Qe("zipLift"),zipStop:n=>Qe("zipStop",nu(n,6)),zipShut:n=>Qe("zipShut",nu(n,5.5)),zipGlide:()=>Qe("zipGlide",1,.18),packGlide:()=>Qe("packGlide",1,-.18),flint:()=>Qe("flint"),whoomp:()=>Qe("whoomp"),snuff:()=>Qe("snuff"),catchFire:()=>Qe("catchFire"),tap:()=>Qe("tap"),ash:()=>Qe("ash",1,-.25),stub:n=>Qe("stub_"+n,1,-.24),dish:n=>Qe("dish_"+n,1,-.24),bead:()=>Qe("bead")};var Qg=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},Ie=null,au=null,lu=null,Io=null,t1=0,Ha=Qg("sager.sound",!0),jg=Qg("sager.volume",60),Lo,ru=Number.isFinite(jg)?Math.min(100,Math.max(0,jg)):60,e1=()=>.18*(ru/60)**1.5,cu=()=>ru;function Gd(n){if(Number.isFinite(n)){ru=Math.min(100,Math.max(0,n)),Ie&&Lo&&Lo.gain.setTargetAtTime(e1(),Ie.currentTime,.018);try{localStorage.setItem("sager.volume",JSON.stringify(ru))}catch{}}}try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}var ou=()=>Io=Ie?{t:Ie.currentTime,w:performance.now()}:null,n1=()=>!!(Ie&&Io&&performance.now()-Io.w>400&&Ie.currentTime-Io.t<.02);function i1(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;try{Ie=new n({latencyHint:"interactive"})}catch{Ie=new n}let t=Ie.createDynamicsCompressor();t.threshold.value=-9,t.knee.value=8,t.ratio.value=4,t.attack.value=.004,t.release.value=.14,Lo=Ie.createGain(),Lo.gain.value=e1();let e=(i,s)=>{let r=Ie.createBiquadFilter();return r.type="lowpass",r.frequency.value=i,r.Q.value=s,r.connect(t),r};return au=e(3400,-2),lu=e(5600,-3),t.connect(Lo).connect(Ie.destination),ou(),Ie}function s1(){let n=Ie;return Ie=au=lu=null,n?.close?.().catch(()=>{}),i1()}function r1(){if(Ha){if(Ie?.state==="running"){if(!n1())return void ou();s1()}if((!Ie||Ie.state==="closed")&&i1(),!!Ie){t1=performance.now(),Ie.resume().catch(()=>{});try{let n=Ie.createBufferSource();n.buffer=Ie.createBuffer(1,1,22050),n.connect(Ie.destination),n.start(0)}catch{}ou()}}}for(let n of["touchend","pointerup","click","keydown"])addEventListener(n,r1,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{Ie&&(document.hidden?(Ie.suspend().catch(()=>{}),Io=null):Ha&&(Ie.resume().catch(()=>{}),ou(),setTimeout(()=>{!document.hidden&&Ie&&(Ie.state!=="running"||n1())&&s1()},700)))});var o1=()=>Ha&&Ie&&(Ie.state==="running"||performance.now()-t1<600)?{ctx:Ie,out:au,metal:lu}:null,bs=()=>Ha;function Wd(n){Ha=n;try{localStorage.setItem("sager.sound",JSON.stringify(n))}catch{}n?r1():Ie&&(Ie.close().catch(()=>{}),Ie=au=lu=Lo=Io=null)}var Qn=-1.03,Nn=.73,qn=.47,ws=1.37,Fn=.2,Gs=.064,nT=[1.09,.62],uu=.385,hu=.58,Ar=[-1.4,.3],Ws=(n,t,e=0,i=2)=>new lc(n,{depth:t,curveSegments:28,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:i}),qs=n=>{let t=new xa;return n(t),t},Ga=(n,t=32)=>new Wi(n.map(([e,i])=>new at(e,i)),t),Ss=(n,t=0,e=0,i=0,s=0,r=0,o=0)=>n.applyMatrix4(new ye().makeRotationFromEuler(new Wn(s,r,o))).translate(t,e,i),iT=(n,t)=>{let e=(Nn-Qn)/2-n,i=qn-n,s=Math.max(.02,Fn-n),r=(Qn+Nn)/2,o=[];for(let[a,l,c]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let u=0;u<=14;u++){let f=(c+u/14)*Math.PI/2;o.push(new D(r+a*(e-s)+Math.cos(f)*s,t,l*(i-s)+Math.sin(f)*s))}return o};function Va(n,t){let e=[],i=[],s=[],r=[];for(let a of n){let l=a.index?a.toNonIndexed():a,c=l.attributes.position,u=l.attributes.normal,f=l.attributes.uv;for(let h=0;h<c.count;h++)if(e.push(c.getX(h),c.getY(h),c.getZ(h)),i.push(u.getX(h),u.getY(h),u.getZ(h)),f?s.push(f.getX(h),f.getY(h)):s.push(0,0),t){let d=t(c.getX(h),c.getY(h),c.getZ(h),u.getX(h),u.getY(h),u.getZ(h));r.push(d,d*(.94+.06*d),d*(.88+.12*d))}l.dispose(),l!==a&&a.dispose()}let o=new ve;return o.setAttribute("position",new qt(e,3)),o.setAttribute("normal",new qt(i,3)),o.setAttribute("uv",new qt(s,2)),t&&o.setAttribute("color",new qt(r,3)),o}var a1=(n,t,e,i,s)=>[1,-1].map(r=>Ss(Ga([[i*1.16,0],[i*1.16,s*.16],[i*1.1,s*.26],[i*.99,s*.26],[i*.99,s*.42],[i*.95,s*.66],[i*.84,s*.86],[i*.66,s*1],[i*.4,s*1.09],[0,s*1.12]],44),n,t,r*e,r*Math.PI/2));function sT(){let i=[],s=[],r=c=>Math.abs((c%1+1)%1*2-1),o=(c,u)=>{let f=c/(2*Math.PI)*48,h=Math.min(1,(hu/2-Math.abs(u))/.05),d=p=>Math.max(0,r(p)-.22)/.78;return uu-.036*Math.max(d(f+u*7),d(f-u*7)*.8)-.03*(1-h)**1.5};for(let c=0;c<=20;c++)for(let u=0;u<336;u++){let f=u/336*2*Math.PI,h=-hu/2+hu*c/20,d=o(f,h);i.push(Math.cos(f)*d,Math.sin(f)*d,h)}for(let c=0;c<20;c++)for(let u=0;u<336;u++){let f=c*336+u,h=c*336+(u+1)%336;s.push(f,h,h+336,f,h+336,f+336)}let a=new ve;a.setAttribute("position",new qt(i,3)),a.setIndex(s);let l=a.toNonIndexed();return l.computeVertexNormals(),[l,...[1,-1].map(c=>Ss(Ga([[uu-.03,-.012],[uu-.05,.004],[uu-.07,.012],[.2,.012],[.19,.022],[0,.022]],72),0,0,c*hu/2,c*Math.PI/2))]}function rT(){let n=Ue(64,512),t=n.getContext("2d"),e=9,i=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<512;s++){let r=118+i()*60;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(0,s,64,1)}return n}function oT(){let e=Ue(512,1024),i=e.getContext("2d"),s=5,r=()=>(s=s*16807%2147483647)/2147483647;i.fillStyle="#7d7362",i.fillRect(0,0,512,1024);for(let a=-16,l=0;a<1040;a+=14,l++)for(let c=0;c<24;c++){let u=(c+l)%2*2-1,f=(c*5+l*3)%16===0,h=(c+.5)*(512/24),d=.88+r()*.16,p=(m,g,y)=>`rgb(${m*d},${g*d},${y*d})`;i.save(),i.translate(h,a),i.rotate(u*.62);let x=i.createLinearGradient(0,-6,0,6);if(f?(x.addColorStop(0,"#5a3f26"),x.addColorStop(.4,"#d9a56c"),x.addColorStop(1,"#4b331e")):(x.addColorStop(0,p(178,167,147)),x.addColorStop(.35,p(228,220,203)),x.addColorStop(1,p(140,129,110))),i.fillStyle=x,i.beginPath(),i.ellipse(0,0,15,5.6,0,0,7),i.fill(),!f){i.strokeStyle="rgba(96,84,64,.35)",i.lineWidth=.8;for(let m of[-2.4,0,2.4])i.beginPath(),i.moveTo(-12,m-1),i.lineTo(12,m+1),i.stroke()}i.restore()}let o=i.createLinearGradient(0,0,0,1024);return o.addColorStop(0,"rgba(10,8,7,1)"),o.addColorStop(.2,"rgba(14,11,9,.96)"),o.addColorStop(.42,"rgba(60,38,20,.6)"),o.addColorStop(.62,"rgba(60,38,20,0)"),i.fillStyle=o,i.fillRect(0,0,512,1024),e}function aT(){let n=Ue(368,116),t=n.getContext("2d"),e=100,i=(s,r,o,a,l)=>{t.shadowColor=`rgba(0,0,0,${a})`,t.shadowBlur=l,t.shadowOffsetX=1e3,t.fillStyle="#000",t.beginPath(),t.roundRect((s+1.84)*e-1e3,(.58-o)*e,(r-s)*e,2*o*e,14),t.fill()};return i(Qn,Nn,qn,.95,9),i(Qn,Nn,qn,.8,22),i(Qn+.08,Nn-.08,qn-.08,.9,6),i(.9,1.28,.2,.9,12),i(Ar[0]-.24,Ar[0]+.24,.26,.9,10),n}function l1(n,t,{steel:e,env:i}){let s=new Ae;s.position.y=t,n.add(s);let r=O=>new ke({metalness:1,envMap:i,envMapIntensity:.7,...O}),o=(O,j,it=s)=>{let yt=new ee(O,j);return it.add(yt),yt},a=(O,j,it)=>Ye(new Xe({color:14541804,metalness:1,normalMap:e.normalMap,normalScale:new at(.02,.02),roughnessMap:e.roughnessMap,roughness:.6,anisotropy:.5,anisotropyRotation:Math.PI/2,envMap:i,envMapIntensity:.5,vertexColors:j}),{key:O,cm:[2.1,1.5],hair:.07,from:.4,to:.88,shade:it}),l=a("wall",!0,`
 { float foot = smoothstep(-.02, .30, vPos.y); diffuseColor.rgb *= mix(.55, 1., foot); }`),c=a("bare",!1,`
 diffuseColor.rgb *= .92;`),u=(O,j,it)=>Ye(r(j),{key:O,from:.6,to:1.15,...it}),f=u("tooth",{color:7172730,roughness:.42},{shade:`
 { float dip = smoothstep(.345, .384, length(vPos.xy)); diffuseColor.rgb *= mix(.16, 1.15, dip); roughnessFactor = mix(.8, roughnessFactor, dip); }`}),h=u("oxide",{color:2829618,metalness:.9,roughness:.4,envMapIntensity:.9},{shade:`
 { float gr = mn(vPos.xy * 170.) + mn(vPos.xz * 230.) - 1.; roughnessFactor *= 1. + gr * .35; diffuseColor.rgb *= 1. + gr * .22; }`}),d=u("brass",{color:11703132,roughness:.32,envMapIntensity:.55},{shade:`
 diffuseColor.rgb *= mix(.45, 1., smoothstep(.03, .12, vPos.y)) * (1. + .10 * (mn(vec2(vPos.y * 260., 1.)) - .5));`}),p=u("rivet",{color:14673647,roughness:.24},{to:1.3}),x=Nn-Qn-2*Fn,m=qs(O=>{O.moveTo(0,0),O.lineTo(x,0),O.lineTo(x,ws),O.lineTo(0,ws),O.closePath()}),g=[];for(let[O,j]of[[1.09,[.22,.67,1.12]],[.72,[.445,.895]],[.35,[.22,.67,1.12]]])for(let it of j){let yt=new pr;yt.absarc(it,O,.128,0,2*Math.PI,!0),m.holes.push(yt),g.push([Qn+Fn+it,O])}let y=[];for(let O of[1,-1])y.push(Ss(Ws(m,Gs),Qn+Fn,0,O>0?qn-Gs:-qn));let v=qn-Fn,_=qs(O=>{O.moveTo(-v,0),O.lineTo(-.17,0),O.lineTo(-.17,.36),O.absarc(0,.36,.17,Math.PI,0,!0),O.lineTo(.17,0),O.lineTo(v,0),O.lineTo(v,ws),O.lineTo(-v,ws),O.closePath()});y.push(Ss(Ws(_,Gs),Nn-Gs,0,0,0,Math.PI/2));for(let O of[1,-1])y.push(Ss(Ws(qs(j=>{let it=yt=>O*yt;j.moveTo(it(v),0),j.lineTo(it(.235),0),j.bezierCurveTo(it(.2),.2,it(.045),.34,it(.034),.62),j.lineTo(it(.034),ws),j.lineTo(it(v),ws),j.closePath()}),Gs),Qn,0,0,0,Math.PI/2));for(let[O,j,it]of[[Nn-Fn,qn-Fn,0],[Qn+Fn,qn-Fn,1],[Qn+Fn,-qn+Fn,2],[Nn-Fn,-qn+Fn,3]])for(let[yt,re]of[[Fn,!1],[Fn-Gs,!0]]){let K=new jn(yt,yt,ws,18,1,!0,Math.PI/2-(it+1)*Math.PI/2,Math.PI/2);if(re){let rt=K.attributes.normal,gt=K.index;for(let z=0;z<rt.count;z++)rt.setXYZ(z,-rt.getX(z),rt.getY(z),-rt.getZ(z));for(let z=0;z<gt.count;z+=3){let W=gt.getX(z);gt.setX(z,gt.getX(z+1)),gt.setX(z+1,W)}}y.push(K.translate(O,ws/2,j))}let w=new Ns(iT(Gs/2,ws),!0,"catmullrom",.1);y.push(new vo(w,180,Gs/2+.008,10,!0));for(let[O,j]of g)for(let it of[1,-1])y.push(new go(.133,.017,8,32).translate(O,j,it*(qn-.004)));let[M,E]=nT,R=.27,b=qs(O=>{O.moveTo(Nn-.12,.2),O.lineTo(Nn-.12,1.27),O.quadraticCurveTo(Nn+.02,1.27,Nn+.1,1.17);let j=.68;O.lineTo(M+Math.cos(j)*R,E+Math.sin(j)*R),O.absarc(M,E,R,j,-Math.PI/2,!0),O.lineTo(Nn+.02,E-R),O.closePath()});for(let O of[1,-1])y.push(Ss(Ws(b,.05,.016,4),0,0,O>0?qn-.098:-qn+.048));o(Va(y.map(O=>{let j=O.attributes.uv,it=O.attributes.position;for(let yt=0;yt<j.count;yt++)j.setXY(yt,(it.getX(yt)+it.getZ(yt))/2.1,it.getY(yt)/1.5);return O}),(O,j,it,yt,re,K)=>{let rt=O>Qn+.02&&O<Nn-.02,gt=Math.abs(it)>qn-.02||!rt;return(rt&&K*it<-.05||O<Qn+Fn&&yt>.3||O>Nn-Fn&&O<Nn+.01&&yt<-.3)&&!(gt&&re>.5)?.3:1}),l);let S=qs(O=>{O.moveTo(-1.72+.17,-.475),O.lineTo(1.72-.17,-.475),O.quadraticCurveTo(1.72,-.475,1.72,-.475+.17),O.lineTo(1.72,.475-.17),O.quadraticCurveTo(1.72,.475,1.72-.17,.475),O.lineTo(-1.72+.17,.475),O.quadraticCurveTo(-1.72,.475,-1.72,.475-.17),O.lineTo(-1.72,-.475+.17),O.quadraticCurveTo(-1.72,-.475,-1.72+.17,-.475)}),I=Ss(Ws(S,.03,.024,5),0,0,0,-Math.PI/2);I.translate(0,-.012,0);{let O=I.attributes.uv,j=I.attributes.position;for(let it=0;it<O.count;it++)O.setXY(it,j.getX(it)/2.1,j.getZ(it)/1.5)}o(I,c);let F=o(new an(3.68,1.16).rotateX(-Math.PI/2).translate(0,.0445,0),new li({map:yn(aT(),{up:!1}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-4}));F.renderOrder=1;let N=new Ae;N.position.set(M,E,0),s.add(N);let[k,...X]=sT();o(k,f,N),o(Va(X),u("face",{color:9212571,roughness:.36,bumpMap:yn(rT(),{srgb:!1}),bumpScale:.6}),N),o(Va([...a1(M,E,qn-.052,.135,.062),...a1(Ar[0],Ar[1],.262,.088,.05)]),p),o(Va([Ga([[.2,.04],[.2,.075],[.18,.1],[.14,.1],[.135,.115],[.135,.205],[.125,.22],[.105,.222],[.095,.21],[.095,.06]],48).translate(M,0,0),Ga([[.2,.04],[.2,.07],[.175,.095],[.135,.095],[.135,.04]],48).translate(-.15,0,0)]),d),o(new jn(.075,.075,.2,16).translate(M,.16,0),h);let G=qs(O=>{let[j,it]=Ar,yt=.135;O.moveTo(j-.24,.02),O.lineTo(j-yt*.95,it+yt*.3),O.absarc(j,it,yt,Math.PI-.32,.32,!0),O.lineTo(j+.24,.02),O.closePath()});o(Va([1,-1].map(O=>Ss(Ws(G,.035,.012,3),0,0,O>0?.215:-.25))),c);let Q=new Ae;Q.position.set(Ar[0],Ar[1],0),s.add(Q),o(Ws(qs(O=>{O.moveTo(.12,-.12),O.quadraticCurveTo(.2,.02,.1,.13),O.quadraticCurveTo(0,.2,-.12,.15),O.bezierCurveTo(-.3,.06,-.4,.09,-.56,.17),O.quadraticCurveTo(-.68,.22,-.74,.12),O.lineTo(-.77,0),O.quadraticCurveTo(-.77,-.09,-.66,-.1),O.bezierCurveTo(-.44,-.12,-.36,-.12,-.22,-.16),O.quadraticCurveTo(-.02,-.21,.12,-.12)}),.31,.034,6).translate(0,0,-.155),h,Q),o(Ss(Ws(qs(O=>{O.moveTo(-1.36,.075),O.quadraticCurveTo(-1.2,.06,Qn+.03,.05),O.lineTo(Qn+.03,.068),O.quadraticCurveTo(-1.2,.08,-1.36,.095),O.closePath()}),.26),0,0,-.13),c);let Y=Ga([[.118,.04],[.122,.45],[.13,.72],[.125,.86],[.1,.94],[.05,.97],[0,.975]],36);{let O=Y.attributes.position;for(let j=0;j<O.count;j++){let it=O.getY(j);O.setX(j,O.getX(j)-.15+.05*Math.max(0,it-.5)**2*3)}Y.computeVertexNormals()}return o(Y,new ke({map:yn(oT(),{up:!1}),roughness:1,metalness:0})),{wheel:N,cam:O=>Q.rotation.z=(1-O)*-1.35}}var Ni=3.8,cn=5.7,Ki=1.3,Mn=3.52,Ys=2*(Ni+Ki),Rr=cn+.5,d1=.24;function Xs(n,{inside:t=!1,capTop:e=!1,capBottom:i=!1,inset:s=0,sag:r=0}={}){let o=new gs,a=t?-1:1,l=vc(Ni,Ki,s,d1,!1,12),c=null,u,f=(d,p)=>[(d+Ni)/(Ys*1.2),.25/Rr];for(let[d,p,x]of n){let m=d>cn-.3?d-r:d,g=Math.sqrt(1-x*x),y=l.map(v=>o.v(v.x-v.nx*p,m,v.z-v.nz*p,v.nx*g*a,x*a,v.nz*g*a,v.u/Ys,1-(cn-m)/Rr,v.nz,0,-v.nx));if(c)for(let v=0;v+1<y.length;v++)t?o.quad(c[v],y[v],y[v+1],c[v+1]):o.quad(c[v],c[v+1],y[v+1],y[v]);c=y,u=[m,p]}let h=(d,p)=>{let[x,m]=d,g=(p?1:-1)*a,y=l.map(M=>{let E=M.x-M.nx*m,R=M.z-M.nz*m,[b,S]=f(E,R);return o.v(E,x,R,0,g,0,b,S,1,0,0)}),[v,_]=f(0,0),w=o.v(0,x+(p?.03:0),0,0,g,0,v,_,1,0,0);for(let M=0;M+1<y.length;M++)g>0?o.tri(w,y[M],y[M+1]):o.tri(w,y[M+1],y[M])};return e&&h(u,!0),i&&h(n[0],!1),o.build()}var c1=n=>.0327*Math.abs(n)**2.6;function u1(n){let t=new gs,e=vc(Ni,Ki,0,.18,!0,9),i=n?.19:.24,s=n?.14:.11,r=.022,o=9,a=null,l,c=m=>{let g=e.map(y=>{let[v,_,w,M,E,R]=m(y),b=Math.hypot(M,E,R);return t.v(v,_,w,M/b,E/b,R/b,y.u/Ys,1-(cn-_)/Rr,y.nz,0,-y.nx)});if(a)for(let y=0;y+1<g.length;y++)t.quad(a[y],a[y+1],g[y+1],g[y]);a=g},u=m=>{let g=Math.PI/2*(m/3),y=r*(1-Math.cos(g)),v=n?-1:1;c(_=>[_.x-_.nx*y,n?Mn+.02+r*(1-Math.sin(g)):Mn-r*(1-Math.sin(g)),_.z-_.nz*y,_.nx*Math.cos(g),v*Math.sin(g),_.nz*Math.cos(g)])},f=m=>{let g=Math.PI/2*(m/o),y=Math.cos(g),v=Math.sin(g);c(_=>{let w=s+(i-s)*_.nx*_.nx,M=_.x-_.nx*w*(1-y),E=_.z-_.nz*w*(1-y);return n?[M,cn-w+w*v-c1(M),E,_.nx*y+v*.085*Math.abs(M)**1.6*Math.sign(M),v,_.nz*y]:[M,w-w*v,E,_.nx*y,-v,_.nz*y]}),m===o&&(l=a.map((_,w)=>{let M=e[w],E=s+(i-s)*M.nx*M.nx;return[M.x-M.nx*E,M.z-M.nz*E]}))};if(n){for(let m=3;m>=0;m--)u(m);for(let m=0;m<=o;m++)f(m)}else{for(let m=o;m>=0;m--)f(m);for(let m=0;m<=3;m++)u(m)}let h=l.map(([m,g],y)=>[m,g,y]).filter(m=>m[1]>=0).sort((m,g)=>m[0]-g[0]),d=0,p=(m,g)=>{let y=.085*Math.abs(m)**1.6*Math.sign(m),v=Math.hypot(y,1);return t.v(m,n?cn-c1(m):d,g,n?y/v:0,n?1/v:-1,0,(m+Ni)/(Ys*1.2),.25/Rr,1,0,0)},x=null;for(let[m,g]of h){let y=[p(m,g),p(m,-g)];x&&(n?t.quad(x[0],y[0],y[1],x[1]):t.quad(x[0],x[1],y[1],y[0])),x=y}return t.build()}async function p1(n,t){let e=t.emblem||"crown",i=e==="crown",[s,[r,o],a,[l,c],[u,f],h]=await Promise.all([_n("zip-c"),n.relief("zip-d"),i?_n("crown-c"):null,i?n.relief("crown-d"):[],n.relief("steel-d"),t.high===!0?Lc("zip-h"):null]),d=t.pin?await Promise.all([_n("pin-c"),n.relief("pin-d")]):null,[p,x]=n.wear(r,o);return{badge:e,map:s,normal:r,orm:o,wear:p,fall:x,crown:a,crownN:l,crownO:c,steelN:u,steelO:f,high:h,plain:!!t.high,shut:t.shut,arch:t.arch,pinAt:t.pin,pin:d?.[0],pinN:d?.[1][0],pinO:d?.[1][1],sheen:{value:.62}}}function lT(n,t,e=.16){let i=Ra(n,e,9),s=i.length,r=14,o=[],a=[];for(let c=0;c<=r;c++){let u=Math.cos(c/r*Math.PI*.5)**.72,f=t*Math.sin(c/r*Math.PI*.5)**.92;for(let[h,d]of i)o.push(h*u,-d*u,f)}for(let c=0;c<r;c++)for(let u=0;u<s;u++){let f=c*s+u,h=c*s+(u+1)%s;a.push(f,f+s,h,h,f+s,h+s)}let l=new ve;return l.setAttribute("position",new qt(o,3)),l.setIndex(a),l.computeVertexNormals(),l}var cT=.16,h1=.03;function f1({w:n,h:t,v:e},i,s,r){let o=new gs,a=Ni/2-d1+.02,l=Math.ceil(2*a/h1),c=Math.ceil((s-i)/h1),u=n/Ys,f=v=>-a+v/l*2*a,h=v=>i+v/c*(s-i),d=v=>Ki+Ni/2+v,p=new Float32Array((l+1)*(c+1)),x=new Int32Array(p.length).fill(-1),m=Ki/2-.004;for(let v=0;v<=c;v++)for(let _=0;_<=l;_++){let w=d(f(_))*u-.5,M=(cn-h(v))*u-.5,E=Math.floor(w),R=Math.min(t-2,Math.max(0,Math.floor(M))),b=w-E,S=Math.min(1,Math.max(0,M-R)),I=R*n+E;p[v*(l+1)+_]=((e[I]*(1-b)+e[I+1]*b)*(1-S)+(e[I+n]*(1-b)+e[I+n+1]*b)*S)/255*cT}let g=(v,_,w,M=0)=>o.v(f(v),h(_),w,0,M,M?0:1,d(f(v))/Ys,1-(cn-h(_))/Rr,1,0,0),y=(v,_)=>{let w=_*(l+1)+v;return x[w]<0&&(x[w]=g(v,_,m+p[w])),x[w]};for(let v=0;v<c;v++)for(let _=0;_<l;_++){let w=v*(l+1)+_;Math.max(p[w],p[w+1],p[w+l+1],p[w+l+2])>=.003&&o.quad(y(_,v),y(_+1,v),y(_+1,v+1),y(_,v+1))}for(let v=0,_=r>0?c:0;v<l;v++){let w=_*(l+1)+v;if(Math.max(p[w],p[w+1])<.003)continue;let M=g(v,_,m,r),E=g(v+1,_,m,r),R=g(v+1,_,m+p[w+1],r),b=g(v,_,m+p[w],r);r>0?o.quad(M,b,R,E):o.quad(M,E,R,b)}return o.build()}function uT(n,t){Ye(n,{key:"skin",from:.8,to:1.5,vpars:`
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
 `+Jt.map_fragment.replace("vMapUv","vMapUv + deep * vec2(1., -1.)")+`
 diffuseColor.rgb = mix(diffuseColor.rgb, pow(max(diffuseColor.rgb, 0.), vec3(1. + .55 * (1. / nv - 1.))) * (1. - .55 * smoothstep(0., .5, wall)), en);`).replace("#include <normal_fragment_maps>",Jt.normal_fragment_maps.replaceAll("vNormalMapUv","vNormalMapUv + deep")).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
 clearcoatNormal = normalize(clearcoatNormal - (tT * fall.x + tB * fall.y) * .38);`)},n}function hT(n,t){Ye(n,{key:"silver",from:.86,to:1.6,vpars:`
attribute vec3 aT; centroid varying vec3 vTg;`,vertex:`
 vTg = normalMatrix * aT;`,pars:`
centroid varying vec3 vTg; uniform sampler2D uWear; uniform float uSheen;
float fan(vec3 V, vec3 L, vec3 N, vec3 D, vec3 C, float j, float at, float ac){ vec3 h = normalize(V + L); float t = dot(h, D) / at, c = dot(h, C) / ac + j, n = max(dot(h, N), .05); return exp(-(t * t + c * c) / (n * n)); }`,shade:`
 vec4 wr = texture2D(uWear, vNormalMapUv); float gm = texture2D(roughnessMap, vRoughnessMapUv).r, sheen = 0.; vec3 gN = normalize(vNormal), gT = normalize(vTg), gB = cross(gN, gT);
 { float cav = smoothstep(.16, .95, wr.r) * (1. - .95 * smoothstep(.22, .42, dot(diffuseColor.rgb, vec3(.3, .59, .11)))), top = smoothstep(.10, .9, wr.g) * (1. - gm); diffuseColor.rgb *= 1. - .72 * cav; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.2 + .10, top * .7); roughnessFactor = clamp(roughnessFactor + .28 * cav - .06 * top, .1, 1.); }
 vec2 q = vNormalMapUv * vec2(${Ys.toFixed(3)}, ${Rr.toFixed(3)}); float px = max(length(vec2(dFdx(q.y), dFdy(q.y))), 1e-5);
 if (gm > .01) { sheen = hair(q, px) * 1.15 + hair(q * vec2(.35, .32) + 3.7, px * .32) * .9 + max(mn(vec2(q.x * .8, q.y * 38.)) - .78, 0.) * 2.6; normal = normalize(normal + gB * sheen * .13 * gm); roughnessFactor = mix(roughnessFactor, .36, gm); diffuseColor.rgb *= 1. + sheen * .20 * gm; }`,after:`
 if (gm > .01) { vec3 V = normalize(vViewPosition); float j = sheen * .55, s = 1.05 * fan(V, vec3(-0.5994, 0.4834, 0.6380), gN, gT, gB, j, .085, .50) + .80 * fan(V, vec3(0.6459, 0.2936, 0.7047), gN, gT, gB, j, .075, .50) + .55 * fan(V, vec3(0.0480, 0.8160, 0.5760), gN, gT, gB, j, .10, .45) + .60 * fan(V, vec3(-0.9477, 0.1692, 0.2708), gN, gT, gB, j, .07, .55) + .60 * fan(V, vec3(0.9755, 0.1219, 0.1829), gN, gT, gB, j, .07, .55); outgoingLight = mix(outgoingLight, outgoingLight * .78 + diffuseColor.rgb * s * uSheen, gm); }`});let e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),i.uniforms.uWear={value:t.wear},i.uniforms.uSheen=t.sheen},n}function m1(n,t){let e=new Ae,i=new Ae;i.position.y=-cn/2,e.add(i);let s=n.plain?hT(new Xe({map:n.map,normalMap:n.normal,roughness:1,metalness:1,roughnessMap:n.orm,envMap:t,envMapIntensity:.62}),n):uT(new Xe({anisotropy:.32,map:n.map,normalMap:n.normal,normalScale:new at(1,1),roughness:1,metalness:1,roughnessMap:n.orm,clearcoat:1,clearcoatMap:n.orm,clearcoatRoughness:.03,envMap:t,envMapIntensity:.62}),n),r={normalMap:n.steelN,normalScale:new at(.07,.07),roughnessMap:n.steelO,metalness:1,envMap:t,envMapIntensity:.62},o=Ye(new Xe({...r,color:15133424,roughness:.95,anisotropy:.55,anisotropyRotation:Math.PI/2}),{key:"steel",cm:[4.8,4.8],hair:.05}),a=Ye(new Xe({...r,color:12173514,roughness:1.3,anisotropy:.4,anisotropyRotation:Math.PI/2}),{key:"dull",cm:[4.8,4.8],hair:.06,to:1}),l=new ke({color:2827554,roughness:1}),c=n.shut?Ye(new Xe({...r,color:15133424,roughness:.95,anisotropy:.55,anisotropyRotation:Math.PI/2}),{key:"steel",cm:[4.8,4.8],hair:.05}):o,u=4.8,f=F=>{let N=F.attributes.uv,k=F.type,X=k==="ExtrudeGeometry"?[1,1]:k==="BoxGeometry"?[1.2,1.2]:k==="CylinderGeometry"?[.6,.5]:[Ys,Rr];if(!F.userData.cm){F.userData.cm=!0;for(let G=0;G<N.count;G++)N.setXY(G,N.getX(G)*X[0]/u,N.getY(G)*X[1]/u)}return F},h=(F,N,k=i,X=0,G=0,Q=0)=>{(N===o||N===a||N===c)&&f(F);let Y=new ee(F,N);return Y.position.set(X,G,Q),k.add(Y),Y},d=h(n.arch?u1(!1):Xs([...[0,1,2,3,4,5,6].map(F=>{let N=Math.PI/2*(1-F/6),k=.1;return[k-Math.sin(N)*k,k*(1-Math.cos(N)),-Math.sin(N)]}),...[0,1,2,3].map(F=>{let N=Math.PI/2*(F/3),k=.022;return[Mn-k+Math.sin(N)*k,k*(1-Math.cos(N)),Math.sin(N)*.98]})],{capBottom:!0}),s);h(Xs([[1.5,0,0],[Mn,0,0]],{inset:.085,inside:!0}),a),h(Xs([[Mn,.02,1],[Mn,.085,1]]),c);let p=new Ae,x=new Ae;p.position.set(-Ni/2-.02,Mn+.01,0),x.position.copy(p.position).negate(),p.add(x),i.add(p);let m=[0,1,2,3,4,5,6,7,8].map(F=>{let N=Math.PI/2*(F/8),k=.17;return[cn-k+Math.sin(N)*k,k*(1-Math.cos(N)),Math.sin(N)]}),g=h(n.arch?u1(!0):Xs([...[3,2,1,0].map(F=>{let N=Math.PI/2*(F/3),k=.022;return[Mn+.02+k-Math.sin(N)*k,k*(1-Math.cos(N)),-Math.sin(N)*.98]}),...m],{capTop:!0}),s,x);h(Xs([[Mn+.02,0,0],[cn-.2,0,0],[cn-.08,.1,.8]],{inset:.09,inside:!0,capTop:!0,sag:n.arch?.15:0}),a,x),h(Xs([[Mn+.02,.09,-1],[Mn+.02,.02,-1]]),c,x);let y=n.shut?h(Xs([[Mn-.01,0,0],[Mn+.03,0,0]],{inset:.05}),new li({color:131586})):null;for(let F=0;F<5;F++){let N=h(new Wi([[0,-.094],[.068,-.094],[.084,-.078],[.084,.078],[.068,.094],[0,.094]].map(([k,X])=>new at(k,X)),28),o,F%2?p:i,F%2?0:-Ni/2-.02,F%2?0:Mn+.01,(F-2)*.2);N.rotation.x=Math.PI/2}h(Xs([[1.4,0,0],[Mn+.1,0,0],[Mn+.13,.04,.8]],{inset:.1,capTop:!0}),o);let v=Mn+.13,{wheel:_,cam:w}=l1(i,v,{steel:o,env:t});if(n.badge==="star")h(lT(.8,.27),Ye(new Xe({color:16762442,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.03,envMap:t,envMapIntensity:.8}),{key:"star",from:.8,to:1.5}),x,0,cn-1.18,Ki/2-.03);else if(n.badge==="crown"){let F=new an(2.72,2.72*n.crown.aspect),N=X=>Ye(new Xe({map:n.crown,alphaTest:.5,metalness:1,roughness:.3,side:Pe,...X}),{key:"crown"+(X.normalMap?1:0),from:.7,to:1.4}),k=N({color:5923954});for(let X=0;X<5;X++)h(F,X<4?k:N({normalMap:n.crownN,normalScale:new at(.6,.6),roughness:1,roughnessMap:n.crownO,clearcoat:1,clearcoatMap:n.crownO,envMap:t,envMapIntensity:.66}),x,0,cn-1.18,Ki/2+.012+X*.016)}if(n.high&&(h(f1(n.high,.12,Mn,1),s),h(f1(n.high,Mn+.02,cn-.2,-1),s,x)),n.pin){let[F,N,k,X]=n.pinAt,G=new Ae,Q=Y=>Ye(new Xe({metalness:1,roughness:.2,envMap:t,envMapIntensity:.62,...Y}),{key:"pin"+(Y.map?1:0),from:.86,to:1.6});G.position.set(F,cn-N,-Ki/2),G.rotation.y=Math.PI,i.add(G),h(new Os(k-.012,72),Q({map:n.pin,normalMap:n.pinN,roughness:1,roughnessMap:n.pinO}),G,0,0,X),h(new Wi([[k,-.01],[k,X-.014],[k-.004,X-.004],[k-.013,X]].map(([Y,O])=>new at(Y,O)),72),Q({color:15921646}),G).rotation.x=Math.PI/2}let M=new Map;e.traverse(F=>{F.material?.envMap&&M.set(F.material,F.material.envMapIntensity)});let E=0,R=0,b=0,S=()=>{if(y){let F=Math.min(1,E/.22);y.visible=E<.03,c.color.set(15133424).multiplyScalar(.02+.98*F*F)}p.rotation.z=E*2.2,w(Math.min(1,Math.max(0,E*1.6-.25)))};S();let I={hit:null,group:e,body:d,lidOut:g,wheel:_,parts:[d,g,_],get open(){return R>.5},get gap(){return E},drop(){e.removeFromParent(),e.traverse(F=>{F.geometry?.dispose();for(let N of["map","bumpMap"])F.material?.[N]?.isCanvasTexture&&F.material[N].dispose();F.material?.dispose()});for(let F of Object.values(n))F?.isTexture&&Co(F)},lit(F){for(let[N,k]of M)N.envMapIntensity=k*F;n.sheen.value=.62*F},set(F){R=F,b=F?6:-5},snap(F){R=E=F,b=0,S()},wick(F){return i.localToWorld(F.set(-.15,v+.95,0))},spark(F){return i.localToWorld(F.set(.8,v+.62,0))},step(F){let N=F/1e3;return Math.abs(R-E)+Math.abs(b)<.002?(E=R,!1):(b+=((R-E)*260-b*15)*N,E+=b*N,E<0&&(E=0,b<-.35&&I.hit?.(!1,-b),b*=-.22),E>1&&(E=1,b>.35&&I.hit?.(!0,b),b*=-.35),S(),!0)}};return I}function g1(){let n=new je({transparent:!0,depthWrite:!1,toneMapped:!1,blending:ds,blendSrc:ps,blendDst:Ii,uniforms:{uT:{value:0},uOn:{value:0},uLean:{value:0},uPull:{value:0}},vertexShader:"varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; uniform float uT, uOn, uLean, uPull;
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
 vec2 edge = smoothstep(vec2(1.7, 4.6), vec2(1.2, 3.8), vec2(abs(v.x), v.y)) * vec2(1., smoothstep(0., .2, v.y)); gl_FragColor = vec4(c * edge.x * edge.y, clamp(body * solid * edge.x, 0., 1.) * min(on, 1.)); }`}),t=new ee(new an(3.4,4.6).translate(0,2.3,0),n);return t.renderOrder=8,t.visible=!1,t}var $s=n=>n[Math.random()*n.length|0],qd="ABCDEFGHJKLMNPQRSTUVWXYZ",fu="0123456789",v1=()=>{let n=new Date;return n.setMonth(n.getMonth()+10,1),{code:Array.from({length:12},()=>$s("23456789"+qd)).join(""),lot:$s(qd)+$s("123456789")+$s(fu)+$s(qd)+$s(fu)+$s(fu)+$s(fu),best:n.getFullYear()+"."+String(n.getMonth()+1).padStart(2,"0")}},M1=n=>{let t;return()=>t||=n()},b1=async(n,t)=>{try{let e=new FontFace(n,await(await Fi(t)).arrayBuffer(),{weight:"100 900"});await e.load(),document.fonts.add(e)}catch{}},fT=M1(()=>Promise.all([["Gothic","gothic"],["Title","title"],["Num","num"],["Code","code"]].map(([n,t])=>b1(n,Hs("fonts/"+t+".woff2"))))),x1=new Map,dT=({id:n,titleFile:[t,e]})=>x1.get(n)||x1.set(n,b1(t,Ia(e,n))).get(n),pT=()=>new Promise(requestAnimationFrame),On=n=>n<.5?4*n**3:1-(-2*n+2)**3/2,Do=n=>1-(1-n)**3,ti=(n,t,e)=>Math.max(t,Math.min(e,n)),Oe=(n=0,t=0,e=0)=>new D(n,t,e),mT=Oe(0,-1,0),w1=Oe(0,1,0),Wa=(n,t,e=0)=>{t.normalize();let i=new gn().setFromUnitVectors(mT,t).multiply(new gn().setFromAxisAngle(w1,e));return{p:n.clone().addScaledVector(t,-ze/2),q:i}},hi=-Et/2,ui=Oe(-2.15,hi,-1.1),y1=Wa(Oe(-1.2,3.75,-.2),Oe(-.86,.34,-.36),1.5),Uo=Wa(Oe(-1.75,2.62,-1),Oe(-.57,.75,-.28),1.2),_1=Wa(Oe(1.55,1,-2.4),Oe(-.13,.3,-.95),1.2),gT=.24;function vT(){let n=document.createElement("canvas");n.width=384,n.height=280;let t=n.getContext("2d"),e=7,i=()=>(e=e*16807%2147483647)/2147483647;t.translate(192,140);for(let s=0;s<260;s++){let r=i(),o=(i()-.5)*1.1,a=16+i()*96*r;t.save(),t.translate((i()-.5)*46,(i()-.5)*96*(.4+r)),t.rotate(o),t.fillStyle=`rgba(${10+i()*16},${9+i()*12},${8+i()*10},${.03+.09*(1-r)})`,t.beginPath(),t.ellipse(0,0,5+i()*15,a*.42,0,0,7),t.fill(),t.restore()}return n}async function Xd(n){let{calm:t,host:e,bar:i,title:s,count:r,lighterB:o,setB:a,packB:l}=n,c=()=>performance.now()/1e3;Zg(o1);let u=Kg(),f=n.load()||{},h=f.packs||(f.cfg?{queen:{cfg:f.cfg,stage:f.stage,gone:f.gone}}:{}),d=ys[Hc(f)];od(d.id);let p=()=>h[d.id]||{},x={},m=()=>{for(let T in x)delete x[T];Object.assign(x,d.LOOK,v1(),p().cfg,d.FIXED),Ca.some(T=>T[0]===x.film)||(x.film=d.LOOK.film)};m();let g=()=>["base","warnF","warnB","nf","nb"].every(T=>x[T]===d.LOOK[T]),y=()=>x.tip===d.LOOK.tip&&x.ring===d.LOOK.ring&&x.base===d.LOOK.base,v=new Zl({antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),_=v.domElement,w=Xm(v),M=Wm(v,w),E=Ym(v,w),R=new mo,b=new Gn(26,1,4,140),S=async T=>URL.createObjectURL(await Fi(Ro(T))),I=()=>Promise.all([fT(),d.titleFile&&dT(d)]),F=null,N=()=>F||=Promise.all([Km(d,S),I()]).then(([T])=>T),[k,X,G,Q,Y]=await Promise.all([Dc(v,w,M),$m(v,R,w,E.stone),M.slopes("film-d"),g()?Promise.all([_n("sheet-c",{aniso:8}),M.planes("sheet-f")]):N().then(()=>null),d.strip?Nd(d.strip):null,u]);e.append(_);let O=X.world,j=new Ae,it=new Ae,yt=new Ae,re=new Ae,K=Uc.y-hi;R.environment=k.texture,X.dress(d.set),R.add(re),O.add(j),j.add(it),it.add(yt),it.position.y=-Et/2,X.U.uKey.value.y=K;let rt=new yo(16774116,0,0,2),gt=new yo(16751170,0,0,1.6),z=new yo(16734752,0,2.6,1.8);rt.position.copy(Uc),O.add(rt,gt,z);let W=(T,U,B=it)=>{let Z=new ee(T,U);return B.add(Z),Z},dt=(T,U={})=>new ke({color:T,roughness:.82,vertexColors:!0,...U}),ft=Bm(),Nt=ft.userData.u,st=dt(16777215),mt=new ke({color:2763306,roughness:.9}),L=dt(16777215),Lt=.035,ht=-6e-4,Dt=T=>(U,B)=>ti(1-(Et-B-T)*.16,.28,1),_t=T=>Ea(T.z)-ht,Qt=T=>Ea(T.z)+ht,Vt=W(jf({y0:()=>0,y1:_t}),ft);W(xs({inset:Lt,y0:()=>Lt,y1:_t,inside:!0,shade:Dt(.8)}),st,yt),W(xc({a:0,b:Lt,y:_t}),mt);let P=new Ae,A=new Ae;P.position.set(0,Ea(-Xt/2),-Xt/2),A.position.copy(P.position).negate(),P.add(A),it.add(P);let $=new Ae;A.add($);let lt=W(jf({y0:Qt,y1:()=>Et,top:!0}),ft,A);W(xs({inset:Lt,y0:Qt,y1:()=>Et-Lt,inside:!0,capTop:!0,shade:(T,U)=>1-.12*(U-Ea(T.z))}),st,$),W(xc({a:0,b:Lt,y:Qt,up:!1}),mt,A);let vt={fine:!0,skip:wm};W(xs({inset:.045,y0:()=>3,y1:yc,...vt}),L,yt),W(xs({inset:.075,y0:()=>3,y1:yc,inside:!0,shade:Dt(.4),...vt}),st,yt),W(xc({a:.045,b:.075,y:yc,...vt}),mt,yt);let ct=T=>{T.fragmentShader=T.fragmentShader.replace("#include <normal_fragment_maps>",Jt.normal_fragment_maps.replace("mapN.xy *= normalScale;",`mapN.xy *= normalScale; { vec2 q = vNormalMapUv * vec2(${vs.toFixed(2)}, ${zs.toFixed(2)}) / .085; vec2 a = vec2(q.x + q.y, q.x - q.y) * 3.14159, g = cos(a) * pow(abs(sin(a)), vec2(5.)) * sign(sin(a)); float far = clamp(1.3 - length(fwidth(a)) * .45, 0., 1.); mapN.xy += vec2(g.x + g.y, g.x - g.y) * .34 * far; }`))},kt=new ke({color:16185595,metalness:1,roughness:1,normalScale:new at(1.25,1.25),envMapIntensity:2,side:Pe,vertexColors:!0}),Tt=kt.clone();Tt.transparent=Tt.forceSinglePass=!0,kt.onBeforeCompile=Tt.onBeforeCompile=ct,W(xs({inset:.085,y0:()=>.05,y1:Qf,fine:!0,shade:Dt(.5)}),kt,yt);let Ot=W(xs({inset:.085,y0:Qf,y1:()=>Et-.3,fine:!0,capTop:!0}),Tt,yt),xe=km(G),Mt=Et-2.03,Wt=(T,U)=>W(xs({inset:-.014,fine:!0,rows:U,...T}),xe()),Kt=Wt({y0:()=>Mt-.05,y1:()=>Et+.014,capTop:!0},12),te=Wt({y0:()=>-.014,y1:()=>Mt-.05,capBottom:!0},26),Gt=new ke({color:15330802,metalness:.7,roughness:.18,transparent:!0,opacity:.88,side:Pe,forceSinglePass:!0}),_e=_c(Mt,.13,-.02),fe=new an(2.4,.13,24,1),Re=W(_e,Gt),H=W(fe,Gt);H.visible=!1;let Rt=null;Kt.renderOrder=te.renderOrder=3,Re.renderOrder=H.renderOrder=4;let J=Od(new ke({roughness:1,metalness:1,bumpScale:1.4})),ut=new ke({roughness:.92,normalScale:new at(.8,.8)}),Pt=new ke({roughness:.72,vertexColors:!0}),Ut=Um(We,ze/2),ce=Om(We,-ze/2),$e=Ec(new jn(We,We,ze,40,1,!0),Ut,ce),bn=Ec(new jn(We,We,ze,48,90,!0),Ut,ce),Ce=Xc(Od(new ke({roughness:1,metalness:1,bumpScale:1.4}))),tn=[],yi=new jn(We,We,5,40,1,!0).translate(0,(ze-5)/2,0);{let T=yi.attributes.uv;for(let U=0;U<T.count;U++)T.setY(U,1-(1-T.getY(U))*(5/ze))}let Zs=Ec(yi,Ut),Cr=[J,ut,Pt];[7,6,7].forEach((T,U)=>{for(let B=0;B<T;B++){let Z=W(Zs,Cr,yt);Z.home=Oe((B-(T-1)/2)*We*2.006,.06+ze/2,(1-U)*.652),Z.position.copy(Z.home),Z.row=U,Z.col=B,tn.push(Z)}});let Oi=()=>{for(let T of tn)T.rotation.set(0,d.faceOut?(d.faceOut===!0?-Math.PI/2:d.faceOut)+Math.sin(T.row*5.1+T.col*2.3)*.14:T.row*1.7+T.col*2.1,0),T.homeQ=T.quaternion.clone()};Oi(),Vt.renderOrder=lt.renderOrder=-1;let Pr=async()=>{let T=d.strip&&x.tape==="theme";if(!T==!Rt)return;let U=Rt;Rt=T?Y||await Nd(d.strip):null,Y=null,Object.assign(Re,{geometry:Rt?.geo||_e,material:Rt?.m||Gt}),Object.assign(H,{geometry:Rt?.pull||fe,material:Rt?.m||Gt}),U?.drop()},ue=null,_i=g1(),oe=Og(J,ut,Ut,ce),Ir=new Zc(O),Mi=new $c(O),Ze=new Oc(O,E.cloud);O.add(_i,oe.group);let de=new Ae;de.visible=!1,de.position.copy(ui),O.add(de);let gu=new ke({vertexColors:!0,roughness:1,side:Pe}),vu=Ug(),Ji=Array.from({length:13},(T,U)=>{let B=new ee(vu,gu);return B.v=Oe(),B.big=U<6,B.visible=!1,O.add(B),B}),C=(T,U)=>{Co(T[U]),T[U]=null};async function V(){if(rd.value=d.glare||1,sd.value=d.gild||0,g()){if(!Nt.uPlate.value||ft.custom){let[U,B]=Q||await Promise.all([_n("sheet-c",{aniso:8}),M.planes("sheet-f")]);Q=null,C(ft,"map"),Co(Nt.uPlate.value),ft.map=U,Nt.uPlate.value=B,ft.custom=!1,v.initTexture(U)}let T=d.id;Promise.all([I(),F||hd(S),F||Zm(d,S)]).then(([,,U])=>{if(ft.custom||d.id!==T)return;let B=new Aa(160,"bottom");B.draw(x,d,U);let Z=yn(B.color);v.copyTextureToTexture(Z,ft.map,null,new at(Di.bottom.x*160,Di.bottom.y*160)),Z.dispose(),B.close(),He()})}else{let T=await N(),U=new Aa(160);U.draw(x,d,T);let B=yn(U.color),Z=M.merge(U.foil,U.relief);v.initTexture(B),U.close(),Q=null,C(ft,"map"),Co(Nt.uPlate.value),ft.map=B,Nt.uPlate.value=Z,ft.custom=!0}ft.needsUpdate=!0,Nt.uFilm.value=Ca.findIndex(T=>T[0]===x.film),Nt.uAmt.value=x.amt*1.5,He()}let tt=(T,U,B)=>(T.repeat.set(vs/(2*(At+Xt)),-zs/(B-U)),T.offset.set(0,(zs-U)/(B-U)),T);async function et(){if(y()){if(!J.map||J.custom){let[B,Z]=await Promise.all([_n("cig-c"),M.mask("cig-f")]);C(J,"map"),C(J,"metalnessMap"),J.map=B,J.metalnessMap=Z,J.custom=!1}}else{let B=await N(),Z=Im(x,d,B);C(J,"map"),C(J,"metalnessMap"),J.map=yn(Z.color),J.metalnessMap=M.cigmask(Z.foil),J.custom=!0}if(J.roughnessMap=J.bumpMap=J.metalnessMap,J.needsUpdate=!0,C(Pt,"map"),Pt.map=yn(Nm(id(x,d)),{up:!1}),Pt.map.magFilter=Pt.map.minFilter=Jn,Pt.needsUpdate=!0,oe.dress(Pt),Fd(oe.rodM,!!d.capsule),Fd(Ce,!!d.capsule),d.capsule){let{u:B,y:Z,w:pt,h:ot,at:xt}=d.capsule;for(let $t of["map","metalnessMap","roughnessMap","bumpMap"])Ce[$t]=J[$t];if(Ce.needsUpdate=!0,ln.tP.value||(ln.tP.value=await _n("bead",{srgb:!1})),ln.uBox.value.set(B,Z/2285,pt/640,ot/2285),ln.uAt.value.set(ze/2-xt,Math.sin(B*2*Math.PI),Math.cos(B*2*Math.PI)),!Ze.shades){let $t=await kg();Ze.shades||=new Qc(O,$t),Ze.shades.warm(X,b)}}let T=x.liner==="gold",U=(B,Z,pt,ot,xt=!0)=>{let $t=yn(Cm(d.motif,Z,pt,ot),{srgb:xt,up:!1});return $t.repeat.set(B*1.4,B),$t};C(kt,"map"),C(L,"map"),C(L,"metalnessMap"),kt.map=Tt.map=U(9,T?"#f0c878":"#f3f6fa",T?"#c99a45":d.liner||"#b4bfcd",.5),L.map=d.neck?tt(x.base===d.LOOK.base?await _n("neck",{aniso:8}):yn(d.collar(x,await N())),...d.neck):U(11,x.base,d.frame,.9),L.metalnessMap=L.roughnessMap=U(11,"#00c800",d.neck?"#00c800":"#0038ff",1,!1),kt.needsUpdate=Tt.needsUpdate=L.needsUpdate=!0,await Pr(),Rt||Gt.color.set({gold:15781240,silver:15330802,red:13115436}[x.tape]),He()}let q=null,bt=M1(async()=>{let[[T,U],[B]]=await Promise.all([M.relief("foil-d"),M.relief("board-d"),zt()]);B.repeat.set(vs/3.41,zs/3.41);for(let pt of[kt,Tt])Object.assign(pt,{normalMap:T,roughnessMap:U});Object.assign(st,{roughness:1,metalness:1,normalMap:B,normalScale:new at(.5,.5)}),Object.assign(L,{roughness:1,metalness:1,normalMap:B,normalScale:new at(.3,.3)});for(let pt of[st,L,kt,Tt,ut,Pt])pt.needsUpdate=!0;v.setRenderTarget(X.full);let Z=v.compileAsync(R,b);v.setRenderTarget(null),await Z,$a=!0,Ve(),He()});async function zt(){let[T,U,B,Z,pt]=await Promise.all([Dc(v,w,M,"env-m"),p1(M,d),_n("inside-c"),M.mask("inside-f"),Rg(M,d),et(),hd(S)]);ue?.drop(),q?.dispose(),q=T,kt.envMap=Tt.envMap=T.texture,kt.envMapIntensity=Tt.envMapIntensity=d.bright?.[0]||.75;for(let xt of[J,oe.rod.material])xt.envMap=d.bright?T.texture:null,xt.needsUpdate=!0;Jc.value=d.bright?.[2]??1,C(st,"map"),C(st,"metalnessMap"),st.map=B,st.metalnessMap=st.roughnessMap=Z;{let xt=Fm(d.hollow&&Lm);C(ut,"map"),C(ut,"normalMap"),ut.map=yn(xt.color,{up:!1}),ut.normalMap=yn(xt.normal,{srgb:!1,up:!1})}for(let xt of[st,kt,Tt,ut])xt.needsUpdate=!0;ue=m1(U,T.texture),ue.hit=(xt,$t)=>{if(xt)return Be.zipStop($t);nt.flameGo&&(mp(),nt.flame=0,Be.snuff(),Ve()),Be.zipShut($t)},ue.group.visible=!1,O.add(ue.group),de.traverse(xt=>{xt.geometry?.dispose(),xt.material?.map?.dispose(),xt.material?.dispose()});let ot=Cg(d,T.texture,pt);de.clear(),de.add(ot),de.userData={...ot.userData},Ze.u.uTint.value.fromArray(d.set.smoke||[1,1,1]);for(let xt of[U.map,U.crown,B,J.map])xt&&(await pT(),v.initTexture(xt))}async function Zt(T){if(T===d.id)return ge===3&&!Bt&&!Se?ja():void 0;if(!ys[T])return;await bt(),Bt=!0,Ve(),ni(),Se&&(yt.attach(Se),Se=null),d=ys[T],od(T),F=null,m(),ft.custom=J.custom=!0;let[U,B]=await Promise.all([Dc(v,w,M),_n("cave",{mips:!1}),V(),zt()]);k.dispose(),k=U,R.environment=U.texture,X.dress(d.set,B),Oi();for(let xt of tn)yt.attach(xt),xt.position.copy(xt.home),xt.quaternion.copy(xt.homeQ),xt.scale.set(1,1,1),xt.geometry=Zs;let Z=p(),pt=Z.stage||0;tn.forEach((xt,$t)=>{xt.gone=pt===3&&$t<(Z.gone||0),xt.visible=!xt.gone}),Ja(pt),ji(0),Me=0,Object.assign(Yt,{yaw:0,pitch:0}),Object.assign(wt,{yaw:-.42,pitch:pt>=2?.42:.13,zoom:1}),Object.assign(St,wt),P.rotation.x=-we*2.15,mt.color.setScalar(.03+.93*we),yt.visible=$.visible=we>0,Object.assign(It,Mu()),v.setRenderTarget(X.full);let ot=v.compileAsync(R,b);v.setRenderTarget(null),await ot,Bt=!1,ni(),Ve(),He()}let St={yaw:-.42,pitch:.13,zoom:1},wt={...St},Yt={yaw:0,pitch:0},It={h:0,w:0,x:0,y:0},me={t:0,b:0},ie="pack",ge=p().stage||0,we=0,ne=0,Ht=0,Se=null,Bt=!1,hn=!1,ei=0,wn=0,fn=!1,Me=0,Xn=0,fi=0,dn=0,zn={w:1,h:1},Cn=Math.min(2,devicePixelRatio||1),zi=Cn,Fo=16.7,xu=0,Ya=0,jd=!1,yu=!1,Ks=0,Qd=0,tp=0,Lr=0,$a=!1,Za=new Set,nt={lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,puff:0,last:0,inS:null,outS:null,flameS:null,flame:0,flameGo:0,shown:!1,mouth:0,spit:0,off:Oe(),offGo:Oe(),tilt:0,spin:{x:0,y:0}},_u={yaw:0,pitch:0},He=()=>{!ei&&!fn&&(clearTimeout(Qd),wn=0,ei=requestAnimationFrame(ip))},be=(T,U,B,Z=0)=>new Promise(pt=>{Za.add({t:-Z,ms:t?Math.min(T,120):T,fn:U,done:()=>{B?.(),pt()}}),He()}),Dr=T=>be(T,()=>{}),Mu=()=>{let T=Math.cos(St.pitch);return ie==="smoke"?nt.lit||nt.shown?{h:17.2,w:9.4,x:0,y:2.5}:{h:13.4,w:8.6,x:.3,y:2}:ie==="lighter"?ue.open?{h:11.2,w:9,x:-.7,y:(hi+cn/2)*T+1.1}:{h:8.6,w:6.4,x:0,y:(hi+cn/2)*T}:Se?{h:11.4,w:6.7,x:0,y:.35}:{h:Et*(1.24+we*.2),w:7.2,x:-we*Math.sin(St.yaw),y:we*.55+dn*.5}},bu=new gn,P1=Oe(1,0,0),No=Oe(),ep=()=>-ze/2+oe.S.burnt-oe.S.ash,Ur=T=>{let{reach:U=0,rim:B=0}=de.visible?de.userData:{},Z=ep()-.2,pt=ze/2,ot=0;for(let xt=0;xt<=28;xt++){No.set(0,Z+(pt-Z)*xt/28,0).applyQuaternion(T.quaternion).add(T.position);let $t=Math.hypot(No.x-de.position.x,No.z-de.position.z),Ct=ti((U+We+1.5-$t)/1.5,0,1);ot=Math.max(ot,hi+.06+We+(B?(B+.06)*Ct*Ct*(3-2*Ct):0)-No.y)}T.position.y+=ot},TT=T=>{let U=9,B=ep();for(let Z=0;Z<12;Z++){let pt=Z*Math.PI/6;for(let[ot,xt]of[[We,0],[We*.6,-.16],[0,-.2]])U=Math.min(U,No.set(Math.cos(pt)*ot,B+xt,Math.sin(pt)*ot).applyQuaternion(T.quaternion).y)}T.position.y=de.position.y+de.userData.floor-U},np=(T,U)=>{Se.quaternion.premultiply(bu.setFromAxisAngle(w1,T)).premultiply(bu.setFromAxisAngle(P1,U))};function ip(T){if(ei=0,fn)return;let U=Math.min(40,wn?T-wn:16),B=U/1e3;wn=T;let Z=!1;for(let Ct of[...Za])Ct.t+=U,Ct.t>=0&&Ct.fn(Math.min(1,Ct.t/Ct.ms)),Ct.t>=Ct.ms&&(Za.delete(Ct),Ct.done()),Z=!0;if(ki&&(Y1(T),Z=!0),Se&&!Bt){let Ct=nt.spin;if(!hn&&Math.abs(Ct.x)+Math.abs(Ct.y)>2e-5){np(Ct.x*U,Ct.y*U);let se=.9955**U;Ct.x*=se,Ct.y*=se,Z=!0}}else if(!hn&&ie!=="smoke"){wt.yaw+=Yt.yaw*U,wt.pitch+=Yt.pitch*U;let Ct=.994**U;Yt.yaw*=Ct,Yt.pitch*=Ct}wt.pitch=ti(wt.pitch,-1.25,1.42);let pt=1-Math.exp(-U/(hn?28:95));for(let Ct in St){let se=wt[Ct]-St[Ct];Math.abs(se)>4e-4?(St[Ct]+=se*pt,Z=!0):St[Ct]=wt[Ct]}{let Ct=(Math.abs(St.yaw-_u.yaw)+Math.abs(St.pitch-_u.pitch))*16.7/Math.max(U,4);Object.assign(_u,{yaw:St.yaw,pitch:St.pitch}),Ks=Ct>Ks?Ks+(Ct-Ks)*.7:Ks+(Ct-Ks)*(1-Math.exp(-U/150)),Ui.value=1/(1+(Ks/.022)**2),Ui.value<.995?Z=!0:Ui.value=1}if(Math.abs(ne-we)+Math.abs(Ht)>.006){Z=!0;for(let Ct=Math.ceil(U/9),se=B/Ct;Ct--;){let jt=we;Ht+=(ne?(1-we)*190-Ht*17:-we*130-Ht*9)*se,we+=Ht*se,ne&&jt<1&&we>=1&&Ht>.8&&Be.lidStop(Ht),we<0&&(we=0,Ht<-.8&&Be.lidShut(-Ht),Ht*=-.16)}}else we=ne,Ht=0;P.rotation.x=-we*2.15,mt.color.setScalar(.03+.93*Math.min(1,we*6)),yt.visible=$.visible=we>.002||ne>.5;{let Ct=Se?1:0;Math.abs(Ct-Lr)>.002?(Lr+=(Ct-Lr)*(1-Math.exp(-U/240)),Z=!0):Lr=Ct}let ot=Mu(),xt=It.h?1-Math.exp(-U/260):1;ki&&ne&&(It.x=ot.x);for(let Ct in It){let se=ot[Ct]-It[Ct];Math.abs(se)>.002?(It[Ct]+=se*xt,Z=!0):It[Ct]=ot[Ct]}Math.abs(Xn-Me)>.002?(Me+=(Xn-Me)*(1-Math.exp(-U/320)),Z=!0):Me=Xn,ue?.group.visible&&ue.step(U)&&(Z=!0),L1(U,B)&&(Z=!0);let $t=Z||hn;tp++,js(!$t||tp%(ie==="smoke"&&!Bt?3:2)===0),$t&&(ei=requestAnimationFrame(ip)),n.beat?.(T),Fo+=(U-Fo)*.1,++xu>28&&(Ya?(Fo>Ya*.93&&(jd=!0,zi=Cn,X.scale(1)),Ya=0,xu=0):!jd&&Fo>20&&zi>Cn*.75&&(Ya=Fo,zi=Math.max(Cn*.74,zi*.86),xu=0,X.scale(zi/Cn))),!ei&&zi<Cn?Qd=setTimeout(()=>{ei||fn||(X.scale(1),js(),yu=!0)},160):ei&&yu&&(yu=!1,X.scale(zi/Cn))}let rn=Oe(),Oo=Oe(),I1=new gn,Js=T=>O.worldToLocal(T);function js(T=!0){R.environmentIntensity=.92-Me*.52,ue&&ue.lit(1-Me*.3),d.bright&&(J.envMapIntensity=oe.rod.material.envMapIntensity=d.bright[1]*(1-Me*.3)),rt.intensity=232*(1-Me*.72)*(d.set.lamp?.[1]||1),rt.color.setHex(d.set.lamp?.[0]||16774116),X.U.uDim.value=1-Me*.62,X.back.material.uniforms.uDim.value=1-Me*.5,j.visible=fi<.995,j.position.set(-15*fi-1.2*Lr,dn,-2*fi-9*Lr),j.rotation.y=St.yaw,ie==="lighter"&&ue.group.rotation.set(0,St.yaw,0);let U=X.U.uFoot.value,B=X.U.uTurn.value,Z=(se,jt,he,di,en,Pn,Ei,un,Yn)=>{U[se].set(he,di,jt?en:0,Pn),B[se].set(Math.cos(Ei),Math.sin(Ei),un,Yn)},pt=ue?.group;Z(0,j.visible,j.position.x,j.position.z,At/2,Xt/2,St.yaw,.09,dn),pt&&Z(1,pt.visible,pt.position.x,pt.position.z,Ni/2,Ki/2,pt.rotation.y,.24,Math.max(0,pt.position.y-cn/2-hi)),Z(2,de.visible,de.position.x,de.position.z,de.userData.r,de.userData.r,0,de.userData.r,Math.max(0,de.position.y-hi)),X.U.uTall.value.set(Et,ue?.open?3.6:cn,de.userData.tall||1.1);let ot=Math.max(80,zn.h-me.t-me.b),xt=Math.max(It.h*zn.h/ot,It.w*zn.h/zn.w)/(ie==="smoke"?1:St.zoom),$t=xt/(2*Math.tan(b.fov*Math.PI/360)),Ct=(me.t-me.b)/2*xt/zn.h;nt.cm=xt/zn.h,b.position.set(It.x,It.y+Ct,$t+1),b.lookAt(It.x,It.y+Ct,0),b.updateMatrixWorld(),_i.visible&&_i.quaternion.copy(I1.setFromRotationMatrix(O.matrixWorld).invert()).multiply(b.quaternion),Ze.shades?.on&&Ze.shades.behind(oe,b,O,X.res.h),X.last.uniforms.uT.value=c(),Ze.u.uGlow.value=nt.lit?oe.S.heat:nt.flame*.5,X.U.uFire.value.set(gt.position.x,gt.position.y-hi,gt.position.z,nt.flame*5),X.U.uEmber.value.set(z.position.x,z.position.y-hi,z.position.z,nt.lit?oe.S.heat*.5:0),X.render(b,St.pitch,hi,{mirror:T,hide:[re,...Ze.shades?[Ze.shades.ink]:[],Ze.line,Ze.cloud,Mi.o,Ir.o,...oe.fluff],fog:Ze.cloud,ink:Ze.shades})}let sp=0,rp=()=>sp||Math.max(0,e.getBoundingClientRect().bottom-i.getBoundingClientRect().top)+6,op=T=>{sp=T;let U=me.b,B=rp();be(t?1:460,Z=>{me.b=U+(B-U)*On(Z)})},ap=()=>{let T=e.clientWidth,U=e.clientHeight;if(!T||!U||fn)return;zn={w:T,h:U};let B=e.getBoundingClientRect();me.t=Math.max(0,n.top.getBoundingClientRect().bottom-B.top),me.b=rp();let Z=X.size(T,U,Cn);b.aspect=T/U,b.updateProjectionMatrix(),Z&&_.classList.contains("on")&&js(),He()},lp=new ResizeObserver(ap);lp.observe(e),lp.observe(i);let Bn=()=>Math.random()-.5,Ka=(T,U,B=.5,Z=.22)=>{for(let pt=0;pt<U;pt++)Ze.puff(T.x+Bn()*.2,T.y+Bn()*.1,T.z+Bn()*.2,Bn()*.8,1.1+Math.random()*.9,0,B*(.7+Math.random()*.6),B*3.2,1.6+Math.random()*1.1,Z)},wu=(T,U,B,Z)=>{(!nt[T]||nt[T].dead)&&(nt[T]?.stop(),nt[T]=Vd(U)),nt[T].set(B,Z)},zo=(...T)=>{for(let U of T)nt[U]?.stop(),nt[U]=null};function L1(T,U){let B=!1,Z=c();if(nt.flameGo&&wu("flameS","flame",nt.flame),nt.flame+=(nt.flameGo-nt.flame)*(1-Math.exp(-T/(nt.flameGo?90:45))),nt.flameGo||nt.flame>.01){B=!0,_i.visible=!0,Js(ue.wick(rn)),_i.position.copy(rn),_i.position.y-=.42;let ot=_i.material.uniforms;ot.uT.value=Z,ot.uOn.value=nt.flame*(ue.open?1:ti((ue.gap-.1)/.3,0,1)),gt.position.set(rn.x,rn.y+1.5,rn.z+.12),gt.intensity=nt.flame*(15+2.6*Math.sin(Z*13)+1.9*Math.sin(Z*29))}else _i.visible=!1,gt.intensity=0;Ir.step(T)&&(B=!0),Mi.step(T)&&(B=!0);let pt=oe.S;if(oe.group.visible){let ot=nt.lit&&nt.hold&&nt.breath<1&&!nt.out&&!nt.wait;if(nt.lit){B=!0,pt.heat+=((ot?1.15:.2+.05*Math.sin(Z*1.7))-pt.heat)*(1-Math.exp(-T/(ot?330:700)));let xt=(.0075+.115*Math.max(0,pt.heat-.25))*U;pt.burnt+=xt,pt.ash+=xt*.96,pt.ash>2.5&&cp(!1),ot?(nt.breath+=U/3.6,wu("inS","in",.45+.55*nt.breath,.25+.75*nt.breath)):nt.inS&&zo("inS"),!ot&&nt.breath>.04&&!nt.out&&!nt.wait&&(nt.wait=.45),pt.burnt>=Kc&&!Bt&&Ho(!0)}if(nt.d+=((ot?1:0)-nt.d)*(1-Math.exp(-T/(ot?380:520))),nt.lit&&!Bt){let xt=oe.group;xt.position.lerpVectors(Uo.p,_1.p,nt.d),xt.position.y+=Math.sin(Z*.9)*.05,xt.position.x+=Math.sin(Z*.53)*.04,xt.quaternion.slerpQuaternions(Uo.q,_1.q,nt.d);let $t=1-Math.exp(-T/(hn?70:380)),Ct=nt.off.x;nt.off.lerp(nt.offGo,$t),xt.position.add(nt.off),nt.tilt+=(ti((nt.off.x-Ct)/Math.max(U,.004)*-.028,-.5,.5)-nt.tilt)*(1-Math.exp(-T/140)),xt.quaternion.premultiply(bu.setFromAxisAngle(Z1,nt.tilt)),Ur(xt)}if(oe.update(Z),oe.group.updateMatrixWorld(!0),Js(oe.coal(Oo)),z.position.set(Oo.x,Oo.y+.2,Oo.z+.6),z.intensity=nt.lit||pt.crush?pt.heat*3.4:0,de.userData.dust){let xt=de.userData.dust,$t=nt.dust||0;xt.opacity+=($t-xt.opacity)*Math.min(1,U*4)}nt.shown&&(Js(oe.end(rn)),rn.lerp(Oo,.55),Ze.trail(Z,rn,nt.lit?(1-nt.d*.7)*(.86+.14*Math.sin(Z*2.3)):nt.last))}else z.intensity=0;if(nt.wait&&(B=!0,nt.wait-=U,nt.wait<=0&&(nt.wait=0,nt.out=nt.len=.7+nt.breath*2.1,nt.load=nt.breath,nt.mouth=Math.random()-.5,oe.S.popped&&Ze.shades?.call(Math.min(1,nt.load),{x:.55+nt.mouth*.5,y:-3.5,z:5.5}))),nt.out){B=!0,nt.out=Math.max(0,nt.out-U);let ot=nt.out/nt.len,xt=.25+.75*Math.sin(Math.min(1,ot*1.15)*Math.PI)**.6;for(wu("outS","out",xt*(.45+.55*nt.load),xt),nt.spit+=U*(6+5*nt.load);nt.spit>1;)nt.spit--,Ze.puff(.55+nt.mouth*.5+Bn()*.25,-3.1+Bn()*.2,5.4+Bn()*.5,(-.5+nt.mouth*1.6+Bn()*3.2)*xt,(5.2+Math.random()*3.4)*xt,(-5-Math.random()*3)*xt,1.5,5.6+Math.random()*3.6,4+Math.random()*2.2,(.24+.24*nt.load)*xt*(d.light||1));nt.out||(nt.breath=0,zo("outS"))}Ze.step(T,Z)&&(B=!0);for(let ot of Ji)if(ot.visible&&!ot.down){B=!0,ot.v.y-=26*U,ot.position.addScaledVector(ot.v,U),ot.rotation.x+=U*5,ot.rotation.z+=U*3;let xt=de.userData.at?.(ot.position.x-ui.x,ot.position.z-ui.z)??de.userData.floor;ot.position.y<hi+xt+ot.scale.x*.5&&ot.v.y<0&&(ot.down=!0,nt.fell&&(nt.fell=!1,Be.ash()),ot.v.set(0,0,0),ot.position.y=hi+xt+ot.scale.x*.5,ot.rotation.x-=U*5,ot.rotation.z-=U*3)}return B}function D1(T,U){nt.fell=!1,nt.dust=Math.min(1,(nt.dust||0)+.3+U*.2);for(let B of Ji){let Z=Math.random()*6.283,pt=.22+Math.random()*.75,ot=.15+Math.random()*.06;B.visible=!0,B.down=!1,B.rotation.set(Bn()*6,Bn()*6,Bn()*6),B.scale.setScalar((B.big?ti(.07+U*.07,.07,.19):.034+Math.min(U,1)*.02)*(.6+Math.random()*.6)),B.position.set(T.x+Math.cos(Z)*.16,T.y+.06,T.z+Math.sin(Z)*.16),B.v.set(Math.cos(Z)*pt/ot,13*ot,Math.sin(Z)*pt/ot)}}function cp(T){let U=oe.S,B=U.ash;if(!(B<.06)){nt.fell=!T,nt.dust=Math.min(1,(nt.dust||0)+.28+B*.2),Js(oe.end(rn));for(let[Z,pt]of Ji.entries()){pt.visible=!0,pt.down=!1,pt.rotation.set(Bn()*6,Bn()*6,Bn()*6),pt.scale.setScalar((pt.big?ti(.08+B*.08,.08,.24):.034+Math.min(B,1)*.02)*(.65+Math.random()*.6)),Js(oe.coal(pt.position)).lerp(rn,Z/Ji.length);let ot=Math.sqrt(2*Math.max(1,pt.position.y-hi)/26);pt.v.set((ui.x+(Math.random()-.5)*1.6-pt.position.x)/ot,T?1.2:0,(ui.z+(Math.random()-.5)*1.4-pt.position.z)/ot)}U.ash=.04}}let ni=()=>{h[d.id]={cfg:Object.fromEntries([...Object.keys(d.LOOK),"code","lot","best"].map(T=>[T,x[T]])),stage:ge,gone:tn.filter(T=>T.gone).length},n.save({theme:d.id,packs:h})};function Ja(T){ge=T,Kt.visible=te.visible=Re.visible=T<1,Ot.visible=T<3,ne=we=T>=2&&$a?1:0,Ht=0,Re.geometry.setDrawRange(0,1/0),dn=0;for(let U of[Kt,te,Ot])U.position.set(0,0,0),U.rotation.set(0,0,0),U.scale.set(1,1,1),U.material.uniforms?(U.material.uniforms.uCr.value=0,U.material.uniforms.uFade.value=1):U.material.opacity=1;Ve(),He()}async function U1(){Bt=!0,Ve(),Be.tape();let T=(Rt?.h||.13)/2,U=Rt?.y??Mt,B=wa(-.02,.09,!0),Z=Re.geometry.index.count,pt=H.geometry.attributes.position,ot=B[B.length-1].u,xt=B[0].u,$t=wt.yaw;H.visible=!0,await be(1150,jt=>{let he=On(jt),di=xt+(ot-xt)*he,en=B.findIndex(un=>un.u>=di);en<1&&(en=1);let Pn=B[en];wt.yaw=$t+Math.sin(jt*Math.PI)*.7,Re.geometry.setDrawRange(Math.floor(Z/6*he)*6,1/0);let Ei=.4+2*Math.min(1,jt*2);for(let un=0;un<=24;un++){let Yn=un/24*Ei,tr=Yn*.55,Le=Pn.x+Pn.nx*Yn*.9+Pn.nz*Math.sin(tr)*.45,pn=Pn.z+Pn.nz*Yn*.9-Pn.nx*Math.sin(tr)*.45,En=U+Math.sin(Yn*1.6+jt*9)*.09*Yn;for(let Ti of[0,1])pt.setXYZ(un+Ti*25,Le,En+(Ti?-T:T),pn)}pt.needsUpdate=!0,Rt?.dye(di,Ei),H.geometry.computeVertexNormals()}),H.visible=Re.visible=!1,Be.film();let Ct=Kt.material.uniforms,se=te.material.uniforms;await Promise.all([be(520,jt=>{dn=On(jt)*2.4}),be(1e3,jt=>{let he=Do(jt);Kt.position.set(he*1.4,he*3.6-jt*jt*1.2,he*1.5),Kt.rotation.z=-he*.5,Ct.uCr.value=Math.min(1,jt*1.5),Ct.uFade.value=1-ti((jt-.55)/.45,0,1)}),be(1150,jt=>{let he=jt*jt*(3-2*jt);te.position.set(he*.5,-Math.min(he*5,2.4),he*3.4),te.rotation.x=he*.5,te.scale.y=1-he*.45,se.uCr.value=Math.min(1,jt*1.25),se.uFade.value=1-ti((jt-.6)/.4,0,1)},null,320),be(1,()=>{},()=>Be.film(),320)]),Kt.visible=te.visible=!1,ge=1,be(420,jt=>{dn=2.4*(1-On(jt))},()=>{dn=0,Be.put()}),Bt=!1,Ve(),ni()}let up=T=>{ne=T?1:0,Ht=T?2.2:-2.2,T&&Be.lidLift()};async function hp(T){T&&!$a&&(Bt=!0,Ve(),await bt(),Bt=!1),up(T),T&&(ge=Math.max(2,ge),wt.pitch=ti(wt.pitch,.42,.7),wt.yaw=Math.round(wt.yaw/(2*Math.PI))*2*Math.PI-.42,Yt.yaw=Yt.pitch=0),Ve(),ni(),He()}async function F1(){Bt=!0,Ve(),Be.foil(),await be(640,T=>{let U=Do(T);Ot.rotation.set(U*1.25,0,-U*.25),Ot.position.set(U*.8,U*.9+Math.sin(U*2.2)*1.5,U*3.2),Ot.material.opacity=1-Math.max(0,T-.45)/.55}),Ot.visible=!1,ge=3,Bt=!1,Ve(),ni()}let Su={p:Oe(.1,.25,6),q:new gn().setFromEuler(new Wn(.12,Math.PI/2,-.56,"ZXY"))},N1=()=>it.getWorldQuaternion(new gn),O1=(T,U)=>{let B=T.home.clone();return B.y+=U,it.localToWorld(B)};async function Eu(T){Bt=!0,Ve(),T.geometry=d.capsule?bn:$e,d.capsule&&(T.material=[Ce,ut,Pt],ln.uC.value=T.popped?1:0,ln.uS.value=ln.uH.value=0),Be.slide(),await be(420,pt=>{T.position.y=T.home.y+On(pt)*8.5}),re.attach(T);let U=T.position.clone(),B=T.quaternion.clone(),Z=U.clone().lerp(Su.p,.5);Z.y+=1.4,Z.z+=1.5,await be(480,pt=>{let ot=On(pt),xt=1-ot;T.position.set(0,0,0).addScaledVector(U,xt*xt).addScaledVector(Z,2*xt*ot).addScaledVector(Su.p,ot*ot),T.quaternion.slerpQuaternions(B,Su.q,ot)}),Se=T,nt.spin.x=.0016,nt.spin.y=0,wt.zoom=1,T.gone=!0,ji(.4),Bt=!1,Ve(),ni(),d.capsule&&!T.popped&&be(2600,pt=>{ln.uH.value=Se===T&&!T.popped?.55*Math.max(0,-Math.cos(pt*Math.PI*4))**2*(1-pt*.3):0},()=>{ln.uH.value=0},350)}async function fp(){let T=Se;Se=null,Bt=!0,wt.zoom=1,ji(0),Ve(),await be(200,()=>{});let U=T.position.clone(),B=T.quaternion.clone();await be(460,Z=>{let pt=On(Z);T.position.lerpVectors(U,O1(T,8.5),pt),T.quaternion.slerpQuaternions(B,N1().multiply(T.homeQ),pt)}),yt.attach(T),T.quaternion.copy(T.homeQ),Be.slideIn(),await be(300,Z=>{T.position.copy(T.home),T.position.y+=(1-On(Z))*8.5}),T.position.copy(T.home),T.geometry=Zs,T.material=Cr,T.gone=!1,Bt=!1,Ve(),ni()}function ja(){Se=null;for(let T of tn)yt.attach(T),T.position.copy(T.home),T.quaternion.copy(T.homeQ),T.geometry=Zs,T.material=Cr,T.popped=!1,T.visible=!0,T.gone=!1;Object.assign(x,v1()),wt.pitch=.13,wt.yaw=-.42,wt.zoom=1,ji(0),V(),Ja(0),ni()}let z1=T=>{if(!d.capsule||Bt)return!1;let U=ie==="smoke"?oe.rod:Se;if(!U||(ie==="smoke"?oe.S:Se).popped)return!1;let B=Ru(T,[U]);if(!B)return!1;let Z=ze/2-U.worldToLocal(B.point.clone()).y;return Z>d.capsule.at-1.05&&Z<d.capsule.at+.95},Qs=0,B1=()=>{let T=++Qs;be(150,U=>{T===Qs&&(ln.uS.value=.62*Do(U))})},dp=()=>{let T=++Qs,U=ln.uS.value;be(220,B=>{T===Qs&&(ln.uS.value=U*(1-On(B)))})};function Tu(){let T=ie==="smoke"?oe.S:Se;if(!T||T.popped)return;T.popped=!0,ln.uH.value=0,Be.bead?.(),navigator.vibrate?.(14);let U=++Qs;be(560,B=>{U===Qs&&(ln.uS.value=B<.14?.62+.38*(B/.14):Math.exp(-(B-.14)*7)*Math.cos((B-.14)*26))},()=>{U===Qs&&(ln.uS.value=0)}),be(1500,B=>{ln.uC.value=1-(1-B)**2.2},()=>{ln.uC.value=1},70),He()}let ji=T=>{Xn=T};function k1(T=1){Be.flint();let U=ue.wheel.rotation.z;be(130,B=>{ue.wheel.rotation.z=U+B*1.9}),ue.group.updateMatrixWorld(!0),Ir.burst(Js(ue.spark(rn)),24,T),Ka(rn,1,.3,.16)}let pp=async()=>{k1(),await Dr(150),!(fn||!ue.open)&&(Be.whoomp(),nt.flameGo=1,He())},mp=()=>{nt.flameGo=0,zo("flameS")},Fr=T=>{ue.set(T?1:0),T&&Be.zipLift(),Ve(),He()},gp=(T,U,B,Z=0,pt=0)=>be(B,ot=>{let xt=Do(ot);ue.group.position.lerpVectors(T,U,xt),ue.group.rotation.set(.05,-.12,Z+(pt-Z)*xt)});async function vp(T){if(Bt)return;Bt=!0,Ve(),await bt(),T?(Se&&(Bt=!1,await fp(),Bt=!0),ie="lighter",ue.group.visible=!0,ue.snap(0),Be.zipGlide(),wt.yaw=St.yaw=-.42,wt.pitch=St.pitch=.12,wt.zoom=1,Yt.yaw=Yt.pitch=0,ji(.55)):(ue.open&&(Fr(!1),await Dr(260)),Be.packGlide(),wt.yaw=-.42,wt.pitch=.13,ji(0)),Ve();let U=fi;await be(620,B=>{let Z=On(B);fi=T?U+(1-U)*Z:1-Z,ue.group.position.set(T?13*(1-Z):13*Z,hi+cn/2,0)}),T||(ue.group.visible=!1,ie="pack",ne&&(wt.pitch=.42)),Bt=!1,Ve()}let xp=()=>d.dish==="pail"?"tin":d.emblem==="star"?"china":d.emblem==="shell"?"brass":"glass";async function H1(){Bt=!0,ie="smoke",Ve("light"),ji(.7);let T=Se;Se=null,T.visible=!1;let U=oe.group;U.visible=!0,T.updateWorldMatrix(!0,!1),O.matrixWorld.clone().invert().multiply(T.matrixWorld).decompose(U.position,U.quaternion,rn),wt.pitch=gT,Yt.yaw=Yt.pitch=0;for(let ot of Ji)ot.visible=!1;Object.assign(oe.S,{burnt:0,ash:0,lit:!1,heat:0,crush:0,bend:0,short:0,popped:!!T.popped}),ln.uS.value=ln.uH.value=0,nt.dust=nt.last=0,Object.assign(nt,{lit:!1,hold:!1,breath:0,out:0,wait:0,d:0,shown:!1,tilt:0}),nt.off.set(0,0,0),nt.offGo.set(0,0,0),wt.zoom=1,Ze.clear();let B=U.position.clone(),Z=U.quaternion.clone(),pt=Oe(-1.02,-.2,-1.5);if(be(620,ot=>{fi=On(ot)}),be(760,ot=>{let xt=On(ot);U.position.lerpVectors(B,y1.p,xt),U.quaternion.slerpQuaternions(Z,y1.q,xt)}),ue.group.visible=!0,ue.snap(0),ue.group.position.set(9,-1.5,0),await gp(Oe(9,-1.5,0),pt,820,-.35,0),!fn&&(Fr(!0),await Dr(430),!fn))return V1()}async function V1(){if(Bt=!0,Ve("light"),await pp(),await Dr(420),fn)return;let T=oe.S,U=_i.material.uniforms;Be.catchFire(),T.lit=!0;let B=Vd("in");await be(1700,$t=>{B.set(.25+.65*Math.sin($t*Math.PI)**.7,.2+.5*Math.sin($t*Math.PI)),T.heat=.35+.95*Math.sin(Math.min(1,$t*1.3)*Math.PI*.5)*(.85+.15*Math.sin($t*19)),T.burnt=.26*Do($t),T.ash=T.burnt*.7,U.uLean.value=-.1+.32*Math.sin($t*Math.PI),Math.random()<.16&&(Js(oe.end(rn)),Ka(rn,1,.34,.2))}),B.stop(),U.uLean.value=0,nt.shown=!0,ji(1);let Z=oe.group;if(Fr(!1),await Dr(200),fn)return;de.visible=!0,Be.dish(xp());let pt=ue.group.position.clone();gp(pt,Oe(10,-2,1),700,0,-.4).then(()=>ue.group.visible=!1),be(900,$t=>{de.position.lerpVectors(Oe(ui.x-11,ui.y,ui.z),ui,Do($t))});let ot=Z.position.clone(),xt=Z.quaternion.clone();await be(900,$t=>{let Ct=On($t);Z.position.lerpVectors(ot,Uo.p,Ct),Z.quaternion.slerpQuaternions(xt,Uo.q,Ct),Ur(Z)}),nt.lit=!0,nt.breath=.55,Bt=!1,Ve()}async function G1(){if(Bt)return;Bt=!0,nt.hold=!1,nt.offGo.set(0,0,0),nt.off.set(0,0,0);let T=oe.group,U=T.position.clone(),B=T.quaternion.clone(),Z=Oe(0,0,1),pt=new gn,ot=Wa(Oe(ui.x+.15,ui.y+Math.max(2.15,de.userData.floor+1.6),ui.z+.1),Oe(-.62,-.42,-.42),1.2),xt=Oe(0,1,0).applyQuaternion(ot.q).multiplyScalar(-(oe.S.burnt-oe.S.ash));ot.p.add(xt),await be(260,se=>{let jt=On(se);T.position.lerpVectors(U,ot.p,jt),T.quaternion.slerpQuaternions(B,ot.q,jt),Ur(T)});let $t=!1;Be.tap(),await be(330,se=>{let jt=Math.sin(se*Math.PI*4)*(1-se)*.075;T.quaternion.copy(ot.q).premultiply(pt.setFromAxisAngle(Z,jt)),Ur(T),se>.2&&!$t&&($t=!0,cp(!0))});let Ct=T.position.clone();await be(300,se=>{let jt=On(se);T.position.lerpVectors(Ct,Uo.p,jt),T.quaternion.slerpQuaternions(ot.q,Uo.q,jt),Ur(T)}),Bt=!1,Ve()}let Bi=new ee(new an(1.5,1.1).rotateX(-Math.PI/2),new li({map:yn(vT(),{up:!1}),transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));Bi.renderOrder=3,Bi.visible=!1,O.add(Bi);let Sn=Math.PI/180,W1=Oe(),Bo=Oe(),ko=(T,U,B,Z,pt,ot=0)=>{let xt=oe.group,$t=oe.S,Ct=de.position.y+de.userData.floor;xt.quaternion.copy(Wa(Bo.set(0,0,0),W1.set(-Math.cos(T)*Math.cos(U),-Math.sin(T),-Math.cos(T)*Math.sin(U)),B).q),oe.settle(0),oe.tipOf(Bo).applyQuaternion(xt.quaternion);let se=Math.min(Math.PI/2,T+$t.bend);xt.position.set(Z-Bo.x,Ct+We*Math.max(Math.cos(se),.12)*(1-.7*$t.crush)+.03+ot-Bo.y,pt-Bo.z),oe.settle(Ct)},q1=(T,U)=>{let B=[],Z=Oe(),pt=new gn,ot=oe.group,xt=-ze/2+oe.S.burnt+.9;de.traverse(se=>{if(!se.isMesh||se.geometry.type==="CircleGeometry")return;let jt=se.geometry.attributes.position;for(let he=0;he<jt.count;he++)jt.getY(he)>Math.max(.4,de.userData.floor)&&jt.getX(he)>.3&&jt.getZ(he)>-.4&&B.push(jt.getX(he)+de.position.x,jt.getY(he)+de.position.y,jt.getZ(he)+de.position.z)});let $t=(se,jt)=>{ko(se,jt,0,T,U),pt.copy(ot.quaternion).invert();for(let he=0;he<B.length;he+=3)if(Z.set(B[he]-ot.position.x,B[he+1]-ot.position.y,B[he+2]-ot.position.z).applyQuaternion(pt),Z.y>xt&&Z.y<ze/2&&Z.x*Z.x+Z.z*Z.z<We*We)return!0;return!1},Ct=[80*Sn,18*Sn];for(let se=10;se<=26;se+=4){let jt=8*Sn,he=80*Sn;if(!$t(Ct[0]-.5*Sn,se*Sn)){he=Ct[0];for(let di=0;di<9;di++){let en=(jt+he)/2;$t(en,se*Sn)?jt=en:he=en}Ct=[he,se*Sn]}}return{el:Ct[0]+.8*Sn,az:Ct[1]}};async function Ho(T){Bt=!0,nt.hold=!1,nt.breath=0,Ve("stub");let U=oe.group,B=oe.S,Z=U.position.clone(),pt=U.quaternion.clone(),[ot,xt]=de.userData.spot||[-.42,-.22],$t=ui.x+ot,Ct=ui.z+xt,se=de.position.y+de.userData.floor,jt=B.burnt,he=B.ash,di=Math.max(B.heat,.3),en=37*Sn,Pn=1.2,Ei={burnt:jt,ash:he,crush:0,bend:0,short:0};Object.assign(B,{burnt:jt+.12,ash:.03,crush:1,bend:.62,short:.26});let un=q1($t,Ct),Yn=Math.max(43*Sn,un.el+11*Sn);Object.assign(B,Ei),ko(60*Sn,en,Pn,$t,Ct,1.5);let tr=U.position.clone(),Le=U.quaternion.clone();U.position.copy(Z),U.quaternion.copy(pt),await be(540,Ee=>{let In=On(Ee);U.position.lerpVectors(Z,tr,In),U.quaternion.slerpQuaternions(pt,Le,In),Ur(U)});let pn=U.position.y-tr.y,En=!1,Ti=()=>{En=!0,Be.stub(xp()),rn.set($t,se+.1,Ct),he>.06&&D1(rn,he),Mi.spill(rn,7,se),Ka(rn,3,.34,.26),Bi.position.set($t+.04,se+.012,Ct+.02),Bi.rotation.y=-en,Bi.visible=!0,nt.lit=!1,zo("inS")};await be(190,Ee=>{let In=Ee*Ee,kn=ti((Ee-.62)/.38,0,1);B.ash=he+(.03-he)*kn,B.crush=.35*kn,B.bend=.16*kn,B.short=.07*kn,B.heat=di+(.95-di)*kn,ko((60-4*kn)*Sn,en,Pn,$t,Ct,(1.5+pn)*(1-In)),Ee>.7&&!En&&Ti()}),En||Ti();let Ap=0;await be(1050,Ee=>{let In=Math.sin(Ee*Math.PI*5)*(1-.45*Ee),kn=Math.abs(Math.cos(Ee*Math.PI*5)),ii=1-(1-Ee)**1.8,sv=.035*(1-kn)*(1-Ee);B.crush=.35+.65*ii,B.bend=.16+.54*ii+.07*In,B.short=.07+.19*ii+.03*kn*(1-Ee),B.burnt=jt+.12*ii,B.heat=.95*(1-Ee)**2.4*(.75+.25*kn),nt.last=.62*(1-Ee)+.16,ko(56*Sn+(Yn-56*Sn)*ii+3.2*Sn*(1-kn)*(1-Ee),en+(un.az-en)*ii*.6+8.5*Sn*In,Pn+.62*In,$t+.1*In*Math.sin(en)+.07*ii,Ct-.1*In*Math.cos(en)+.05*ii,sv),Bi.material.opacity=.75*ii;let Pp=Math.floor(Ee*5+.5);Pp>Ap&&(Ap=Pp,rn.set($t+Bn()*.2,se+.08,Ct+Bn()*.2),Mi.spill(rn,3,se),Ka(rn,1,.26,.2*(1-Ee)+.05))}),B.heat=0;let Pu=en+(un.az-en)*.6,ev=$t+.07,nv=Ct+.05,Or=Yn,Wo=.9,Rp=Pu,Cp=Pn,AT=c();if(await be(760,Ee=>{let In=Math.min(.03,Math.max(.001,Ee*760/1e3-(Ho.t||0)));Ho.t=Ee*760/1e3;for(let ii=0;ii<3;ii++)Wo-=Math.cos(Or)*15*In/3,Or+=Wo*In/3,Or<un.el&&(Or=un.el,Wo=Math.abs(Wo)>.35?-Wo*.26:0);let kn=ti((Yn-Or)/Math.max(.01,Yn-un.el),0,1);Rp=Pu+(un.az-Pu)*kn,Cp=Pn+.22*kn,B.bend=.7-.08*Math.min(1,Ee*3),B.short=.26,nt.last=.16+.26*Math.sin(Math.min(1,Ee*1.4)*Math.PI*.5),ko(Ee<1?Or:un.el,Ee<1?Rp:un.az,Cp,ev,nv)}),Ho.t=0,await be(T?1900:1500,Ee=>{nt.last=.42*(1-Ee)**1.5}),nt.last=0,fn)return;ji(0),Be.packGlide();let iv=[de,U,Bi,...Ji.filter(Ee=>Ee.visible)].map(Ee=>[Ee,Ee.position.x]);await be(620,Ee=>{let In=On(Ee);fi=1-In;for(let[kn,ii]of iv)kn.position.x=ii-11*In;Mi.dx=11*In,Mi.step(0,1),oe.settle(se)}),U.visible=de.visible=Bi.visible=!1,Bi.material.opacity=0,Mi.clear();for(let Ee of Ji)Ee.visible=!1;nt.shown=!1,Ze.clear(),ie="pack",wt.pitch=.42,Bt=!1,Ve(),ni()}let{backB:yp,goB:_p}=n,Au=!1,Qa=T=>{T&&(Bt||!nt.lit)||(nt.hold=T,He())};function Mp(){if(Bt||ne>.5&&we<.8)return;if(ge===0)return U1();if(ge===1||ne<.5)return hp(!0);if(ge===2)return F1();let T=tn.find(U=>!U.gone);T?Eu(T):ja()}async function bp(){if(nt.flameGo)return Fr(!1);Au||(Au=!0,ue.open||(Fr(!0),await Dr(260)),ue.open&&!fn&&await pp(),Au=!1,Ve())}for(let T of[yp,_p])T.addEventListener("click",()=>!Bt&&T.go?.());let wp=(T,U)=>{T.go=U?.[2],T.disabled=!U,T.classList.toggle("off",!U),U&&nl(T,U[0],U[1])};function Ve(T){let U,B;ie==="lighter"?(U=["back","\u8FD4\u56DE",()=>vp(!1)],B=["lighter",nt.flameGo?"\u7184\u706B":"\u6253\u706B",bp]):ie==="smoke"?nt.lit&&T!=="stub"&&(U=["off","\u706D\u70DF",()=>Ho()],B=["ash","\u5F39\u7070",G1]):Se&&(U=["back","\u653E\u56DE",fp],B=["lighter","\u70B9\u70DF",H1]),wp(yp,U),wp(_p,B);let Z=ie==="pack"&&!Se;n.top.classList.toggle("off",!Z);for(let pt of[n.packB,o,a])pt.disabled=!Z||Bt}o.onclick=()=>vp(!0);let ki=null,Es=null,Vo=()=>ie==="pack"&&!Se&&!Bt&&!fn;function X1(){Cu();let T=Math.PI*2,U=Math.round(St.yaw/T)*T,B=ne?.42:.13,Z=[[0,St.yaw-U,St.pitch,St.zoom],[1100,-.16,.08,ne?1:1.07],[2050,.24,.16,ne?.93:1.12],[3850,Math.PI-.16,.05,ne?.89:1.01],[4600,Math.PI+.19,.15,ne?.9:1.04],[6350,T-.72,ne?.73:.48,ne?.86:1],[7400,T-.42,B,1]];t&&Z.splice(1,Z.length-1,[600,-.42,B,1]),ki={start:null,front:U,frames:Z},He()}function Y1(T){if(!Vo())return Nr();ki.start??=T;let{front:U,frames:B}=ki,Z=T-ki.start;for(;B.length>2&&Z>=B[1][0];)B.shift();let[pt,ot]=B,xt=Math.min(1,(Z-pt[0])/(ot[0]-pt[0])),$t=Ct=>pt[Ct]+(ot[Ct]-pt[Ct])*xt*xt*(3-2*xt);wt.yaw=U+$t(1),wt.pitch=$t(2),wt.zoom=$t(3),Object.assign(St,wt),xt===1&&(ki=null)}function Nr(){ki&&(ki=null,Object.assign(wt,St,{zoom:1}))}function Go(){clearTimeout(Es?.timer),Es=null}function $1(T,U){if(!Vo())return Tp(T),He();let B={clientX:T.clientX,clientY:T.clientY};Es={...B,type:T.pointerType,timer:setTimeout(()=>{Es=null,!U&&Vo()&&(Tp(B),He())},280)}}let Z1=Oe(0,0,1),Sp=new hc,Ne=null,Ep=(T,U,B=0)=>{let Z=_.getBoundingClientRect(),pt=U.localToWorld(Oe(0,B,0)).project(b);return[T.clientX-Z.left-(pt.x+1)/2*Z.width,T.clientY-Z.top-(1-pt.y)/2*Z.height]},Ru=(T,U)=>{let B=_.getBoundingClientRect();return Sp.setFromCamera(new at((T.clientX-B.left)/B.width*2-1,1-(T.clientY-B.top)/B.height*2),b),Sp.intersectObjects(U,!1)[0]},Cu=()=>{Yt.yaw=Yt.pitch=nt.spin.x=nt.spin.y=0};function tl(){Ne&&(clearTimeout(Ne.timer),Ne.nip&&dp(),ie==="smoke"&&(nt.offGo.set(0,0,0),Qa(!1))),Ne=null,hn=!1}document.addEventListener("pointerdown",T=>{(T.target!==_||!T.isPrimary||T.button!==0)&&(Go(),Nr(),tl())},!0),document.addEventListener("click",T=>{T.target!==_&&(Go(),Nr())},!0),_.addEventListener("pointerdown",T=>{if(!T.isPrimary||T.button!==0)return;tl();try{_.setPointerCapture(T.pointerId)}catch{}let U=T.clientX,B=T.clientY,Z=!!Es&&Es.type===T.pointerType&&Math.hypot(U-Es.clientX,B-Es.clientY)<=32,pt=!!ki;if(Go(),Nr(),Cu(),Ne={id:T.pointerId,lx:U,ly:B,x:U,y:B,t:performance.now(),moved:0,twice:Z,interrupted:pt},hn=!0,z1(T)){let ot=Ne;ot.nip=!0,B1(),ot.timer=setTimeout(()=>{Ne===ot&&ot.nip&&(ot.nip=!1,ot.done=!0,Tu())},190)}else if(ie==="smoke"){let ot=Ne;ot.o=nt.off.clone(),ot.timer=setTimeout(()=>{Ne===ot&&ot.moved<10&&Qa(!0)},170)}(!Vo()||pt)&&He()}),_.addEventListener("pointermove",T=>{if(!Ne||Ne.id!==T.pointerId)return;He();let U=T.clientX-Ne.lx,B=T.clientY-Ne.ly,Z=performance.now(),pt=Math.max(8,Z-(Ne.pt||Ne.t));if(Ne.moved+=Math.abs(U)+Math.abs(B),Ne.lx=T.clientX,Ne.ly=T.clientY,Ne.pt=Z,Ne.nip&&Ne.moved>14&&(Ne.nip=!1,clearTimeout(Ne.timer),dp()),ie==="smoke"){if(nt.hold||Ne.moved<10||Bt)return;nt.offGo.set(ti(Ne.o.x+(T.clientX-Ne.x)*nt.cm,-3.2,4.2),ti(Ne.o.y-(T.clientY-Ne.y)*nt.cm,-2.2,6.5),0);return}if(Se){if(Bt)return;let ot=.0115/Math.sqrt(St.zoom);np(U*ot,B*ot),nt.spin.x=nt.spin.x*.6+U*ot/pt*.4,nt.spin.y=nt.spin.y*.6+B*ot/pt*.4;return}wt.yaw+=U*.0095,wt.pitch+=B*.0075,Yt.yaw=Yt.yaw*.6+U*.0095/pt*.4,Yt.pitch=Yt.pitch*.6+B*.0075/pt*.4});let K1=T=>{if(!Ne||Ne.id!==T.pointerId)return;if(T.type!=="pointerup")return tl();let U=Ne;if(Ne=null,hn=!1,U.nip&&(clearTimeout(U.timer),U.done=!0,Tu()),U.done)return nt.offGo.set(0,0,0),He();if(ie==="smoke")return clearTimeout(U.timer),nt.offGo.set(0,0,0),Qa(!1);if(performance.now()-(U.pt||0)>80&&Cu(),U.moved<8&&performance.now()-U.t<500)if(U.twice&&Vo())X1();else return $1(T,U.interrupted);He()};for(let T of["pointerup","pointercancel","lostpointercapture"])_.addEventListener(T,K1);_.addEventListener("wheel",T=>{T.preventDefault(),!T.ctrlKey&&(Go(),Nr(),wt.zoom=ti(wt.zoom*Math.exp(-T.deltaY*.0012),.7,Se?5:4),He())},{passive:!1});function Tp(T){if(Bt||Se)return;if(ie==="lighter")return ue.open&&!nt.flameGo&&Math.hypot(...Ep(T,ue.wheel))<30?bp():Ru(T,ue.parts)&&Fr(!ue.open);let U=Ru(T,[Vt,lt,...yt.visible?tn.filter(Z=>!Z.gone):[]]);if(ge<3||ne<.5)return U&&Mp();if(tn.includes(U?.object))return Eu(U.object);let B=tn.filter(Z=>!Z.gone).map(Z=>[Z,Math.hypot(...Ep(T,Z,ze/2))]).sort((Z,pt)=>Z[1]-pt[1])[0];if(B?.[1]<24)return Eu(B[0]);U&&(B?hp(!1):ja())}function J1(){let T=(Le,pn)=>En=>{x[Le]=En,pn?.(),et(),ni()},U=Le=>{wt.yaw=Le-.2,wt.pitch=0,Yt.yaw=Yt.pitch=0,He()},B=Le=>()=>x[Le],Z=Iu("\u8986\u819C\u5F3A\u5EA6",1,x.amt,Le=>{x.amt=Le,Nt.uAmt.value=Le*1.5,He(),ni()}),pt=()=>{let Le=x.film==="matte"||x.film==="gloss";Z.classList.contains("none")!==Le&&(Z.classList.toggle("none",Le),setTimeout(()=>ot?.(),260))},ot=null;pt();let xt=Lp(Ca,B("film"),Le=>{x.film=Le,pt(),Nt.uFilm.value=Ca.findIndex(En=>En[0]===Le);let pn=wt.yaw;t||be(900,En=>{wt.yaw=pn+Math.sin(En*Math.PI*2)*.3*(1-En)},()=>{wt.yaw=pn}),He(),ni()});xt.classList.add("grid");let $t=["silver","\u94F6","#cdd3db"],Ct=["gold","\u91D1","#d9ad50"],se=[["warnF","\u6B63\u9762","nf",0],["warnB","\u80CC\u9762","nb",Math.PI]],jt=qe("div","words"),he=Qi("mini","swap","\u6362\u4E00\u53E5",()=>{let Le=Math.cos(wt.yaw+.2)<0,pn=se.find((En,Ti)=>x[En[0]]&&Ti===+Le)||se.find(En=>x[En[0]]);pn&&(x[pn[2]]=(x[pn[2]]+1)%5,V(),U(pn[3]),ni())}),di=()=>{se.forEach(([Le],pn)=>{jt.children[pn].classList.toggle("on",x[Le]),jt.children[pn].setAttribute("aria-pressed",String(x[Le]))}),he.disabled=!x.warnF&&!x.warnB};for(let[Le,pn,,En]of se){let Ti=qe("button",null,pn);Ti.type="button",Ti.onclick=()=>{x[Le]=!x[Le],di(),V(),U(En),ni()},jt.append(Ti)}di(),jt.append(he);let en=Iu("\u97F3\u91CF",100,bs()?cu():0,Le=>{Le&&Gd(Le),bs()!==Le>0&&Wd(Le>0),Ei()}),Pn=Qi("mini","sound","\u9759\u97F3",()=>{Wd(!bs()),bs()&&!cu()&&Gd(60),en.put(bs()?cu():0),Ei()}),Ei=()=>nl(Pn,bs()?"sound":"mute",bs()?"\u9759\u97F3":"\u5F00\u58F0\u97F3");Ei(),en.onchange=()=>{bs()&&Be.zipStop(6)};let un=qe("div","pair");un.append(zr("\u9521\u7EB8",Xo([$t,Ct],B("liner"),T("liner"))),zr("\u5C01\u6761",Xo([...d.strip?[["theme","\u4E3B\u9898",d.strip.dot]]:[],$t,Ct,["red","\u7EA2","#c23a40"]],B("tape"),T("tape"))));let Yn=qe("div","row");Yn.append(Pn,en);let tr=[xt,Z,zr("\u76D2\u8272",Xo(d.COLORS,B("base"),T("base",V))),zr("\u70DF\u5634",Xo([["theme","\u4E3B\u9898",d.COLORS[0][0]],["cork","\u8F6F\u6728","#d98f45"],["white","\u767D","#fdfcf8"],["black","\u9ED1","#16161a"]],B("tip"),T("tip"))),un,zr("\u8B66\u793A",jt),Yn];Dp((Le,pn)=>{Le.append(...tr),ot=()=>op(pn.offsetHeight+22),requestAnimationFrame(ot)},()=>{ot=null,op(0)})}a.onclick=()=>{Bt||J1()},await V(),await Pr();let j1=Math.min(20,p().gone||0);if(ge===3)for(let T of tn.slice(0,j1))T.gone=!0,T.visible=!1;Ja(ge),we=ne=0,yt.visible=$.visible=!1,ap(),It.h=0;{let T=Mu();Object.assign(It,T)}js(),_.classList.add("on"),setTimeout(()=>!fn&&document.documentElement.classList.add("live"),1200),requestAnimationFrame(()=>requestAnimationFrame(()=>bt().then(()=>{ge>=2&&!ne&&!Bt&&(up(!0),wt.pitch=.42,Ve(),He())}))),_.addEventListener("webglcontextlost",T=>{T.preventDefault(),fn=!0,document.documentElement.classList.remove("live"),n.lost()});let Q1=()=>{Go(),Nr(),tl(),Qa(!1),document.hidden?(zo("inS","outS"),nt.flameGo&&ie==="lighter"&&(mp(),Ve())):He()};document.addEventListener("visibilitychange",Q1),addEventListener("pageshow",He);function tv(){if(g()&&x.film===d.LOOK.film)return null;let T=[{...St},{...It},P.rotation.x,yt.visible,$.visible,j.position.y];Object.assign(St,{yaw:0,pitch:.02,zoom:1}),P.rotation.x=0,yt.visible=$.visible=!1,Object.assign(It,{h:Et*1.24,w:7.2,x:0,y:0}),js(!1);let U=[[-At/2,Et/2],[At/2,-Et/2]].map(([Z,pt])=>{let ot=Oe(Z,pt,Xt/2).applyMatrix4(j.matrixWorld).project(b);return[(ot.x+1)/2*_.width,(1-ot.y)/2*_.height]}),B=document.createElement("canvas");return B.width=Math.round(U[1][0]-U[0][0]),B.height=Math.round(U[1][1]-U[0][1]),B.getContext("2d").drawImage(_,U[0][0],U[0][1],B.width,B.height,0,0,B.width,B.height),Object.assign(St,T[0]),Object.assign(It,T[1]),P.rotation.x=T[2],yt.visible=T[3],$.visible=T[4],js(),B.toDataURL("image/webp",.92)}return{change:Zt,look:tv,get theme(){return d.id},cfg:x,view:St,goal:wt,cg:nt,live:oe,renderer:v,scene:R,set:X,cam:b,haze:Ze,runs:Za,rest:bt,draw:js,wake:He,setStage:Ja,next:Mp,fresh:ja,get zip(){return ue},get mode(){return ie},get stage(){return ge},get acting(){return Bt},get ready(){return $a},get held(){return Se},bead:ln,crack:Tu}}var Yd=new Map,pu=n=>(Yd.has(n)||Yd.set(n,Fi(Ro(n)).then(t=>URL.createObjectURL(t))),Yd.get(n)),S1=n=>new Promise(t=>setTimeout(t,n)),xT=12.6/17,du={w:.3207,h:.6911,y:.2172},yT=[5.8/5.5,9.1/8.8],$d=()=>Promise.all(["shelf","shade",...Object.keys(ys).map(n=>"pack-"+n)].map(pu)),qa=null;addEventListener("popstate",()=>qa?.());async function E1(n){if(qa)return;let t=!0;qa=()=>{},await $d();let e=Object.keys(ys),i=qe("div","shelf"),s=qe("div","wall"),r=qe("div","wood"),o=Qi("small a","back","\u8FD4\u56DE"),a=Math.min(innerWidth,560),l=Math.round(a*xT),c=Math.ceil(e.length/2),u=Math.max(Math.round(l*.32),Math.round((innerHeight-c*l)*.46)),f={};i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label","\u9009\u70DF\u76D2"),s.style.width=a+"px",Object.assign(r.style,{height:Math.max(innerHeight,u*2+c*l)+"px",backgroundImage:`url(${await pu("shelf")})`,backgroundSize:`${a}px ${l}px`,backgroundPositionY:u+"px"}),s.append(r);for(let[x,m]of e.entries()){let g=qe("button","slot"),y=new Image,v=qe("div","pack"),_=new Image,w=new Image,M=qe("b"),E=m===n.theme&&n.look();g.type="button",g.setAttribute("aria-label",ys[m].label),y.className="shade",y.src=await pu("shade"),_.src=w.src=E||await pu("pack-"+m);for(let N of[y,_,w])N.alt="",N.draggable=!1;let R=a*du.w,b=l*du.h,S=E?[1,1]:yT,I=(x%2?.2478:.2522)*a,F=(du.y+du.h/2)*l;Object.assign(g.style,{left:x%2*50+"%",top:u+(x>>1)*l+"px",height:l+"px"}),Object.assign(v.style,{width:R*S[0]+"px",height:b*S[1]+"px",left:I-R*S[0]/2+"px",top:F-b*S[1]/2+"px"}),M.style.fontSize=R*.3+"px",v.append(_,w,M),g.append(y,v),g.onclick=()=>p(m),s.append(g),f[m]={s:g,p:v,n:M}}let h=x=>i.animate([{opacity:1-x},{opacity:x}],{duration:320,easing:"ease-in-out",fill:"forwards"}).finished,d=x=>x.key==="Escape"&&!t&&history.back();addEventListener("keydown",d),o.onclick=()=>!t&&history.back(),qa=async()=>{if(t)return void history.pushState({shelf:1},"");t=!0,removeEventListener("keydown",d),i.style.pointerEvents="none",await h(0),i.remove(),qa=null},i.append(s,o),document.body.append(i),s.scrollTop=u+((e.indexOf(n.theme)>>1)+.5)*l-innerHeight/2,history.pushState({shelf:1},""),await Promise.all([...i.querySelectorAll("img")].map(x=>x.decode().catch(()=>{}))),await h(1),t=!1;async function p(x){if(t)return;t=!0;let m=f[x],g=await Cc(x).catch(()=>[]);Be.pick();try{if(g.length){let y=0,v=0,_=!0,w=()=>{v=y-v<.004?y:v+(y-v)*.16,m.p.style.setProperty("--p",v*100+"%"),m.n.textContent=Math.round(v*100)+"%",_&&requestAnimationFrame(w)};w(),m.s.classList.add("wait"),i.classList.add("pull");try{for(await Pc(g,M=>y=M);v<1;)await S1(16);await S1(160)}finally{_=!1}m.s.classList.remove("wait")}await n.change(x),t=!1,Be.put(),history.back()}catch(y){console.error(y),m.s.classList.remove("wait"),m.p.animate([0,-7,6,-4,3,0].map(v=>({translate:v+"px 0"})),360),t=!1}finally{i.classList.remove("pull")}}}var Zd=n=>{n.cancelable&&n.preventDefault()};for(let n of["gesturestart","gesturechange","gestureend","selectstart","contextmenu"])document.addEventListener(n,Zd,{passive:!1});for(let n of["touchstart","touchmove"])document.addEventListener(n,t=>{(t.touches.length>1||t.target.closest?.("#stage"))&&Zd(t)},{passive:!1,capture:!0});document.addEventListener("wheel",n=>{n.ctrlKey&&Zd(n)},{passive:!1});var Xa=n=>document.querySelector(n),A1=Xa("#top"),Kd=Xa("#bar"),T1="sager.pack",_T=matchMedia("(prefers-reduced-motion: reduce)").matches,Jd=(n,t,e)=>{let i=Qi("small "+e,n,t);return i.disabled=!0,A1.append(i),i},R1=Jd("shelf","\u9009\u70DF\u76D2","a"),MT=Jd("lighter","\u6253\u706B\u673A","b"),bT=Jd("look","\u5916\u89C2","c"),C1=n=>{let t=Qi("big off "+n);return t.disabled=!0,Kd.append(t),t},wT=C1("l"),ST=C1("r");R1.onclick=()=>window.sager&&E1(window.sager);var mu={calm:_T,host:Xa("#stage"),bar:Kd,top:A1,backB:wT,goB:ST,lighterB:MT,setB:bT,packB:R1,load:()=>{try{return JSON.parse(localStorage.getItem(T1))}catch{return null}},save:n=>{document.documentElement.dataset.theme=n.theme;try{localStorage.setItem(T1,JSON.stringify(n))}catch{}},lost:()=>{document.hidden?document.addEventListener("visibilitychange",()=>location.reload(),{once:!0}):location.reload()}};if(/[?&]fps/.test(location.search)){let n=document.createElement("div");n.id="fps",document.body.append(n);let t=[];mu.beat=e=>{for(t.push(e);e-t[0]>1e3;)t.shift();t.length>2&&(n.textContent=Math.round((t.length-1)*1e3/(e-t[0]))+" fps")}}navigator.serviceWorker?.register("sw.js").catch(()=>{});async function ET(){let n=await Cc(Hc(mu.load()));if(!n.length)return window.sager=await Xd(mu),setTimeout(()=>$d().catch(()=>{}),1500),ad().catch(()=>{});let t=qe("div"),e=r=>{i=Math.max(i,r);let o=Math.floor(i*100);t.style.setProperty("--p",o+"%"),t.textContent=o+"%",t.setAttribute("aria-valuenow",o)},i=0;t.id="load",t.setAttribute("role","progressbar"),t.setAttribute("aria-label","\u4E0B\u8F7D"),e(0),Xa("#ui").append(t),document.body.classList.add("loading"),await Pc(n,r=>e(r*.94));let s=await Xd(mu);e(.97),await Promise.all([s.rest().then(()=>{e(.99),window.sager=s}),Promise.race([Promise.all([ad(),navigator.serviceWorker?.ready]).catch(()=>{}),new Promise(r=>setTimeout(r,4e3))])]),e(1),await new Promise(r=>setTimeout(r,260)),document.body.classList.remove("loading"),t.classList.add("done"),setTimeout(()=>t.remove(),500)}ET().catch(n=>{console.error(n),Xa("#load")?.remove(),document.body.classList.remove("loading"),Kd.replaceChildren(Qi("big r","swap","\u91CD\u8BD5",()=>location.reload()))});
