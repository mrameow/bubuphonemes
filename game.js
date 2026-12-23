(()=>{var $0=Object.defineProperty;var J0=(n,t)=>{for(var e in t)$0(n,e,{get:t[e],enumerable:!0})};function Pd(n){if(!("serviceWorker"in navigator)||!location.protocol.startsWith("http"))return()=>{};let t=navigator.serviceWorker,e=null,i=0,s=0,r=()=>{if(!(!s||!n())){try{if(+sessionStorage.getItem("fishtrap-3d-tried")>=s)return;sessionStorage.setItem("fishtrap-3d-tried",s)}catch{return}location.reload()}},a=()=>caches.keys().then(l=>{let c=Math.max(0,...l.map(h=>+(/^fishtrap-3d-v(\d+)$/.exec(h)||[])[1]||0));c>13&&(s=c,r())}).catch(()=>{}),o=()=>{r(),e&&!document.hidden&&Date.now()-i>1e4&&(i=Date.now(),e.update().catch(()=>{}))};return t.addEventListener("controllerchange",a),document.addEventListener("visibilitychange",o),addEventListener("pageshow",o),t.register("sw.js").then(l=>{e=l,l.active&&!l.installing&&!l.waiting&&a()}).catch(()=>{}),o}var Ld=navigator.userAgent.includes("EduSemaiHubApp"),K0=matchMedia("(pointer: coarse)").matches,Ri=0,jr=!1,qc=0,Kr=null,Qr=()=>!1,ta=!1,So=!1,Yc=()=>history.state&&history.state.back||0;function Zc(){if(!(!Kr||Ld||jr))if(Qr())Ri&&(jr=!0,history.go(-Ri),clearTimeout(qc),qc=setTimeout(()=>{jr=!1,Ri=Yc()},700));else for(;Ri<8;)history.pushState({back:++Ri},"")}function Q0(){So&&!document.fullscreenElement&&(So=!1,document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})),setTimeout(Zc,30)}function Dd(){ta=!0,setTimeout(()=>{ta=!1},1500),document.exitFullscreen().catch(()=>{})}function Nd(n){if(Kr=n.back,Qr=n.first||Qr,Ri=Yc(),Ld){window.hubBack=()=>(Kr(),!0);return}addEventListener("popstate",()=>{let t=Ri;if(Ri=Yc(),jr){jr=!1,clearTimeout(qc);return}Ri<t&&(Kr(),Qr()&&Zc())});for(let t of["pointerup","click","keydown"])addEventListener(t,e=>{e.isTrusted&&(e.target.closest&&e.target.closest("[data-leave]")&&(So=!1),Q0())},!0);document.addEventListener("fullscreenchange",()=>{if(document.fullscreenElement){ta=!1;return}if(ta||!K0){ta=!1;return}setTimeout(()=>{document.hidden||document.fullscreenElement||(So=!0,Kr(),Qr()&&Zc())},150)})}var Ci=window.parent!==window&&window.name==="all-games",ia=n=>window.parent.postMessage({allGames:n},"*"),ea=["../00-all-games/","../edusemaihub/"],Kc="",na=null;location.protocol.startsWith("http")?/\/\d\d-[^/]*\/[^/]*$/.test(location.pathname)||ea.reverse():ea.pop();function Fd(n){if(n>=ea.length)return;let t=new Image;t.onload=()=>{Kc=ea[n],na&&na()},t.onerror=()=>Fd(n+1),t.src=ea[n]+"here.png"}Ci||Fd(0);var $c=!1,Od=()=>{$c||($c=!0,setTimeout(()=>{$c=!1},1500),Ci?ia("home"):location.href=Kc+"index.html")};function Bd(n){na=()=>{na=null,n(Od)},(Ci||Kc)&&na()}var Ud='fill="none" stroke-linecap="round" stroke-linejoin="round"',j0=n=>`<path d="${n}" ${Ud} stroke="#3a2413" stroke-width="19"/><path d="${n}" ${Ud} stroke="#fffaf0" stroke-width="9"/>`,kd=n=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="9" width="90" height="82" rx="15" fill="#4fa3c7" stroke="#3a2413" stroke-width="6"/>${j0(n)}</svg>`,tm=kd("M46 54 L24 75 M24 57 V75 H43 M54 46 L76 25 M57 25 H76 V43"),em=kd("M22 77 L43 57 M25 57 H43 V75 M78 23 L57 43 M57 25 V43 H75"),To=!!document.fullscreenElement,wo=Ci||!!document.fullscreenEnabled,Eo=[],nm=()=>{if(Ci)return ia("screen");document.fullscreenElement?Dd():document.documentElement.requestFullscreen().catch(()=>{})};function Qc(){Eo=Eo.filter(n=>n.fresh||n.b.isConnected);for(let n of Eo){let t=To?n.small:n.big,e=n.b.querySelector("i");if(e&&(e.innerHTML=To?em:tm),n.b.setAttribute("aria-label",t.replace(/<[^>]+>/g," ")),n.b.hidden=!wo,n.b.style.display=wo?"":"none",n.names){let i=n.b.querySelector("."+n.names);i||(i=document.createElement("span"),i.className=n.names,n.b.append(i)),i.innerHTML=t}}}function zd(n,{big:t="Full screen",small:e="Small screen",names:i=""}={}){if(!wo)return null;let s={b:n(nm),big:t,small:e,names:i,fresh:!0};return Eo.push(s),Qc(),setTimeout(()=>{s.fresh=!1},1e3),s.b}document.addEventListener("fullscreenchange",()=>{Ci||(To=!!document.fullscreenElement,Qc())});addEventListener("message",n=>{if(!(!Ci||n.source!==window.parent||!n.data)){if(n.data.allGames==="back"){ia("heard"),Jc()?Od():Hd();return}n.data.allGames==="state"&&(To=!!n.data.full,wo=!!n.data.can,Qc())}});var Jc=()=>!!document.querySelector(".layer.title");function Hd(){let n=[...document.querySelectorAll(".layer [data-back]"),...document.querySelectorAll(".layer .corner.l button")].find(t=>t.getClientRects().length&&!t.disabled);n&&n.click()}if(Ci)for(let n of["pointerup","click","keydown"])addEventListener(n,t=>{t.isTrusted&&ia("touch")},!0);else Nd({back:()=>{Jc()||Hd()},first:Jc});Ci&&ia("hello");var Rf=0,Bh=1,Cf=2;var Fs=1,If=2,Pr=3,ls=0,We=1,$e=2,Os=0,Lr=1,kh=2,zh=3,Hh=4,Pf=5;var Bs=100,Lf=101,Df=102,Nf=103,Uf=104,Ff=200,Of=201,Bf=202,kf=203,Vh=204,Gh=205,zf=206,Hf=207,Vf=208,Gf=209,Wf=210,Xf=211,qf=212,Yf=213,Zf=214,al=0,ol=1,ll=2,pr=3,cl=4,hl=5,ul=6,dl=7,Wh=0,$f=1,Jf=2,_i=0,Xh=1,qh=2,Yh=3,Zh=4,$h=5,Jh=6,Kh=7;var Qh=300,Vi=301,cs=302,Ya=303,Za=304,ts=1e3,di=1001,fl=1002,Ne=1003,Hl=1004;var jh=1005;var hn=1006,Kf=1007;var Gi=1008;var Pn=1009,tu=1010,eu=1011,Dr=1012,Vl=1013,ni=1014,En=1015,ii=1016,Gl=1017,Wl=1018,ks=1020,nu=35902,iu=35899,su=1021,ru=1022,si=1023,pi=1026,vi=1027,Nr=1028,Xl=1029,hs=1030,ql=1031;var Yl=1033,$a=33776,Ja=33777,Ka=33778,Qa=33779,Zl=35840,$l=35841,Jl=35842,Kl=35843,Ql=36196,jl=37492,tc=37496,ec=37488,nc=37489,ja=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,xc=37821,_c=36492,vc=36494,yc=36495,Mc=36283,bc=36284,to=36285,Sc=36286;var ga=2300,pl=2301,sl=2302,Ah=2303,Rh=2400,Ch=2401,Ih=2402;var Qf=3200;var Ec=0,jf=1,Wi="",cn="srgb",xa="srgb-linear",_a="linear",Me="srgb";var rl=7680;var tp=519,ep=512,np=513,ip=514,au=515,sp=516,rp=517,ou=518,lu=519,cu=35044;var hu="300 es",qn=2e3,mr=2001;function im(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sm.Float16Array=Float16Array);function rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){let n=va("canvas");return n.style.display="block",n}var Vd={},gr=null;function ya(...n){let t="THREE."+n.shift();gr?gr("log",t,...n):console.log(t,...n)}function op(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=op(n);let t="THREE."+n.shift();if(gr)gr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Vt(...n){n=op(n);let t="THREE."+n.shift();if(gr)gr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function fi(...n){let t=n.join(" ");t in Vd||(Vd[t]=!0,qt(...n))}function lp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var cp={[al]:al,[ll]:ul,[cl]:cl,[pr]:hl,[ol]:ol,[ul]:ll,[dl]:dl,[hl]:pr},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,ml=180/Math.PI;function us(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function am(n,t){return(n%t+t)%t}function th(n,t,e){return(1-e)*n+e*t}function Tc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function up(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var gu=class gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gu.prototype.isVector2=!0;var nt=gu,Ve=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*v;g<0&&(u=-u,f=-f,m=-m,v=-v,g=-g);let x=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);x=Math.sin(x*_)/b,o=Math.sin(o*_)/b,l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+v*o}else{l=l*x+u*o,c=c*x+f*o,h=h*x+m*o,d=d*x+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xu=class xu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xu.prototype.isVector3=!0;var L=xu,eh=new L,Gd=new Ve,_u=class _u{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],v=s[0],g=s[3],x=s[6],_=s[1],b=s[4],M=s[7],A=s[2],S=s[5],p=s[8];return r[0]=a*v+o*_+l*A,r[3]=a*g+o*b+l*S,r[6]=a*x+o*M+l*p,r[1]=c*v+h*_+d*A,r[4]=c*g+h*b+d*S,r[7]=c*x+h*M+d*p,r[2]=u*v+f*_+m*A,r[5]=u*g+f*b+m*S,r[8]=u*x+f*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;var $t=_u,nh=new $t,Wd=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let n={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xa]:{primaries:t,whitePoint:i,transfer:_a,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}var ue=om();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$s===void 0&&($s=va("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=$s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ui(e[i]/255)*255):e[i]=Ui(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ih(s[a].image)):r.push(ih(s[a]))}else r=ih(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var cm=0,sh=new L,bn=class n extends mi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=di,s=di,r=hn,a=Gi,o=si,l=Pn,c=n.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=us(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Qh;bn.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,A=(x+1)/2,S=(h+u)/4,p=(d+v)/4,y=(m+g)/4;return b>M&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=p/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=p/r,s=y/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var be=vu,xl=class extends mi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends xl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ma=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zl=class zl{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,v,g)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,m,v,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=m,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),a=1/Js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hm,t,um)}lookAt(t,e,i){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Ji.crossVectors(i,On),Ji.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ji.crossVectors(i,On)),Ji.normalize(),Ao.crossVectors(On,Ji),s[0]=Ji.x,s[4]=Ao.x,s[8]=On.x,s[1]=Ji.y,s[5]=Ao.y,s[9]=On.y,s[2]=Ji.z,s[6]=Ao.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],v=i[6],g=i[10],x=i[14],_=i[3],b=i[7],M=i[11],A=i[15],S=s[0],p=s[4],y=s[8],R=s[12],w=s[1],P=s[5],k=s[9],I=s[13],U=s[2],D=s[6],H=s[10],z=s[14],$=s[3],W=s[7],j=s[11],ot=s[15];return r[0]=a*S+o*w+l*U+c*$,r[4]=a*p+o*P+l*D+c*W,r[8]=a*y+o*k+l*H+c*j,r[12]=a*R+o*I+l*z+c*ot,r[1]=h*S+d*w+u*U+f*$,r[5]=h*p+d*P+u*D+f*W,r[9]=h*y+d*k+u*H+f*j,r[13]=h*R+d*I+u*z+f*ot,r[2]=m*S+v*w+g*U+x*$,r[6]=m*p+v*P+g*D+x*W,r[10]=m*y+v*k+g*H+x*j,r[14]=m*R+v*I+g*z+x*ot,r[3]=_*S+b*w+M*U+A*$,r[7]=_*p+b*P+M*D+A*W,r[11]=_*y+b*k+M*H+A*j,r[15]=_*R+b*I+M*z+A*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],x=t[15],_=l*f-c*u,b=o*f-c*d,M=o*u-l*d,A=a*f-c*h,S=a*u-l*h,p=a*d-o*h;return e*(v*_-g*b+x*M)-i*(m*_-g*A+x*S)+s*(m*b-v*A+x*p)-r*(m*M-v*S+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],x=t[15],_=e*o-i*a,b=e*l-s*a,M=e*c-r*a,A=i*l-s*o,S=i*c-r*o,p=s*c-r*l,y=h*v-d*m,R=h*g-u*m,w=h*x-f*m,P=d*g-u*v,k=d*x-f*v,I=u*x-f*g,U=_*I-b*k+M*P+A*w-S*R+p*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return t[0]=(o*I-l*k+c*P)*D,t[1]=(s*k-i*I-r*P)*D,t[2]=(v*p-g*S+x*A)*D,t[3]=(u*S-d*p-f*A)*D,t[4]=(l*w-a*I-c*R)*D,t[5]=(e*I-s*w+r*R)*D,t[6]=(g*M-m*p-x*b)*D,t[7]=(h*p-u*M+f*b)*D,t[8]=(a*k-o*w+c*y)*D,t[9]=(i*w-e*k-r*y)*D,t[10]=(m*S-v*M+x*_)*D,t[11]=(d*M-h*S-f*_)*D,t[12]=(o*R-a*P-l*y)*D,t[13]=(e*P-i*R+s*y)*D,t[14]=(v*b-m*A-g*_)*D,t[15]=(h*A-d*b+u*_)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,v=a*h,g=a*d,x=o*d,_=l*c,b=l*h,M=l*d,A=i.x,S=i.y,p=i.z;return s[0]=(1-(v+x))*A,s[1]=(f+M)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(u+x))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+b)*p,s[9]=(g-_)*p,s[10]=(1-(u+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,d=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===qn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===mr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===qn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===mr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};zl.prototype.isMatrix4=!0;var Kt=zl,Js=new L,Jn=new Kt,hm=new L(0,0,0),um=new L(1,1,1),Ji=new L,Ao=new L,On=new L,qd=new Kt,Yd=new Ve,Cn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dm=0,Zd=new L,Ks=new Ve,Ii=new Kt,Ro=new L,sa=new L,fm=new L,pm=new Ve,$d=new L(1,0,0),Jd=new L(0,1,0),Kd=new L(0,0,1),Qd={type:"added"},mm={type:"removed"},Qs={type:"childadded",child:null},rh={type:"childremoved",child:null},ah=!0,oh=!0,Ke=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Cn,i=new Ve,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new $t}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=ah,this.matrixWorldAutoUpdate=oh,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis($d,t)}rotateY(t){return this.rotateOnAxis(Jd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Zd.copy(t).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($d,t)}translateY(t){return this.translateOnAxis(Jd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ro.copy(t):Ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(sa,Ro,this.up):Ii.lookAt(Ro,sa,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ii),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mm),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oh=t}};Ke.DEFAULT_UP=new L(0,1,0);var pe=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function lh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=am(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=lh(a,r,t+1/3),this.g=lh(a,r,t),this.b=lh(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=dp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ue.workingToColorSpace(xn.copy(this),t),Math.round(se(xn.r*255,0,255))*65536+Math.round(se(xn.g*255,0,255))*256+Math.round(se(xn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=cn){ue.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(bs),Kn.s===0&&(Kn.h=bs.h),bs.s===0&&(bs.h=Kn.h);let i=th(Kn.h,bs.h,e),s=th(Kn.s,bs.s,e),r=th(Kn.l,bs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Nt;Nt.NAMES=dp;var ba=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yr=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new L,Pi=new L,ch=new L,Li=new L,js=new L,tr=new L,jd=new L,hh=new L,uh=new L,dh=new L,fh=new be,ph=new be,mh=new be,Mr=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Pi.subVectors(i,e),ch.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Pi),l=Qn.dot(ch),c=Pi.dot(Pi),h=Pi.dot(ch),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return fh.setScalar(0),ph.setScalar(0),mh.setScalar(0),fh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,i),mh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fh,r.x),a.addScaledVector(ph,r.y),a.addScaledVector(mh,r.z),a}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Pi.subVectors(t,e),Qn.cross(Pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Qn.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,i),tr.subVectors(r,i),hh.subVectors(t,i);let l=js.dot(hh),c=tr.dot(hh);if(l<=0&&c<=0)return e.copy(i);uh.subVectors(t,s);let h=js.dot(uh),d=tr.dot(uh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(js,a);dh.subVectors(t,r);let f=js.dot(dh),m=tr.dot(dh);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(tr,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return jd.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(jd,o);let x=1/(g+v+u);return a=v*x,o=u*x,e.copy(i).addScaledVector(js,a).addScaledVector(tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ra),Io.subVectors(this.max,ra),er.subVectors(t.a,ra),nr.subVectors(t.b,ra),ir.subVectors(t.c,ra),!gh(xm,er,nr,ir,Io)))return!1;Ki.subVectors(nr,er),Qi.subVectors(ir,nr),Ss.subVectors(er,ir);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-Ss.z,Ss.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,Ss.z,0,-Ss.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-Ss.y,Ss.x,0];return gh(e,er,nr,ir,Io)?(Po.crossVectors(Ki,Qi),e=[Po.x,Po.y,Po.z],gh(e,er,nr,ir,Io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new L,new L,new L,new L,new L,new L,new L,new L],jn=new L,Co=new Sn,er=new L,nr=new L,ir=new L,Ki=new L,Qi=new L,Ss=new L,ra=new L,Io=new L,Po=new L,Es=new L,xm=[1,0,0,0,1,0,0,0,1];function gh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Es.fromArray(n,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new L,Lo=new nt,_m=0,Ze=class extends mi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):up(t,this.array)}};var br=class extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sr=class extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},vm=new Sn,aa=new L,xh=new L,es=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(xh)),this.expandByPoint(aa.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ym=0,Xn=new Kt,_h=new Ke,sr=new L,Bn=new Sn,oa=new Sn,hi=new L,Do=new L,No=new L,Ae=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(im(t)?Sr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Do.addVectors(this.boundingBox.min,Bn.min),No.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Do),this.boundingBox.expandByPoint(No)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Do.addVectors(Bn.min,oa.min),No.addVectors(Bn.max,oa.max),Bn.expandByPoint(Do),Bn.expandByPoint(No)):(Bn.expandByPoint(oa.min),Bn.expandByPoint(oa.max))}Bn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hi.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(t,c),hi.add(sr)),s=Math.max(s,i.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new L,l[R]=new L;let h=new L,d=new L,u=new L,f=new nt,m=new nt,v=new nt,g=new L,x=new L;function _(R,w,P){c[R]=c[w]=c[P]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,w),u.fromBufferAttribute(i,P),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,P),d.sub(h),u.sub(h),m.sub(f),v.sub(f);let k=1/(m.x*v.y-v.x*m.y);isFinite(k)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(k),x.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(k),o[R].add(g),o[w].add(g),o[P].add(g),l[R].add(x),l[w].add(x),l[P].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,w=b.length;R<w;++R){let P=b[R],k=P.start,I=P.count;for(let U=k,D=Math.min(t.count,k+I);U<D;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new L,A=new L,S=new L,p=new L;function y(R){S.fromBufferAttribute(s,R),p.copy(S);let w=o[R];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),A.crossVectors(p,w);let k=A.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,k)}for(let R=0,w=i.count;R<w;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let x=0;x<h;x++)u[m++]=c[f++]}return new Ze(u,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function tf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=us()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Mn=new L,Er=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?wc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):up(t,this.data.array)}},vh=new L,Mm=new L,bm=new $t,ti=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=vh.subVectors(i,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bm.getNormalMatrix(t),s=this.coplanarPoint(vh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sm=0,Fi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Lr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Gh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oi=class extends Fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rr,la=new L,ar=new L,or=new L,lr=new nt,ca=new nt,fp=new Kt,Uo=new L,ha=new L,Fo=new L,ef=new nt,yh=new nt,nf=new nt,ns=class extends Ke{constructor(t=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sa(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Er(i,3,0,!1)),rr.setAttribute("uv",new Er(i,2,3,!1))}this.geometry=rr,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-or.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Oo(Uo.set(-.5,-.5,0),or,a,ar,s,r),Oo(ha.set(.5,-.5,0),or,a,ar,s,r),Oo(Fo.set(.5,.5,0),or,a,ar,s,r),ef.set(0,0),yh.set(1,0),nf.set(1,1);let o=t.ray.intersectTriangle(Uo,ha,Fo,!1,la);if(o===null&&(Oo(ha.set(-.5,.5,0),or,a,ar,s,r),yh.set(0,1),o=t.ray.intersectTriangle(Uo,Fo,ha,!1,la),o===null))return;let l=t.ray.origin.distanceTo(la);l<t.near||l>t.far||e.push({distance:l,point:la.clone(),uv:Mr.getInterpolation(la,Uo,ha,Fo,ef,yh,nf,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Oo(n,t,e,i,s,r){lr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ca.x=r*lr.x-s*lr.y,ca.y=s*lr.x+r*lr.y):ca.copy(lr),n.copy(t),n.x+=ca.x,n.y+=ca.y,n.applyMatrix4(fp)}var Ni=new L,Mh=new L,Bo=new L,ko=new L,Ea=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mh.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),ko.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Bo),o=ko.dot(this.direction),l=-ko.dot(Bo),c=ko.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mh).addScaledVector(Bo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,x=i.x-a.x,_=i.y-a.y,b=i.z-a.z,M=Math.abs(l),A=Math.abs(c),S=Math.abs(h),p,y,R,w,P,k,I,U,D,H,z,$;if(M>=A&&M>=S?(R=l,k=d,D=m,$=x,l>=0?(p=c,y=h,w=u,P=f,I=v,U=g,H=_,z=b):(p=h,y=c,w=f,P=u,I=g,U=v,H=b,z=_)):A>=S?(R=c,k=u,D=v,$=_,c>=0?(p=h,y=l,w=f,P=d,I=g,U=m,H=b,z=x):(p=l,y=h,w=d,P=f,I=m,U=g,H=x,z=b)):(R=h,k=f,D=g,$=b,h>=0?(p=l,y=c,w=d,P=u,I=m,U=v,H=x,z=_):(p=c,y=l,w=u,P=d,I=v,U=m,H=_,z=x)),R===0)return null;let W=p/R,j=y/R,ot=1/R,xt=w-W*k,zt=P-j*k,Z=I-W*D,at=U-j*D,ct=H-W*$,Dt=z-j*$,Mt=ct*at-Dt*Z,Ht=xt*Dt-zt*ct,Pe=Z*zt-at*xt;if(s){if(Mt<0||Ht<0||Pe<0)return null}else if((Mt<0||Ht<0||Pe<0)&&(Mt>0||Ht>0||Pe>0))return null;let Gt=Mt+Ht+Pe;if(Gt===0)return null;let ie=ot*(Mt*k+Ht*D+Pe*$);return(Gt>0?ie<0:ie>0)?null:this.at(ie/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sf=new Kt,Ts=new Ea,zo=new es,rf=new L,Ho=new L,Vo=new L,Go=new L,af=new L,of=new L,lf=new L,Wo=new nt,Xo=new nt,qo=new nt,bh=new be,Yo=new be,cf=new L,Zo=new L,le=class extends Ke{constructor(t=new Ae,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Yo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(bh.fromBufferAttribute(a[c],e),o?Yo.addScaledVector(bh,d):Yo.addScaledVector(bh.sub(i),d))}i.add(Yo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(zo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(zo,rf)===null||Ts.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(sf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],x=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,A=b;M<A;M+=3){let S=o.getX(M),p=o.getX(M+1),y=o.getX(M+2);s=$o(this,x,t,i,c,h,d,S,p,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,x=v;g<x;g+=3){let _=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=$o(this,a,t,i,c,h,d,_,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],x=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,A=b;M<A;M+=3){let S=M,p=M+1,y=M+2;s=$o(this,x,t,i,c,h,d,S,p,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,x=v;g<x;g+=3){let _=g,b=g+1,M=g+2;s=$o(this,a,t,i,c,h,d,_,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Em(n,t,e,i,s,r,a,o){let l;if(t.side===We?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ls,o),l===null)return null;Zo.copy(o),Zo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zo);return c<e.near||c>e.far?null:{distance:c,point:Zo.clone(),object:n}}function $o(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ho),n.getVertexAttribute("position",l,Vo),n.getVertexAttribute("position",c,Go);let h=Em(n,t,e,i,Ho,Vo,Go,cf);if(h){let d=new L;Mr.getBarycoord(cf,Ho,Vo,Go,d),s&&(n.getVertexAttribute("uv",o,Wo),n.getVertexAttribute("uv",l,Xo),n.getVertexAttribute("uv",c,qo),h.uv=new nt().addScaledVector(Wo,d.x).addScaledVector(Xo,d.y).addScaledVector(qo,d.z)),r&&(n.getVertexAttribute("uv1",o,Wo),n.getVertexAttribute("uv1",l,Xo),n.getVertexAttribute("uv1",c,qo),h.uv1=new nt().addScaledVector(Wo,d.x).addScaledVector(Xo,d.y).addScaledVector(qo,d.z)),a&&(n.getVertexAttribute("normal",o,af),n.getVertexAttribute("normal",l,of),n.getVertexAttribute("normal",c,lf),h.normal=new L().addScaledVector(af,d.x).addScaledVector(of,d.y).addScaledVector(lf,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};Mr.getNormal(Ho,Vo,Go,u.normal),h.face=u,h.barycoord=d}return h}var Bi=class extends bn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ne,h=Ne,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=class extends Ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new Kt,hf=new Kt,Jo=[],uf=new Sn,Tm=new Kt,ua=new le,da=new es,Rs=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,cr),uf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(uf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,cr),da.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),hf.multiplyMatrices(i,cr),ua.matrixWorld=hf,ua.raycast(t,Jo);for(let a=0,o=Jo.length;a<o;a++){let l=Jo[a];l.instanceId=r,l.object=this,e.push(l)}Jo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(s*this.count),s,this.count,Nr,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new es,wm=new nt(.5,.5),Ko=new L,is=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],v=r[9],g=r[10],x=r[11],_=r[12],b=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,x-m,A-_).normalize(),s[1].setComponents(c+a,f+h,x+m,A+_).normalize(),s[2].setComponents(c+o,f+d,x+v,A+b).normalize(),s[3].setComponents(c-o,f-d,x-v,A-b).normalize(),i)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,f-u,x-g,A-M).normalize();else if(s[4].setComponents(c-l,f-u,x-g,A-M).normalize(),e===qn)s[5].setComponents(c+l,f+u,x+g,A+M).normalize();else if(e===mr)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=wm.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},df=new Kt,vl=class n{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new is),i[s].setFromProjectionMatrix(df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ta=class extends bn{constructor(t=[],e=Vi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cs=class extends bn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends bn{constructor(t,e,i=ni,s,r,a,o=Ne,l=Ne,c,h=pi,d=1){if(h!==pi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wa=class extends ki{constructor(t,e=ni,i=Vi,s,r,a=Ne,o=Ne,l,c=pi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gi=class n extends Ae{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(d,2));function m(v,g,x,_,b,M,A,S,p,y,R){let w=M/p,P=A/y,k=M/2,I=A/2,U=S/2,D=p+1,H=y+1,z=0,$=0,W=new L;for(let j=0;j<H;j++){let ot=j*P-I;for(let xt=0;xt<D;xt++){let zt=xt*w-k;W[v]=zt*_,W[g]=ot*b,W[x]=U,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[x]=S>0?1:-1,h.push(W.x,W.y,W.z),d.push(xt/p),d.push(1-j/y),z+=1}}for(let j=0;j<y;j++)for(let ot=0;ot<p;ot++){let xt=u+ot+D*j,zt=u+ot+D*(j+1),Z=u+(ot+1)+D*(j+1),at=u+(ot+1)+D*j;l.push(xt,zt,at),l.push(zt,Z,at),$+=6}o.addGroup(f,$,R),f+=$,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ra=class n extends Ae{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=i*2+r,v=s+1,g=new L,x=new L;for(let _=0;_<=m;_++){let b=0,M=0,A=0,S=0;if(_<=i){let R=_/i,w=R*Math.PI/2;M=-h-t*Math.cos(w),A=t*Math.sin(w),S=-t*Math.cos(w),b=R*d}else if(_<=i+r){let R=(_-i)/r;M=-h+R*e,A=t,S=0,b=d+R*u}else{let R=(_-i-r)/i,w=R*Math.PI/2;M=h+t*Math.sin(w),A=t*Math.cos(w),S=t*Math.sin(w),b=d+u+R*d}let p=Math.max(0,Math.min(1,b/f)),y=0;_===0?y=-.5/s:_===m&&(y=.5/s);for(let R=0;R<=s;R++){let w=R/s,P=w*Math.PI*2,k=Math.sin(P),I=Math.cos(P);x.x=-A*I,x.y=M,x.z=A*k,o.push(x.x,x.y,x.z),g.set(-A*I,S,A*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+y,p)}if(_>0){let R=(_-1)*v;for(let w=0;w<s;w++){let P=R+w,k=R+w+1,I=_*v+w,U=_*v+w+1;a.push(P,k,I),a.push(k,U,I)}}}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ca=class n extends Ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class n extends Ae{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,v=[],g=i/2,x=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(f,2));function _(){let M=new L,A=new L,S=0,p=(e-t)/i;for(let y=0;y<=r;y++){let R=[],w=y/r,P=w*(e-t)+t;for(let k=0;k<=s;k++){let I=k/s,U=I*l+o,D=Math.sin(U),H=Math.cos(U);A.x=P*D,A.y=-w*i+g,A.z=P*H,d.push(A.x,A.y,A.z),M.set(D,p,H).normalize(),u.push(M.x,M.y,M.z),f.push(I,1-w),R.push(m++)}v.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let w=v[R][y],P=v[R+1][y],k=v[R+1][y+1],I=v[R][y+1];(t>0||R!==0)&&(h.push(w,P,I),S+=3),(e>0||R!==r-1)&&(h.push(P,k,I),S+=3)}c.addGroup(x,S,0),x+=S}function b(M){let A=m,S=new nt,p=new L,y=0,R=M===!0?t:e,w=M===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,g*w,0),u.push(0,w,0),f.push(.5,.5),m++;let P=m;for(let k=0;k<=s;k++){let U=k/s*l+o,D=Math.cos(U),H=Math.sin(U);p.x=R*H,p.y=g*w,p.z=R*D,d.push(p.x,p.y,p.z),u.push(0,w,0),S.x=D*.5+.5,S.y=H*.5*w+.5,f.push(S.x,S.y),m++}for(let k=0;k<s;k++){let I=A+k,U=P+k;M===!0?h.push(U,U+1,I):h.push(U+1,U,I),y+=3}c.addGroup(x,y,M===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ia=class n extends xi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pa=class n extends Ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new L,M=new L,A=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],M),f(e[S+2],A),l(b,M,A,_)}function l(_,b,M,A){let S=A+1,p=[];for(let y=0;y<=S;y++){p[y]=[];let R=_.clone().lerp(M,y/S),w=b.clone().lerp(M,y/S),P=S-y;for(let k=0;k<=P;k++)k===0&&y===S?p[y][k]=R:p[y][k]=R.clone().lerp(w,k/P)}for(let y=0;y<S;y++)for(let R=0;R<2*(S-y)-1;R++){let w=Math.floor(R/2);R%2===0?(u(p[y][w+1]),u(p[y+1][w]),u(p[y][w])):(u(p[y][w+1]),u(p[y+1][w+1]),u(p[y+1][w]))}}function c(_){let b=new L;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(_),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let _=new L;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let M=g(_)/2/Math.PI+.5,A=x(_)/Math.PI+.5;a.push(M,1-A)}m(),d()}function d(){for(let _=0;_<a.length;_+=6){let b=a[_+0],M=a[_+2],A=a[_+4],S=Math.max(b,M,A),p=Math.min(b,M,A);S>.9&&p<.1&&(b<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,b){let M=_*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function m(){let _=new L,b=new L,M=new L,A=new L,S=new nt,p=new nt,y=new nt;for(let R=0,w=0;R<r.length;R+=9,w+=6){_.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),S.set(a[w+0],a[w+1]),p.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),A.copy(_).add(b).add(M).divideScalar(3);let P=g(A);v(S,w+0,_,P),v(p,w+2,b,P),v(y,w+4,M,P)}}function v(_,b,M,A){A<0&&_.x===1&&(a[b]=_.x-1),M.x===0&&M.z===0&&(a[b]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new nt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new Kt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wr=class extends zn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yl=class extends wr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var ff=new L,pf=new L,Sh=new uu,Eh=new uu,Th=new uu,ei=class extends zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pf.subVectors(s[0],s[1]).add(s[0]),c=pf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ff.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ff),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Sh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,v,g),Eh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,v,g),Th.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Eh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Th.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Sh.calc(l),Eh.calc(l),Th.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Am(n,t){let e=1-n;return e*e*t}function Rm(n,t){return 2*(1-n)*n*t}function Cm(n,t){return n*n*t}function pa(n,t,e,i){return Am(n,t)+Rm(n,e)+Cm(n,i)}function Im(n,t){let e=1-n;return e*e*e*t}function Pm(n,t){let e=1-n;return 3*e*e*n*t}function Lm(n,t){return 3*(1-n)*n*n*t}function Dm(n,t){return n*n*n*t}function ma(n,t,e,i,s){return Im(n,t)+Pm(n,e)+Lm(n,i)+Dm(n,s)}var La=class extends zn{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends zn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y),ma(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends zn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends zn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends zn{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends zn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y),pa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(mf(o,l.x,c.x,h.x,d.x),mf(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:ei,CubicBezierCurve:La,CubicBezierCurve3:Ml,EllipseCurve:wr,LineCurve:Da,LineCurve3:bl,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Ua,SplineCurve:Fa}),El=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Sl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oa=class extends El{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Da(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Na(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new La(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Fa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new wr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Is=class extends Oa{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Oa().fromJSON(s))}return this}};function Nm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=pp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=km(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],m=n[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ba(r,a,e,o,l,c,0),a}function pp(n,t,e,i,s){let r;if(s===Jm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=gf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=gf(a/i|0,n[a],n[a+1],r);return r&&Ar(r,r.next)&&(za(r),r=r.next),r}function Ps(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ar(e,e.next)||ke(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ba(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Wm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Fm(n,i,s,r):Um(n)){t.push(l.i,n.i,c.i),za(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Om(Ps(n),t),Ba(n,t,e,i,s,r,2)):a===2&&Bm(n,t,e,i,s,r):Ba(Ps(n),t,e,i,s,r,1);break}}}function Um(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&fa(s,o,r,l,a,c,m.x,m.y)&&ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),v=Math.max(o,l,c),g=Math.max(h,d,u),x=Ph(f,m,t,e,i),_=Ph(v,g,t,e,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=x&&M&&M.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&fa(o,h,l,d,c,u,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&fa(o,h,l,d,c,u,M.x,M.y)&&ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&fa(o,h,l,d,c,u,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&fa(o,h,l,d,c,u,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Om(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ar(i,s)&&gp(i,e,e.next,s)&&ka(i,s)&&ka(s,i)&&(t.push(i.i,e.i,s.i),za(e),za(e.next),e=n=s),e=e.next}while(e!==n);return Ps(e)}function Bm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ym(a,o)){let l=xp(a,o);a=Ps(a,a.next),l=Ps(l,l.next),Ba(a,t,e,i,s,r,0),Ba(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function km(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=pp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(qm(c))}s.sort(zm);for(let r=0;r<s.length;r++)e=Hm(s[r],e);return e}function zm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Hm(n,t){let e=Vm(n,t);if(!e)return t;let i=xp(e,n);return Ps(i,i.next),Ps(e,e.next)}function Vm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ar(n,e))return e;do{if(Ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&mp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);ka(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Gm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Gm(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function Wm(n,t,e,i){let s=n;do s.z===0&&(s.z=Ph(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Xm(s)}function Xm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Ph(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function qm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function mp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function fa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&mp(n,t,e,i,s,r,a,o)}function Ym(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zm(n,t)&&(ka(n,t)&&ka(t,n)&&$m(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Ar(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ar(n,t){return n.x===t.x&&n.y===t.y}function gp(n,t,e,i){let s=jo(ke(n,t,e)),r=jo(ke(n,t,i)),a=jo(ke(e,i,n)),o=jo(ke(e,i,t));return!!(s!==r&&a!==o||s===0&&Qo(n,e,t)||r===0&&Qo(n,i,t)||a===0&&Qo(e,n,i)||o===0&&Qo(e,t,i))}function Qo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jo(n){return n>0?1:n<0?-1:0}function Zm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ka(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function $m(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xp(n,t){let e=Lh(n.i,n.x,n.y),i=Lh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function gf(n,t,e,i){let s=Lh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Dh=class{static triangulate(t,e,i=2){return Nm(t,e,i)}},As=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];xf(t),_f(i,t);let a=t.length;e.forEach(xf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_f(i,e[l]);let o=Dh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function _f(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Rr=class n extends Ae{constructor(t=new Is([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Km,b,M=!1,A,S,p,y;if(x){b=x.getSpacedPoints(h),M=!0,u=!1;let et=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,et),S=new L,p=new L,y=new L}u||(g=0,f=0,m=0,v=0);let R=o.extractPoints(c),w=R.shape,P=R.holes;!As.isClockWise(w)&&(w=w.reverse());for(let et=0,pt=P.length;et<pt;et++){let ut=P[et];As.isClockWise(ut)&&(P[et]=ut.reverse())}function I(et){let ut=10000000000000001e-36,Rt=et[0];for(let bt=1;bt<=et.length;bt++){let Jt=bt%et.length,Ot=et[Jt],re=Ot.x-Rt.x,ce=Ot.y-Rt.y,_e=re*re+ce*ce,B=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Rt.x),Math.abs(Rt.y)),Xe=ut*B*B;if(_e<=Xe){et.splice(Jt,1),bt--;continue}Rt=Ot}}I(w),P.forEach(I);let U=P.length,D=w;for(let et=0;et<U;et++){let pt=P[et];w=w.concat(pt)}function H(et,pt,ut){return pt||Vt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(pt,ut)}let z=w.length;function $(et,pt,ut){let Rt,bt,Jt,Ot=et.x-pt.x,re=et.y-pt.y,ce=ut.x-et.x,_e=ut.y-et.y,B=Ot*Ot+re*re,Xe=Ot*_e-re*ce;if(Math.abs(Xe)>Number.EPSILON){let ae=Math.sqrt(B),Te=Math.sqrt(ce*ce+_e*_e),dt=pt.x-re/ae,ze=pt.y+Ot/ae,Wt=ut.x-_e/Te,Zt=ut.y+ce/Te,C=((Wt-dt)*_e-(Zt-ze)*ce)/(Ot*_e-re*ce);Rt=dt+Ot*C-et.x,bt=ze+re*C-et.y;let E=Rt*Rt+bt*bt;if(E<=2)return new nt(Rt,bt);Jt=Math.sqrt(E/2)}else{let ae=!1;Ot>Number.EPSILON?ce>Number.EPSILON&&(ae=!0):Ot<-Number.EPSILON?ce<-Number.EPSILON&&(ae=!0):Math.sign(re)===Math.sign(_e)&&(ae=!0),ae?(Rt=-re,bt=Ot,Jt=Math.sqrt(B)):(Rt=Ot,bt=re,Jt=Math.sqrt(B/2))}return new nt(Rt/Jt,bt/Jt)}let W=[];for(let et=0,pt=D.length,ut=pt-1,Rt=et+1;et<pt;et++,ut++,Rt++)ut===pt&&(ut=0),Rt===pt&&(Rt=0),W[et]=$(D[et],D[ut],D[Rt]);let j=[],ot,xt=W.concat();for(let et=0,pt=U;et<pt;et++){let ut=P[et];ot=[];for(let Rt=0,bt=ut.length,Jt=bt-1,Ot=Rt+1;Rt<bt;Rt++,Jt++,Ot++)Jt===bt&&(Jt=0),Ot===bt&&(Ot=0),ot[Rt]=$(ut[Rt],ut[Jt],ut[Ot]);j.push(ot),xt=xt.concat(ot)}let zt;if(g===0)zt=As.triangulateShape(D,P);else{let et=[],pt=[];for(let ut=0;ut<g;ut++){let Rt=ut/g,bt=f*Math.cos(Rt*Math.PI/2),Jt=m*Math.sin(Rt*Math.PI/2)+v;for(let Ot=0,re=D.length;Ot<re;Ot++){let ce=H(D[Ot],W[Ot],Jt);Ht(ce.x,ce.y,-bt),Rt===0&&et.push(ce)}for(let Ot=0,re=U;Ot<re;Ot++){let ce=P[Ot];ot=j[Ot];let _e=[];for(let B=0,Xe=ce.length;B<Xe;B++){let ae=H(ce[B],ot[B],Jt);Ht(ae.x,ae.y,-bt),Rt===0&&_e.push(ae)}Rt===0&&pt.push(_e)}}zt=As.triangulateShape(et,pt)}let Z=zt.length,at=m+v;for(let et=0;et<z;et++){let pt=u?H(w[et],xt[et],at):w[et];M?(p.copy(A.normals[0]).multiplyScalar(pt.x),S.copy(A.binormals[0]).multiplyScalar(pt.y),y.copy(b[0]).add(p).add(S),Ht(y.x,y.y,y.z)):Ht(pt.x,pt.y,0)}for(let et=1;et<=h;et++)for(let pt=0;pt<z;pt++){let ut=u?H(w[pt],xt[pt],at):w[pt];M?(p.copy(A.normals[et]).multiplyScalar(ut.x),S.copy(A.binormals[et]).multiplyScalar(ut.y),y.copy(b[et]).add(p).add(S),Ht(y.x,y.y,y.z)):Ht(ut.x,ut.y,d/h*et)}for(let et=g-1;et>=0;et--){let pt=et/g,ut=f*Math.cos(pt*Math.PI/2),Rt=m*Math.sin(pt*Math.PI/2)+v;for(let bt=0,Jt=D.length;bt<Jt;bt++){let Ot=H(D[bt],W[bt],Rt);Ht(Ot.x,Ot.y,d+ut)}for(let bt=0,Jt=P.length;bt<Jt;bt++){let Ot=P[bt];ot=j[bt];for(let re=0,ce=Ot.length;re<ce;re++){let _e=H(Ot[re],ot[re],Rt);M?Ht(_e.x,_e.y+b[h-1].y,b[h-1].x+ut):Ht(_e.x,_e.y,d+ut)}}}ct(),Dt();function ct(){let et=s.length/3;if(u){let pt=0,ut=z*pt;for(let Rt=0;Rt<Z;Rt++){let bt=zt[Rt];Pe(bt[2]+ut,bt[1]+ut,bt[0]+ut)}pt=h+g*2,ut=z*pt;for(let Rt=0;Rt<Z;Rt++){let bt=zt[Rt];Pe(bt[0]+ut,bt[1]+ut,bt[2]+ut)}}else{for(let pt=0;pt<Z;pt++){let ut=zt[pt];Pe(ut[2],ut[1],ut[0])}for(let pt=0;pt<Z;pt++){let ut=zt[pt];Pe(ut[0]+z*h,ut[1]+z*h,ut[2]+z*h)}}i.addGroup(et,s.length/3-et,0)}function Dt(){let et=s.length/3,pt=0;Mt(D,pt),pt+=D.length;for(let ut=0,Rt=P.length;ut<Rt;ut++){let bt=P[ut];Mt(bt,pt),pt+=bt.length}i.addGroup(et,s.length/3-et,1)}function Mt(et,pt){let ut=et.length;for(;--ut>=0;){let Rt=ut,bt=ut-1;bt<0&&(bt=et.length-1);for(let Jt=0,Ot=h+g*2;Jt<Ot;Jt++){let re=z*Jt,ce=z*(Jt+1),_e=pt+Rt+re,B=pt+bt+re,Xe=pt+bt+ce,ae=pt+Rt+ce;Gt(_e,B,Xe,ae)}}}function Ht(et,pt,ut){l.push(et),l.push(pt),l.push(ut)}function Pe(et,pt,ut){ie(et),ie(pt),ie(ut);let Rt=s.length/3,bt=_.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);fe(bt[0]),fe(bt[1]),fe(bt[2])}function Gt(et,pt,ut,Rt){ie(et),ie(pt),ie(Rt),ie(pt),ie(ut),ie(Rt);let bt=s.length/3,Jt=_.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);fe(Jt[0]),fe(Jt[1]),fe(Jt[3]),fe(Jt[1]),fe(Jt[2]),fe(Jt[3])}function ie(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function fe(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Qm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sl[s.type]().fromJSON(s)),new n(i,t.options)}},Km={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-d),new nt(u,1-m),new nt(v,1-x)]:[new nt(o,1-l),new nt(h,1-d),new nt(f,1-m),new nt(g,1-x)]}};function Qm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ls=class n extends Pa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},zi=class n extends Ae{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new L,u=new nt,f=new L,m=new L,v=new L,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,f.x=x*1,f.y=-g,f.z=x*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,f.x=x*1,f.y=-g,f.z=x*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=e;_++){let b=i+_*h*s,M=Math.sin(b),A=Math.cos(b);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*M,d.y=t[S].y,d.z=t[S].x*A,a.push(d.x,d.y,d.z),u.x=_/e,u.y=S/(t.length-1),o.push(u.x,u.y);let p=l[3*S+0]*M,y=l[3*S+1],R=l[3*S+0]*A;c.push(p,y,R)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let M=b+_*t.length,A=M,S=M+t.length,p=M+t.length+1,y=M+1;r.push(A,S,y),r.push(p,y,S)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Cr=class n extends Pa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Hi=class n extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],v=[],g=[];for(let x=0;x<h;x++){let _=x*u-a;for(let b=0;b<c;b++){let M=b*d-r;m.push(M,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let b=_+c*x,M=_+c*(x+1),A=_+1+c*(x+1),S=_+1+c*x;f.push(b,M,S),f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ha=class n extends Ae{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new L,m=new nt;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let x=r+g/i*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<s;v++){let g=v*(i+1);for(let x=0;x<i;x++){let _=x+g,b=_,M=_+i+1,A=_+i+2,S=_+1;o.push(b,M,S),o.push(M,A,S)}}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ge=class n extends Ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,f=[],m=[],v=[],g=[];for(let x=0;x<=i;x++){let _=[],b=x/i,M=a+b*o,A=t*Math.cos(M),S=Math.sqrt(t*t-A*A),p=0;x===0&&a===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let y=0;y<=e;y++){let R=y/e,w=s+R*r;d.x=-S*Math.cos(w),d.y=A,d.z=S*Math.sin(w),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(R+p,1-b),_.push(c++)}h.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){let b=h[x][_+1],M=h[x][_],A=h[x+1][_],S=h[x+1][_+1];(x!==0||a>0)&&f.push(b,M,S),(x!==i-1||l<Math.PI)&&f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ds=class n extends Ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new L,f=new L,m=new L;for(let v=0;v<=i;v++){let g=a+v/i*o;for(let x=0;x<=s;x++){let _=x/s*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(x/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=s;g++){let x=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(x,_,M),l.push(_,b,M)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ss=class n extends Ae{constructor(t=new Ua(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new nt,h=new L,d=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(f,2));function v(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),_(),x()}function g(b){h=t.getPointAt(b/e,h);let M=a.normals[b],A=a.binormals[b];for(let S=0;S<=s;S++){let p=S/s*Math.PI*2,y=Math.sin(p),R=-Math.cos(p);l.x=R*M.x+y*A.x,l.y=R*M.y+y*A.y,l.z=R*M.z+y*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let A=(s+1)*(b-1)+(M-1),S=(s+1)*b+(M-1),p=(s+1)*b+M,y=(s+1)*(b-1)+M;m.push(A,S,y),m.push(S,p,y)}}function _(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Sl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vf(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function vf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function du(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var _p={clone:zs,merge:vn},tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Kt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tl=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var In=class extends Fi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Nt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var wl=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:r=t,o=2*e-i;break;case Ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:a=t,l=2*i-e;break;case Ih:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),v=m*m,g=v*m,x=-u*g+2*u*v-u*m,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,b=(-1-f)*g+(1.5+f)*v+.5*m,M=f*g-f*v;for(let A=0;A!==o;++A)r[A]=x*a[h+A]+_*a[c+A]+b*a[l+A]+M*a[d+A];return r}},Cl=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Il=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pl=class extends rs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],x=f*u+m*2,_=d[x],b=d[x+1],M=t*u+m*2,A=h[M],S=h[M+1],p=ig(i,e,_,A,s);r[m]=vp(p,v,b,S,g)}return r}};function vp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function ng(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ig(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=vp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=ng(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),tl(t.settings)&&(i.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break;case Ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;tl(this.settings)&&(yf(this.settings.inTangents,t),yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;tl(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&rm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let v=e[d+m];if(v!==e[u+m]||v!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Mf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=pl;var as=class extends Vn{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ga;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};Ll.prototype.ValueTypeName="color";var Dl=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="number";var Nl=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ve.slerpFlat(r,0,a,c-o,a,c,l);return r}},Va=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Vn{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ga;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};Ul.prototype.ValueTypeName="vector";var Fl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new Fl,Ol=class{constructor(t){this.manager=t!==void 0?t:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ns=class extends Ga{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wh=new Kt,bf=new L,Sf=new L,Bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(bf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},el=new L,nl=new Ve,ui=new L,Wa=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(el,nl,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new L,Ef=new nt,Tf=new nt,_n=class extends Wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Ef,Tf),e.subVectors(Tf,Ef)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xa=class extends Wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nh=class extends Bl{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ur=-90,dr=1,Ir=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new _n(ur,dr,t,e);r.layers=this.layers,this.add(r);let a=new _n(ur,dr,t,e);a.layers=this.layers,this.add(a);let o=new _n(ur,dr,t,e);o.layers=this.layers,this.add(o);let l=new _n(ur,dr,t,e);l.layers=this.layers,this.add(l);let c=new _n(ur,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},kl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",sg=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",rg="[^"+fu.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",pu),og=/(WCOD+)?/.source.replace("WCOD",rg),lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),hg=new RegExp("^"+ag+og+lg+cg+"$"),ug=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],Uh=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sg,"")}static parseTrackName(t){let e=hg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ug.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(i)||il.includes(e.objectIndex)||il.includes(s)||il.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Uh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);var wf=new Kt,qa=class{constructor(t,e,i=0,s=1/0){this.ray=new Ea(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Vt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wf),this}intersectObject(t,e=!0,i=[]){return Fh(t,this,i,e),i.sort(Af),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Fh(t[s],this,i,e);return i.sort(Af),i}};function Af(n,t){return n.distance-t.distance}function Fh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Fh(r[a],t,e,!0)}}var yu=class yu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};yu.prototype.isMatrix2=!0;var Oh=yu;function mu(n,t,e,i){let s=dg(i);switch(e){case su:return n*t;case Nr:return n*t/s.components*s.byteLength;case Xl:return n*t/s.components*s.byteLength;case hs:return n*t*2/s.components*s.byteLength;case ql:return n*t*2/s.components*s.byteLength;case ru:return n*t*3/s.components*s.byteLength;case si:return n*t*4/s.components*s.byteLength;case Yl:return n*t*4/s.components*s.byteLength;case $a:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case Kl:return Math.max(n,16)*Math.max(t,8)/4;case Zl:case Jl:return Math.max(n,8)*Math.max(t,8)/2;case Ql:case jl:case ec:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tc:case ja:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _c:case vc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case to:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dg(n){switch(n){case Pn:case tu:return{byteLength:1,components:1};case Dr:case eu:case ii:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case ni:case Vl:case En:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _g(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let v=u[f],g=u[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,v=u.length;m<v;m++){let g=u[m];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Dg=`#ifdef USE_BUMPMAP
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Vg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,hx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,gx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,xx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rx=`#if defined( USE_POINTS_UV )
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
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,Vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,n_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,i_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,x_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,__=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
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
}`,M_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`#include <common>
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
}`,T_=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,w_=`#define DISTANCE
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
}`,A_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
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
}`,L_=`#include <common>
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
}`,D_=`uniform vec3 diffuse;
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
}`,N_=`#define LAMBERT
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
#include <envmap_physical_pars_fragment>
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
}`,O_=`#define MATCAP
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
}`,B_=`#define NORMAL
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
}`,k_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,z_=`#define PHONG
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
}`,H_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,V_=`#define STANDARD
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
}`,G_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,W_=`#define TOON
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
}`,X_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,J_=`uniform float rotation;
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
}`,ee={alphahash_fragment:vg,alphahash_pars_fragment:yg,alphamap_fragment:Mg,alphamap_pars_fragment:bg,alphatest_fragment:Sg,alphatest_pars_fragment:Eg,aomap_fragment:Tg,aomap_pars_fragment:wg,batching_pars_vertex:Ag,batching_vertex:Rg,begin_vertex:Cg,beginnormal_vertex:Ig,bsdfs:Pg,iridescence_fragment:Lg,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Ng,clipping_planes_pars_fragment:Ug,clipping_planes_pars_vertex:Fg,clipping_planes_vertex:Og,color_fragment:Bg,color_pars_fragment:kg,color_pars_vertex:zg,color_vertex:Hg,common:Vg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Wg,displacementmap_vertex:Xg,emissivemap_fragment:qg,emissivemap_pars_fragment:Yg,colorspace_fragment:Zg,colorspace_pars_fragment:$g,envmap_fragment:Jg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:Qg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:hx,envmap_vertex:tx,fog_vertex:ex,fog_pars_vertex:nx,fog_fragment:ix,fog_pars_fragment:sx,gradientmap_pars_fragment:rx,lightmap_pars_fragment:ax,lights_lambert_fragment:ox,lights_lambert_pars_fragment:lx,lights_pars_begin:cx,lights_toon_fragment:ux,lights_toon_pars_fragment:dx,lights_phong_fragment:fx,lights_phong_pars_fragment:px,lights_physical_fragment:mx,lights_physical_pars_fragment:gx,lights_fragment_begin:xx,lights_fragment_maps:_x,lights_fragment_end:vx,lightprobes_pars_fragment:yx,logdepthbuf_fragment:Mx,logdepthbuf_pars_fragment:bx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:Ex,map_fragment:Tx,map_pars_fragment:wx,map_particle_fragment:Ax,map_particle_pars_fragment:Rx,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Px,morphcolor_vertex:Lx,morphnormal_vertex:Dx,morphtarget_pars_vertex:Nx,morphtarget_vertex:Ux,normal_fragment_begin:Fx,normal_fragment_maps:Ox,normal_pars_fragment:Bx,normal_pars_vertex:kx,normal_vertex:zx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Vx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Wx,iridescence_pars_fragment:Xx,opaque_fragment:qx,packing:Yx,premultiplied_alpha_fragment:Zx,project_vertex:$x,dithering_fragment:Jx,dithering_pars_fragment:Kx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:jx,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:e_,shadowmap_vertex:n_,shadowmask_pars_fragment:i_,skinbase_vertex:s_,skinning_pars_vertex:r_,skinning_vertex:a_,skinnormal_vertex:o_,specularmap_fragment:l_,specularmap_pars_fragment:c_,tonemapping_fragment:h_,tonemapping_pars_fragment:u_,transmission_fragment:d_,transmission_pars_fragment:f_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:x_,background_vert:__,background_frag:v_,backgroundCube_vert:y_,backgroundCube_frag:M_,cube_vert:b_,cube_frag:S_,depth_vert:E_,depth_frag:T_,distance_vert:w_,distance_frag:A_,equirect_vert:R_,equirect_frag:C_,linedashed_vert:I_,linedashed_frag:P_,meshbasic_vert:L_,meshbasic_frag:D_,meshlambert_vert:N_,meshlambert_frag:U_,meshmatcap_vert:F_,meshmatcap_frag:O_,meshnormal_vert:B_,meshnormal_frag:k_,meshphong_vert:z_,meshphong_frag:H_,meshphysical_vert:V_,meshphysical_frag:G_,meshtoon_vert:W_,meshtoon_frag:X_,points_vert:q_,points_frag:Y_,shadow_vert:Z_,shadow_frag:$_,sprite_vert:J_,sprite_frag:K_},io=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:Os});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=hn),new Ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new le(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Vi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ic(n,t,e){return new io(n,{minFilter:Gi,generateMipmaps:t,type:ii,colorSpace:xa,depthBuffer:e})}function Fr(n,t,e){return new Hn({name:n,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:We,blending:Os,depthTest:!1,depthWrite:!1})}function Mp(n){return Fr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bp(n){return Fr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q_=256,Sp=256,j_=512,Su=class{constructor(t){this._cubeMapGenerator=new Cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Tc(6/r),16),Q_),o=Math.min(2*a,Sp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ic(a,!1,!1),i.texture.minFilter=hn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=tv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Tc(s),Sp),j_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function tv(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var wt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Mi={basic:{uniforms:vn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:vn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:vn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:vn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:vn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:vn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:vn([wt.points,wt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:vn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:vn([wt.common,wt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:vn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:vn([wt.sprite,wt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:vn([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:vn([wt.lights,wt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Mi.physical={uniforms:vn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Ac={r:0,b:0,g:0},ev=new Kt,Gp=new $t;Gp.set(-1,0,0,0,1,0,0,0,1);function nv(n,t,e,i,s,r){let a=new Nt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Vi||p===cs||p===Ya||p===Za)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=t.get(S)}return S}function g(A){let S=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let y=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==y){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Su(n)),p.renderTarget=m.fromTexture(S,y,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function x(A){let S=!1,p=v(A);p===null?b(a,o):p&&p.isColor&&(b(p,1),S=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,S){let p=v(S);p&&p.isCubeTexture?(c===void 0&&(c=new le(new gi(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:zs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gp),c.material.toneMapped=ue.getTransfer(p.colorSpace)!==Me,(h!==p||d!==p.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new le(new Hi(2,2),new Hn({name:"BackgroundMaterial",uniforms:zs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ue.getTransfer(p.colorSpace)!==Me,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,S){A.getRGB(Ac,du(n)),e.buffers.color.setClear(Ac.r,Ac.g,Ac.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:x,addToRenderList:_,dispose:M}}function iv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(P,k,I,U,D){let H=!1,z=d(P,U,I,k);r!==z&&(r=z,c(r.object)),H=f(P,U,I,D),H&&m(P,U,I,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(P,k,I,U),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,k,I,U){let D=U.wireframe===!0,H=i[k.id];H===void 0&&(H={},i[k.id]=H);let z=P.isInstancedMesh===!0?P.id:0,$=H[z];$===void 0&&($={},H[z]=$);let W=$[I.id];W===void 0&&(W={},$[I.id]=W);let j=W[D];return j===void 0&&(j=u(l()),W[D]=j),j}function u(P){let k=[],I=[],U=[];for(let D=0;D<e;D++)k[D]=0,I[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:U,object:P,attributes:{},index:null}}function f(P,k,I,U){let D=r.attributes,H=k.attributes,z=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let ot=D[W],xt=H[W];if(xt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(xt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(xt=P.instanceColor)),ot===void 0||ot.attribute!==xt||xt&&ot.data!==xt.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function m(P,k,I,U){let D={},H=k.attributes,z=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let ot=H[W];ot===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor));let xt={};xt.attribute=ot,ot&&ot.data&&(xt.data=ot.data),D[W]=xt,z++}r.attributes=D,r.attributesNum=z,r.index=U}function v(){let P=r.newAttributes;for(let k=0,I=P.length;k<I;k++)P[k]=0}function g(P){x(P,0)}function x(P,k){let I=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;I[P]=1,U[P]===0&&(n.enableVertexAttribArray(P),U[P]=1),D[P]!==k&&(n.vertexAttribDivisor(P,k),D[P]=k)}function _(){let P=r.newAttributes,k=r.enabledAttributes;for(let I=0,U=k.length;I<U;I++)k[I]!==P[I]&&(n.disableVertexAttribArray(I),k[I]=0)}function b(P,k,I,U,D,H,z){z===!0?n.vertexAttribIPointer(P,k,I,D,H):n.vertexAttribPointer(P,k,I,U,D,H)}function M(P,k,I,U){v();let D=U.attributes,H=I.getAttributes(),z=k.defaultAttributeValues;for(let $ in H){let W=H[$];if(W.location>=0){let j=D[$];if(j===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let ot=j.normalized,xt=j.itemSize,zt=t.get(j);if(zt===void 0)continue;let Z=zt.buffer,at=zt.type,ct=zt.bytesPerElement,Dt=at===n.INT||at===n.UNSIGNED_INT||j.gpuType===Vl;if(j.isInterleavedBufferAttribute){let Mt=j.data,Ht=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Pe=j.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Gt=0;Gt<W.locationSize;Gt++)x(W.location+Gt,Mt.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Gt=0;Gt<W.locationSize;Gt++)g(W.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Gt=0;Gt<W.locationSize;Gt++)b(W.location+Gt,xt/W.locationSize,at,ot,Ht*ct,(Pe+xt/W.locationSize*Gt)*ct,Dt)}else{if(j.isInstancedBufferAttribute){for(let Mt=0;Mt<W.locationSize;Mt++)x(W.location+Mt,j.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)g(W.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Mt=0;Mt<W.locationSize;Mt++)b(W.location+Mt,xt/W.locationSize,at,ot,xt*ct,xt/W.locationSize*Mt*ct,Dt)}}else if(z!==void 0){let ot=z[$];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(W.location,ot);break;case 3:n.vertexAttrib3fv(W.location,ot);break;case 4:n.vertexAttrib4fv(W.location,ot);break;default:n.vertexAttrib1fv(W.location,ot)}}}}_()}function A(){R();for(let P in i){let k=i[P];for(let I in k){let U=k[I];for(let D in U){let H=U[D];for(let z in H)h(H[z].object),delete H[z];delete U[D]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let k=i[P.id];for(let I in k){let U=k[I];for(let D in U){let H=U[D];for(let z in H)h(H[z].object),delete H[z];delete U[D]}}delete i[P.id]}function p(P){for(let k in i){let I=i[k];for(let U in I){let D=I[U];if(D[P.id]===void 0)continue;let H=D[P.id];for(let z in H)h(H[z].object),delete H[z];delete D[P.id]}}}function y(P){for(let k in i){let I=i[k],U=P.isInstancedMesh===!0?P.id:0,D=I[U];if(D!==void 0){for(let H in D){let z=D[H];for(let $ in z)h(z[$].object),delete z[$];delete D[H]}delete I[U],Object.keys(I).length===0&&delete i[k]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function sv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==si&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Pn&&p!==En&&!y&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:A,samples:S}}function av(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ti,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,x=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,b=_*4,M=x.clippingState||null;l.value=M,M=h(m,u,b,f);for(let A=0;A!==b;++A)M[A]=e[A];x.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let x=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,M=f;b!==v;++b,M+=4)a.copy(d[b]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ep=256,ov=3,lv=20,Wp=256,Xp=16,cv=3,hv=new L,uv=new Nt,Pc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=hv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(uv));let g=new Ir(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ep,Tc(t))}_fromTexture(t,e){t.mapping===Vi||t.mapping===cs?this._setSize(t.image.length===0?Ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ic(t,!1,!1),i=Math.log2(t)-ov;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ic(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=fv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-cv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=pv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function dv(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fv(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pv(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ya||f===Za)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new io(m.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Ya||f===Za,v=f===Vi||f===cs;if(m||v){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new Pc(n)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Pc(n)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Ya?u.mapping=Vi:f===Za&&(u.mapping=cs),u}function l(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function gv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fi("WebGLRenderer: "+i+" extension not supported."),s}}}function xv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],n.ARRAY_BUFFER)}function d(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,b=g.count>=65535?Sr:br,M=new b(Math.ceil(_/3)*6,1),A=M.array;if(v!==null){let p=v.array;x=v.version;for(let y=0,R=0;y<_;y+=3){let w=p[y+0],P=p[y+1],k=p[y+2];A[R++]=w,A[R++]=P,A[R++]=P,A[R++]=k,A[R++]=k,A[R++]=w}}else{x=g.version;for(let p=0,y=0;p<_;p+=3){let R=p+0,w=p+1,P=p+2;A[y++]=R,A[y++]=w,A[y++]=w,A[y++]=P,A[y++]=P,A[y++]=R}}M.version=x;let S=r.get(m);S&&t.remove(S),r.set(m,M)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function _v(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function yv(n,t,e){let i=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let M=o.attributes.position.count*b,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*A*4*d),p=new Ma(S,M,A,d);p.type=En,p.needsUpdate=!0;let y=b*4;for(let w=0;w<d;w++){let P=g[w],k=x[w],I=_[w],U=M*A*4*w;for(let D=0;D<P.count;D++){let H=D*y;f===!0&&(s.fromBufferAttribute(P,D),S[U+H+0]=s.x,S[U+H+1]=s.y,S[U+H+2]=s.z,S[U+H+3]=0),m===!0&&(s.fromBufferAttribute(k,D),S[U+H+4]=s.x,S[U+H+5]=s.y,S[U+H+6]=s.z,S[U+H+7]=0),v===!0&&(s.fromBufferAttribute(I,D),S[U+H+8]=s.x,S[U+H+9]=s.y,S[U+H+10]=s.z,S[U+H+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new nt(M,A)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Mv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var bv={[Xh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[Jh]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function Sv(n,t,e,i,s,r){let a=new kn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let d=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new le(h,d),f=new Xa(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,_=null,b=[],M=!1,A=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let y=0;y<b.length;y++){let R=b[y];R.setSize&&R.setSize(S,p)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let p=a.width,y=a.height;b.length>0&&o===null&&(o=new kn(p,y,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new kn(p,y,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ki(p,y),r===!0&&(c.format=vi,c.type=ks)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<b.length;w++){let P=b[w];P.setSize&&P.setSize(p,y),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,p){if(g||S.toneMapping===_i&&b.length===0)return!1;if(_=p,p!==null){let y=p.width,R=p.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return M===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=_i,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=x,g=!0;let p=performance.now(),y=(p-A)/1e3;A=p;let R=a,w=o;for(let P=0;P<b.length;P++){let k=b[P];k.enabled!==!1&&(k.render(S,w,R,y),k.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,d.defines={},ue.getTransfer(m)===Me&&(d.defines.SRGB_TRANSFER="");let P=bv[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(_),S.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var qp=new bn,Yp=new ki(1,1),Zp=new wa(1),$p=new Ma,Jp=new _l,Kp=new Ta,Tp=[],wp=[],Ap=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function Or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Lc(n,t){let e=wp[t];e===void 0&&(e=new Int32Array(t),wp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function Rv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;Cp.set(i),n.uniformMatrix2fv(this.addr,!1,Cp),je(e,i)}}function Cv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;Rp.set(i),n.uniformMatrix3fv(this.addr,!1,Rp),je(e,i)}}function Iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;Ap.set(i),n.uniformMatrix4fv(this.addr,!1,Ap),je(e,i)}}function Pv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function Dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function Uv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function Dc(n){return n.version===0&&(n.compareFunction=lu,n.needsUpdate=!0),n}function kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dc(Yp):r=qp,e.setTexture2D(t||r,s)}function zv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jp,s)}function Hv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dc(Zp):r=Kp,e.setTextureCube(t||r,s)}function Vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$p,s)}function Gv(n){switch(n){case 5126:return Ev;case 35664:return Tv;case 35665:return wv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Iv;case 5124:case 35670:return Pv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Vv}}function Wv(n,t){n.uniform1fv(this.addr,t)}function Xv(n,t){let e=Or(t,this.size,2);n.uniform2fv(this.addr,e)}function qv(n,t){let e=Or(t,this.size,3);n.uniform3fv(this.addr,e)}function Yv(n,t){let e=Or(t,this.size,4);n.uniform4fv(this.addr,e)}function Zv(n,t){let e=Or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $v(n,t){let e=Or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jv(n,t){let e=Or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kv(n,t){n.uniform1iv(this.addr,t)}function Qv(n,t){n.uniform2iv(this.addr,t)}function jv(n,t){n.uniform3iv(this.addr,t)}function ty(n,t){n.uniform4iv(this.addr,t)}function ey(n,t){n.uniform1uiv(this.addr,t)}function ny(n,t){n.uniform2uiv(this.addr,t)}function iy(n,t){n.uniform3uiv(this.addr,t)}function sy(n,t){n.uniform4uiv(this.addr,t)}function ry(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Dc(Yp):a=qp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ay(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jp,r[a])}function oy(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Dc(Zp):a=Kp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ly(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$p,r[a])}function cy(n){switch(n){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return $v;case 35676:return Jv;case 5124:case 35670:return Kv;case 35667:case 35671:return Qv;case 35668:case 35672:return jv;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}var Eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Gv(e.type)}},Tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}},wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function Ip(n,t){n.seq.push(t),n.map[t.id]=t}function hy(n,t,e){let i=n.name,s=i.length;for(Mu.lastIndex=0;;){let r=Mu.exec(i),a=Mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ip(e,c===void 0?new Eu(o,n,t):new Tu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new wu(o),Ip(e,d)),e=d}}}var Ur=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);hy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Pp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var uy=37297,dy=0;function fy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Lp=new $t;function py(n){ue._getMatrix(Lp,ue.workingColorSpace,n);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fy(n.getShaderSource(t),o)}else return r}function my(n,t){let e=py(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gy={[Xh]:"Linear",[qh]:"Reinhard",[Yh]:"Cineon",[Zh]:"ACESFilmic",[Jh]:"AgX",[Kh]:"Neutral",[$h]:"Custom"};function xy(n,t){let e=gy[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rc=new L;function _y(){ue.getLuminanceCoefficients(Rc);let n=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function yy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function My(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function no(n){return n!==""}function Np(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Up(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var by=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(n){return n.replace(by,Sy)}function Sy(n,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(n){return n.replace(Ey,Ty)}function Ty(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var wy={[Fs]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function Ay(n){return wy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ry={[cs]:"ENVMAP_MODE_REFRACTION"};function Cy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ry[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iy={[Wh]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function Py(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Iy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ly(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ay(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cy(e),d=Py(e),u=vy(e),f=yy(r),m=s.createProgram(),v,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(no).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(no).join(`
`),g.length>0&&(g+=`
`)):(v=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),g=[Op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ee.tonemapping_pars_fragment:"",e.toneMapping!==_i?xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,my("linearToOutputTexel",e.outputColorSpace),_y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),a=Au(a),a=Np(a,e),a=Up(a,e),o=Au(o),o=Np(o,e),o=Up(o,e),a=Fp(a),o=Fp(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+v+a,b=x+g+o,M=Pp(s,s.VERTEX_SHADER,_),A=Pp(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(w){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(A)||"",U=P.trim(),D=k.trim(),H=I.trim(),z=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,A);else{let W=Dp(s,M,"vertex"),j=Dp(s,A,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+W+`
`+j)}else U!==""?qt("WebGLProgram: Program Info Log:",U):(D===""||H==="")&&($=!1);$&&(w.diagnostics={runnable:z,programLog:U,vertexShader:{log:D,prefix:v},fragmentShader:{log:H,prefix:g}})}s.deleteShader(M),s.deleteShader(A),p=new Ur(s,m),y=My(s,m)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,uy)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var Dy=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cu(t),e.set(t,i)),i}},Cu=class{constructor(t){this.id=Dy++,this.code=t,this.usedTimes=0}};function Ny(n){return n===hs||n===ja||n===to}function Uy(n,t,e,i,s,r){let a=new _r,o=new Ru,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,y,R,w,P,k){let I=w.fog,U=P.geometry,D=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||D,H),$=u[p.type],W=i.precision;p.precision!==null&&(W=i.getMaxPrecision(p.precision),W!==p.precision&&qt("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ot=j!==void 0?j.length:0,xt=0;U.morphAttributes.position!==void 0&&(xt=1),U.morphAttributes.normal!==void 0&&(xt=2),U.morphAttributes.color!==void 0&&(xt=3);let zt,Z,at,ct;if($){let Tt=Mi[$];zt=Tt.vertexShader,Z=Tt.fragmentShader}else{zt=p.vertexShader,Z=p.fragmentShader;let Tt=o.getVertexShaderStage(p),te=o.getFragmentShaderStage(p);o.update(p,Tt,te),at=Tt.id,ct=te.id}let Dt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Ht=P.isInstancedMesh===!0,Pe=P.isBatchedMesh===!0,Gt=!!p.map,ie=!!p.matcap,fe=!!z,et=fe&&z.isPMREMTexture===!0,pt=!!p.aoMap,ut=!!p.lightMap,Rt=!!p.bumpMap&&p.wireframe===!1,bt=!!p.normalMap,Jt=!!p.displacementMap,Ot=!!p.emissiveMap,re=!!p.metalnessMap,ce=!!p.roughnessMap,_e=p.anisotropy>0,B=p.clearcoat>0,Xe=p.diffuseRoughness>0,ae=p.dispersion>0,Te=p.retroreflectivity>0,dt=p.iridescence>0,ze=p.sheen>0,Wt=p.transmission>0,Zt=_e&&!!p.anisotropyMap,C=B&&!!p.clearcoatMap,E=B&&!!p.clearcoatNormalMap,V=B&&!!p.clearcoatRoughnessMap,it=Xe&&!!p.diffuseRoughnessMap,tt=dt&&!!p.iridescenceMap,ft=dt&&!!p.iridescenceThicknessMap,_t=ze&&!!p.sheenColorMap,K=ze&&!!p.sheenRoughnessMap,Q=!!p.specularMap,mt=!!p.specularColorMap,It=!!p.specularIntensityMap,N=Wt&&!!p.transmissionMap,J=Wt&&!!p.thicknessMap,st=!!p.gradientMap,ht=!!p.alphaMap,St=p.alphaTest>0,Et=!!p.alphaHash,Xt=!!p.extensions,rt=_i;p.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Qt=et?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ft={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:zt,fragmentShader:Z,defines:p.defines,customVertexShaderID:at,customFragmentShaderID:ct,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Pe,batchingColor:Pe&&P._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&P.instanceColor!==null,instancingMorph:Ht&&P.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Gt,matcap:ie,envMap:fe,envMapMode:fe&&z.mapping,envMapPMREM:et,envMapMaxLod:et?Qt.length-1:null,envMapSize:et?Qt[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Rt,normalMap:bt,displacementMap:Jt,emissiveMap:Ot,normalMapObjectSpace:bt&&p.normalMapType===jf,normalMapTangentSpace:bt&&p.normalMapType===Ec,packedNormalMap:bt&&p.normalMapType===Ec&&Ny(p.normalMap.format),metalnessMap:re,roughnessMap:ce,anisotropy:_e,anisotropyMap:Zt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:Xe,diffuseRoughnessMap:it,dispersion:ae,retroreflection:Te,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:ze,sheenColorMap:_t,sheenRoughnessMap:K,specularMap:Q,specularColorMap:mt,specularIntensityMap:It,transmission:Wt,transmissionMap:N,thicknessMap:J,gradientMap:st,opaque:p.transparent===!1&&p.blending===Lr&&p.alphaToCoverage===!1,alphaMap:ht,alphaTest:St,alphaHash:Et,combine:p.combine,mapUv:Gt&&f(p.map.channel),aoMapUv:pt&&f(p.aoMap.channel),lightMapUv:ut&&f(p.lightMap.channel),bumpMapUv:Rt&&f(p.bumpMap.channel),normalMapUv:bt&&f(p.normalMap.channel),displacementMapUv:Jt&&f(p.displacementMap.channel),emissiveMapUv:Ot&&f(p.emissiveMap.channel),metalnessMapUv:re&&f(p.metalnessMap.channel),roughnessMapUv:ce&&f(p.roughnessMap.channel),anisotropyMapUv:Zt&&f(p.anisotropyMap.channel),clearcoatMapUv:C&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(p.sheenRoughnessMap.channel),specularMapUv:Q&&f(p.specularMap.channel),specularColorMapUv:mt&&f(p.specularColorMap.channel),specularIntensityMapUv:It&&f(p.specularIntensityMap.channel),transmissionMapUv:N&&f(p.transmissionMap.channel),thicknessMapUv:J&&f(p.thicknessMap.channel),alphaMapUv:ht&&f(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(bt||_e),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Gt||ht),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&bt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:xt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Gt&&p.map.isVideoTexture===!0&&ue.getTransfer(p.map.colorSpace)===Me,decodeVideoTextureEmissive:Ot&&p.emissiveMap.isVideoTexture===!0&&ue.getTransfer(p.emissiveMap.colorSpace)===Me,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===$e,flipSided:p.side===We,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Xt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&p.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let R in p.defines)y.push(R),y.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(g(y,p),x(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function x(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let y=u[p.type],R;if(y){let w=Mi[y];R=_p.clone(w.uniforms)}else R=p.uniforms;return R}function b(p,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new Ly(n,y,p,s),c.push(R),h.set(y,R)),R}function M(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:S}}function Fy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Oy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Bp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,v,g,x){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:x},n[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=x),t++,_}function l(u,f,m,v,g,x,_){_.reversedDepth===!0&&(g=-g);let b=o(u,f,m,v,g,x);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,f,m,v,g,x){let _=o(u,f,m,v,g,x);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||Oy),i.length>1&&i.sort(f||Bp),s.length>1&&s.sort(f||Bp)}function d(){for(let u=t,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function By(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new kp,n.set(i,[a])):s>=r.length?(a=new kp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ky(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Nt};break;case"SpotLight":e={position:new L,direction:new L,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function zy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hy=0;function Vy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gy(n){let t=new ky,e=zy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Kt,a=new Kt;function o(c){let h=0,d=0,u=0,f=0,m=0,v=0,g=0,x=0,_=0,b=0,M=0,A=0,S=0,p=0,y=0,R=0;c.sort(Vy);for(let P=0,k=c.length;P<k;P++){let I=c[P],U=I.color,D=I.intensity,H=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hs?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*D,d+=U.g*D,u+=U.b*D;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=z;let ot=W.getViewportCount();for(let xt=0;xt<ot;xt++)i.sunShadowMatrix[v+xt]=W.getMatrix(xt),i.sunShadowCascade[v+xt]=W._cascadeData[xt];v+=ot,m++}i.sun[f]=$,f++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=I.shadow.matrix,A++}i.directional[g]=$,g++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(U).multiplyScalar(D),$.distance=H,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[_]=$;let W=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,W.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[_]=W.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=z,p++}_++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(U).multiplyScalar(D),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=$,b++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=I.shadow.matrix,S++}i.point[x]=$,x++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(D),$.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[M]=$,M++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let w=i.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==x||w.spotLength!==_||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==m||w.numDirectionalShadows!==A||w.numPointShadows!==S||w.numSpotShadows!==p||w.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=b,i.point.length=x,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,w.sunLength=f,w.directionalLength=g,w.pointLength=x,w.spotLength=_,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=m,w.numDirectionalShadows=A,w.numPointShadows=S,w.numSpotShadows=p,w.numSpotMaps=y,i.version=Hy++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0,g=0,x=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let M=c[_];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),u++}else if(M.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function zp(n){let t=new Gy(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zp(n),t.set(s,[o])):r>=a.length?(o=new zp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Zy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Hp=new Kt,eo=new L,bu=new L;function $y(n,t,e){let i=new is,s=new nt,r=new nt,a=new be,o=new wl,l=new Al,c={},h=e.maxTextureSize,d={[ls]:We,[We]:ls,[$e]:$e},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ae;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let x=this.type;this.render=function(S,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===If&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let R=n.getRenderTarget(),w=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Os),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=x!==this.type;I&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(D=>D.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,D=S.length;U<D;U++){let H=S[U],z=H.shadow;if(z===void 0){qt("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Pr){if(H.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new kn(s.x,s.y,{format:hs,type:ii,minFilter:hn,magFilter:hn,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new ki(s.x,s.y,En),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=pi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ne,z.map.depthTexture.magFilter=Ne}else H.isPointLight?(z.map=new io(s.x),z.map.depthTexture=new wa(s.x,ni)):(z.map=new kn(s.x,s.y),z.map.depthTexture=new ki(s.x,s.y,ni)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=pi,this.type===Fs?(z.map.depthTexture.compareFunction=W?ou:au,z.map.depthTexture.minFilter=hn,z.map.depthTexture.magFilter=hn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ne,z.map.depthTexture.magFilter=Ne);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,y);let ot=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let xt=0;xt<j;xt++){let zt=z.getCamera(xt);if(H.isPointLight){let Z=z.camera,at=z.matrix,ct=H.distance||Z.far;ct!==Z.far&&(Z.far=ct,Z.updateProjectionMatrix()),eo.setFromMatrixPosition(H.matrixWorld),Z.position.copy(eo),bu.copy(Z.position),bu.add(Yy[xt]),Z.up.copy(Zy[xt]),Z.lookAt(bu),Z.updateMatrixWorld(),at.makeTranslation(-eo.x,-eo.y,-eo.z),Hp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Hp,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,xt),n.clear();else{xt===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(xt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}i=z.getFrustum(xt),M(p,y,zt,H,ot,this.type)}z.isPointLightShadow!==!0&&this.type===Pr&&_(z,y),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(R,w,P)};function _(S,p){let y=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(s.x,s.y,{format:hs,type:ii}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,y,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,y,f,v,null)}function b(S,p,y,R){let w=null,P=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)w=P;else if(w=y.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let k=w.uuid,I=p.uuid,U=c[k];U===void 0&&(U={},c[k]=U);let D=U[I];D===void 0&&(D=w.clone(),U[I]=D,p.addEventListener("dispose",A)),w=D}if(w.visible=p.visible,w.wireframe=p.wireframe,R===Pr?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:d[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let k=n.properties.get(w);k.light=y}return w}function M(S,p,y,R,w,P){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Pr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let U=t.update(S),D=S.material;if(Array.isArray(D)){let H=U.groups;for(let z=0,$=H.length;z<$;z++){let W=H[z],j=D[W.materialIndex];if(j&&j.visible){let ot=b(S,j,R,P);S.onBeforeShadow(n,S,p,y,U,ot,W),n.renderBufferDirect(y,null,U,ot,S,W),S.onAfterShadow(n,S,p,y,U,ot,W)}}}else if(D.visible){let H=b(S,D,R,P);S.onBeforeShadow(n,S,p,y,U,H,null),n.renderBufferDirect(y,null,U,H,S,null),S.onAfterShadow(n,S,p,y,U,H,null)}}let I=S.children;for(let U=0,D=I.length;U<D;U++)M(I[U],p,y,R,w,P)}function A(S){S.target.removeEventListener("dispose",A);for(let y in c){let R=c[y],w=S.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function Jy(n,t){function e(){let N=!1,J=new be,st=null,ht=new be(0,0,0,0);return{setMask:function(St){st!==St&&!N&&(n.colorMask(St,St,St,St),st=St)},setLocked:function(St){N=St},setClear:function(St,Et,Xt,rt,Qt){Qt===!0&&(St*=rt,Et*=rt,Xt*=rt),J.set(St,Et,Xt,rt),ht.equals(J)===!1&&(n.clearColor(St,Et,Xt,rt),ht.copy(J))},reset:function(){N=!1,st=null,ht.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,st=null,ht=null,St=null;return{setReversed:function(Et){if(J!==Et){let Xt=t.get("EXT_clip_control");Et?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),J=Et;let rt=St;St=null,this.setClear(rt)}},getReversed:function(){return J},setTest:function(Et){Et?Mt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(Et){st!==Et&&!N&&(n.depthMask(Et),st=Et)},setFunc:function(Et){if(J&&(Et=cp[Et]),ht!==Et){switch(Et){case al:n.depthFunc(n.NEVER);break;case ol:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case cl:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Et}},setLocked:function(Et){N=Et},setClear:function(Et){St!==Et&&(St=Et,J&&(Et=1-Et),n.clearDepth(Et))},reset:function(){N=!1,st=null,ht=null,St=null,J=!1}}}function s(){let N=!1,J=null,st=null,ht=null,St=null,Et=null,Xt=null,rt=null,Qt=null;return{setTest:function(Ft){N||(Ft?Mt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Ft){J!==Ft&&!N&&(n.stencilMask(Ft),J=Ft)},setFunc:function(Ft,Tt,te){(st!==Ft||ht!==Tt||St!==te)&&(n.stencilFunc(Ft,Tt,te),st=Ft,ht=Tt,St=te)},setOp:function(Ft,Tt,te){(Et!==Ft||Xt!==Tt||rt!==te)&&(n.stencilOp(Ft,Tt,te),Et=Ft,Xt=Tt,rt=te)},setLocked:function(Ft){N=Ft},setClear:function(Ft){Qt!==Ft&&(n.clearStencil(Ft),Qt=Ft)},reset:function(){N=!1,J=null,st=null,ht=null,St=null,Et=null,Xt=null,rt=null,Qt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],v=null,g=!1,x=null,_=null,b=null,M=null,A=null,S=null,p=null,y=new Nt(0,0,0),R=0,w=!1,P=null,k=null,I=null,U=null,D=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=$>=2);let j=null,ot={},xt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),Z=new be().fromArray(xt),at=new be().fromArray(zt);function ct(N,J,st,ht){let St=new Uint8Array(4),Et=n.createTexture();n.bindTexture(N,Et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<st;Xt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(J+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Et}let Dt={};Dt[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(pr),bt(!1),Jt(Bh),Mt(n.CULL_FACE),ut(Os);function Mt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ht(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Pe(N,J){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===J&&u[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),u[n.DRAW_FRAMEBUFFER]=J,u[n.READ_FRAMEBUFFER]=J,!0):u[N]===J?!1:(n.bindFramebuffer(N,J),u[N]=J,!0)}function Gt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function ie(N,J){let st=m,ht=!1;if(N){st=f.get(J),st===void 0&&(st=[],f.set(J,st));let St=N.textures;if(st.length!==St.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,Xt=St.length;Et<Xt;Et++)st[Et]=n.COLOR_ATTACHMENT0+Et;st.length=St.length,ht=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ht=!0);ht&&n.drawBuffers(st)}function fe(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let et={[Bs]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Df]:n.FUNC_REVERSE_SUBTRACT};et[Nf]=n.MIN,et[Uf]=n.MAX;let pt={[Ff]:n.ZERO,[Of]:n.ONE,[Bf]:n.SRC_COLOR,[Vh]:n.SRC_ALPHA,[Wf]:n.SRC_ALPHA_SATURATE,[Vf]:n.DST_COLOR,[zf]:n.DST_ALPHA,[kf]:n.ONE_MINUS_SRC_COLOR,[Gh]:n.ONE_MINUS_SRC_ALPHA,[Gf]:n.ONE_MINUS_DST_COLOR,[Hf]:n.ONE_MINUS_DST_ALPHA,[Xf]:n.CONSTANT_COLOR,[qf]:n.ONE_MINUS_CONSTANT_COLOR,[Yf]:n.CONSTANT_ALPHA,[Zf]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(N,J,st,ht,St,Et,Xt,rt,Qt,Ft){if(N===Os){g===!0&&(Ht(n.BLEND),g=!1);return}if(g===!1&&(Mt(n.BLEND),g=!0),N!==Pf){if(N!==x||Ft!==w){if((_!==Bs||A!==Bs)&&(n.blendEquation(n.FUNC_ADD),_=Bs,A=Bs),Ft)switch(N){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Vt("WebGLState: Invalid blending: ",N);break}else switch(N){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",N);break}b=null,M=null,S=null,p=null,y.set(0,0,0),R=0,x=N,w=Ft}return}St=St||J,Et=Et||st,Xt=Xt||ht,(J!==_||St!==A)&&(n.blendEquationSeparate(et[J],et[St]),_=J,A=St),(st!==b||ht!==M||Et!==S||Xt!==p)&&(n.blendFuncSeparate(pt[st],pt[ht],pt[Et],pt[Xt]),b=st,M=ht,S=Et,p=Xt),(rt.equals(y)===!1||Qt!==R)&&(n.blendColor(rt.r,rt.g,rt.b,Qt),y.copy(rt),R=Qt),x=N,w=!1}function Rt(N,J){N.side===$e?Ht(n.CULL_FACE):Mt(n.CULL_FACE);let st=N.side===We;J&&(st=!st),bt(st),N.blending===Lr&&N.transparent===!1?ut(Os):ut(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ht=N.stencilWrite;o.setTest(ht),ht&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function Jt(N){N!==Rf?(Mt(n.CULL_FACE),N!==k&&(N===Bh?n.cullFace(n.BACK):N===Cf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),k=N}function Ot(N){N!==I&&(z&&n.lineWidth(N),I=N)}function re(N,J,st){N?(Mt(n.POLYGON_OFFSET_FILL),(U!==J||D!==st)&&(U=J,D=st,a.getReversed()&&(J=-J,st=-st),n.polygonOffset(J,st))):Ht(n.POLYGON_OFFSET_FILL)}function ce(N){N?Mt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function _e(N){N===void 0&&(N=n.TEXTURE0+H-1),j!==N&&(n.activeTexture(N),j=N)}function B(N,J,st){st===void 0&&(j===null?st=n.TEXTURE0+H-1:st=j);let ht=ot[st];ht===void 0&&(ht={type:void 0,texture:void 0},ot[st]=ht),(ht.type!==N||ht.texture!==J)&&(j!==st&&(n.activeTexture(st),j=st),n.bindTexture(N,J||Dt[N]),ht.type=N,ht.texture=J)}function Xe(){let N=ot[j];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ae(){try{n.compressedTexImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function dt(){try{n.texSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function ze(){try{n.texSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function V(){try{n.texImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function it(){try{n.texImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function tt(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ft(N,J){d[N]!==J&&(n.pixelStorei(N,J),d[N]=J)}function _t(N){Z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function K(N){at.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function Q(N,J){let st=c.get(J);st===void 0&&(st=new WeakMap,c.set(J,st));let ht=st.get(N);ht===void 0&&(ht=n.getUniformBlockIndex(J,N.name),n.uniformBlockBinding(J,ht,ht),st.set(N,ht))}function mt(N,J,st){let St=c.get(J).get(N);l[St]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,st),l[St]=st)}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ot={},u={},l={},f=new WeakMap,m=[],v=null,g=!1,x=null,_=null,b=null,M=null,A=null,S=null,p=null,y=new Nt(0,0,0),R=0,w=!1,P=null,k=null,I=null,U=null,D=null,Z.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Ht,bindFramebuffer:Pe,getBoundFramebuffer:Gt,drawBuffers:ie,useProgram:fe,setBlending:ut,setMaterial:Rt,setFlipSided:bt,setCullFace:Jt,setLineWidth:Ot,setPolygonOffset:re,setScissorTest:ce,activeTexture:_e,bindTexture:B,unbindTexture:Xe,compressedTexImage2D:ae,compressedTexImage3D:Te,texImage2D:V,texImage3D:it,pixelStorei:ft,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:mt,texStorage2D:C,texStorage3D:E,texSubImage2D:dt,texSubImage3D:ze,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Zt,scissor:_t,viewport:K,reset:It}}function Ky(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,E){return g?new OffscreenCanvas(C,E):va("canvas")}function _(C,E,V){let it=1,tt=Zt(C);if((tt.width>V||tt.height>V)&&(it=V/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ft=Math.floor(it*tt.width),_t=Math.floor(it*tt.height);u===void 0&&(u=x(ft,_t));let K=E?x(ft,_t):u;return K.width=ft,K.height=_t,K.getContext("2d").drawImage(C,0,0,ft,_t),qt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ft+"x"+_t+")."),K}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function b(C){return C.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,E,V,it,tt,ft=!1){if(C!==null){if(n[C]!==void 0)return n[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _t;it&&(_t=t.get("EXT_texture_norm16"),_t||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8),V===n.UNSIGNED_SHORT&&_t&&(K=_t.R16_EXT),V===n.SHORT&&_t&&(K=_t.R16_SNORM_EXT)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),E===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8),V===n.UNSIGNED_SHORT&&_t&&(K=_t.RG16_EXT),V===n.SHORT&&_t&&(K=_t.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_SHORT&&_t&&(K=_t.RGB16_EXT),V===n.SHORT&&_t&&(K=_t.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),E===n.RGBA){let Q=ft?_a:ue.getTransfer(tt);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Q===Me?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&_t&&(K=_t.RGBA16_EXT),V===n.SHORT&&_t&&(K=_t.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function p(C,E){let V;return C?E===null||E===ni||E===ks?V=n.DEPTH24_STENCIL8:E===En?V=n.DEPTH32F_STENCIL8:E===Dr&&(V=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ni||E===ks?V=n.DEPTH_COMPONENT24:E===En?V=n.DEPTH_COMPONENT32F:E===Dr&&(V=n.DEPTH_COMPONENT16),V}function y(C,E){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ne&&C.minFilter!==hn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);i.get(C).__ref=E,m.add(E),v.register(C,E,E)}function w(C){let E=i.get(C).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function P(C){I(C.target)}function k(C){U(C.target)}function I(C){C.removeEventListener("dispose",P),w(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function U(C){C.removeEventListener("dispose",k),w(C),$(C)}function D(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):I(E))}m.clear(),d.clear()}function H(C){let E=i.get(C);if(E.__webglInit===void 0)return;let V=C.source,it=f.get(V);if(it){let tt=it[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(C),Object.keys(it).length===0&&f.delete(V)}i.remove(C)}function z(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let V=C.source,it=f.get(V);delete it[E.__cacheKey],a.memory.textures--}function $(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&I(V),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let ft=0;ft<E.__webglFramebuffer[tt].length;ft++)n.deleteFramebuffer(E.__webglFramebuffer[tt][ft]);else n.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)n.deleteFramebuffer(E.__webglFramebuffer[tt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let it=C.textures;for(let tt=0,ft=it.length;tt<ft;tt++){let _t=i.get(it[tt]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),a.memory.textures--),i.remove(it[tt])}i.remove(C)}let W=0;function j(){W=0}function ot(){return W}function xt(C){W=C}function zt(){let C=W;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function Z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function at(C,E){let V=i.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let it=C.image;if(it===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(V,C,E);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function ct(C,E){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ut(V,C,E);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function Dt(C,E){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ut(V,C,E);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function Mt(C,E){let V=i.get(C);if(C.version>0&&V.__version!==C.version){Rt(V,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let Ht={[ts]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[fl]:n.MIRRORED_REPEAT},Pe={[Ne]:n.NEAREST,[Hl]:n.NEAREST_MIPMAP_NEAREST,[jh]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[Kf]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},Gt={[ep]:n.NEVER,[lu]:n.ALWAYS,[np]:n.LESS,[au]:n.LEQUAL,[ip]:n.EQUAL,[ou]:n.GEQUAL,[sp]:n.GREATER,[rp]:n.NOTEQUAL};function ie(C,E){let V=E.magFilter,it=E.minFilter;if(E.type===En&&E.format!==pi&&E.format!==vi&&t.has("OES_texture_float_linear")===!1&&((V!==Ne||it!==Ne&&it!==Hl)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ne,it=it!==Ne&&it!==hn&&E.mipmaps.length>0?Hl:Ne),n.texParameteri(C,n.TEXTURE_WRAP_S,Ht[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ht[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ht[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Pe[V]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Pe[it]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ne||E.minFilter!==jh&&E.minFilter!==Gi||E.type===En&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function fe(C,E){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let it=E.source,tt=f.get(it);tt===void 0&&(tt={},f.set(it,tt));let ft=Z(E);if(ft!==C.__cacheKey){tt[ft]===void 0&&(tt[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[ft].usedTimes++;let _t=tt[C.__cacheKey];_t!==void 0&&(tt[C.__cacheKey].usedTimes--,_t.usedTimes===0&&z(E)),C.__cacheKey=ft,C.__webglTexture=tt[ft].texture}return V}function et(C,E,V){return Math.floor(Math.floor(C/V)/E)}function pt(C,E,V,it){let ft=C.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,it,E.data);else{ft.sort((It,N)=>It.start-N.start);let _t=0;for(let It=1;It<ft.length;It++){let N=ft[_t],J=ft[It],st=N.start+N.count,ht=et(J.start,E.width,4),St=et(N.start,E.width,4);J.start<=st+1&&ht===St&&et(J.start+J.count-1,E.width,4)===ht?N.count=Math.max(N.count,J.start+J.count-N.start):(++_t,ft[_t]=J)}ft.length=_t+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let It=0,N=ft.length;It<N;It++){let J=ft[It],st=Math.floor(J.start/4),ht=Math.ceil(J.count/4),St=st%E.width,Et=Math.floor(st/E.width),Xt=ht,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(n.TEXTURE_2D,0,St,Et,Xt,rt,V,it,E.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function ut(C,E,V){let it=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=n.TEXTURE_3D);let tt=fe(C,E),ft=E.source;e.bindTexture(it,C.__webglTexture,n.TEXTURE0+V);let _t=i.get(ft);if(ft.version!==_t.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let rt=ue.getPrimaries(ue.workingColorSpace),Qt=E.colorSpace===Wi?null:ue.getPrimaries(E.colorSpace),Ft=E.colorSpace===Wi||rt===Qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=_(E.image,!1,s.maxTextureSize);Q=Wt(E,Q);let mt=r.convert(E.format,E.colorSpace),It=r.convert(E.type),N=S(E.internalFormat,mt,It,E.normalized,E.colorSpace,E.isVideoTexture);ie(it,E);let J,st=E.mipmaps,ht=E.isVideoTexture!==!0,St=_t.__version===void 0||tt===!0,Et=ft.dataReady,Xt=y(E,Q);if(E.isDepthTexture)N=p(E.format===vi,E.type),St&&(ht?e.texStorage2D(n.TEXTURE_2D,1,N,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,mt,It,null));else if(E.isDataTexture)if(st.length>0){ht&&St&&e.texStorage2D(n.TEXTURE_2D,Xt,N,st[0].width,st[0].height);for(let rt=0,Qt=st.length;rt<Qt;rt++)J=st[rt],ht?Et&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,mt,It,J.data):e.texImage2D(n.TEXTURE_2D,rt,N,J.width,J.height,0,mt,It,J.data);E.generateMipmaps=!1}else ht?(St&&e.texStorage2D(n.TEXTURE_2D,Xt,N,Q.width,Q.height),Et&&pt(E,Q,mt,It)):e.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,mt,It,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ht&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,N,st[0].width,st[0].height,Q.depth);for(let rt=0,Qt=st.length;rt<Qt;rt++)if(J=st[rt],E.format!==si)if(mt!==null)if(ht){if(Et)if(E.layerUpdates.size>0){let Ft=mu(J.width,J.height,E.format,E.type);for(let Tt of E.layerUpdates){let te=J.data.subarray(Tt*Ft/J.data.BYTES_PER_ELEMENT,(Tt+1)*Ft/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Tt,J.width,J.height,1,mt,te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Q.depth,mt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,N,J.width,J.height,Q.depth,0,J.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Q.depth,mt,It,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,N,J.width,J.height,Q.depth,0,mt,It,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ht&&St&&e.texStorage2D(n.TEXTURE_2D,Xt,N,st[0].width,st[0].height);for(let rt=0,Qt=st.length;rt<Qt;rt++)J=st[rt],E.format!==si?mt!==null?ht?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,mt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,N,J.width,J.height,0,J.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Et&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,mt,It,J.data):e.texImage2D(n.TEXTURE_2D,rt,N,J.width,J.height,0,mt,It,J.data)}else if(E.isDataArrayTexture)if(ht){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,N,Q.width,Q.height,Q.depth),Et)if(E.layerUpdates.size>0){let rt=mu(Q.width,Q.height,E.format,E.type);for(let Qt of E.layerUpdates){let Ft=Q.data.subarray(Qt*rt/Q.data.BYTES_PER_ELEMENT,(Qt+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qt,Q.width,Q.height,1,mt,It,Ft)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,mt,It,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,mt,It,Q.data);else if(E.isData3DTexture)ht?(St&&e.texStorage3D(n.TEXTURE_3D,Xt,N,Q.width,Q.height,Q.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,mt,It,Q.data)):e.texImage3D(n.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,mt,It,Q.data);else if(E.isFramebufferTexture){if(St)if(ht)e.texStorage2D(n.TEXTURE_2D,Xt,N,Q.width,Q.height);else{let rt=Q.width,Qt=Q.height;for(let Ft=0;Ft<Xt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,N,rt,Qt,0,mt,It,null),rt>>=1,Qt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),d.add(E),rt.onpaint=te=>{let qe=te.changedElements;for(let Zn of d)qe.includes(Zn.image)&&(Zn.needsUpdate=!0)},rt.requestPaint();return}let Qt;try{Qt=rt.getElementImageDefaultSize(Q)}catch(te){if(te.name!=="InvalidStateError")throw te;rt.requestPaint();return}let Ft=Math.ceil(Qt.width),Tt=Math.ceil(Qt.height);if(Ft===0||Tt===0)return;(St||C.__width!==Ft||C.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ft,C.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ft,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(ht&&St){let rt=Zt(st[0]);e.texStorage2D(n.TEXTURE_2D,Xt,N,rt.width,rt.height)}for(let rt=0,Qt=st.length;rt<Qt;rt++)J=st[rt],ht?Et&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,mt,It,J):e.texImage2D(n.TEXTURE_2D,rt,N,mt,It,J);E.generateMipmaps=!1}else if(ht){if(St){let rt=Zt(Q);e.texStorage2D(n.TEXTURE_2D,Xt,N,rt.width,rt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,It,Q)}else e.texImage2D(n.TEXTURE_2D,0,N,mt,It,Q);b(E)&&E.mipmapsAutoUpdate===!0&&M(it),_t.__version=ft.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Rt(C,E,V){if(E.image.length!==6)return;let it=fe(C,E),tt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let ft=i.get(tt);if(tt.version!==ft.__version||it===!0){e.activeTexture(n.TEXTURE0+V);let _t=ue.getPrimaries(ue.workingColorSpace),K=E.colorSpace===Wi?null:ue.getPrimaries(E.colorSpace),Q=E.colorSpace===Wi||_t===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let mt=E.isCompressedTexture||E.image[0].isCompressedTexture,It=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Tt=0;Tt<6;Tt++)!mt&&!It?N[Tt]=_(E.image[Tt],!0,s.maxCubemapSize):N[Tt]=It?E.image[Tt].image:E.image[Tt],N[Tt]=Wt(E,N[Tt]);let J=N[0],st=r.convert(E.format,E.colorSpace),ht=r.convert(E.type),St=S(E.internalFormat,st,ht,E.normalized,E.colorSpace),Et=E.isVideoTexture!==!0,Xt=ft.__version===void 0||it===!0,rt=tt.dataReady,Qt=y(E,J);ie(n.TEXTURE_CUBE_MAP,E);let Ft;if(E.isDepthTexture){if(St=p(E.format===vi,E.type),Xt)if(Et)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,J.width,J.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,J.width,J.height,0,st,ht,null)}else if(mt){Et&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,St,J.width,J.height);for(let Tt=0;Tt<6;Tt++){Ft=N[Tt].mipmaps;for(let te=0;te<Ft.length;te++){let qe=Ft[te];E.format!==si?st!==null?Et?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,qe.width,qe.height,st,qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,St,qe.width,qe.height,0,qe.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,qe.width,qe.height,st,ht,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,St,qe.width,qe.height,0,st,ht,qe.data)}}}else{if(Ft=E.mipmaps,Et&&Xt){Ft.length>0&&Qt++;let Tt=Zt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,St,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(It){Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,N[Tt].width,N[Tt].height,st,ht,N[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,N[Tt].width,N[Tt].height,0,st,ht,N[Tt].data);for(let te=0;te<Ft.length;te++){let Zn=Ft[te].image[Tt].image;Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,Zn.width,Zn.height,st,ht,Zn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,St,Zn.width,Zn.height,0,st,ht,Zn.data)}}else{Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,st,ht,N[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,st,ht,N[Tt]);for(let te=0;te<Ft.length;te++){let qe=Ft[te];Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,st,ht,qe.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,St,st,ht,qe.image[Tt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ft.__version=tt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function bt(C,E,V,it,tt,ft){let _t=r.convert(V.format,V.colorSpace),K=r.convert(V.type),Q=S(V.internalFormat,_t,K,V.normalized,V.colorSpace),mt=i.get(E),It=i.get(V);if(It.__renderTarget=E,!mt.__hasExternalTextures){let N=Math.max(1,E.width>>ft),J=Math.max(1,E.height>>ft);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ft,Q,N,J,E.depth,0,_t,K,null):e.texImage2D(tt,ft,Q,N,J,0,_t,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),dt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,tt,It.__webglTexture,0,Te(E)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,tt,It.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(C,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let it=E.depthTexture,tt=it&&it.isDepthTexture?it.type:null,ft=p(E.stencilBuffer,tt),_t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(E),ft,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(E),ft,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ft,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,C)}else{let it=E.textures;for(let tt=0;tt<it.length;tt++){let ft=it[tt],_t=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),Q=S(ft.internalFormat,_t,K,ft.normalized,ft.colorSpace);dt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(E),Q,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(E),Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(C,E,V){let it=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let ft=it?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||ft.width!==E.width||ft.height!==E.height)&&(ft.width=E.width,ft.height=E.height,E.depthTexture.needsUpdate=!0),it?Mt(E.depthTexture,0):at(E.depthTexture,0);let _t=tt.__webglTexture,K=Te(E),Q=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,mt=E.depthTexture.format===vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===pi)dt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,Q,_t,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,mt,Q,_t,0);else if(E.depthTexture.format===vi)dt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,Q,_t,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,mt,Q,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(C){let E=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=it}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let it=0;it<6;it++)Ot(E.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?Ot(E.__webglFramebuffer[0],C,0):Ot(E.__webglFramebuffer,C,0);else if(V){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=n.createRenderbuffer(),Jt(E.__webglDepthbuffer[it],C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ft)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Jt(E.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(C,E,V){let it=i.get(C);E!==void 0&&bt(it.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&re(C)}function _e(C){let E=C.texture,V=i.get(C),it=i.get(E);C.addEventListener("dispose",k),R(C);let tt=C.textures,ft=C.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=E.version,a.memory.textures++),ft){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[K][Q]=n.createFramebuffer()}else V.__webglFramebuffer[K]=n.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)V.__webglFramebuffer[K]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(_t)for(let K=0,Q=tt.length;K<Q;K++){let mt=i.get(tt[K]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&dt(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let Q=tt[K];V.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let mt=r.convert(Q.format,Q.colorSpace),It=r.convert(Q.type),N=S(Q.internalFormat,mt,It,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=Te(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,V.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),ie(n.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)bt(V.__webglFramebuffer[K][Q],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else bt(V.__webglFramebuffer[K],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let K=0,Q=tt.length;K<Q;K++){let mt=tt[K],It=i.get(mt),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,It.__webglTexture),ie(N,mt),bt(V.__webglFramebuffer,C,mt,n.COLOR_ATTACHMENT0+K,N,0),b(mt)&&M(N)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),ie(K,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)bt(V.__webglFramebuffer[Q],C,E,n.COLOR_ATTACHMENT0,K,Q);else bt(V.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,K,0);b(E)?M(K):E.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&re(C)}function B(C){let E=C.textures;for(let V=0,it=E.length;V<it;V++){let tt=E[V];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let ft=A(C),_t=i.get(tt).__webglTexture;e.bindTexture(ft,_t),M(ft),e.unbindTexture()}}}let Xe=[];function ae(C){if(C.samples>0){if(dt(C)===!1){let E=C.textures,V=C.width,it=C.height,tt=n.COLOR_BUFFER_BIT,ft=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(C),K=E.length>1;if(K)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);let It=i.get(E[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,V,it,0,0,V,it,tt,n.NEAREST),l===!0&&(Xe.length=0,Xe.push(n.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Xe.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[mt]);let It=i.get(E[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Te(C){return Math.min(s.maxSamples,C.samples)}function dt(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ze(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Wt(C,E){let V=C.colorSpace,it=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==xa&&V!==Wi&&(ue.getTransfer(V)===Me?(it!==si||tt!==Pn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",V)),E}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=j,this.getTextureUnits=ot,this.setTextureUnits=xt,this.setTexture2D=at,this.setTexture2DArray=ct,this.setTexture3D=Dt,this.setTextureCube=Mt,this.rebindTextures=ce,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=dt,this.dispose=D}function Qy(n,t){function e(i,s=Wi){let r,a=ue.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===iu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tu)return n.BYTE;if(i===eu)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===ii)return n.HALF_FLOAT;if(i===su)return n.ALPHA;if(i===ru)return n.RGB;if(i===si)return n.RGBA;if(i===pi)return n.DEPTH_COMPONENT;if(i===vi)return n.DEPTH_STENCIL;if(i===Nr)return n.RED;if(i===Xl)return n.RED_INTEGER;if(i===hs)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Yl)return n.RGBA_INTEGER;if(i===$a||i===Ja||i===Ka||i===Qa)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===$l||i===Jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===jl||i===tc||i===ec||i===nc||i===ja||i===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===jl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ec)return r.COMPRESSED_R11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ja)return r.COMPRESSED_RG11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_c||i===vc||i===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_c)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mc||i===bc||i===to||i===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Hn({vertexShader:jy,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends mi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new Iu,x={},_=e.getContextAttributes(),b=null,M=null,A=[],S=[],p=new nt,y=null,R=null,w=new _n;w.viewport=new be;let P=new _n;P.viewport=new be;let k=[w,P],I=new kl,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=A[Z];return at===void 0&&(at=new vr,A[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=A[Z];return at===void 0&&(at=new vr,A[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=A[Z];return at===void 0&&(at=new vr,A[Z]=at),at.getHandSpace()};function H(Z){let at=S.indexOf(Z.inputSource);if(at===-1)return;let ct=A[at];ct!==void 0&&(ct.update(Z.inputSource,Z.frame,c||a),ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<A.length;Z++){let at=S[Z];at!==null&&(S[Z]=null,A[Z].disconnect(at))}U=null,D=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,M=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Dt=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?vi:pi,Dt=_.stencil?ks:ni);let Ht={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new kn(u.textureWidth,u.textureHeight,{format:si,type:Pn,depthTexture:new ki(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new kn(f.framebufferWidth,f.framebufferHeight,{format:si,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let at=0;at<Z.removed.length;at++){let ct=Z.removed[at],Dt=S.indexOf(ct);Dt>=0&&(S[Dt]=null,A[Dt].disconnect(ct))}for(let at=0;at<Z.added.length;at++){let ct=Z.added[at],Dt=S.indexOf(ct);if(Dt===-1){for(let Ht=0;Ht<A.length;Ht++)if(Ht>=S.length){S.push(ct),Dt=Ht;break}else if(S[Ht]===null){S[Ht]=ct,Dt=Ht;break}if(Dt===-1)break}let Mt=A[Dt];Mt&&Mt.connect(ct)}}function W(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,ct=Z.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(ct=g.depthFar)),I.near=P.near=w.near=at,I.far=P.far=w.far=ct,(U!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,D=I.far),I.layers.mask=Z.layers.mask|6,w.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Dt=Z.parent,Mt=I.cameras;W(I,Dt);for(let Ht=0;Ht<Mt.length;Ht++)W(Mt[Ht],Dt);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,I,Dt)};function j(Z,at,ct){ct===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ml*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Z){return x[Z]};let ot=null;function xt(Z,at){if(h=at.getViewerPose(c||a),m=at,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Dt=!1;ct.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let Gt=0;Gt<ct.length;Gt++){let ie=ct[Gt],fe=null;if(f!==null)fe=f.getViewport(ie);else{let pt=d.getViewSubImage(u,ie);fe=pt.viewport,Gt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let et=k[Gt];et===void 0&&(et=new _n,et.layers.enable(Gt),et.viewport=new be,k[Gt]=et),et.matrix.fromArray(ie.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ie.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(fe.x,fe.y,fe.width,fe.height),Gt===0&&(I.matrix.copy(et.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(et)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Gt=d.getDepthInformation(ct[0]);Gt&&Gt.isValid&&Gt.texture&&g.init(Gt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Gt=0;Gt<ct.length;Gt++){let ie=ct[Gt].camera;if(ie){let fe=x[ie];fe||(fe=new Aa,x[ie]=fe);let et=d.getCameraImage(ie);fe.sourceTexture=et}}}}for(let ct=0;ct<A.length;ct++){let Dt=S[ct],Mt=A[ct];Dt!==null&&Mt!==void 0&&Mt.update(Dt,at,c||a)}ot&&ot(Z,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let zt=new Vp;zt.setAnimationLoop(xt),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},e1=new Kt,Qp=new $t;Qp.set(-1,0,0,0,1,0,0,0,1);function n1(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,du(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,b,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&f(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,_,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===We&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===We&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),b=_.envMap,M=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=b*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===We&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function i1(n,t,e,i){let s={},r={};function a(_,b){let M=b.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,b){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let A=b.program;i.updateUBOMapping(_,A);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let b=n.createBuffer(),M=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],M=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,p=M.length;S<p;S++){let y=M[S];if(Array.isArray(y))for(let R=0,w=y.length;R<w;R++)h(y[R],S,R,A);else h(y,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,M,A){if(u(_,b,M,A)===!0){let S=_.__offset,p=_.value;if(Array.isArray(p)){let y=0;for(let R=0;R<p.length;R++){let w=p[R],P=v(w,!0);d(w,_.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function d(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function u(_,b,M,A){let S=_.value,p=b+"_"+M;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);let y=A[p],R=!1;for(let w=0;w<S.length;w++)f(S[w],y,w)===!0&&(R=!0);return R}return f(S,A,p)}function f(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{let A=b[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){let b=_.uniforms,M=0,A=16;for(let p=0,y=b.length;p<y;p++){let R=Array.isArray(b[p])?b[p]:[b[p]];for(let w=0,P=R.length;w<P;w++){let k=R[w],I=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(b[p])||Array.isArray(k.value),D=M;for(let z=0,$=I.length;z<$;z++){let W=I[z],j=v(W,U),ot=M%A,xt=ot%j.boundary,zt=ot+xt;M+=xt,zt!==0&&A-zt<j.storage&&(M+=A-zt),z===0&&(D=M),M+=j.storage}let H=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new H((M-D)/Float32Array.BYTES_PER_ELEMENT),k.__offset=D}}let S=M%A;return S>0&&(M+=A-S),_.__size=M,_.__cache={},this}function v(_,b){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let b=_.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:x}}var s1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function r1(){return yi===null&&(yi=new Bi(s1,16,16,hs,ii),yi.name="DFG_LUT",yi.minFilter=hn,yi.magFilter=hn,yi.wrapS=di,yi.wrapT=di,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var so=class{constructor(t={}){let{canvas:e=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=f,g=new Set([Yl,ql,Xl]),x=new Set([Pn,ni,Dr,ks,Gl,Wl]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,p=[],y=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,k=null,I=null,U=null,D=null;this._outputColorSpace=cn;let H=0,z=0,$=null,W=-1,j=null,ot=new be,xt=new be,zt=null,Z=new Nt(0),at=0,ct=e.width,Dt=e.height,Mt=1,Ht=null,Pe=null,Gt=new be(0,0,ct,Dt),ie=new be(0,0,ct,Dt),fe=!1,et=new is,pt=new vl,ut=!1,Rt=!1,bt=new Kt,Jt=new L,Ot=new be,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function _e(){return $===null?Mt:1}let B=i;function Xe(T,O){return e.getContext(T,O)}let ae,Te,dt,ze,Wt,Zt,C,E,V,it,tt,ft,_t,K,Q,mt,It,N,J,st,ht,St,Et;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),B===null){let O="webgl2";if(B=Xe(O,T),B===null)throw Xe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Vt("WebGLRenderer: "+T.message),T}function Xt(){ae=new gv(B),ae.init(),ht=new Qy(B,ae),Te=new rv(B,ae,t,ht),dt=new Jy(B,ae),Te.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),I=B.createFramebuffer(),U=B.createFramebuffer(),D=B.createFramebuffer(),ze=new vv(B),Wt=new Fy,Zt=new Ky(B,ae,dt,Wt,Te,ht,ze),C=new mv(w),E=new _g(B),St=new iv(B,E),V=new xv(B,E,ze,St),it=new Mv(B,V,E,St,ze),N=new yv(B,Te,Zt),Q=new av(Wt),tt=new Uy(w,C,ae,Te,St,Q),ft=new n1(w,Wt),_t=new By,K=new Wy(ae),It=new nv(w,C,dt,it,m,l),mt=new $y(w,it,Te),Et=new i1(B,ze,Te,dt),J=new sv(B,ae,ze),st=new _v(B,ae,ze),ze.programs=tt.programs,w.capabilities=Te,w.extensions=ae,w.properties=Wt,w.renderLists=_t,w.shadowMap=mt,w.state=dt,w.info=ze}v!==Pn&&(R=new Sv(v,e.width,e.height,o,s,r));let rt=new Pu(w,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(T){T===void 0||T===Mt||(Mt=T,this.setSize(ct,Dt,!1))},this.getSize=function(T){return T.set(ct,Dt)},this.setSize=function(T,O,Y=!0){if(rt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=T,Dt=O,e.width=Math.floor(T*Mt),e.height=Math.floor(O*Mt),Y===!0&&(e.style.width=T+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(ct*Mt,Dt*Mt).floor()},this.setDrawingBufferSize=function(T,O,Y){ct=T,Dt=O,Mt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(O*Y),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===Pn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ot)},this.getViewport=function(T){return T.copy(Gt)},this.setViewport=function(T,O,Y,G){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,O,Y,G),dt.viewport(ot.copy(Gt).multiplyScalar(_e()).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,O,Y,G){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,O,Y,G),dt.scissor(xt.copy(ie).multiplyScalar(_e()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){dt.setScissorTest(fe=T)},this.setOpaqueSort=function(T){Ht=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let G=0;if(T){let X=!1;if($!==null){let vt=$.texture.format;X=g.has(vt)}if(X){let vt=$.texture.type,Pt=x.has(vt),yt=It.getClearColor(),At=It.getClearAlpha(),kt=yt.r,Yt=yt.g,he=yt.b;Pt?(_[0]=kt,_[1]=Yt,_[2]=he,_[3]=At,B.clearBufferuiv(B.COLOR,0,_)):(b[0]=kt,b[1]=Yt,b[2]=he,b[3]=At,B.clearBufferiv(B.COLOR,0,b))}else G|=B.COLOR_BUFFER_BIT}O&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),R!==null&&R.dispose(),It.dispose(),_t.dispose(),K.dispose(),Zt.dispose(),Wt.dispose(),C.dispose(),it.dispose(),V.dispose(),St.dispose(),Et.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Md),rt.removeEventListener("sessionend",bd),vs.stop()};function Qt(T){T.preventDefault(),ya("WebGLRenderer: Context Lost."),P=!0}function Ft(){ya("WebGLRenderer: Context Restored."),P=!1;let T=ze.autoReset,O=mt.enabled,Y=mt.autoUpdate,G=mt.needsUpdate,X=mt.type;Xt(),ze.autoReset=T,mt.enabled=O,mt.autoUpdate=Y,mt.needsUpdate=G,mt.type=X}function Tt(T){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){let O=T.target;O.removeEventListener("dispose",te),qe(O)}function qe(T){Zn(T),Wt.remove(T)}function Zn(T){let O=Wt.get(T).programs;O!==void 0&&(O.forEach(function(Y){tt.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,G,X,vt){O===null&&(O=re);let Pt=X.isMesh&&X.matrixWorld.determinantAffine()<0,yt=q0(T,O,Y,G,X);dt.setMaterial(G,Pt);let At=Y.index,kt=1;if(G.wireframe===!0){if(At=V.getWireframeAttribute(Y),At===void 0)return;kt=2}let Yt=Y.drawRange,he=Y.attributes.position,Ut=Yt.start*kt,oe=(Yt.start+Yt.count)*kt;vt!==null&&(Ut=Math.max(Ut,vt.start*kt),oe=Math.min(oe,(vt.start+vt.count)*kt)),At!==null?(Ut=Math.max(Ut,0),oe=Math.min(oe,At.count)):he!=null&&(Ut=Math.max(Ut,0),oe=Math.min(oe,he.count));let He=oe-Ut;if(He<0||He===1/0)return;St.setup(X,G,yt,Y,At);let Re,we=J;if(At!==null&&(Re=E.get(At),we=st,we.setIndex(Re)),X.isMesh)G.wireframe===!0?(dt.setLineWidth(G.wireframeLinewidth*_e()),we.setMode(B.LINES)):we.setMode(B.TRIANGLES);else if(X.isLine){let pn=G.linewidth;pn===void 0&&(pn=1),dt.setLineWidth(pn*_e()),X.isLineSegments?we.setMode(B.LINES):X.isLineLoop?we.setMode(B.LINE_LOOP):we.setMode(B.LINE_STRIP)}else X.isPoints?we.setMode(B.POINTS):X.isSprite&&we.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))we.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let pn=X._multiDrawStarts,Lt=X._multiDrawCounts,yn=X._multiDrawCount,ve=At?E.get(At).bytesPerElement:1,ys=Wt.get(G).currentProgram.getUniforms();for(let mn=0;mn<yn;mn++)ys.setValue(B,"_gl_DrawID",mn),we.render(pn[mn]/ve,Lt[mn])}else if(X.isInstancedMesh)we.renderInstances(Ut,He,X.count);else if(Y.isInstancedBufferGeometry){let pn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Lt=Math.min(Y.instanceCount,pn);we.renderInstances(Ut,He,Lt)}else we.render(Ut,He)};function yd(T,O,Y,G){k!==null&&T.isNodeMaterial&&k.setObject(G,T),ut===!0&&Q.setState(T,Y,!1),T.transparent===!0&&T.side===$e&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,Jr(T,O,G),T.side=ls,T.needsUpdate=!0,Jr(T,O,G),T.side=$e):Jr(T,O,G)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),k!==null&&k.renderStart(T,O,Y),S=K.get(Y),S.init(O),y.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Rt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Rt),ut===!0&&Q.setGlobalState(this.clippingPlanes,O),k!==null&&mt.render(S.state.shadowsArray,Y,O);let G=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Pt=0;Pt<vt.length;Pt++){let yt=vt[Pt];yd(yt,Y,O,X),G.add(yt)}else yd(vt,Y,O,X),G.add(vt)}),S=y.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(T,O,Y=null){let G=this.compile(T,O,Y);return new Promise(X=>{function vt(){if(G.forEach(function(Pt){let At=Wt.get(Pt).currentProgram;(At===void 0||At.isReady())&&G.delete(Pt)}),G.size===0){X(T);return}setTimeout(vt,10)}ae.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Wc=null;function W0(T){Wc&&Wc(T)}function Md(){vs.stop()}function bd(){vs.start()}let vs=new Vp;vs.setAnimationLoop(W0),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(T){Wc=T,rt.setAnimationLoop(T),T===null?vs.stop():vs.start()},rt.addEventListener("sessionstart",Md),rt.addEventListener("sessionend",bd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(T,O);let Y=rt.enabled===!0&&rt.isPresenting===!0,G=R!==null&&($===null||Y)&&R.begin(w,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,O,$),S=K.get(T,y.length),S.init(O),S.state.textureUnits=Zt.getTextureUnits(),y.push(S),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?pt.setFromArrayCamera(O):et.setFromProjectionMatrix(bt,qn,O.reversedDepth),Rt=this.localClippingEnabled,ut=Q.init(this.clippingPlanes,Rt),A=_t.get(T,p.length),A.init(),p.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Pt=w.xr.getDepthSensingMesh();Pt!==null&&Xc(Pt,O,-1/0,w.sortObjects)}Xc(T,O,0,w.sortObjects),A.finish(),k!==null&&k.updateLights(S.state.lightsArray),w.sortObjects===!0&&A.sort(Ht,Pe),ce=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ce&&It.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Q.beginShadows();let X=S.state.shadowsArray;if(mt.render(X,T,O),ut===!0&&Q.endShadows(),(G&&R.hasRenderPass())===!1){let Pt=A.opaque,yt=A.transmissive;if(S.setupLights(),O.isArrayCamera){let At=O.cameras;if(yt.length>0)for(let kt=0,Yt=At.length;kt<Yt;kt++){let he=At[kt];Ed(Pt,yt,T,he)}ce&&It.render(T);for(let kt=0,Yt=At.length;kt<Yt;kt++){let he=At[kt];Sd(A,T,he,he.viewport)}}else yt.length>0&&Ed(Pt,yt,T,O),ce&&It.render(T),Sd(A,T,O)}$!==null&&z===0&&(Zt.updateMultisampleRenderTarget($),Zt.updateRenderTargetMipmap($)),G&&R.end(w),T.isScene===!0&&T.onAfterRender(w,T,O),St.resetDefaultState(),W=-1,j=null,y.pop(),y.length>0?(S=y[y.length-1],Zt.setTextureUnits(S.state.textureUnits),ut===!0&&Q.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,k!==null&&k.renderEnd()};function Xc(T,O,Y,G){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Pt=O.isArrayCamera?pt:et;if(!T.frustumCulled||T.intersectsFrustum(Pt)){G&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(bt);let yt=it.update(T),At=T.material;At.visible&&A.push(T,yt,At,Y,Ot.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=O.isArrayCamera?pt:et;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let yt=it.update(T),At=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ot.copy(yt.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(bt)),Array.isArray(At)){let kt=yt.groups;for(let Yt=0,he=kt.length;Yt<he;Yt++){let Ut=kt[Yt],oe=At[Ut.materialIndex];oe&&oe.visible&&A.push(T,yt,oe,Y,Ot.z,Ut,O)}}else At.visible&&A.push(T,yt,At,Y,Ot.z,null,O)}}}let vt=T.children;for(let Pt=0,yt=vt.length;Pt<yt;Pt++)Xc(vt[Pt],O,Y,G)}function Sd(T,O,Y,G){let{opaque:X,transmissive:vt,transparent:Pt}=T;S.setupLightsView(Y),ut===!0&&Q.setGlobalState(w.clippingPlanes,Y),G&&dt.viewport(ot.copy(G)),X.length>0&&Mo(X,O,Y),vt.length>0&&Mo(vt,O,Y),Pt.length>0&&Mo(Pt,O,Y),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Ed(T,O,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Ut=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new kn(1,1,{generateMipmaps:!0,type:Ut?ii:Pn,minFilter:Gi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let vt=S.state.transmissionRenderTarget[G.id],Pt=G.viewport||ot;vt.setSize(Pt.z*w.transmissionResolutionScale,Pt.w*w.transmissionResolutionScale);let yt=w.getRenderTarget(),At=w.getActiveCubeFace(),kt=w.getActiveMipmapLevel();w.setRenderTarget(vt),w.getClearColor(Z),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),ce&&It.render(Y);let Yt=w.toneMapping;w.toneMapping=_i;let he=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),ut===!0&&Q.setGlobalState(w.clippingPlanes,G),Mo(T,Y,G),Zt.updateMultisampleRenderTarget(vt),Zt.updateRenderTargetMipmap(vt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let oe=0,He=O.length;oe<He;oe++){let Re=O[oe],{object:we,geometry:pn,material:Lt,group:yn}=Re;if(Lt.side===$e&&we.layers.test(G.layers)){let ve=Lt.side;Lt.side=We,Lt.needsUpdate=!0,Td(we,Y,G,pn,Lt,yn),Lt.side=ve,Lt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Zt.updateMultisampleRenderTarget(vt),Zt.updateRenderTargetMipmap(vt))}w.setRenderTarget(yt,At,kt),w.setClearColor(Z,at),he!==void 0&&(G.viewport=he),w.toneMapping=Yt}function Mo(T,O,Y){let G=O.isScene===!0?O.overrideMaterial:null;for(let X=0,vt=T.length;X<vt;X++){let Pt=T[X],{object:yt,geometry:At,group:kt}=Pt,Yt=Pt.material;Yt.allowOverride===!0&&G!==null&&(Yt=G),yt.layers.test(Y.layers)&&Td(yt,O,Y,At,Yt,kt)}}function Td(T,O,Y,G,X,vt){k!==null&&X.isNodeMaterial&&k.setObject(T,X),T.onBeforeRender(w,O,Y,G,X,vt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(w,O,Y,G,T,vt),X.transparent===!0&&X.side===$e&&X.forceSinglePass===!1?(X.side=We,X.needsUpdate=!0,w.renderBufferDirect(Y,O,G,X,T,vt),X.side=ls,X.needsUpdate=!0,w.renderBufferDirect(Y,O,G,X,T,vt),X.side=$e):w.renderBufferDirect(Y,O,G,X,T,vt),T.onAfterRender(w,O,Y,G,X,vt)}function wd(T){let O=0;for(let Y of T)Y.texture!==null&&O++;return O}function Jr(T,O,Y){O.isScene!==!0&&(O=re);let G=Wt.get(T),X=S.state.lights,vt=S.state.shadowsArray,Pt=X.state.version,yt=tt.getParameters(T,X.state,vt,O,Y,S.state.lightProbeGridArray),At=tt.getProgramCacheKey(yt),kt=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Yt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=C.get(T.envMap||G.environment,Yt),G.envMapRotation=G.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,kt===void 0&&(T.addEventListener("dispose",te),kt=new Map,G.programs=kt,G.programVariants=new Map);let he=kt.get(At);if(he!==void 0){if(G.currentProgram===he&&G.lightsStateVersion===Pt)return Rd(T,yt),he}else yt.uniforms=tt.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,Y,yt),T.onBeforeCompile(yt,w),he=tt.acquireProgram(yt,At),kt.set(At,he),G.uniforms=yt.uniforms;let Ut=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=Q.uniform),Rd(T,yt),G.needsLights=Z0(T),G.lightsStateVersion=Pt,G.needsLights&&(Ut.ambientLightColor.value=X.state.ambient,Ut.sunLights.value=X.state.sun,Ut.sunLightShadows.value=X.state.sunShadow,Ut.directionalLights.value=X.state.directional,Ut.directionalLightShadows.value=X.state.directionalShadow,Ut.spotLights.value=X.state.spot,Ut.spotLightShadows.value=X.state.spotShadow,Ut.rectAreaLights.value=X.state.rectArea,Ut.ltc_1.value=X.state.rectAreaLTC1,Ut.ltc_2.value=X.state.rectAreaLTC2,Ut.pointLights.value=X.state.point,Ut.pointLightShadows.value=X.state.pointShadow,Ut.hemisphereLights.value=X.state.hemi,Ut.sunShadowMatrix.value=X.state.sunShadowMatrix,Ut.sunShadowCascade.value=X.state.sunShadowCascade,Ut.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ut.spotLightMatrix.value=X.state.spotLightMatrix,Ut.spotLightMap.value=X.state.spotLightMap,Ut.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=wd(S.state.lightProbeGridArray),G.currentProgram=he,G.uniformsList=null,he}function X0(T,O,Y,G,X){let vt=Wt.get(T),Pt=vt.currentProgram.id+","+G+","+X,yt=vt.programVariants.get(Pt);return yt===void 0?(yt=Jr(T,O,Y),vt.programVariants.set(Pt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=X),yt}function Ad(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Ur.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Rd(T,O){let Y=Wt.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function q0(T,O,Y,G,X){O.isScene!==!0&&(O=re),Zt.resetTextureUnits();let vt=O.fog,Pt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,yt=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ue.workingColorSpace,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,kt=C.get(G.envMap||Pt,At),Yt=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,he=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ut=!!Y.morphAttributes.position,oe=!!Y.morphAttributes.normal,He=!!Y.morphAttributes.color,Re=_i;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Re=w.toneMapping);let we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pn=we!==void 0?we.length:0,Lt=Wt.get(G),yn=S.state.lights;if(ut===!0&&(Rt===!0||T!==j)){let Le=T===j&&G.id===W;Q.setState(G,T,Le)}let ve=!1,ys=!1;G.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==yn.state.version||X.isBatchedMesh&&Lt.batching===!1||!X.isBatchedMesh&&Lt.batching===!0||X.isBatchedMesh&&Lt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Lt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Lt.instancing===!1||!X.isInstancedMesh&&Lt.instancing===!0||X.isSkinnedMesh&&Lt.skinning===!1||!X.isSkinnedMesh&&Lt.skinning===!0||X.isInstancedMesh&&Lt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Lt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Lt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Lt.instancingMorph===!1&&X.morphTexture!==null||Lt.envMap!==kt||G.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Q.numPlanes||Lt.numIntersection!==Q.numIntersection)||Lt.vertexAlphas!==Yt||Lt.vertexTangents!==he||Lt.morphTargets!==Ut||Lt.morphNormals!==oe||Lt.morphColors!==He||Lt.morphTargetsCount!==pn||Lt.numLightProbeGrids!==wd(S.state.lightProbeGridArray)?ve=!0:(Lt.outputColorSpace!==yt||Lt.toneMapping!==Re)&&(ys=!0):(ve=!0,Lt.__version=G.version);let mn=Lt.currentProgram;(ve===!0||ys===!0)&&(mn=ys===!0?X0(G,O,X,yt,Re):Jr(G,O,X),k&&G.isNodeMaterial&&k.onUpdateProgram(G,mn,Lt));let bo=!1,$i=!1,Ms=!1,ge=mn.getUniforms(),rn=Lt.uniforms;if(dt.useProgram(mn.program)&&(bo=!0,$i=!0,Ms=!0),G.id!==W&&(W=G.id,$i=!0),bo||j!==T){dt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(B,"projectionMatrix",T.projectionMatrix),ge.setValue(B,"viewMatrix",T.matrixWorldInverse);let Je=ge.map.cameraPosition;Je!==void 0&&Je.setValue(B,Jt.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&ge.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,$i=!0,Ms=!0)}if(Lt.needsLights&&(yn.state.sunShadowMap.length>0&&ge.setValue(B,"sunShadowMap",yn.state.sunShadowMap,Zt),yn.state.directionalShadowMap.length>0&&ge.setValue(B,"directionalShadowMap",yn.state.directionalShadowMap,Zt),yn.state.spotShadowMap.length>0&&ge.setValue(B,"spotShadowMap",yn.state.spotShadowMap,Zt),yn.state.pointShadowMap.length>0&&ge.setValue(B,"pointShadowMap",yn.state.pointShadowMap,Zt)),X.isSkinnedMesh){ge.setOptional(B,X,"bindMatrix"),ge.setOptional(B,X,"bindMatrixInverse");let Le=X.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ge.setValue(B,"boneTexture",Le.boneTexture,Zt))}X.isBatchedMesh&&(ge.setOptional(B,X,"batchingTexture"),ge.setValue(B,"batchingTexture",X._matricesTexture,Zt),ge.setOptional(B,X,"batchingIdTexture"),ge.setValue(B,"batchingIdTexture",X._indirectTexture,Zt),ge.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&ge.setValue(B,"batchingColorTexture",X._colorsTexture,Zt));let $n=Y.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&N.update(X,Y,mn),($i||Lt.receiveShadow!==X.receiveShadow)&&(Lt.receiveShadow=X.receiveShadow,ge.setValue(B,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(rn.envMapIntensity.value=O.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=r1()),$i){if(ge.setValue(B,"toneMappingExposure",w.toneMappingExposure),Lt.needsLights&&Y0(rn,Ms),vt&&G.fog===!0&&ft.refreshFogUniforms(rn,vt),ft.refreshMaterialUniforms(rn,G,Mt,Dt,S.state.transmissionRenderTarget[T.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Le=M,Je=0;for(let ci of S.state.lightProbeGridArray)ci.texture!==null&&(Le.textures[Je]=ci.texture,Le.min[Je]=ci.boundingBox.min,Le.max[Je]=ci.boundingBox.max,Le.resolution[Je]=ci.resolution,Le.intensity[Je]=ci.intensity,Je++);for(let ci in Le)Le[ci].length=Je;rn.probesSH.value=Le.textures,rn.probesMin.value=Le.min,rn.probesMax.value=Le.max,rn.probesResolution.value=Le.resolution,rn.probesIntensity.value=Le.intensity}Ur.upload(B,Ad(Lt),rn,Zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ur.upload(B,Ad(Lt),rn,Zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(B,"center",X.center),ge.setValue(B,"modelViewMatrix",X.modelViewMatrix),ge.setValue(B,"normalMatrix",X.normalMatrix),ge.setValue(B,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Le=G.uniformsGroups;for(let Je=0,ci=Le.length;Je<ci;Je++){let Id=Le[Je];Et.update(Id,mn),Et.bind(Id,mn)}}return mn}function Y0(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Z0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,O,Y){let G=Wt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Wt.get(T.texture).__webglTexture=O,Wt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Y=Wt.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Y=0){$=T,H=O,z=Y;let G=null,X=!1,vt=!1;if(T){let yt=Wt.get(T);if(yt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),ot.copy(T.viewport),xt.copy(T.scissor),zt=T.scissorTest,dt.viewport(ot),dt.scissor(xt),dt.setScissorTest(zt),W=-1;return}else if(yt.__webglFramebuffer===void 0)Zt.setupRenderTarget(T);else if(yt.__hasExternalTextures)Zt.rebindTextures(T,Wt.get(T.texture).__webglTexture,Wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Yt=T.depthTexture;if(yt.__boundDepthTexture!==Yt){if(Yt!==null&&Wt.has(Yt)&&(T.width!==Yt.image.width||T.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(T)}}let At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let kt=Wt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?G=kt[O][Y]:G=kt[O],X=!0):T.samples>0&&Zt.useMultisampledRTT(T)===!1?G=Wt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?G=kt[Y]:G=kt,ot.copy(T.viewport),xt.copy(T.scissor),zt=T.scissorTest}else ot.copy(Gt).multiplyScalar(Mt).round(),xt.copy(ie).multiplyScalar(Mt).round(),zt=fe;if(Y!==0&&(G=I),dt.bindFramebuffer(B.FRAMEBUFFER,G)&&dt.drawBuffers(T,G),dt.viewport(ot),dt.scissor(xt),dt.setScissorTest(zt),X){let yt=Wt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,Y)}else if(vt){let yt=O;for(let At=0;At<T.textures.length;At++){let kt=Wt.get(T.textures[At]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,kt.__webglTexture,Y,yt)}}else if(T!==null&&Y!==0){let yt=Wt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,Y)}W=-1};function Cd(T){let O=Wt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Te.textureFormatReadable(T.format),O.__typeReadable=Te.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Y,G,X,vt,Pt,yt=0){if(!(T&&T.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt]),Array.isArray(At)&&(At=At[0]),At){let kt=dt.getBoundFramebuffer(B.READ_FRAMEBUFFER);dt.bindFramebuffer(B.READ_FRAMEBUFFER,At);try{let Yt=T.textures[yt],he=Yt.format,Ut=Yt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let oe=Cd(Yt);if(oe.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-G&&Y>=0&&Y<=T.height-X&&B.readPixels(O,Y,G,X,ht.convert(he),ht.convert(Ut),vt)}finally{dt.bindFramebuffer(B.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,G,X,vt,Pt,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt]),Array.isArray(At)&&(At=At[0]),At)if(O>=0&&O<=T.width-G&&Y>=0&&Y<=T.height-X){let kt=dt.getBoundFramebuffer(B.READ_FRAMEBUFFER);dt.bindFramebuffer(B.READ_FRAMEBUFFER,At);let Yt=T.textures[yt],he=Yt.format,Ut=Yt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let oe=Cd(Yt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),B.readPixels(O,Y,G,X,ht.convert(he),ht.convert(Ut),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(B.READ_FRAMEBUFFER,kt);let Re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await lp(B,Re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(He),B.deleteSync(Re),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Y=0){let G=Math.pow(2,-Y),X=Math.floor(T.image.width*G),vt=Math.floor(T.image.height*G),Pt=O!==null?O.x:0,yt=O!==null?O.y:0;Zt.setTexture2D(T,0),dt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Pt,yt,X,vt),dt.unbindTexture()},this.copyTextureToTexture=function(T,O,Y=null,G=null,X=0,vt=0){let Pt,yt,At,kt,Yt,he,Ut,oe,He,Re=T.isCompressedTexture?T.mipmaps[vt]:T.image;if(Y!==null)Pt=Y.max.x-Y.min.x,yt=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Yt=Y.min.y,he=Y.isBox3?Y.min.z:0;else{let ge=Math.pow(2,-X);Pt=Math.floor(T.width*ge),yt=Math.floor(T.height*ge),T.isDataArrayTexture?At=Re.depth:T.isData3DTexture?At=Math.floor(Re.depth*ge):At=1,kt=0,Yt=0,he=0}G!==null?(Ut=G.x,oe=G.y,He=G.z):(Ut=0,oe=0,He=0);let we=ht.convert(O.format),pn=ht.convert(O.type),Lt;O.isData3DTexture?(Zt.setTexture3D(O,0),Lt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Zt.setTexture2DArray(O,0),Lt=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(O,0),Lt=B.TEXTURE_2D),dt.activeTexture(B.TEXTURE0),dt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),dt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),dt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let yn=dt.getParameter(B.UNPACK_ROW_LENGTH),ve=dt.getParameter(B.UNPACK_IMAGE_HEIGHT),ys=dt.getParameter(B.UNPACK_SKIP_PIXELS),mn=dt.getParameter(B.UNPACK_SKIP_ROWS),bo=dt.getParameter(B.UNPACK_SKIP_IMAGES);dt.pixelStorei(B.UNPACK_ROW_LENGTH,Re.width),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re.height),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),dt.pixelStorei(B.UNPACK_SKIP_ROWS,Yt),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,he);let $i=T.isDataArrayTexture||T.isData3DTexture,Ms=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let ge=Wt.get(T),rn=Wt.get(O),$n=Wt.get(ge.__renderTarget),Le=Wt.get(rn.__renderTarget);dt.bindFramebuffer(B.READ_FRAMEBUFFER,$n.__webglFramebuffer),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Je=0;Je<At;Je++)$i&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(T).__webglTexture,X,he+Je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(O).__webglTexture,vt,He+Je)),B.blitFramebuffer(kt,Yt,kt+Pt,Yt+yt,Ut,oe,Ut+Pt,oe+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Wt.has(T)){let ge=Wt.get(T),rn=Wt.get(O);dt.bindFramebuffer(B.READ_FRAMEBUFFER,U),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let $n=0;$n<At;$n++)$i?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ge.__webglTexture,X,he+$n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,X),Ms?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,vt,He+$n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,vt),X!==0?B.blitFramebuffer(kt,Yt,kt+Pt,Yt+yt,Ut,oe,Ut+Pt,oe+yt,B.COLOR_BUFFER_BIT,B.NEAREST):Ms?B.copyTexSubImage3D(Lt,vt,Ut,oe,He+$n,kt,Yt,Pt,yt):B.copyTexSubImage2D(Lt,vt,Ut,oe,kt,Yt,Pt,yt);dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ms?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Lt,vt,Ut,oe,He,Pt,yt,At,we,pn,Re.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,vt,Ut,oe,He,Re.width,Re.height,At,we,Re.data):B.texSubImage3D(Lt,vt,Ut,oe,He,Pt,yt,At,we,pn,Re):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,Ut,oe,Pt,yt,we,pn,Re.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,Ut,oe,Re.width,Re.height,we,Re.data):B.texSubImage2D(B.TEXTURE_2D,vt,Ut,oe,Pt,yt,we,pn,Re);dt.pixelStorei(B.UNPACK_ROW_LENGTH,yn),dt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),dt.pixelStorei(B.UNPACK_SKIP_PIXELS,ys),dt.pixelStorei(B.UNPACK_SKIP_ROWS,mn),dt.pixelStorei(B.UNPACK_SKIP_IMAGES,bo),vt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Lt),dt.unbindTexture()},this.initRenderTarget=function(T){Wt.get(T).__webglFramebuffer===void 0&&Zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Zt.setTextureCube(T,0):T.isData3DTexture?Zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Zt.setTexture2DArray(T,0):Zt.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){H=0,z=0,$=null,dt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};function ri(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=jp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][u]);let m=jp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function jp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?En:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ze(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let v=h.getComponent(u,m);o.setComponent(u+d,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var a1=new Float64Array(1),IE=new Int32Array(a1.buffer);var q={outline:3810323,skin:14063978,skinDark:11563338,hair:3351580,hairLight:4863787,bark:12156991,barkDark:9395498,barkLight:13869148,leaf:6265402,leafDark:4158e3,leafLight:10274387,bamboo:13673818,bambooDark:10648120,bambooLight:15321990,rope:11108683,stone:10197648,stoneDark:7697774,stoneLight:12434350,soil:10119746,soilDark:8016434,sand:14269830,grass:8827466,grassDark:6262840,white:16775920,cream:16180930,black:2760988,red:14241852,orange:15501876,yellow:16107068,green:5941064,blue:4163781,sky:9425126,purple:9069237,pink:15769768,metal:11844802,metalDark:8358546},Hs=new Bi(new Uint8Array([150,205,255,255]),4,1,Nr);Hs.minFilter=Hs.magFilter=Ne;Hs.needsUpdate=!0;var Vs=Hs,Uu=new In({vertexColors:!0,gradientMap:Hs}),ro=new In({vertexColors:!0,gradientMap:Hs,side:$e}),ds=(n,t={})=>new In({color:n,gradientMap:Hs,...t}),ao=!1,Lu=new Map;function n0(n=.02,t=q.outline,e=!1){let i=n+"_"+t+e;if(!Lu.has(i)){let s=new an({color:t,side:We,vertexColors:e});s.onBeforeCompile=r=>{r.uniforms.uW={value:n},r.vertexShader=`uniform float uW;
attribute vec3 hullN;
`+r.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + hullN * uW;")},s.customProgramCacheKey=()=>"hull",Lu.set(i,s)}return Lu.get(i)}function oo(n){let t=n.attributes.position,e=n.attributes.normal,i=new Map,s=a=>`${Math.round(t.getX(a)*500)},${Math.round(t.getY(a)*500)},${Math.round(t.getZ(a)*500)}`;for(let a=0;a<t.count;a++){let o=s(a),l=i.get(o)||[0,0,0];l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a),i.set(o,l)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=i.get(s(a)),l=Math.hypot(...o)||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}n.setAttribute("hullN",new Ze(r,3))}var Du=new Kt,o1=new Ve,l1=new Cn,c1=new L,t0=new L,Nu=new Nt,e0=new Nt,Ct=class{constructor(){this.parts=[]}add(t,e=16777215,{p:i=[0,0,0],r:s=[0,0,0],s:r=1,top:a=null,m:o=null,flat:l=!1}={}){let c=t.index?t.toNonIndexed():t.clone();for(let u of Object.keys(c.attributes))u!=="position"&&u!=="normal"&&c.deleteAttribute(u);t0.set(...typeof r=="number"?[r,r,r]:r),Du.compose(c1.set(...i),o1.setFromEuler(l1.set(...s)),t0),o&&Du.premultiply(o),c.applyMatrix4(Du),l&&c.computeVertexNormals();let h=c.attributes.position.count,d=new Float32Array(h*3);Nu.set(e),a!=null&&(e0.set(a),c.computeBoundingBox());for(let u=0;u<h;u++){let f=Nu;if(a!=null){let{min:m,max:v}=c.boundingBox;f=Nu.clone().lerp(e0,(c.attributes.position.getY(u)-m.y)/(v.y-m.y||1))}d[u*3]=f.r,d[u*3+1]=f.g,d[u*3+2]=f.b}return c.setAttribute("color",new Ze(d,3)),this.parts.push(c),this}geometry(){let t=ri(this.parts);return this.parts.forEach(e=>e.dispose()),t}build({outline:t=.02,shadow:e=!0,material:i=Uu,outlineColor:s}={}){let r=this.geometry(),a=new le(r,i);if(a.castShadow=e,a.receiveShadow=e,t&&(a.userData.hull=t,ao||s)){oo(r);let o=new le(r,n0(t,s));o.raycast=()=>{},a.add(o)}return a}},Fu=9071966;function kr(n,t=1){let e=[];ao||n.traverse(i=>{i.isMesh&&i.userData.hull&&!i.userData.edge&&e.push(i)});for(let i of e){i.userData.edge=!0,i.geometry.attributes.hullN||oo(i.geometry);let s=new le(i.geometry,n0(+(i.userData.hull*t).toFixed(4),Fu,!0));s.raycast=()=>{},i.add(s)}return n}var F={box:(n,t,e)=>new gi(n,t,e),rbox:(n,t,e,i=.08)=>{let s=new Is,r=-n/2+i,a=-t/2+i,o=n-2*i,l=t-2*i;s.moveTo(r,a),s.lineTo(r+o,a),s.lineTo(r+o,a+l),s.lineTo(r,a+l),s.closePath();let c=new Rr(s,{depth:Math.max(.001,e-2*i),bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:3});return c.translate(0,0,-(e-2*i)/2),c},ball:(n=1,t=16)=>new Ge(n,t,Math.max(4,t*.7|0)),rock:(n=1,t=1,e=1)=>{let i=new Ls(n,e),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=.82+.3*h1(s.getX(r)+t,s.getY(r),s.getZ(r));s.setXYZ(r,s.getX(r)*a,s.getY(r)*a,s.getZ(r)*a)}return i.computeVertexNormals(),i},cyl:(n,t,e,i=16)=>new xi(n,t,e,i),cone:(n,t,e=16)=>new Ia(n,t,e),torus:(n,t,e=24,i=Math.PI*2)=>new Ds(n,t,8,e,i),capsule:(n,t,e=12)=>new Ra(n,t,6,e),lathe:(n,t=20)=>new zi(n.map(e=>new nt(e[0],e[1])),t),tube:(n,t=.05,e=24,i=!1,s=8)=>new ss(new ei(n.map(r=>new L(...r)),i),e,t,s,i),slab:(n,t=.1,e=0)=>{let i=new Rr(new Is(n.map(s=>new nt(s[0],s[1]))),{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return i.translate(0,0,-t/2),i}};function Fe(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function h1(n,t,e){let i=Math.sin(Math.round(n*97)*12.9898+Math.round(t*97)*78.233+Math.round(e*97)*37.719)*43758.5453;return i-Math.floor(i)}function lo(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=(c,h)=>{let d=Math.sin(c*127.1+h*311.7)*43758.5453;return d-Math.floor(d)};return(l(e,i)*(1-a)+l(e+1,i)*a)*(1-o)+(l(e,i+1)*(1-a)+l(e+1,i+1)*a)*o}var Ln=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ee=(n,t,e)=>n+(t-n)*e,me=(n,t,e)=>{let i=Ln((e-n)/(t-n));return i*i*(3-2*i)};function ai(n,t,e,{repeat:i=null,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let a=new Cs(r);return s&&(a.colorSpace=cn),a.anisotropy=4,i&&(a.wrapS=a.wrapT=ts,a.repeat.set(...i)),a}var Ws={value:0},Fc=n=>n>-3?0:-(-3-n)*.34+1.3*Math.sin((-3-n)*.26),i0=n=>n>0?5.6+me(1,9,n)*4:Ee(5.6,2.3,me(0,-10,n)),zu=(n,t)=>Math.abs(n-Fc(t))-i0(t)+(lo(n*.5+9,t*.5)-.5)*.9,u1=(n,t)=>me(3,5.5,n)*me(19,14,n)*me(-17,-13,t)*me(4,0,t);function Tn(n,t){let e=zu(n,t);if(e<0)return-.04-.95*me(0,2.6,-e);let i=.5*me(0,.8,e)+.22*lo(n*.35,t*.35)*me(0,2,e),s=me(4,24,e)*8+me(-14,-44,t)*me(1,7,e)*11;s*=.75+.5*lo(n*.11+3,t*.11),s*=1-.93*u1(n,t);let r=me(9,12,n)*me(30,24,n)*me(-32,-28,t)*me(-14,-17,t);if(r>0){let a=Math.floor(s/.8)*.8+.8*me(.75,1,s/.8%1);s=Ee(s,a,r)}return i+s}var zr=[[4.15,-1.35,1.15],[-4.9,2.5,1.25],[-4.2,-3.6,.85],[-3.1,-5.2,.5],[2.2,-5.4,.7],[5.4,3.9,.8],[-1.6,-6.6,.42],[3.1,-3.7,.36],[-5.7,.2,.5],[6.4,1.6,.55],[0,-99,.34]];function d1(){let e=[],i=[],s=[],r=[],a=(g,x,_)=>{let b=g*2-1;return Math.sign(b)*Math.pow(Math.abs(b),1.7)*(b<0?x:_)},o=new Nt,l=Object.fromEntries(["grass","grassDark","soil","soilDark","sand"].map(g=>[g,new Nt(q[g])])),c=new Nt(12170380),h=new Nt(7248518),d=new Nt(5210422);for(let g=0;g<=120;g++)for(let x=0;x<=130;x++){let _=a(x/130,48,48),b=-2+a(g/120,56,17),M=Tn(_,b),A=zu(_,b);if(e.push(_,M,b),s.push(_*.16,b*.16),A<0)o.copy(c).lerp(h,me(.2,2.4,-A));else{o.copy(l.grass).lerp(l.grassDark,lo(_*.45,b*.45)),o.lerp(d,me(5,14,A)*.8),o.lerp(l.soil,me(.75,.35,A)),o.lerp(l.soilDark,me(.3,.05,A)*.6);let S=6.2+1.6*Math.sin(b*.45),p=me(1.15,.55,Math.abs(_-S))*me(-13,-10,b)*me(2,0,b),y=me(3.4,2.2,Math.hypot(_-9.2,b+6.8));o.lerp(l.sand,Math.max(p,y)*.8);let R=me(10,12,_)*me(28,24,_)*me(-30,-28,b)*me(-15,-17,b);R>.4&&o.lerp(Math.floor(_*1.4+b)%2?l.soil:l.grass,.55*R)}i.push(o.r,o.g,o.b)}for(let g=0;g<120;g++)for(let x=0;x<130;x++){let _=g*131+x,b=_+1,M=_+130+1,A=M+1;r.push(_,M,b,b,M,A)}let u=new Ae;u.setAttribute("position",new Bt(e,3)),u.setAttribute("color",new Bt(i,3)),u.setAttribute("uv",new Bt(s,2)),u.setIndex(r),u.computeVertexNormals();let f=Fe(4),m=ai(256,256,g=>{g.fillStyle="#f4f4f4",g.fillRect(0,0,256,256);for(let x=0;x<520;x++){let _=205+f()*50|0;g.fillStyle=`rgba(${_},${_},${_-12},.55)`;let b=f()*256,M=f()*256;for(let A of[0,-256,256])for(let S of[0,-256,256])g.beginPath(),g.ellipse(b+A,M+S,4+x%9,2+x%4,x%7*.45,0,7),g.fill()}},{repeat:[1,1]}),v=new le(u,new In({vertexColors:!0,map:m,gradientMap:Vs}));return v.receiveShadow=!0,v}function f1(){let e=Fe(12),i=[];for(let m=0;m<9;m++)for(let v=0;v<9;v++)i.push([(v+.15+e()*.7)/9,(m+.15+e()*.7)/9]);let s=new Uint8Array(256*256*4);for(let m=0;m<256;m++)for(let v=0;v<256;v++){let g=9,x=9,_=v/256,b=m/256,M=Math.floor(_*9),A=Math.floor(b*9);for(let p=-2;p<=2;p++)for(let y=-2;y<=2;y++){let R=i[(A+p+9)%9*9+(M+y+9)%9],w=Math.abs(_-R[0]),P=Math.abs(b-R[1]);w=Math.min(w,1-w),P=Math.min(P,1-P);let k=Math.hypot(w,P)*9;k<g?(x=g,g=k):k<x&&(x=k)}let S=(m*256+v)*4;s[S]=255*Ln(1-(x-g)*2.2),s[S+1]=255*Ln(g),s[S+2]=0,s[S+3]=255}let r=new Bi(s,256,256);r.wrapS=r.wrapT=ts,r.magFilter=hn,r.minFilter=Gi,r.generateMipmaps=!0,r.needsUpdate=!0;let a=new Hi(36,66,84,140);a.rotateX(-Math.PI/2),a.translate(-5,0,-18);let o=a.attributes.position,l=new Float32Array(o.count),c=new Float32Array(o.count);for(let m=0;m<o.count;m++){let v=o.getX(m),g=o.getZ(m);l[m]=-Tn(v,g),c[m]=v-Fc(g)}a.setAttribute("aDepth",new Ze(l,1)),a.setAttribute("aX",new Ze(c,1));let h=Array.from({length:6},()=>new be(0,0,-99,0)),d=new Hn({transparent:!0,depthWrite:!1,uniforms:{uT:Ws,uTex:{value:r},uRocks:{value:zr.map(m=>new L(...m))},uSplash:{value:h},uFar:{value:14},uFog:{value:new Nt(13625820)}},vertexShader:`attribute float aDepth; attribute float aX; varying float vD; varying vec2 vP; varying float vF; varying vec3 vW; uniform float uT;
      void main(){ vD=aDepth; vW=position; vP=vec2(aX,position.z); vec3 q=position; q.y+=sin(q.x*1.3+uT*1.4)*.022+sin(q.z*1.7-uT*1.9)*.022; vec4 mv=modelViewMatrix*vec4(q,1.); vF=-mv.z; gl_Position=projectionMatrix*mv; }`,fragmentShader:`precision highp float; varying float vD; varying vec2 vP; varying float vF; varying vec3 vW; uniform float uT; uniform sampler2D uTex; uniform vec3 uRocks[${zr.length}]; uniform vec4 uSplash[6]; uniform vec3 uFog; uniform float uFar;
      void main(){
        vec2 p=vec2(vP.x,vP.y-uT*.42);
        vec2 w=(texture2D(uTex,p*.05+uT*.006).rg-.5)*.09;
        vec4 a=texture2D(uTex,p*vec2(.115,.075)+w), b=texture2D(uTex,p*vec2(.2,.13)-w+vec2(.31,uT*.012));
        float d=clamp(vD,0.,1.);
        vec3 shallow=vec3(.56,.89,.78), mid=vec3(.20,.74,.72), deep=vec3(.07,.55,.62);
        vec3 c=mix(shallow,mid,smoothstep(.05,.5,d)); c=mix(c,deep,smoothstep(.45,1.,d)*.85);
        /* reflected jungle: broad darker green shapes */
        c=mix(c,vec3(.12,.60,.52),smoothstep(.40,.72,a.g)*.42);
        /* bright cell lines, two sizes, hard edged like a painted cel */
        float gate=smoothstep(.42,.60,texture2D(uTex,p*vec2(.05,.028)+vec2(.2,uT*.004)).g);
        float l1=smoothstep(.84,.92,a.r)*smoothstep(.12,.4,d)*(.25+.75*gate), l2=smoothstep(.86,.94,b.r)*(1.-gate*.7);
        c=mix(c,vec3(.66,.97,.90),l1*.5); c=mix(c,vec3(.84,1.,.96),l2*.2);
        float glint=smoothstep(.93,.98,a.r*b.r+.12*sin(uT*2.+vP.x*3.)); c=mix(c,vec3(1.),glint*.8);
        /* foam on the shore and round the stones */
        float wob=.045*sin(uT*1.6+vW.x*2.3+vW.z*1.7)+.05*(a.g-.5);
        float foam=smoothstep(.13+wob,.09+wob,vD);
        foam=max(foam,.6*smoothstep(.02,.0,abs(vD-.24-wob*1.6)));
        for(int i=0;i<${zr.length};i++){ float r=length(vW.xz-uRocks[i].xy)-uRocks[i].z; float n=.09*(a.g-.5)+.03*sin(uT*2.+vW.x*4.);
          foam=max(foam,smoothstep(.10,.06,r+n)); foam=max(foam,.55*smoothstep(.035,.015,abs(r-.30-n*1.8-.05*sin(uT*1.4)))); }
        for(int i=0;i<6;i++){ float t=uT-uSplash[i].z; if(t<1.6&&t>0.){ float r=length(vW.xz-uSplash[i].xy); float f=1.-t/1.6; foam=max(foam,f*smoothstep(.07,.03,abs(r-t*1.1*uSplash[i].w))); foam=max(foam,.7*f*smoothstep(.05,.02,abs(r-t*.62*uSplash[i].w))); } }
        c=mix(c,vec3(.97,1.,.98),clamp(foam,0.,1.));
        float al=mix(.42,.74,smoothstep(.0,.8,d)); al=max(al,foam); al=max(al,smoothstep(uFar-2.,uFar+16.,vF)*.95);
        c=mix(c,uFog,smoothstep(uFar+6.,uFar+52.,vF)*.75);
        if(vD<-.02) discard;
        gl_FragColor=vec4(c,al);
        #include <colorspace_fragment>
      }`});d.fragmentShader=d.fragmentShader.replace("gl_FragColor=vec4(c,al);","gl_FragColor=vec4(pow(c,vec3(2.2)),al);");let u=new le(a,d);u.renderOrder=1;let f=0;return u.userData.splash=(m,v,g=1)=>{h[f].set(m,v,Ws.value,g),f=(f+1)%6},u.userData.rocks=d.uniforms.uRocks.value,u.userData.far=d.uniforms.uFar,u}function Ou(n,t=.05,e=!0){return n.onBeforeCompile=i=>{i.uniforms.uT=Ws,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      { ${e?"vec3 ip=instanceMatrix[3].xyz;":"vec3 ip=modelMatrix[3].xyz;"} float k=max(0.,position.y)*${t.toFixed(3)};
        transformed.x+=k*sin(uT*1.5+ip.x*.7+ip.z+position.x*1.3); transformed.z+=k*.6*sin(uT*1.1+ip.z*.9+position.z*1.7); }`),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},n.customProgramCacheKey=()=>"windy"+t+e,n}function Gs(n,t,e,i,s,{seg:r=5,notch:a=0,yaw:o=0,pitch:l=.6,y:c=0,twist:h=0}={}){let d=[],u=[],f=[],m=new Nt(i),v=new Nt(s),g=new Nt;for(let b=0;b<=r;b++){let M=b/r,A=l-e*M*M,S=n*M,p=S*Math.cos(A*.85),y=c+S*Math.sin(A)*.9,R=t*Math.pow(Math.sin(Math.PI*Math.min(1,.12+M*.88)),.75)*(b===r?.05:1);a&&b%2&&(R*=1-a),g.copy(m).lerp(v,M*.9);for(let w of[-1,0,1]){d.push(p,y-Math.abs(w)*R*.25,w*R);let P=w?1:1.18;u.push(Math.min(1,g.r*P),Math.min(1,g.g*P),Math.min(1,g.b*P))}if(b){let w=(b-1)*3;f.push(w,w+3,w+1,w+1,w+3,w+4,w+1,w+4,w+2,w+2,w+4,w+5)}}let x=new Ae;x.setAttribute("position",new Bt(d,3)),x.setAttribute("color",new Bt(u,3)),x.setIndex(f),h&&x.rotateX(h),x.rotateY(o),x.computeVertexNormals();let _=x.attributes.normal;for(let b=0;b<_.count;b++){let M=_.getY(b)<0?-1:1;_.setXYZ(b,_.getX(b)*M*.6,Math.abs(_.getY(b))+.5,_.getZ(b)*M*.6+.2)}return x=x.toNonIndexed(),x}var co=n=>n.geometry(),Nc={fern(){let n=Fe(2),t=[];for(let e=0;e<11;e++)t.push(Gs(1+n()*.35,.17,1.5+n()*.5,4028972,9224266,{seg:9,notch:.55,yaw:e*.571+n()*.3,pitch:1+n()*.25}));return ri(t)},grass(){let n=Fe(3),t=[];for(let e=0;e<8;e++)t.push(Gs(.4+n()*.3,.035,.7,5212720,11063130,{seg:3,yaw:n()*6.28,pitch:1.2+n()*.25}));return ri(t)},broad(){let n=Fe(5),t=[];for(let e=0;e<9;e++)t.push(Gs(.75+n()*.3,.26,1.2,3107636,7319108,{seg:5,yaw:e*.72,pitch:.85+n()*.4}));return ri(t)},crop(){let n=Fe(15),t=[];for(let e=0;e<6;e++)t.push(Gs(.7+n()*.3,.26,1.2,4160820,8830796,{seg:2,yaw:e*1.05,pitch:.95+n()*.3}));return ri(t)},banana(){let n=Fe(6),t=[],e=new Ct;e.add(F.cyl(.11,.18,1.7,9),9083466,{p:[0,.85,0],top:10138962}),e.add(F.cyl(.185,.2,.5,9),8018484,{p:[0,.25,0]}),t.push(co(e));for(let i=0;i<9;i++)t.push(Gs(1.5+n()*.5,.3,1.5+n()*.6,4887093,10473554,{seg:8,notch:.12,yaw:i*.7+n()*.3,pitch:.95+n()*.5,y:1.62}));return t.forEach(i=>{delete i.attributes.uv}),ri(t)},palm(){let n=Fe(7),t=[],e=new Ct;for(let i=0;i<9;i++)e.add(F.cyl(.115-i*.004,.14-i*.004,.5,8),i%2?9729098:11044698,{p:[Math.sin(i*.16)*.35,.25+i*.47,0]});t.push(co(e));for(let i=0;i<13;i++){let s=Gs(1.9+n()*.4,.27,2+n()*.6,4162610,9619276,{seg:11,notch:.6,yaw:i*.483,pitch:.9+n()*.45,y:0});s.translate(.35,4.3,0),t.push(s)}return ri(t)},bamboo(){let n=Fe(8),t=[],e=new Ct;for(let i=0;i<7;i++){let s=n()*6.28,r=.1+n()*.42,a=Math.cos(s)*r,o=Math.sin(s)*r,l=[a*.16,o*.16],c=9+n()*3|0,h=[8824894,10139722,7903800][i%3];for(let d=0;d<c;d++){let u=d*.55;if(e.add(F.cyl(.062,.066,.53,6),h,{p:[a+l[0]*u,u+.27,o+l[1]*u]}),e.add(F.cyl(.076,.076,.045,5),12832638,{p:[a+l[0]*u,u+.54,o+l[1]*u]}),d>4)for(let f=0;f<3;f++){let m=Gs(.7+n()*.35,.065,1.2,5936687,11129176,{seg:3,yaw:n()*6.28,pitch:.5+n()*.4});m.translate(a+l[0]*u,u+.5,o+l[1]*u),t.push(m)}}}return t.push(co(e)),ri(t)}};function Bu(n,t,e){let i=Fe(n),s=[],r=[],a=[],o=[],l=new Nt(3107381),c=new Nt(10932308),h=new Nt,d=new Ve,u=new L,f=new L,m=new L(0,0,1),v=9,g=-9;t.forEach(_=>{v=Math.min(v,_[1]-_[3]),g=Math.max(g,_[1]+_[3])}),t.forEach(([_,b,M,A])=>{for(let S=0;S<e;S++){let p=1-2*(S+.5)/e,y=Math.sqrt(1-p*p),R=S*2.39996+n;f.set(Math.cos(R)*y,p,Math.sin(R)*y),d.setFromUnitVectors(m,u.copy(f).add(new L(i()-.5,i()-.5,i()-.5).multiplyScalar(.9)).normalize());let w=A*(.62+i()*.25),P=i()*6.28,k=Math.cos(P)*w,I=Math.sin(P)*w,U=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[D,H]of U){u.set(D*k-H*I,D*I+H*k,0).applyQuaternion(d).addScaledVector(f,A*.72);let z=b+u.y;s.push(_+u.x,z,M+u.z),r.push(f.x,f.y*.9+.35,f.z),a.push((D+1)/2,(H+1)/2),h.copy(l).lerp(c,Math.pow(Ln((z-v)/(g-v)),1.2)),o.push(h.r,h.g,h.b)}}});let x=new Ae;return x.setAttribute("position",new Bt(s,3)),x.setAttribute("normal",new Bt(r,3)),x.setAttribute("uv",new Bt(a,2)),x.setAttribute("color",new Bt(o,3)),x}var p1=()=>{let n=Fe(21);return ai(128,128,t=>{t.clearRect(0,0,128,128);for(let e=0;e<46;e++){let i=n()*6.28,s=Math.sqrt(n())*46,r=190+n()*65|0;t.fillStyle=`rgb(${r},${r},${r})`,t.save(),t.translate(64+Math.cos(i)*s,64+Math.sin(i)*s),t.rotate(i+n()*1.4),t.beginPath(),t.moveTo(-14,0),t.quadraticCurveTo(0,-9,15,0),t.quadraticCurveTo(0,9,-14,0),t.fill(),t.restore()}})};function fs(n,t,e,{shadow:i=!1,tint:s=.15}={}){let r=new Rs(n,t,e.length),a=new Ke,o=new Nt,l=Fe(e.length+7);return e.forEach(([c,h,d=1,u=l()*6.28,f=null,m=1],v)=>{a.position.set(c,f??Tn(c,h)-.04,h),a.rotation.set(0,u,0),a.scale.set(d,d*m,d),a.updateMatrix(),r.setMatrixAt(v,a.matrix);let g=1-s+l()*s*2;o.setRGB(g*(.96+l()*.1),g,g*(.9+l()*.12)),r.setColorAt(v,o)}),r.castShadow=i,r.receiveShadow=!1,r.frustumCulled=!1,r.raycast=()=>{},r}function m1(){let n=new pe,t=Fe(99),e=Ou(new In({vertexColors:!0,gradientMap:Vs,side:$e}),.05),i=Ou(new In({vertexColors:!0,gradientMap:Vs,side:$e}),.012),s=Ou(new In({vertexColors:!0,map:p1(),alphaTest:.45,gradientMap:Vs,side:$e}),.012),r=(p,y,R=.4)=>zu(p,y)>R,a=(p,y)=>p>3.6&&p<16&&y>-14&&y<2.5,o=[Bu(1,[[0,0,0,1.6],[1.4,-.5,.3,1.1],[-1.3,-.4,-.3,1.2],[.2,.2,1.2,1],[.1,.9,-.3,1]],22),Bu(2,[[0,0,0,1.4],[.9,.9,0,1],[-.9,.6,.4,1],[0,1.6,0,.8]],24)],l=Bu(3,[[0,.5,0,.8],[.7,.3,.2,.55],[-.6,.35,.2,.6]],18),c=new Ct;c.add(F.cyl(.13,.26,7,8),10127984,{p:[0,3.5,0],top:12036234});for(let p=0;p<5;p++)c.add(F.cone(.13,1.1,4),9075296,{p:[Math.cos(p*1.256)*.24,.45,Math.sin(p*1.256)*.24]});let h=co(c),d=[];for(let p=0;p<900&&d.length<230;p++){let y=-46+t()*92,R=-52+t()*50;!r(y,R,4.5)||a(y,R)||y>9&&y<27&&R>-30&&R<-13||y>0&&R>-12&&y<20||d.some(w=>Math.hypot(w[0]-y,w[1]-R)<2.1)||d.push([y,R,.85+t()*.65])}[[-9.4,-3.5,1.05],[-11.5,.6,1.2],[17.6,-9,1.2],[18.4,-3,1.1],[15.8,1,1],[3.4,-15,1.2],[6.2,-17.2,1.25]].forEach(p=>d.push(p));let u=fs(h,Uu,d.map(([p,y,R],w)=>[p,y,R,w,null,.8+w%5*.09]),{shadow:!1});n.add(u),[0,1].forEach(p=>n.add(fs(o[p],s,d.filter((y,R)=>R%2===p).map(([y,R,w],P)=>{let k=P*2+p;return[y,R,w*1.12,k*1.7,Tn(y,R)+7*w*(.8+k%5*.09),.9]}),{tint:.16})));let f=[];for(let p=0;p<900&&f.length<170;p++){let y=-40+t()*80,R=-44+t()*48;!r(y,R,1.8)||a(y,R)||R>1&&y>6||f.push([y,R,.8+t()*1.4])}[[4.2,-14.2,1.2],[15.5,-11.5,1.6],[16,-5.5,1.4],[15.3,-1.2,1.3],[-7.6,-5.5,1.3],[-8.4,-1.8,1.5]].forEach(p=>f.push(p)),n.add(fs(l,s,f,{tint:.15}));let m={bamboo:[[-7.6,-3.4,1.15],[-8.6,-1.2,1.25],[-7.4,-7.4,1.05],[4.6,-4.8,.62],[15.4,-7.6,1.15],[-9.8,1.4,1.3],[2.2,-11.5,1]],banana:[[13.6,-2.2,1.25],[12.6,1.2,1.35],[4.3,-9.2,1.05],[-7.2,-9.6,1.1],[14.4,-9.6,1.2],[-10.6,-5,1.2],[9.9,2.6,1.3]],palm:[[5,-12.6,1.05],[14.9,-12.4,1.2],[-6.6,-12.4,1.1],[2.4,-14,1.15],[-12,-7,1.2]],fern:[[-7,1.6,1.2],[-7.7,3.4,1.5],[-6.6,-1.6,.9],[8.2,2.9,1.2],[10.4,1.4,1.1],[7.4,-2.6,.8],[-9,5,1.6],[9.6,4.6,1.5],[4.9,-6.4,.8],[-6.2,-5.2,.9]],broad:[[-6.9,.3,1],[-8.3,2.3,1.2],[7.4,1.1,.8],[9.3,.2,1],[-6,-7,.9],[11.4,3.2,1.3],[5.6,-10.6,.9]]};for(let p=0;p<60;p++){let y=-20+t()*42,R=-16+t()*20;r(y,R,.9)&&!a(y,R)&&m[["fern","broad","fern","banana"][p%4]].push([y,R,.8+t()*.6])}for(let p of["bamboo","palm"])n.add(fs(Nc[p](),i,m[p],{shadow:p==="palm",tint:.08}));for(let p of["banana","fern","broad"])n.add(fs(Nc[p](),e,m[p],{shadow:!0,tint:.1}));let v=[];for(let p=0;p<1200&&v.length<300;p++){let y=-14+t()*30,R=-15+t()*21;r(y,R,.55)&&Math.hypot(y-9.2,R+6.8)>2.4&&v.push([y,R,.7+t()*.8])}let g=fs(Nc.grass(),e,v,{tint:.14});g.userData.small=!0,n.add(g);let x=[];for(let p=11;p<26;p+=.75)for(let y=-29;y<-15;y+=1.15)x.push([p+t()*.2,y+t()*.2,.75]);let _=fs(Nc.crop(),e,x,{tint:.12});_.userData.small=!0,n.add(_);let b=new Ct;b.add(F.cyl(.012,.012,.3,4),5933626,{p:[0,.15,0]});for(let p=0;p<5;p++)b.add(new Cr(.055,1),16777215,{p:[Math.cos(p*1.256)*.055,.31,Math.sin(p*1.256)*.055],s:[1,.5,1]});b.add(new Cr(.035,0),q.yellow,{p:[0,.33,0]});let M=[];for(let p=0;p<400&&M.length<70;p++){let y=-11+t()*26,R=-10+t()*15;r(y,R,.7)&&M.push([y,R,.9+t()*.7])}let A=fs(co(b),e,M),S=[16767458,16774872,16167872,16770186].map(p=>new Nt(p));return M.forEach((p,y)=>A.setColorAt(y,S[y%4])),A.userData.small=!0,n.add(A),n}var ku;function g1(){if(ku)return ku;let n=Fe(31),t=ai(512,256,(s,r,a)=>{s.fillStyle="#b08d62",s.fillRect(0,0,r,a);let o=["#c9a573","#b99668","#d6bd92","#a98458","#cbb798","#bfa27a"];for(let l=0;l<4;l++)for(let c=-1;c<7;c++){let h=c*82+l%2*38,d=l*64;s.fillStyle=o[n()*6|0],s.fillRect(h,d,80,62);for(let u=0;u<9;u++)s.fillStyle=`rgba(70,42,20,${.16+n()*.16})`,s.fillRect(h,d+5+u*7,80,1.6),s.fillStyle="rgba(255,240,210,.18)",s.fillRect(h,d+7+u*7,80,1.6);s.strokeStyle="rgba(70,40,18,.55)",s.lineWidth=2,s.strokeRect(h,d,80,62)}}),e=ai(256,256,(s,r,a)=>{s.fillStyle="#b99a62",s.fillRect(0,0,r,a);let o=["#d9bd84","#a88750","#cfae72","#8f7040","#e4cd98"];for(let l=0;l<1500;l++){s.strokeStyle=o[n()*5|0],s.globalAlpha=.7,s.lineWidth=1+n()*1.8;let c=n()*r,h=n()*a;s.beginPath(),s.moveTo(c,h),s.lineTo(c+(n()-.5)*7,h+24+n()*24),s.stroke()}s.globalAlpha=1;for(let l=0;l<4;l++){let c=s.createLinearGradient(0,l*64+44,0,l*64+64);c.addColorStop(0,"rgba(70,45,15,0)"),c.addColorStop(1,"rgba(70,45,15,.5)"),s.fillStyle=c,s.fillRect(0,l*64+44,r,20)}},{repeat:[1,1]}),i=ai(256,128,(s,r,a)=>{for(let o=0;o<32;o++)s.fillStyle=o%2?"#a9b6b8":"#d5dedd",s.fillRect(o*8,0,8,a);for(let o=0;o<26;o++)s.fillStyle=`rgba(150,84,46,${.1+n()*.25})`,s.fillRect(n()*r,n()*a,10+n()*40,8+n()*40)});return ku={wall:ds(16777215,{map:t}),thatch:ds(16777215,{map:e,side:$e}),zinc:ds(16777215,{map:i,side:$e}),dark:ds(3810842)}}function Uc({w:n=3,d:t=2.4,h:e=1.5,stilt:i=1.1,roof:s="thatch",porch:r=!0,ladder:a=!0}={}){let o=g1(),l=new pe,c=new Ct,h=Fe(n*31+t*7),d=r?1:0,u=(D,H,z,$,W=.075,j=10123852)=>c.add(F.cyl(W,W*1.1,$-z,8),j,{p:[D,(z+$)/2,H],top:12031583}),f=t/2+d;for(let D of[-n/2+.1,0,n/2-.1])for(let H of[-t/2+.1,t/2,...r?[f-.06]:[]])u(D,H,-.6,i);c.add(F.cyl(.05,.05,Math.hypot(n*.5,i),6),11044954,{p:[-n*.27,i*.5,f-.02],r:[0,0,Math.atan2(n*.5,i)]}),c.add(F.cyl(.05,.05,Math.hypot(n*.5,i),6),11044954,{p:[n/2-.1,i*.5,0],r:[Math.atan2(t*.7,i),0,0]});let m=Math.round((n+.3)/.16);for(let D=0;D<m;D++)c.add(F.cyl(.07,.07,t+d+.25,6),D%3?q.bamboo:q.bambooLight,{p:[-n/2-.1+D*.16,i+.03,d/2],r:[Math.PI/2,0,0]});for(let D of[-n/2,n/2])for(let H of[-t/2,t/2])u(D,H,i,i+e+.1,.07,9202752);if(r){for(let D of[-n/2,-n*.12,n/2])u(D,f-.05,i,D===-n*.12?i+.55:i+e*.9,.055,11767122);for(let D of[.3,.55]){c.add(F.cyl(.035,.035,n*.38,6),q.bamboo,{p:[-n*.31,i+D,f-.05],r:[0,0,Math.PI/2]});for(let H of[-1,1])c.add(F.cyl(.035,.035,d,6),q.bamboo,{p:[H*n/2,i+D,t/2+d/2],r:[Math.PI/2,0,0]})}for(let D=0;D<6;D++)c.add(F.cyl(.025,.025,.55,5),q.bambooLight,{p:[-n/2+.12+D*n*.068,i+.28,f-.05]})}if(a){let D=n*.17,H=i+.5,z=.5;for(let $ of[-.24,.24])c.add(F.cyl(.045,.045,H/Math.cos(z)+.1,6),11569744,{p:[D+$,i/2,f+.32],r:[-z,0,0]});for(let $=0;$<5;$++){let W=($+.6)/5;c.add(F.cyl(.035,.035,.56,6),q.bambooLight,{p:[D,i*W,f+.32+(.5-W)*i*Math.tan(z)],r:[0,0,Math.PI/2]})}}let v=c.build({outline:.014});l.add(v);let g=new gi(n,e,t),x=g.attributes.uv;for(let D=8;D<0;D++)x.setX(D,x.getX(D));let _=new le(g,o.wall);_.position.y=i+e/2+.08,_.castShadow=_.receiveShadow=!0,l.add(_);let b=new Ct;b.add(F.box(.62,e*.8,.05),3482394,{p:[n*.17,i+e*.4+.1,t/2+.01]}),b.add(F.box(.6,.46,.05),3482394,{p:[-n*.28,i+e*.62,t/2+.01]}),b.add(F.box(.05,.46,.6),3482394,{p:[n/2+.01,i+e*.62,0]}),b.add(F.box(.05,.46,.6),3482394,{p:[-n/2-.01,i+e*.62,0]});for(let D of[-1,1])b.add(F.box(.07,e*.84,.09),9202752,{p:[n*.17+D*.34,i+e*.42+.1,t/2+.03]});b.add(F.box(.75,.07,.09),9202752,{p:[n*.17,i+e*.86,t/2+.03]}),b.add(F.box(.62,.45,.04),13215091,{p:[-n*.28,i+e*.82,t/2+.2],r:[-1,0,0]}),l.add(b.build({outline:0}));let M=n+.9,A=s==="zinc"?.5:1.25,S=-t/2-.45,p=d*.25,y=f+.4,R=i+e-.05,w=R+A+(s==="zinc"?.15:.1),P=[],k=s==="thatch"?5:1;for(let[D,H]of[[y,1],[S,-1]])for(let z=0;z<k;z++){let $=s==="thatch"?22:1,W=z/k,j=(z+1.22)/k,ot=new Hi(1,1,$,1),xt=ot.attributes.position,zt=ot.attributes.uv;for(let Z=0;Z<xt.count;Z++){let at=xt.getY(Z)<0,ct=at&&s==="thatch"?h()*.1:0,Dt=at?Math.min(j+ct,1.12+ct):W,Mt=xt.getX(Z)*(M-.12*(1-Dt));xt.setXYZ(Z,Mt,Ee(w,R,Dt)+(k-z)*.008+(at?.05:0),Ee(p,D,Dt)),zt.setXY(Z,Mt*.5+z*.3,at?0:.5)}if(H<0){let Z=ot.index;for(let at=0;at<Z.count;at+=3){let ct=Z.getX(at);Z.setX(at,Z.getX(at+1)),Z.setX(at+1,ct)}}ot.computeVertexNormals(),P.push(ot)}let I=new le(ri(P),s==="zinc"?o.zinc:o.thatch);I.castShadow=!0,l.add(I);let U=new Ct;if(s==="thatch"){U.add(F.cyl(.13,.13,M+.05,8),11570516,{p:[0,w+.04,p],r:[0,0,Math.PI/2]});for(let D=0;D<6;D++)for(let H of[-1,1])U.add(F.cyl(.03,.03,.7,5),9400384,{p:[-M/2+.3+D*(M-.6)/5,w+.1,p+H*.1],r:[H*.8,0,0]})}else for(let D=0;D<3;D++)U.add(F.cyl(.05,.05,t+d+.8,6),10123852,{p:[-n*.4+D*n*.4,R+.08,d/2],r:[Math.PI/2,0,0]});for(let D of[-1,1])U.add(F.slab([[-t/2,0],[t/2+.05,0],[-p,(w-R)*.86]],.06),12096607,{p:[D*n/2,R+.1,0],r:[0,-Math.PI/2,0],s:[-1,1,1]});return l.add(U.build({outline:s==="thatch"?.012:0,material:ro})),l}function ho(n=.3,t=.34,e=!0){let i=new Ct,s=7;for(let r=0;r<s;r++){let a=r/(s-1),o=n*(.72+.28*Math.sin(a*1.9)),l=16;for(let c=0;c<l;c++){let h=(c+r%2*.5)/l*6.283;i.add(F.rbox(o*.43,t/s*1.05,.04,.012),(c+r)%2?13211472:14727279,{p:[Math.cos(h)*o,t*(a*.92+.05),Math.sin(h)*o],r:[0,-h+Math.PI/2,0]})}}return i.add(F.torus(n*.99,.035,24),11895875,{p:[0,t,0],r:[Math.PI/2,0,0]}),i.add(F.torus(n*.73,.03,20),11041340,{p:[0,.02,0],r:[Math.PI/2,0,0]}),i.add(F.cyl(n*.8,n*.72,.03,16),e?9069104:13673818,{p:[0,e?.05:t,0]}),i.build({outline:.012})}function x1(n=2.6,t=7,e=.11){let i=new Ct,s=Fe(t);for(let r=0;r<t;r++){let a=n*(.94+s()*.1),o=(r-(t-1)/2)*e*2;i.add(F.cyl(e,e,a,9),[q.bamboo,q.bambooLight,13146702][r%3],{p:[0,0,o],r:[0,0,Math.PI/2]});for(let l=-1;l<=1;l++)i.add(F.cyl(e*1.1,e*1.1,.05,9),11108158,{p:[l*a*.31,0,o],r:[0,0,Math.PI/2]});for(let l of[-1,1])i.add(F.cyl(e*.66,e*.66,.02,8),8215082,{p:[l*a/2,0,o],r:[0,0,Math.PI/2]})}for(let r of[-1,1])i.add(F.cyl(.05,.05,t*e*2+.16,7),11897416,{p:[r*n*.36,e*1.1,0],r:[Math.PI/2,0,0]});return i.build({outline:.016})}function _1(n){let t=new Ct,e=s=>.75+.75*Math.sin(s*Math.PI),i=26;for(let s=0;s<=i;s++){let r=s/i;t.add(F.cyl(.07,.07,1.25,7),s%3?q.bamboo:q.bambooLight,{p:[(r-.5)*n,e(r),0],r:[Math.PI/2,0,0]})}for(let s of[-1,1]){let r=a=>Array.from({length:9},(o,l)=>[(l/8-.5)*n,e(l/8)+a,s*.6]);t.add(F.tube(r(-.1),.075,24,!1,6),11041854),t.add(F.tube(r(.42),.04,24,!1,6),q.bambooLight),t.add(F.tube(r(.72),.05,24,!1,6),q.bamboo);for(let a=0;a<=6;a++)t.add(F.cyl(.05,.055,.95,6),12160330,{p:[(a/6-.5)*n,e(a/6)+.33,s*.6]});for(let a of[-.32,.32])t.add(F.cyl(.07,.08,2.4,6),9398837,{p:[a*n,.15,s*.6]})}return t.build({outline:.014})}function v1(){let n=new pe,t=new Ct;for(let i=0;i<9;i++){let s=i/9*6.283;t.add(F.rock(.14,i,0),i%2?q.stone:q.stoneDark,{p:[Math.cos(s)*.45,.06,Math.sin(s)*.45],flat:!0})}for(let i=0;i<4;i++)t.add(F.cyl(.05,.06,.75,7),7030054,{p:[0,.13,0],r:[1.25,i*.8,0]});for(let i of[-1,1])t.add(F.cyl(.035,.045,1.4,6),8017458,{p:[i*.8,.6,.18],r:[-.28,0,0]}),t.add(F.cyl(.035,.045,1.4,6),8017458,{p:[i*.8,.6,-.18],r:[.28,0,0]});t.add(F.cyl(.03,.03,1.8,6),9398844,{p:[0,1.18,0],r:[0,0,Math.PI/2]}),n.add(t.build({outline:.012}));let e=[[16742942,.24,.62],[16756782,.17,.46],[16773280,.09,.28]].map(([i,s,r])=>{let a=new zi([[0,0],[s,r*.22],[s*.72,r*.5],[0,r]].map(l=>new nt(...l)),8),o=new le(a,new an({color:i}));return o.position.y=.1,n.add(o),o});return n.userData.tick=i=>e.forEach((s,r)=>{s.scale.set(1+.12*Math.sin(i*9+r*2),1+.22*Math.sin(i*11+r*1.7),1+.12*Math.cos(i*8+r)),s.rotation.y=i*(1+r*.4)}),n}function y1(){let n=new pe,t=new Ct;for(let e of[-1,1])t.add(F.cyl(.04,.05,1.7,6),10123852,{p:[e*1.1,.8,.22],r:[-.27,0,0]}),t.add(F.cyl(.04,.05,1.7,6),10123852,{p:[e*1.1,.8,-.22],r:[.27,0,0]});return t.add(F.cyl(.03,.03,2.5,6),q.bamboo,{p:[0,1.52,0],r:[0,0,Math.PI/2]}),n.add(t.build({outline:.01})),[[-.72,13199690],[-.25,15057514],[.24,7182986],[.74,11950682]].forEach(([e,i])=>{let s=new le(new Hi(.4,.62,3,3).translate(0,-.31,0),ds(i,{side:$e}));s.position.set(e,1.52,.02),s.castShadow=!0,n.add(s)}),n.userData.tick=e=>n.children.slice(1).forEach((i,s)=>{i.rotation.x=.12*Math.sin(e*1.6+s)}),n}function M1(){let n=new pe,t=Fe(17),e=ai(256,128,i=>{i.clearRect(0,0,256,128);for(let s=0;s<26;s++){let r=40+t()*176,a=1-Math.abs(r-128)/128,o=12+a*30*t()+8,l=i.createRadialGradient(r,92-a*40*t(),0,r,92-a*40*t(),o);l.addColorStop(0,"rgba(255,255,255,.95)"),l.addColorStop(.7,"rgba(255,255,255,.75)"),l.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=l,i.beginPath(),i.arc(r,90-a*34*t(),o,0,7),i.fill()}});for(let i=0;i<9;i++){let s=new ns(new Oi({map:e,transparent:!0,depthWrite:!1,fog:!1,opacity:.92}));s.position.set(-70+i*17,27+t()*20,-88-t()*6);let r=20+t()*18;s.scale.set(r,r*.5,1),s.raycast=()=>{},n.add(s)}return n.userData.tick=(i,s)=>n.children.forEach(r=>{r.position.x+=s*.25,r.position.x>90&&(r.position.x=-90)}),n}function s0(n){let t=new pe,e=[];n.background=new Nt(10475242),n.fog=new ba(13625820,20,78);let i=new le(new Ge(110,24,16),new Hn({side:We,depthWrite:!1,fog:!1,vertexShader:"varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float h; void main(){ vec3 c=mix(vec3(.86,.95,.88),vec3(.55,.83,.93),smoothstep(.02,.30,h)); c=mix(c,vec3(.29,.62,.86),smoothstep(.25,.8,h)); gl_FragColor=vec4(c,1.); }"}));i.renderOrder=-2,t.add(i),t.add(new Ns(15267583,9674842,1.75));let s=new Us(16772299,2.5);s.position.set(-9,17,9),s.target.position.set(2,0,-3),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),Object.assign(s.shadow.camera,{left:-16,right:16,top:14,bottom:-13,near:1,far:46}),s.shadow.bias=-6e-4,s.shadow.normalBias=.05,t.add(s,s.target),t.add(d1());let r=f1();t.add(r),t.add(m1());let a=M1();t.add(a),e.push(a.userData.tick);let o=new Ct,l=Fe(55);zr.forEach(([p,y,R],w)=>w>0&&w<zr.length-1&&o.add(F.rock(1,w*3+1,2),q.stoneDark,{p:[p,R*.12,y],s:[R*1.12,R*.66,R*1.05],r:[0,w,0],top:q.stoneLight,flat:!0}));for(let p=0;p<46;p++){let y=-26+l()*30,R=l()<.5?-1:1,w=Fc(y)+R*(i0(y)+l()*.7-.2),P=.14+l()*.34;y>2&&Math.abs(w)<7||o.add(F.rock(1,p,1),q.stoneDark,{p:[w,Tn(w,y)+P*.25,y],s:[P,P*.7,P],top:q.stoneLight,flat:!0})}t.add(o.build({outline:.022}));let c=new Ct;for(let p=0;p<170;p++){let y=-6+l()*12.5,R=-8+l()*15,w=.1+l()*.26;c.add(F.rock(1,p,0),[9411206,11118732,8359812,12103830][p%4],{p:[y,Tn(y,R)+w*.1,R],s:[w,w*.45,w],flat:!0})}t.add(c.build({outline:0,shadow:!1}));let h=(p,y,R,w=0,P=1,k=null)=>(p.position.set(y,k??Tn(y,R),R),p.rotation.y=w,p.scale.setScalar(P),t.add(p),p.userData.tick&&e.push(p.userData.tick),p);h(Uc({w:3.6,d:2.6,h:1.6,stilt:1.15}),11.6,-5.4,-.62,1.05),h(Uc({w:3,d:2.3,h:1.45,stilt:1}),5.9,-10.4,.12,1.05),h(Uc({w:2.8,d:2.2,h:1.4,stilt:1.1,roof:"zinc"}),10.6,-12.3,-.25,1.05),[[17,-20,-.3,"zinc"],[22.5,-24,-.4,"thatch"],[13,-25.5,.1,"zinc"],[-12.5,-17,.5,"thatch"],[-17,-22,.6,"zinc"],[1.5,-28,.1,"zinc"]].forEach(([p,y,R,w])=>h(Uc({w:2.8,d:2.1,h:1.35,stilt:1.2,roof:w,porch:!1,ladder:!1}),p,y,R,1.1)),h(_1(7.4),Fc(-11.5)+.1,-11.5,.12,1,0);let d=h(v1(),8.3,-6.6,.3);h(y1(),6.6,-7.9,.35),h(ho(.3,.36),9.6,-5),h(ho(.24,.5),10,-4.4,1),h(ho(.34,.3),9,-8.4,2);let u=h(x1(2.6,8,.12),4.9,-3.9,.5,1,.07);e.push(p=>{u.position.y=.07+.025*Math.sin(p*1.2),u.rotation.z=.012*Math.sin(p)});let f=ai(64,64,p=>{let y=p.createRadialGradient(32,32,0,32,32,32);y.addColorStop(0,"rgba(255,255,255,.8)"),y.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=y,p.fillRect(0,0,64,64)}),m=Array.from({length:7},(p,y)=>{let R=new ns(new Oi({map:f,transparent:!0,depthWrite:!1}));return R.raycast=()=>{},t.add(R),R});e.push(p=>m.forEach((y,R)=>{let w=(p*.16+R/7)%1;y.position.set(d.position.x+.5*w*Math.sin(R+p*.3),d.position.y+.8+w*3.4,d.position.z),y.scale.setScalar(.4+w*1.3),y.material.opacity=.34*Math.sin(w*3.14)}));let v=new Ca(.09,8);v.scale(1,1.3,1),v.translate(.09,0,0);let g=[16761402,8374512,16751280,16773824].map((p,y)=>{let R=new pe,w=new an({color:p,side:$e}),P=new le(v,w),k=new le(v,w);return k.scale.x=-1,R.add(P,k),R.rotation.x=-1,t.add(R),{g:R,a:P,b:k,i:y}});e.push(p=>g.forEach(({g:y,a:R,b:w,i:P})=>{y.position.set([-6,6.6,7.4,-5][P]+Math.sin(p*.4+P*2)*1.5,1.4+Math.sin(p*.9+P)*.4,[-1,-2.4,.6,1.8][P]+Math.cos(p*.33+P)*1.1),y.rotation.y=p*.4+P;let k=Math.abs(Math.sin(p*11+P));R.rotation.y=-k*1.2,w.rotation.y=k*1.2}));let x=new Ct;x.add(F.rock(1,1,2),q.stoneDark,{p:[0,.14,0],s:[1.28,.76,1.2],top:q.stoneLight,flat:!0});let _=x.build({outline:.022});t.add(_);let b=(p,y)=>{_.position.set(p,0,y),r.userData.rocks[0].set(p,y,1.15)},M=(p,y)=>r.userData.rocks[zr.length-1].set(p,y,.36),A=()=>t.traverse(p=>{p.isInstancedMesh&&p.count>60&&p.count!==0&&p.userData.small&&(p.visible=!1)}),S=p=>{n.fog.near=p+7,n.fog.far=p+66,r.userData.far.value=p};return n.add(t),{lite:A,moveSeat:b,moveLegs:M,far:S,fire:d,group:t,sun:s,splash:r.userData.splash,tick:(p,y)=>{Ws.value=p,e.forEach(R=>R(p,y))}}}var Vu=384,r0=288;function b1(n,{girl:t,adult:e,moustache:i},s,r){n.clearRect(0,0,Vu,r0);let a=Vu/2,o=146,l=74,c=e?22:30,h=e?28:41,d=r||s==="happy";for(let f of[-1,1]){let m=a+f*l;n.lineCap="round",n.lineJoin="round",n.strokeStyle="#3b281c",n.lineWidth=t?5:8,n.beginPath();let v=s==="wow"?-10:s==="think"?f*5:0;if(n.moveTo(m-25,o-60+v+(f<0?3:-4)),n.quadraticCurveTo(m,o-74+v,m+25,o-60+v+(f<0?-4:3)),n.stroke(),d)n.strokeStyle="#2c1c14",n.lineWidth=8,n.beginPath(),s==="happy"?(n.moveTo(m-25,o+12),n.quadraticCurveTo(m,o-24,m+25,o+12)):(n.moveTo(m-25,o+4),n.quadraticCurveTo(m,o+18,m+25,o+4)),n.stroke();else{n.fillStyle="#fffdf8",n.beginPath(),n.ellipse(m,o,c,h,0,0,7),n.fill();let g=n.createLinearGradient(0,o-h,0,o+h);g.addColorStop(0,"#24140d"),g.addColorStop(.55,"#4f2f1c"),g.addColorStop(1,"#9a6236"),n.fillStyle=g,n.beginPath(),n.ellipse(m-f*3,o+2,c*.8,h*.86,0,0,7),n.fill(),n.fillStyle="#1a0e09",n.beginPath(),n.ellipse(m-f*3,o,c*.4,h*.45,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.ellipse(m-f*3-8,o-14,8.5,10.5,0,0,7),n.fill(),n.beginPath(),n.arc(m-f*3+9,o+15,4.5,0,7),n.fill(),n.strokeStyle="#2c1c14",n.lineWidth=t?9:7,n.beginPath(),n.moveTo(m-c-1,o-12),n.quadraticCurveTo(m,o-h-13,m+c+1,o-12),n.stroke(),t&&(n.lineWidth=5,n.beginPath(),n.moveTo(m+f*c,o-14),n.lineTo(m+f*(c+11),o-24),n.moveTo(m+f*(c+1),o-6),n.lineTo(m+f*(c+12),o-11),n.stroke())}n.fillStyle=`rgba(236,110,86,${t?.42:.26})`,n.beginPath(),n.ellipse(a+f*108,o+56,25,14,0,0,7),n.fill()}n.strokeStyle="rgba(110,60,34,.75)",n.lineWidth=5,n.beginPath(),n.moveTo(a-6,o+44),n.quadraticCurveTo(a,o+50,a+6,o+44),n.stroke();let u=o+78;if(s==="happy"||s==="talk"){let f=s==="happy"?26:16;n.fillStyle="#7c2a20",n.beginPath(),n.moveTo(a-30,u-8),n.quadraticCurveTo(a,u-1,a+30,u-8),n.quadraticCurveTo(a+22,u+f,a,u+f),n.quadraticCurveTo(a-22,u+f,a-30,u-8),n.fill(),n.save(),n.clip(),n.fillStyle="#fffaf2",n.fillRect(a-30,u-12,60,13),n.fillStyle="#e2736a",n.beginPath(),n.ellipse(a,u+f,16,9,0,0,7),n.fill(),n.restore(),n.strokeStyle="#4b2318",n.lineWidth=4,n.stroke()}else if(s==="wow")n.fillStyle="#7c2a20",n.beginPath(),n.ellipse(a,u+2,10,13,0,0,7),n.fill();else{n.strokeStyle="#5b2c1d",n.lineWidth=6,n.beginPath();let f=s==="think"?10:21;n.moveTo(a-f,u-4),n.quadraticCurveTo(a,u+(s==="think"?-4:13),a+f,u-4),n.stroke()}i&&(n.fillStyle="#2e2019",n.beginPath(),n.moveTo(a,o+58),n.quadraticCurveTo(a+26,o+52,a+40,o+74),n.quadraticCurveTo(a+18,o+74,a,o+67),n.quadraticCurveTo(a-18,o+74,a-40,o+74),n.quadraticCurveTo(a-26,o+52,a,o+58),n.fill())}function Hr(n,t,e,i,{seg:s=22,tear:r=.05,depth:a=.8,seed:o=1,slit:l=!1}={}){let c=new xi(t,n,i-e,s,4,!0),h=c.attributes.position,d=Fe(o),u=Array.from({length:s},()=>d());for(let f=0;f<h.count;f++){let m=f%(s+1)%s,v=(h.getY(f)+(i-e)/2)/(i-e),g=1+(m%2?.05:-.02)*(1-v),x=h.getY(f);v<.02&&(x+=u[m]*r+(l&&m%5===0?.09:0)),h.setXYZ(f,h.getX(f)*g,x+(e+i)/2,h.getZ(f)*g*a)}return c.computeVertexNormals(),c}function Hu(n,t,e,i=.034,s=26){let r=new ei(t.map(c=>new L(...c)),e),a=new Ve,o=new Kt,l=new L(1,0,0);for(let c=0;c<s;c++){let h=(c+.5)/s,d=r.getPointAt(h),u=r.getTangentAt(h);a.setFromUnitVectors(l,u);for(let f of[-1,1])o.compose(d,a,new L(1,1,1)),n.add(F.ball(i,6),(c+(f>0?1:0))%2?q.leaf:q.leafLight,{p:[0,f*i*.55,0],r:[0,0,f*.7],s:[1.45,.75,.75],m:o})}}var S1=(n,t,e=1,i=16238899)=>{for(let s=0;s<5;s++){let r=s*1.2566;n.add(F.ball(.052*e,6),i,{p:[Math.cos(r)*.058*e,Math.sin(r)*.058*e,0],r:[0,0,r],s:[1.15,.8,.42],m:t})}n.add(F.ball(.028*e,8),15239714,{p:[0,0,.022*e],m:t})};function Xs(n={}){let{girl:t=!1,adult:e=!1,moustache:i=!1,baby:s=!1}=n,r=new pe,a=new pe;r.add(a);let o=t?5:3,l=new Ct;l.add(F.capsule(.15,.2),q.skin,{p:[0,.62,0],s:[1,1,.8]}),l.add(F.cyl(.062,.075,.14,12),q.skin,{p:[0,.87,0]}),t?(l.add(Hr(.285,.18,.17,.5,{seed:4,tear:.05}),q.barkDark,{top:q.bark}),l.add(Hr(.255,.165,.34,.57,{seed:9,tear:.07,slit:!0}),q.bark,{top:q.barkLight}),l.add(Hr(.172,.155,.5,.83,{seed:2,tear:0}),q.bark,{top:q.barkLight})):(l.add(Hr(.25,.165,.38,.56,{seed:7,tear:.07,slit:!0}),q.barkDark,{top:q.bark}),l.add(Hr(.176,.165,.5,.83,{seed:2,tear:0}),q.bark,{top:q.barkLight}),l.add(F.ball(.17,14),q.barkDark,{p:[0,.42,0],s:[1,.55,.85]})),l.add(F.ball(.165,14),q.barkLight,{p:[0,.775,0],s:[1.08,.5,.82]}),l.add(F.box(.012,.24,.02),q.barkDark,{p:[0,.68,.135]});let c=(I,U,D)=>Array.from({length:12},(H,z)=>[Math.cos(z/12*6.283)*I,U,Math.sin(z/12*6.283)*I*D]);if(Hu(l,c(.196,.525,.84),!0,.036,24),!t){Hu(l,[[.165,.83,.03],[.1,.76,.145],[0,.67,.165],[-.1,.58,.155],[-.18,.53,.06],[-.13,.62,-.13],[0,.72,-.155],[.12,.81,-.1]],!0,.031,34);for(let I of[-1,0,1])l.add(F.ball(.05,8),q.leaf,{p:[I*.045,.445,.185],s:[.55,1.3,.3],r:[0,0,I*.35]})}for(let I=0;I<17;I++){let U=I/16,D=Ee(-1.35,1.35,U);l.add(F.ball(I===8?.026:.018,6),I%2?8014372:14265186,{p:[Math.sin(D)*.108,.865-Math.cos(D)*.105,.09+Math.cos(D)*.062]})}if(s){l.add(F.ball(.15,14),13199690,{p:[.05,.64,.2],s:[1.25,.8,.75],r:[0,0,.35]}),l.add(F.ball(.1,14),q.skin,{p:[.15,.74,.25]}),l.add(F.ball(.102,12),q.hair,{p:[.16,.765,.235]});for(let I of[-1,1])l.add(F.ball(.013,6),q.black,{p:[.148+I*.035,.73,.345],s:[1.2,.5,.6]})}a.add(l.build({outline:.011,material:ro}));let h=[-1,1].map(I=>{let U=new Ct;U.add(F.capsule(.056,.2),q.skin,{p:[0,-.2,0]}),U.add(F.ball(.075,12),q.skin,{p:[0,-.355,.04],s:[.82,.5,1.4]});for(let H=0;H<4;H++)U.add(F.ball(.02,6),q.skin,{p:[(H-1.5)*.03,-.368,.137-Math.abs(H-1)*.008]});t||U.add(Hr(.112,.105,-.17,.06,{seed:5,tear:.03,depth:1,seg:12}),q.barkDark,{top:q.bark});let D=new pe;return D.add(U.build({outline:.011,material:ro})),D.position.set(I*.088,.39,0),a.add(D),D}),d=[-1,1].map(I=>{let U=new Ct;U.add(F.capsule(.047,.24),q.skin,{p:[0,-.15,0]}),U.add(F.ball(.055,10),q.skin,{p:[0,-.335,.004],s:[.85,1.05,.7]}),U.add(F.capsule(.016,.03,5),q.skin,{p:[-I*.04,-.325,.03],r:[.3,0,-I*.7]});for(let H=0;H<3;H++)U.add(F.capsule(.0165,.035,6),q.skin,{p:[(H-1)*.027,-.39,.004]});(I>0||t)&&Hu(U,c(.054,-.1,1),!0,.017,10);let D=new pe;return D.add(U.build({outline:.011})),D.position.set(I*.168,.79,0),D.rotation.z=I*.5,a.add(D),D}),u=new pe;u.position.y=.92,a.add(u);let f=.335,m=.29,v=new Ct;v.add(F.ball(f,26),q.skin,{p:[0,m,0],s:[1,.93,.94]}),v.add(F.ball(f*.72,18),q.skin,{p:[0,m-.13,.045],s:[1.08,.78,.98]});for(let I of[-1,1])v.add(F.ball(.07,12),q.skin,{p:[I*.332,m-.03,-.01],s:[.5,1,.8]}),v.add(F.ball(.04,8),q.skinDark,{p:[I*.352,m-.03,.012],s:[.4,1,.8]});u.add(v.build({outline:.012}));let g=document.createElement("canvas");g.width=Vu,g.height=r0;let x=g.getContext("2d"),_=new Cs(g);_.colorSpace=cn,_.anisotropy=4;let b=new Ge(f*1.012,24,18,Math.PI/2-.92,1.84,.98,1.36),M=new le(b,new an({map:_,transparent:!0,depthWrite:!1}));M.position.set(0,m,.012),M.scale.set(1,.95,.97),M.raycast=()=>{},u.add(M);let A=Fe(o*7),S=new Ct,p=(I,U,D,H,z=.96,$=0)=>{let W=new L(...I).normalize(),j=W.clone().multiplyScalar(f*z),ot=W.clone();ot.y-=$,ot.normalize();let xt=new Ve().setFromUnitVectors(new L(0,1,0),ot),zt=new Kt().compose(new L(j.x,j.y*.96+m,j.z*.96),xt,new L(1,1,1));S.add(new Ge(1,6,5),H,{s:[D,U,D*.7],m:zt,flat:!0})};S.add(new Ge(f*1.05,16,10,0,Math.PI*2,0,1.52),q.hair,{p:[0,m+.012,-.018],r:[-.3,0,0],s:[1.01,.98,1],flat:!0,top:q.hairLight});let y=()=>A()<.4?q.hairLight:q.hair;if(t){let I=e?0:1;for(let U=0;U<3;U++)for(let D=0;D<15;D++){let H=Math.PI-.32+D/14*(Math.PI+.64),z=Math.sin(D*1.9+U)*.02,$=f*(1.02+U*.03);!I&&U>0||S.add(new Ge(1,6,5),y(),{p:[Math.cos(H)*$+z,m-.06-U*.145,Math.sin(H)*$*.92-.015],s:[.078,.135,.062],r:[0,-H,z*6],flat:!0})}for(let U of[-1,1])for(let D=0;D<5;D++){let H=1.57-U*(.14+D*.25);p([Math.cos(H),.78-D*.11,Math.sin(H)],.12,.066,D%2?q.hair:q.hairLight,1.02,1+D*.12)}for(let U=0;U<16;U++){let D=A()*6.283;p([Math.cos(D)*.6,.85,Math.sin(D)*.6-.1],.1,.1,y(),.95,.9)}e&&S.add(new Ge(.15,9,7),q.hair,{p:[0,m+.31,-.14],flat:!0,top:q.hairLight})}else{for(let I=0;I<34;I++){let U=A()*6.283,D=.35+A()*.65,H=Math.sqrt(1-Math.min(1,D*D));p([Math.cos(U)*H,D,Math.sin(U)*H-.05],.11+A()*.045,.085,y(),.98,.5*(1-D))}for(let I=0;I<12;I++){let U=Math.PI+.35+I/11*(Math.PI-.7);p([Math.cos(U),-.1-A()*.12,Math.sin(U)],.13,.075,y(),.98,1.6)}if(e||[[-.62,.58,.72],[-.3,.68,.86],[.02,.72,.88],[.34,.66,.84],[.64,.56,.7]].forEach((I,U)=>p(I,.125,.07,U%2?q.hair:q.hairLight,1.03,1.35)),!e)for(let I of[-1,1])p([I*.95,.12,.36],.11,.05,q.hair,1,2.6)}u.add(S.build({outline:.012}));let R=new Ct,w=-.13;if(t)for(let U=0;U<30;U++){let D=U/30*6.283,H=m+.205+Math.sin(D)*-.012,z=new Kt().compose(new L(Math.cos(D)*.35,H,Math.sin(D)*.335-.01),new Ve().setFromEuler(new Cn(0,-D+Math.PI/2,0)),new L(1,1,1));R.add(F.ball(.07,6),[q.leaf,q.leafDark,q.leafLight][U%3],{p:[0,U%2?.025:-.02,.012],r:[.3,0,(U%2?1:-1)*.75],s:[1.15,.5,.28],m:z}),U%4===1&&(!e||U<16)&&(z.multiply(new Kt().makeTranslation(0,.006,.045)),S1(R,z,1.25,e?15895949:16238899))}else{for(let U=0;U<34;U++){let D=U/34*6.283,H=Math.cos(D),z=Math.sin(D),$=m+.168+z*w*.3;R.add(F.box(.074,.088,.022),U%2?15125387:13806950,{p:[H*.367,$,z*.352-.006],r:[0,-D+Math.PI/2,0]});for(let W of[-1,1])R.add(F.box(.078,.008,.012),10253624,{p:[H*.38,$,z*.365-.006],r:[0,-D+Math.PI/2,W*.7]})}for(let U of[-.047,.047])R.add(F.torus(.366,.011,34),11832392,{p:[0,m+.168+U,-.006],r:[Math.PI/2-w*.82,0,0],s:[1,.96,1]})}u.add(R.build({outline:.008})),e&&(u.scale.setScalar(.8),a.scale.set(1.08,1.22,1.08),u.scale.y=.8/1.13),r.traverse(I=>{I.isMesh&&(I.castShadow=I!==M&&!!I.userData.hull)}),u.traverse(I=>{I.isMesh&&(I.receiveShadow=!1)});let P={look:"smile",blink:!1,nextBlink:1+A()*2,pose:"idle",t0:0,talk:0},k=()=>{b1(x,{girl:t,adult:e,moustache:i},P.look,P.blink),_.needsUpdate=!0};return k(),r.userData={arms:d,legs:h,head:u,body:a,look(I){P.look!==I&&(P.look=I,k())},pose(I){P.pose=I,P.t0=P.t},get poseName(){return P.pose},say(I){P.talk=I},tick(I,U){P.t=I;let D=I-P.t0,H=t?1.3:0;if(I>P.nextBlink&&(P.blink=!P.blink,P.nextBlink=I+(P.blink?.13:1.8+Math.random()*2.8),k()),P.talk>0){P.talk-=U;let ct=Math.floor(I*7)%2===0;P.look!=="happy"&&r.userData.look(ct&&P.talk>0?"talk":"smile")}let z=Math.sin(I*2.1+H);a.position.y=0;let $=[0,0],W=[-.42-z*.03,.42+z*.03],j=z*.02,ot=Math.sin(I*.8+H)*.05,xt=[0,0],zt=0,Z=1+z*.006;if(P.pose==="hold"&&($=[-1.15+z*.03,-1.15-z*.03],W=[.12,-.12],j+=.12),P.pose==="basket"&&($=[-.95,-.95],W=[.18,-.18]),P.pose==="sit"&&(xt=[-1.35+.12*Math.sin(I*2.2),-1.35-.12*Math.sin(I*2.2)],$=[-.95,-.95],W=[.2,-.2]),P.pose==="sitcheer"&&(xt=[-1.35,-1.35],W=[-2.6+.25*Math.sin(I*13),2.6-.25*Math.sin(I*13)],zt=.05*Math.abs(Math.sin(I*7))),P.pose==="wave"&&(W[1]=2.45+.35*Math.sin(I*9),ot+=.08),P.pose==="cheer"){let ct=Math.abs(Math.sin(D*6.2));zt=ct*.2,W=[-2.55+.2*Math.sin(I*12),2.55-.2*Math.sin(I*12)],xt=[-.3*ct,.25*ct],Z=.96+ct*.07}if(P.pose==="pull"){let ct=Math.sin(Math.min(1,D*1.6)*Math.PI);$=[-1.15-ct*.5,-1.15-ct*.5],W=[.12,-.12],a.rotation.x=-ct*.18}else a.rotation.x*=.85;let at=Math.min(1,U*11);d.forEach((ct,Dt)=>{ct.rotation.x+=($[Dt]-ct.rotation.x)*at,ct.rotation.z+=(W[Dt]-ct.rotation.z)*at}),h.forEach((ct,Dt)=>{ct.rotation.x+=(xt[Dt]-ct.rotation.x)*at}),u.rotation.x+=(j-u.rotation.x)*at,u.rotation.z+=(ot-u.rotation.z)*at,a.position.y=zt,a.scale.y=(e?1.22:1)*Z}},kr(r,1.3)}var Oc={dad:()=>{let n=Xs({adult:!0,moustache:!0});n.userData.look("happy");let t=new pe,e=Xs({});return e.scale.setScalar(.62),e.position.set(.52,0,.12),e.userData.look("happy"),e.userData.arms[0].rotation.z=-1.5,e.userData.arms[1].rotation.z=2.3,n.position.x=-.12,n.userData.arms[1].rotation.z=.62,t.add(n,e),t},mum:()=>Xs({adult:!0,girl:!0,baby:!0}),kid:()=>{let n=new pe,t=Xs({});return t.userData.look("happy"),t.userData.arms[1].rotation.z=2.4,t.userData.arms[0].rotation.z=-2.4,n.add(t),n}};function l0(){let n=new Ct,t=30,e=[[1,.5],[.62,.515],[.2,.52],[-.2,.49],[-.55,.38],[-.82,.24],[-.98,.17]],i=r=>{for(let a=1;a<e.length;a++)if(r>=e[a][0])return Ee(e[a][1],e[a-1][1],(r-e[a][0])/(e[a-1][0]-e[a][0]));return .17};for(let r=0;r<t;r++){let a=r/t*6.283,o=Math.cos(a),l=Math.sin(a);n.add(F.tube(e.map(([c,h])=>[c,o*h,l*h]),.021,12,!1,5),[q.bamboo,q.bambooLight,12817226][r%3]),r%2===0&&n.add(F.tube([[.98,o*.46,l*.46],[.55,o*.3,l*.3],[.2,o*.13,l*.13]],.014,6,!1,4),12094020)}let s=(r,a,o,l)=>n.add(F.torus(a,o,30),l,{p:[r,0,0],r:[0,Math.PI/2,0]});s(1,.51,.052,q.bambooLight),s(.93,.52,.03,q.bambooDark),s(-.02,i(-.02)+.015,.02,q.bambooDark);for(let r of[.5,-.38])for(let a of[-1,1]){let o=i(r)+.022,l=Array.from({length:24},(c,h)=>{let d=h/24*6.283;return[r+a*.03*Math.sin(d*8),Math.cos(d)*o,Math.sin(d)*o]});n.add(F.tube(l,.024,72,!0,5),q.rope)}for(let r=0;r<9;r++){let a=r/9*6.283;n.add(F.torus(.053,.014,8),q.bambooDark,{p:[1,Math.cos(a)*.51,Math.sin(a)*.51],r:[a,0,0]})}n.add(F.cyl(.2,.17,.16,12),13081173,{p:[-1.03,0,0],r:[0,0,Math.PI/2]}),s(-.95,.19,.022,q.rope),s(-.91,.195,.02,q.rope),n.add(F.tube([[-.93,.18,.02],[-.9,.28,.06],[-.98,.34,.1]],.014,6,!1,4),q.rope),n.add(F.tube([[-.93,.18,-.02],[-.98,.27,-.07],[-.9,.33,-.1]],.014,6,!1,4),q.rope);for(let r of[0,Math.PI]){let a=Array.from({length:30},(o,l)=>{let c=l/29,h=c*Math.PI,d=c*22+r;return[.06-Math.cos(h)*.44+Math.cos(d)*.018,.52+Math.sin(h)*.3+Math.sin(d)*.018,Math.cos(d)*.018]});n.add(F.tube(a,.024,50,!1,5),r?q.rope:12424280)}for(let r of[.5,-.36])n.add(F.cyl(.05,.05,.7,8),12160331,{p:[r,-i(r)-.045,0],r:[Math.PI/2,0,0]});return n.build({outline:.009})}var c0=n=>"{ float w = sin(uT*7.0 + modelMatrix[3].x*2.3 + modelMatrix[3].z*3.1 - position.x*-2.6); float k = smoothstep(-0.45, 0.95, position.x); transformed.z += w*0.15*k*k; transformed.z += 0.02*w; }",a0=(n,t)=>(n.onBeforeCompile=e=>{e.uniforms.uT=Ws,e.vertexShader=`uniform float uT;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+c0())},n.customProgramCacheKey=()=>"bend"+t,n),Gu;function E1(){if(Gu)return Gu;let n=m=>.3*Math.pow(Math.sin(Math.PI*Math.pow(Ln(.015+m*.93),.72)),.8)+.012+.03*me(.75,1,m),t=22,e=20,i=[],s=[],r=[];for(let m=0;m<=t;m++)for(let v=0;v<=e;v++){let g=m/t,x=v/e*Math.PI*2,_=n(g);i.push(-.72+g*1.24,Math.cos(x)*_*1.02-.02*Math.sin(g*3.1),Math.sin(x)*_*.62),s.push(g,v<=e/2?v/(e/2):2-v/(e/2))}for(let m=0;m<t;m++)for(let v=0;v<e;v++){let g=m*(e+1)+v,x=g+e+1;r.push(g,g+1,x,x,g+1,x+1)}let a=new Ae;a.setAttribute("position",new Bt(i,3)),a.setAttribute("uv",new Bt(s,2)),a.setIndex(r),a.computeVertexNormals();let o=(m,v,g,x)=>ai(512,256,(_,b,M)=>{let A=_.createLinearGradient(0,0,0,M);A.addColorStop(0,m),A.addColorStop(.3,v),A.addColorStop(.62,v),A.addColorStop(.85,g),A.addColorStop(1,g),_.fillStyle=A,_.fillRect(0,M*0,b,M),_.save(),_.translate(0,M),_.scale(1,-1),_.fillStyle=A,_.fillRect(0,0,b,M),_.lineWidth=3;for(let S=0;S<17;S++)for(let p=0;p<9;p++){let y=150+S*20,R=20+p*23+S%2*11.5;_.strokeStyle="rgba(60,66,58,.42)",_.beginPath(),_.arc(y,R,12.5,-1.35+Math.PI,1.35+Math.PI),_.stroke(),_.fillStyle="rgba(255,255,255,.2)",_.beginPath(),_.arc(y+3,R-2,5.5,0,7),_.fill()}_.strokeStyle="rgba(60,50,40,.7)",_.lineWidth=6,_.beginPath(),_.arc(74,M*.5,62,-1.05,1.05),_.stroke(),_.fillStyle="rgba(240,120,80,.45)",_.beginPath(),_.ellipse(98,M*.62,22,26,0,0,7),_.fill(),_.strokeStyle="rgba(70,45,35,.85)",_.lineWidth=6,_.beginPath(),_.moveTo(0,M*.62),_.quadraticCurveTo(22,M*.7,40,M*.6),_.stroke(),_.restore()}),l=[["#5f7566","#c6cfba","#fbf3dc",15695164],["#557488","#bcd2d6","#fbf3dc",15900730],["#7d6e48","#d8cda0","#fff3d6",14966858]].map(([m,v,g,x])=>{let _=new Ct,b=new Nt(x).multiplyScalar(.72).getHex();_.add(F.slab([[.42,.03],[.62,.15],[.98,.34],[.86,.06],[.84,0],[.86,-.06],[.98,-.32],[.62,-.15],[.42,-.05]],.035,.012),x);for(let A of[-.22,-.11,.11,.22])_.add(F.box(.3,.012,.075),b,{p:[.76,A*.75,0],r:[0,0,A*1.7]});_.add(F.slab([[-.22,.24],[-.1,.5],[.04,.46],[.2,.36],[.28,.17]],.03,.012),x);for(let A=0;A<4;A++)_.add(F.box(.012,.2,.065),b,{p:[-.07+A*.075,.35-A*.035,0],r:[0,0,-.35]});_.add(F.slab([[.16,-.18],[.32,-.36],[.4,-.3],[.38,-.11]],.03,.01),x),_.add(F.slab([[-.14,-.25],[0,-.44],[.09,-.4],[.08,-.24]],.03,.01),x);for(let A of[-1,1])_.add(F.slab([[0,0],[.24,.05],[.27,-.1],[.12,-.14]],.022,.008),x,{p:[-.26,-.08,A*.175],r:[A*.35,-A*.6,0]}),_.add(F.ball(.063,12),16776692,{p:[-.485,.075,A*.13],s:[1,1,.6]}),_.add(F.ball(.041,10),q.black,{p:[-.497,.075,A*.157],s:[1,1.1,.5]}),_.add(F.ball(.015,6),16777215,{p:[-.512,.095,A*.177]});let M=_.geometry();return oo(M),{mat:a0(ds(16777215,{map:o(m,v,g)}),"body"),fins:M}}),c=a0(new In({vertexColors:!0,gradientMap:Vs}),"vc"),h=a.clone();oo(h);let d=m=>{let v=new an({side:We,...m});return v.onBeforeCompile=g=>{g.uniforms.uT=Ws,g.vertexShader=`uniform float uT; attribute vec3 hullN;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position + hullN*0.016;
`+c0())},v.customProgramCacheKey=()=>"bendhull",v},u=d({color:ao?q.outline:5069912}),f=ao?u:d({color:Fu,vertexColors:!0});return Gu={body:a,bodyHull:h,skins:l,vc:c,hull:u,finHull:f}}function Wu(n=0){let t=E1(),e=t.skins[n%3],i=new pe,s=new le(t.body,e.mat),r=new le(e.fins,t.vc),a=new le(t.bodyHull,t.hull),o=new le(e.fins,t.finHull);return s.castShadow=!0,i.add(s,r,a,o),i.traverse(l=>l.raycast=()=>{}),i}function o0(n,t){return ai(256,256,e=>{e.translate(128,128);let i=Fe(n.charCodeAt(0));e.fillStyle="rgba(50,34,18,.28)",e.beginPath(),e.arc(0,7,111,0,7),e.fill();for(let s=0;s<18;s++)e.save(),e.rotate(s/18*6.283),e.fillStyle=t?s%2?"#f6b52e":"#ffd66a":s%2?"#4f8a34":"#78b048",e.beginPath(),e.moveTo(-22,-88),e.quadraticCurveTo(-8+i()*8,-132,22,-96),e.quadraticCurveTo(0,-80,-22,-88),e.fill(),e.restore();e.fillStyle="#7b5327",e.beginPath(),e.arc(0,0,99,0,7),e.fill(),e.fillStyle=t?"#fff3c4":"#fffaf0",e.beginPath(),e.arc(0,0,90,0,7),e.fill(),e.fillStyle="#3a2010",e.font="700 150px Readable",e.textAlign="center",e.textBaseline="alphabetic",e.fillText(n,0,"gjpqy".includes(n)?30:"bdfhklt".includes(n)?54:42)})}function h0(n,t){let e=new pe,i=Wu(t);i.scale.setScalar(1.18),e.add(i);let s=o0(n,!1),r=o0(n,!0),a=new ns(new Oi({map:s,transparent:!0,depthTest:!1,fog:!1}));a.scale.setScalar(1.12),a.position.set(-.04,.95,.1),a.renderOrder=6,a.raycast=()=>{},e.add(a);let o=new le(new Ge(.98,8,6),new an({visible:!1}));return o.position.y=.45,e.add(o),e.userData={ch:n,fish:i,sprite:a,hit:o,heard:!1,mark(l){a.material.map=l?r:s}},o.userData.owner=e,e}function u0(){let n=new Ct;n.add(F.cyl(.92,.8,.13,26),12882763,{p:[0,0,0],top:14859380}),n.add(F.torus(.9,.065,30),q.bambooDark,{p:[0,.07,0],r:[Math.PI/2,0,0]});for(let t=-5;t<=5;t++){let e=2*Math.sqrt(.7-(t*.15)**2);e>0&&(n.add(F.box(e,.012,.05),t%2?15783066:13607514,{p:[0,.072,t*.15]}),n.add(F.box(.05,.014,e),t%2?14266986:15783066,{p:[t*.15,.073,0]}))}return kr(n.build({outline:.018}))}function d0(n=10354554){let t=new pe,e=new an({color:n,transparent:!0,depthTest:!1,fog:!1}),i=[0,1].map(()=>{let s=new le(new Ha(.86,1,40),e.clone());return s.rotation.x=-Math.PI/2,s.renderOrder=2,s.raycast=()=>{},t.add(s),s});return t.visible=!1,t.userData.tick=s=>{t.visible&&i.forEach((r,a)=>{let o=(s*.75+a*.5)%1;r.scale.setScalar(.75+o*.65),r.material.opacity=1-o})},t}function f0(n,t=160){let e=new Ls(.06,0),i=new Rs(e,new an({fog:!1}),t),s=Array.from({length:t},()=>({life:0})),r=new Ke,a=new Nt;i.frustumCulled=!1,i.raycast=()=>{};for(let c=0;c<t;c++)r.scale.setScalar(0),r.updateMatrix(),i.setMatrixAt(c,r.matrix),i.setColorAt(c,a.set(16777215));n.add(i);let o=0,l=(c,h,d,u,f,{up:m=3,out:v=1.6,life:g=.8,grav:x=8,size:_=1}={})=>{for(let b=0;b<u;b++){let M=s[o],A=Math.random()*6.283,S=Math.random()*v;Object.assign(M,{x:c,y:h,z:d,vx:Math.cos(A)*S,vz:Math.sin(A)*S,vy:m*(.45+Math.random()*.7),life:g,max:g,grav:x,size:_*(.6+Math.random()*.8)}),i.setColorAt(o,a.set(f[b%f.length])),o=(o+1)%t}i.instanceColor.needsUpdate=!0};return{drops:(c,h,d=22,u=1)=>l(c,.1,h,d,[16777215,13498354,10479330],{up:3*u,out:1.6*u,size:1.05*u}),stars:(c,h,d,u=34)=>l(c,h,d,u,[16767050,16773808,16751194,10478186,16777215],{up:3.4,out:2.4,life:1.15,grav:4.5,size:1.5}),tick:c=>{s.forEach((h,d)=>{h.life<=0&&h.dead||(h.life-=c,h.life>0?(h.dead=!1,h.vy-=h.grav*c,h.x+=h.vx*c,h.y+=h.vy*c,h.z+=h.vz*c,r.position.set(h.x,h.y,h.z),r.rotation.set(h.life*5,d,0),r.scale.setScalar(h.size*Math.min(1,h.life/h.max*1.8))):(h.dead=!0,r.scale.setScalar(0)),r.updateMatrix(),i.setMatrixAt(d,r.matrix))}),i.instanceMatrix.needsUpdate=!0}}}var lt=Math.PI,Xi=n=>new L(...n),p0=new L(0,1,0),ye=1905938;function xe(n,t=0,e=0){let i=n.geometry();i.rotateY(t),i.rotateX(e),i.computeBoundingBox();let s=i.boundingBox.getSize(new L),r=1/Math.max(s.x,s.y,s.z);i.scale(r,r,r);let a=new Ct;return a.parts=[i],a.build({outline:.018})}var Dn=(n,t=n)=>{let e=t<.07?8:t<.15?11:t<.3?14:18;return new Ge(n,e,Math.round(e*.65))},gt=(n,t,e,i,s)=>n.add(Dn(1,Math.max(...i)),t,{p:e,s:i,r:s});function ne(n,t,e,i,s,r=i,a=i<.03?5:8){let o=Xi(e).sub(Xi(t)),l=o.length(),c=new Ve().setFromUnitVectors(p0,o.normalize()),h=new Kt().compose(Xi(t).add(Xi(e)).multiplyScalar(.5),c,new L(1,1,1));n.add(F.cyl(r,i,l,a),s,{m:h})}function un(n,t,e,i,s,r=i){ne(n,t,e,i,s,r,i<.06?7:12),n.add(Dn(i),s,{p:t}),n.add(Dn(r),s,{p:e})}function qi(n,t,e,i,s=.09,r=0){let a=new Kt().makeRotationY(r).setPosition(t,e,i);n.add(new Ge(s,12,8),ye,{s:[.92,1.1,.6],m:a}),n.add(new Ge(s*.36,6,4),16777215,{p:[s*.3,s*.42,s*.58],m:a})}function wn(n,t,e,i){let s=new Ct;i(s);let r=new Kt().compose(Xi(t),new Ve().setFromEuler(new Cn(...e)),new L(1,1,1));for(let a of s.parts)a.applyMatrix4(r),n.parts.push(a)}var Ce=(n,t,e=24,i=lt*2)=>new Ds(n,t,t<.04?5:8,e,i),Vr=(n,t,e=.1)=>F.slab([[-n/2,0],[n/2,0],[0,t]],e,.035);function Xu(n,t,e,i,s){n.add(F.cyl(s,s,s*.6,18),ye,{p:[t,e,i],r:[lt/2,0,0]}),n.add(F.cyl(s*.45,s*.45,s*.68,14),q.metal,{p:[t,e,i],r:[lt/2,0,0]})}function T1(){let n=new Ct,t=15903035,e=12084765,i=q.white;gt(n,t,[0,.42,-.05],[.36,.45,.34]),gt(n,i,[0,.4,.2],[.2,.3,.12]);for(let r of[-1,1]){un(n,[r*.13,.4,.24],[r*.14,.07,.34],.085,t),gt(n,i,[r*.14,.06,.38],[.11,.07,.12]),gt(n,t,[r*.3,.2,0],[.17,.2,.25]),wn(n,[r*.27,1.27,.02],[0,0,-r*.3],a=>{a.add(Vr(.32,.34),t),a.add(Vr(.17,.2,.04),q.pink,{p:[0,.04,.085]})}),qi(n,r*.18,1.04,.43,.105,r*.25);for(let a of[-1,1])ne(n,[r*.2,.89+a*.025,.49],[r*.53,.9+a*.075,.45],.008,9067058);gt(n,i,[r*.085,.86,.43],[.12,.095,.09])}gt(n,t,[0,1.02,.08],[.48,.4,.4]),gt(n,q.pink,[0,.915,.525],[.055,.04,.035]);for(let r of[-.14,0,.14])gt(n,e,[r*.9,1.33,.355],[.028,.1,.045],[-.7,0,0]);let s=[[.1,.15,-.35],[.55,.18,-.3],[.68,.55,-.2],[.58,.86,-.15],[.72,1.02,-.12]];n.add(F.tube(s,.095,24),t),gt(n,e,s[4],[.11,.11,.11]);for(let r of[.45,.62])n.add(Ce(.335,.028,24,lt*.5),e,{p:[0,r,-.05],r:[lt/2,0,-lt*.25-lt/2]});return xe(n,-.22)}function w1(){let n=new Ct,t=7031438,e=4862312,i=9069237;for(let s of[-1,1]){let r=[[.18,.2],[.5,.55],[1.08,.5],[.96,.2],[.93,-.15],[.76,.02],[.62,-.28],[.46,-.04],[.24,-.22]];n.add(F.slab(r.map(a=>[a[0]*s,a[1]]),.07,.015),e,{p:[0,.75,-.05]}),ne(n,[s*.2,.95,0],[s*.52,1.3,0],.04,i),ne(n,[s*.52,1.3,0],[s*1.07,1.25,0],.04,i,.022),ne(n,[s*.52,1.3,.01],[s*.62,.49,.01],.022,i),ne(n,[s*.52,1.3,.01],[s*.93,.62,.01],.022,i),wn(n,[s*.24,1.12,.05],[0,0,-s*.38],a=>{a.add(Vr(.28,.45),t),a.add(Vr(.14,.27,.04),q.pink,{p:[0,.05,.085]})}),qi(n,s*.14,1,.33,.1,s*.2),n.add(F.cone(.035,.09,8),q.white,{p:[s*.065,.79,.355],r:[lt,0,0]}),un(n,[s*.13,.45,.02],[s*.14,.28,.06],.055,e)}return gt(n,t,[0,.66,0],[.27,.32,.24]),gt(n,11900627,[0,.62,.18],[.16,.2,.09]),gt(n,t,[0,.98,.05],[.38,.32,.31]),gt(n,q.pink,[0,.89,.36],[.06,.045,.04]),n.add(Ce(.085,.018,12,lt),ye,{p:[0,.855,.34],r:[0,0,lt]}),xe(n)}function A1(){let n=new Ct,t=10133672,e=14211290,i=15768224;gt(n,t,[-.12,.4,0],[.55,.34,.32],[0,0,.12],22),gt(n,e,[-.05,.27,.03],[.4,.2,.31]),gt(n,t,[.42,.58,.02],[.3,.27,.27]),n.add(F.cone(.21,.42,18),t,{p:[.72,.52,.02],r:[0,0,-lt/2-.18]}),gt(n,i,[.935,.485,.02],[.065,.065,.065]);for(let r of[-1,1]){wn(n,[.3,.88,r*.22],[r*.2,.55,0],a=>{gt(a,t,[0,0,0],[.23,.24,.06]),gt(a,i,[0,-.01,.045],[.16,.17,.035])}),qi(n,.57,.66,.02+r*.215,.085,r>0?.45:lt-.45);for(let a of[-.09,.07])ne(n,[.76,.5,r*.1],[.82,.5+a,r*.45],.014,ye);gt(n,i,[.3,.08,r*.2],[.13,.06,.09]),gt(n,i,[-.33,.08,r*.23],[.15,.065,.1]),gt(n,t,[-.35,.3,r*.22],[.25,.24,.15])}let s=[[-.6,.34,0],[-.95,.13,.1],[-1.18,.18,.25],[-1.25,.5,.2],[-1.05,.75,.12],[-.85,.7,.1]];return n.add(F.tube(s,.05,40),i),n.add(Dn(.05),i,{p:s[5]}),xe(n,-.35)}function R1(){let n=new Ct,t=16774884,e=15390126,i=q.red;gt(n,t,[-.05,.6,0],[.5,.39,.36],[0,0,.08],24),gt(n,t,[.25,.76,0],[.29,.33,.28]),gt(n,t,[.35,1.08,0],[.26,.26,.24]);for(let[s,r,a]of[[.35,.36,0],[.75,.32,.09],[.02,.3,-.09]])gt(n,s>.3?t:e,[-.45-Math.cos(s)*.12,.76+Math.sin(s)*.18,a],[r,.12,.09],[0,0,lt-s]);for(let[s,r,a]of[[.24,1.33,.085],[.36,1.39,.105],[.48,1.32,.08]])gt(n,i,[s,r,0],[a,a*1.1,.065]);n.add(F.cone(.1,.24,14),q.orange,{p:[.67,1.06,0],r:[0,0,-lt/2-.1]}),gt(n,i,[.55,.92,0],[.065,.12,.06]);for(let s of[-1,1]){qi(n,.46,1.14,s*.205,.075,s>0?.4:lt-.4),gt(n,e,[-.08,.62,s*.33],[.3,.2,.09],[0,0,-.12]);for(let r of[0,1])gt(n,e,[-.3,.57-r*.09,s*.32],[.17,.06,.07],[0,0,-.25]);ne(n,[.02,.32,s*.14],[.04,.05,s*.14],.045,q.orange);for(let r of[-.5,0,.5])un(n,[.04,.045,s*.14],[.04+Math.cos(r)*.2,.035,s*.14+Math.sin(r)*.16],.032,q.orange)}return xe(n,-.45)}function C1(){let n=new Ct,t=16162990,e=14710154,i=11027804;gt(n,t,[-.22,.55,0],[.62,.45,.44]),gt(n,t,[.32,.72,.02],[.42,.4,.4]),wn(n,[.68,.64,.05],[0,lt/2,0],r=>{r.add(F.cyl(.19,.2,.2,24),e,{r:[lt/2,0,0],s:[1,1,.82]});for(let a of[-.07,.07])gt(r,i,[a,0,.11],[.038,.062,.025])});for(let r of[-1,1]){qi(n,.65,.86,.02+r*.19,.075,r>0?.75:lt-.75),wn(n,[.32,1.03,r*.25],[r*.55,lt/2,0],a=>{a.add(Vr(.27,.3),t),a.add(Vr(.14,.18,.04),e,{p:[0,.04,.085]})});for(let a of[-.55,.18])un(n,[a,.35,r*.24],[a,.09,r*.25],.11,t),n.add(F.cyl(.11,.115,.08,14),i,{p:[a,.05,r*.25]})}let s=[];for(let r=0;r<=20;r++){let a=r/20,o=a*lt*3.4;s.push([-.82-a*.2,.7+Math.sin(o)*.12+a*.06,Math.cos(o)*.11])}return n.add(F.tube(s,.035,48),e),xe(n,-.6)}function I1(){let n=new Ct,t=11036730,e=6108704,i=15981748;gt(n,t,[0,.45,-.08],[.37,.47,.35]),gt(n,i,[0,.45,.18],[.22,.32,.12]);for(let s of[-1,1])un(n,[s*.16,.45,.22],[s*.17,.07,.33],.1,t),gt(n,i,[s*.17,.065,.39],[.13,.08,.14]),gt(n,t,[s*.33,.2,-.02],[.18,.21,.27]),gt(n,e,[s*.53,1.02,.03],[.15,.37,.12],[0,0,s*.28]),qi(n,s*.18,1.19,.46,.095,s*.25),gt(n,e,[s*.19,1.33,.43],[.09,.028,.04],[0,0,s*.2]);return gt(n,t,[0,1.13,.1],[.46,.42,.4]),gt(n,i,[0,.97,.45],[.25,.18,.24]),gt(n,ye,[0,1.07,.685],[.105,.072,.06]),ne(n,[0,1.03,.69],[0,.93,.685],.014,ye),gt(n,15229038,[0,.82,.58],[.09,.14,.05],[-.25,0,0]),gt(n,q.red,[0,.77,.08],[.31,.065,.31]),gt(n,q.yellow,[0,.69,.39],[.075,.075,.04]),un(n,[.2,.25,-.35],[.62,.62,-.3],.1,t,.055),xe(n,-.22)}function P1(){let n=new Ct;n.add(new Ge(.6,26,10,0,lt*2,0,lt/2),14826286,{p:[0,.25,-.1],s:[1,.85,1.1]}),gt(n,ye,[0,.26,-.1],[.56,.09,.62]);let e=(s,r)=>.25+.51*Math.sqrt(Math.max(0,1-(s/.6)**2-((r+.1)/.66)**2)),i=[];for(let s=0;s<=10;s++){let r=-.76+s*.13;i.push([0,e(0,r)+.005,r])}n.add(F.tube(i,.022,18,!1,6),ye);for(let s of[-1,1])for(let[r,a,o]of[[.26,.2,.11],[.4,-.18,.12],[.2,-.46,.11]]){let l=new L(r/.36,(e(r,a)-.25)/.2601,(a+.1)/.4356).normalize();l.x*=s;let c=new Ve().setFromUnitVectors(p0,l),h=new Kt().compose(Xi([s*r,e(r,a),a]),c,Xi([1,1,1]));n.add(Dn(o),ye,{s:[1,.22,1],m:h})}gt(n,ye,[0,.42,.55],[.34,.28,.24]);for(let s of[-1,1]){gt(n,q.white,[s*.14,.49,.755],[.11,.125,.05],[0,s*.3,0]),qi(n,s*.135,.48,.8,.075,s*.3),n.add(F.tube([[s*.12,.65,.57],[s*.2,.92,.62],[s*.36,1,.68]],.025,14),ye),n.add(Dn(.06),ye,{p:[s*.36,1,.68]});for(let[r,a]of[[.25,.25],[-.1,0],[-.45,-.22]])un(n,[s*.45,.25,r],[s*.73,.2,r+a*.6],.045,ye),un(n,[s*.73,.2,r+a*.6],[s*.84,.035,r+a],.04,ye)}return n.add(Ce(.09,.018,12,lt),q.white,{p:[0,.35,.79],r:[0,0,lt]}),xe(n,-.3,.3)}function L1(){let n=new Ct,t=15254116,e=12819010;n.add(F.lathe([[.01,.09],[.45,.1],[.8,.04],[1,.07],[1.02,.11],[.98,.13],[.78,.11],[.47,.17],[.45,.45],[.38,.6],[.22,.68],[.001,.7]],36),t);for(let[i,s]of[[.99,.125],[.82,.11],[.64,.14]])n.add(Ce(i,.016,40),e,{p:[0,s,0],r:[lt/2,0,0]});n.add(Ce(.34,.014,32),e,{p:[0,.632,0],r:[lt/2,0,0]}),n.add(F.cyl(.467,.485,.17,36),q.red,{p:[0,.265,0]});for(let i of[-1,1])gt(n,q.red,[i*.14,.27,.5],[.14,.085,.045],[0,0,i*.3]),n.add(F.slab([[-.05,0],[.05,0],[.08,-.25],[0,-.19],[-.08,-.25]],.035),q.red,{p:[i*.07,.25,.53],r:[-.75,0,i*.35]});return gt(n,11875626,[0,.27,.525],[.06,.07,.04]),xe(n,0,.12)}function D1(){let n=new Ct,t=3114704,e=2056092,i=q.yellow;n.add(F.rbox(.9,1.05,.46,.2),t,{p:[0,.54,0]}),n.add(F.rbox(.68,.46,.22,.09),i,{p:[0,.34,.27]}),n.add(F.box(.56,.04,.02),ye,{p:[0,.47,.39]}),n.add(F.box(.05,.13,.04),q.metal,{p:[.19,.41,.405]}),n.add(Ce(.36,.022,24,lt),ye,{p:[0,.72,.24],s:[1,.55,1]}),n.add(F.box(.05,.14,.04),q.metal,{p:[-.24,.81,.265]}),n.add(Ce(.17,.055,16,lt),e,{p:[0,1.06,-.04]});for(let s of[-1,1])n.add(F.rbox(.18,.42,.3,.07),e,{p:[s*.5,.31,0]}),n.add(F.tube([[s*.3,1.02,-.2],[s*.56,.88,-.22],[s*.62,.55,-.18],[s*.45,.14,-.2]],.065,20),e);return xe(n,-.45)}function N1(){let n=new Ct,t=4870232,e=11187388;n.add(F.lathe([[.001,0],[.56,0],[.7,.2],[.65,.21],[.54,.07],[.001,.07]],40),t),n.add(Ce(.675,.032,40),e,{p:[0,.21,0],r:[lt/2,0,0]});let i=[];for(let s=0;s<32;s++){let r=s/32*lt*2,a=.33+.055*Math.sin(r*4+.6)+.025*Math.sin(r*3);i.push([Math.cos(r)*a,Math.sin(r)*a])}return n.add(F.slab(i,.03,.012),q.white,{p:[0,.095,0],r:[-lt/2,0,0]}),gt(n,16757278,[.02,.12,.02],[.165,.12,.165]),gt(n,16777215,[-.035,.228,.06],[.04,.015,.03]),ne(n,[.64,.15,0],[.86,.2,0],.055,e),un(n,[.86,.2,0],[1.46,.32,0],.085,9064232,.1),n.add(Ce(.045,.018,12),e,{p:[1.42,.405,0],r:[lt/2,0,0]}),xe(n,-.45,.6)}function U1(){let n=new Ct,t=16245678,e=15125644,i=9424868,s=7319111,r=.56,a=.38,o=Math.sin(a)*r/2;[-1,0,1].forEach(h=>{wn(n,[h*r*(1+Math.cos(a))/2,.6,h?o:0],[0,-h*a,0],d=>{d.add(F.box(r+.01,1.15,.05),h?e:t),d.add(F.box(r-(h?.07:0),1,.02),i,{p:[-h*.02,0,.03]});let u=(f,m,v)=>d.add(F.slab(f,.02),m,{p:[0,0,v]});h===-1&&u([[-.19,.4],[.08,.44],[.2,.24],[.05,.1],[.14,-.06],[-.04,-.14],[-.2,.06]],s,.048),h===0&&u([[-.2,-.16],[.04,-.08],[.2,-.2],[.18,-.42],[-.06,-.45],[-.22,-.34]],s,.048),h===1&&u([[-.12,.34],[.14,.4],[.2,.14],[.06,-.02],[-.16,.1]],s,.048)})});let l=[[-.6,.62],[-.48,.45],[-.3,.34],[-.14,.4],[0,.55],[.13,.71],[.3,.8],[.46,.74]],c=h=>Math.max(0,(Math.abs(h)-r/2)*Math.tan(a))+.08;for(let h=0;h<l.length-1;h++){let d=l[h],u=l[h+1],f=m=>{let v=d[0]+(u[0]-d[0])*m;return[v,d[1]+(u[1]-d[1])*m,c(v)]};ne(n,f(.15),f(.7),.022,7027228)}for(let h of[lt/4,-lt/4])n.add(F.box(.3,.075,.03),q.red,{p:[.6,.77,c(.6)+.025],r:[0,-a,h]});return gt(n,q.orange,[-.61,.63,c(-.61)],[.06,.06,.03]),xe(n,0,-.18)}function F1(){let n=new Ct,t=3124894,e=12577525,i=[[-1,.25],[1,.25],[1.03,.6],[.82,.72],[.55,1.14],[.4,1.2],[-.92,1.2],[-1.02,1.05]];n.add(F.slab(i,.72,.07),t);for(let s of[-1,1]){let r=s*.435;n.add(F.slab([[.28,.75],[.74,.75],[.5,1.11],[.28,1.11]],.025),e,{p:[0,0,r]});for(let a of[-.2,-.68])n.add(F.rbox(.4,.36,.03,.012),e,{p:[a,.93,r]});n.add(F.box(1.95,.08,.025),q.white,{p:[0,.58,r]}),n.add(F.box(.025,.42,.02),2060134,{p:[.22,.48,r+s*.012]}),n.add(F.box(.14,.04,.03),ye,{p:[.08,.68,r+s*.01]});for(let a of[-.62,.62])Xu(n,a,.25,s*.43,.25);gt(n,16773280,[1.07,.46,s*.26],[.05,.09,.11]),gt(n,q.red,[-1.07,.55,s*.29],[.035,.1,.07])}return n.add(F.box(.03,.42,.62),e,{p:[.75,.96,0],r:[0,0,.58]}),n.add(F.rbox(.16,.14,.88,.04),q.metal,{p:[1.02,.29,0]}),n.add(F.rbox(.16,.14,.88,.04),q.metal,{p:[-1.02,.29,0]}),xe(n,-.45)}function O1(){let n=new Ct,t=9322344,e=6957644,i=16226860,s=[[.001,-.75],[.07,-.7],[.2,-.52],[.31,-.2],[.33,.12],[.27,.42],[.14,.62],[.04,.75],[.001,.77]],r=(a,o,l=1)=>{wn(n,a,o,c=>{c.add(F.lathe(s,20),t,{s:l});for(let[h,d,u]of[[-.3,.3,.295],[.15,-.5,.33],[.4,.8,.275],[-.05,1.2,.33]])gt(c,e,[Math.sin(d)*u*l,h*l,Math.cos(d)*u*l],[.07*l,.02*l,.035*l],[0,d,0])})};return r([-.05,.62,-.28],[0,0,lt/2-.25]),r([-.3,.3,.18],[0,.3,lt/2+.05]),wn(n,[.55,.34,.36],[0,-1.05,.12],a=>{a.add(F.lathe([[.001,-.55],[.1,-.5],[.24,-.32],[.32,0]],24),t,{r:[0,0,-lt/2]}),wn(a,[0,0,0],[0,0,0],o=>{o.add(F.cyl(.32,.32,.04,28),t,{r:[0,0,lt/2]}),o.add(F.cyl(.27,.27,.04,28),i,{p:[.02,0,0],r:[0,0,lt/2]}),o.add(Ce(.15,.016,24),16761690,{p:[.043,0,0],r:[0,lt/2,0]})})}),un(n,[.66,.77,-.45],[.92,.85,-.45],.04,e,.025),xe(n,-.15,.12)}function B1(){let n=new Ct,t=11036719,e=8210976;n.add(F.rbox(1.6,.18,.95,.04),t,{p:[0,.3,0]}),n.add(F.rbox(1.52,.2,.87,.08),q.white,{p:[.01,.47,0]}),n.add(F.rbox(1,.16,.97,.07),q.red,{p:[.29,.56,0]}),n.add(F.rbox(.17,.19,.99,.06),q.cream,{p:[-.21,.57,0]});for(let i of[.08,.42,.72])n.add(F.box(.08,.02,.95),q.yellow,{p:[i,.645,0]});n.add(F.rbox(.36,.19,.66,.09),9358832,{p:[-.53,.66,0],r:[0,0,.14]});for(let i of[-.47,.47])n.add(F.rbox(.14,1.04,.14,.04),e,{p:[-.84,.52,i]}),n.add(Dn(.095),t,{p:[-.84,1.08,i]}),n.add(F.rbox(.14,.66,.14,.04),e,{p:[.82,.33,i]}),n.add(Dn(.085),t,{p:[.82,.69,i]});return n.add(F.rbox(.09,.56,.86,.03),t,{p:[-.84,.66,0]}),n.add(F.rbox(.09,.28,.86,.03),t,{p:[.82,.36,0]}),xe(n,-.6)}function k1(){let n=new Ct,t=2388944,e=1460876;n.add(F.cone(.035,.11,14),ye,{p:[0,.055,0],r:[lt,0,0]}),n.add(F.cyl(.13,.035,.27,24),q.metal,{p:[0,.245,0]}),n.add(F.cyl(.14,.14,.34,24),e,{p:[0,.55,0]});for(let s of[.46,.55,.64])n.add(Ce(.14,.016,24),ye,{p:[0,s,0],r:[lt/2,0,0]});n.add(F.cyl(.13,.13,.86,24),t,{p:[0,1.13,0]}),n.add(F.cyl(.15,.15,.4,24),e,{p:[0,1.75,0]}),n.add(F.cyl(.152,.152,.06,24),q.metal,{p:[0,1.57,0]}),n.add(F.cyl(.07,.07,.17,16),q.metal,{p:[0,2.02,0]}),n.add(F.rbox(.09,.1,.14,.025),e,{p:[.15,1.9,0]}),n.add(F.rbox(.065,.68,.1,.022),e,{p:[.22,1.6,0]}),n.add(Dn(.05),e,{p:[.2,1.3,0]});let i=n.geometry();return i.rotateZ(-.75),n.parts=[i],xe(n)}function z1(){let n=new Ct,t=10116908,e=14702639,i=16775920,s=.6,r=.78;return wn(n,[.25,1.25,0],[.38,0,-.25],o=>{o.add(Ce(s,.055,40),e,{r:[lt/2,0,0]});let l=(d,u)=>{let f=s*Math.cos(d*lt/2*.86);return[Math.cos(u)*f,-r*Math.sin(d*lt/2),Math.sin(u)*f]},c=12,h=4;for(let d=0;d<h;d++)for(let u=0;u<c;u++){let f=u/c*lt*2,m=d/h,v=(d+1)/h,g=lt/c;ne(o,l(m,f+d*g),l(v,f+(d+1)*g),.019,i,.019,5),ne(o,l(m,f+d*g),l(v,f+(d-1)*g),.019,i,.019,5)}for(let d=0;d<c;d++){let u=lt/c*h,f=d/c*lt*2+u,m=f+lt*2/c;ne(o,l(1,f),l(1,m),.019,i,.019,5)}}),un(n,[-.3,1.1,.02],[-1.05,.1,.25],.07,t,.065),un(n,[-.87,.34,.195],[-1.08,.06,.26],.095,3114704),xe(n)}function H1(){let n=new Ct,t=9067052,e=16777215,i=[0,1,0],s=8,r=(o,l,c=0)=>{let h=o/s*lt*2+lt/8;return[i[0]+Math.cos(h)*l,i[1]+Math.sin(h)*l,c]};n.add(F.cyl(.92,.92,.04,s),3428459,{p:[0,1,-.08],r:[lt/2,0,0],s:1});for(let o=0;o<s;o++){ne(n,i,r(o,.94),.018,e,.018,6);for(let d of[.28,.5,.72]){let u=r(o,d),f=r(o+1,d),m=[(u[0]+f[0])/2*.92,1+((u[1]+f[1])/2-1)*.92,0];ne(n,u,m,.018,e,.018,6),ne(n,m,f,.018,e,.018,6)}let l=r(o,.98),c=r(o+1,.98),h=[(c[0]-l[0])*.1,(c[1]-l[1])*.1];ne(n,[l[0]-h[0],l[1]-h[1],o%2*.03],[c[0]+h[0],c[1]+h[1],o%2*.03],.055,t),o%3===0&&gt(n,q.leaf,[l[0]*1.08,1+(l[1]-1)*1.08,.06],[.14,.07,.03],[0,0,o/s*lt*2+.9])}let a=[.12,.82,.12];ne(n,[a[0],1.7,.03],[a[0],a[1],.1],.015,e),gt(n,3877450,a,[.18,.17,.13]);for(let o of[-1,1]){qi(n,a[0]+o*.065,a[1]+.02,a[2]+.125,.05),gt(n,q.white,[a[0]+o*.065,a[1]+.02,a[2]+.11],[.062,.07,.03]);for(let[l,c]of[[.09,.22],[.03,.07],[-.04,-.09],[-.1,-.23]]){let h=[a[0]+o*.27,a[1]+l+(c>0?.09:.02),a[2]];un(n,[a[0]+o*.12,a[1]+l,a[2]],h,.022,ye),un(n,h,[a[0]+o*.36,a[1]+c,a[2]],.022,ye)}}return xe(n)}function V1(){let n=new Ct,t=q.skin,e=3108800,i=2051984,s=new ei([[-.22,1.34,0],[-.07,1.1,0],[.04,.83,0],[0,.58,0],[-.09,.36,0],[-.11,.2,0]].map(Xi)),r=[.23,.2,.155,.17,.115,.125],a=30,o=16,l=new ss(s,a,1,o),c=l.attributes.position,h=new L;for(let d=0;d<=a;d++){let u=s.getPointAt(d/a),f=d/a*5,m=Math.min(4,f|0),v=r[m]+(r[m+1]-r[m])*(f-m);for(let g=0;g<=o;g++){let x=d*(o+1)+g;h.fromBufferAttribute(c,x).sub(u).multiplyScalar(v).add(u),c.setXYZ(x,h.x,h.y,h.z)}}l.computeVertexNormals(),n.add(l,t),gt(n,t,[.1,.13,0],[.36,.13,.18]),gt(n,t,[-.13,.17,0],[.14,.17,.14]);for(let d=0;d<4;d++)gt(n,t,[.5-d*.05,.1-d*.008,.15-d*.1],[.095-d*.009,.085-d*.007,.052]);return ne(n,[-.32,1.5,0],[-.11,1.18,0],.29,e,.26,20),ne(n,[-.125,1.2,0],[-.085,1.14,0],.278,i,.278,20),n.add(Dn(.29),e,{p:[-.32,1.5,0]}),xe(n,-.4)}function G1(n,t,e,i){for(let[s,r]of i)for(let[a,o,l]of[[.16,0,e],[.115,.075,t]]){let c=s.map(h=>[h[0],h[1],o]);if(n.add(F.tube(c,a,r?32:28,r,12),l),!r)for(let h of[c[0],c[c.length-1]])n.add(Dn(a,.14),l,{p:h})}}function W1(){let n=new Ct;return G1(n,16763436,14711580,[[[[-.82,1.15],[-.65,1.3],[-.53,1.42]],!1],[[[-.53,1.42],[-.53,1],[-.53,.6],[-.53,.18]],!1],[[[.3,1.42],[.58,1.22],[.66,.8],[.58,.38],[.3,.18],[.02,.38],[-.06,.8],[.02,1.22]],!0]]),xe(n,-.2)}function X1(){let n=new Ct,t=16251388,e=q.red,i=2842506;n.add(F.lathe([[.001,-1.1],[.09,-1.05],[.2,-.65],[.26,-.2],[.26,.55],[.22,.82],[.13,.99],[.001,1.06]],28),t,{r:[0,0,-lt/2]});for(let s=-.45;s<.55;s+=.19)for(let r of[-1,1])gt(n,i,[s,.08,r*.252],[.055,.065,.025]);gt(n,i,[.8,.13,0],[.13,.085,.2],[0,0,-.35]);for(let s of[-1,1]){let r=(a,o,l)=>n.add(F.slab(a.map(c=>[c[0],c[1]*s]),.06,.015),o,{p:[0,l,0],r:[lt/2,0,0]});r([[.35,.18],[-.35,1.2],[-.62,1.2],[-.25,.18]],e,-.07),r([[-.68,.1],[-1,.56],[-1.14,.56],[-1,.1]],e,.06),ne(n,[-.2,-.22,s*.52],[.2,-.22,s*.52],.12,q.metal,.13,18),gt(n,ye,[.205,-.22,s*.52],[.02,.095,.095])}return n.add(F.slab([[-.62,.15],[-.98,.78],[-1.2,.78],[-1.06,.1]],.07,.015),e),n.add(F.box(1.55,.04,.53),4163781,{p:[-.02,-.04,0]}),xe(n,-.6,.22)}function q1(){let n=new Ct,t=14233919,e=10231088;n.add(F.slab([[-.85,.12],[-.4,.2],[0,.17],[.4,.2],[.85,.12],[.5,-.22],[0,-.33],[-.5,-.22]],.1),7148834),n.add(F.slab([[-.62,.14],[0,.11],[.62,.14],[.5,-.03],[-.5,-.03]],.06),q.white,{p:[0,0,.08]});for(let s of[-.3,0,.3])n.add(F.box(.016,.13,.02),13616316,{p:[s,.055,.115]});let i=(s,r,a,o)=>{let l=new ei(s.map(m=>Xi([m[0],m[1],o]))),c=36,h=12,d=new ss(l,c,r,h),u=d.attributes.position,f=new L;for(let m=0;m<=c;m++){let v=l.getPointAt(m/c),g=.3+.7*Math.pow(Math.sin(lt*(.04+.92*m/c)),.6);for(let x=0;x<=h;x++){let _=m*(h+1)+x;f.fromBufferAttribute(u,_).sub(v).multiplyScalar(g).add(v),u.setXYZ(_,f.x,f.y,f.z)}}d.computeVertexNormals(),n.add(d,a);for(let m of[0,1])gt(n,a,l.getPoint(m).toArray(),[r*.45,r*.45,r*.45])};i([[-.9,.17],[-.6,.3],[-.27,.4],[0,.26],[.27,.4],[.6,.3],[.9,.17]],.16,t,.09),i([[-.88,.12],[-.55,-.2],[0,-.38],[.55,-.2],[.88,.12]],.22,t,.08);for(let s of[-1,1])gt(n,e,[s*.93,.19,.08],[.06,.05,.05]);return gt(n,16755120,[-.24,-.39,.255],[.14,.05,.025],[0,0,-.1]),gt(n,16755120,[-.33,.42,.23],[.09,.033,.02],[0,0,.3]),xe(n)}function Y1(){let n=new Ct,t=15021359;n.add(F.cone(.055,.62,16),q.metal,{p:[0,.31,0],r:[lt,0,0]}),n.add(F.cyl(.055,.055,.3,16),q.metal,{p:[0,.76,0]}),n.add(F.lathe([[.001,.86],[.28,.87],[.3,.93],[.26,.98],[.14,1.04],[.13,1.18],[.2,1.27],[.001,1.28]],28),t),n.add(Dn(.36),t,{p:[0,1.52,0]}),gt(n,16777215,[-.13,1.65,.3],[.08,.1,.04],[-.35,-.4,0]);let e=n.geometry();return e.rotateZ(-.6),e.rotateX(.2),n.parts=[e],xe(n)}function Z1(){let n=new Ct,t=12174283,e=8819356,i=3112912;n.add(F.cyl(.52,.52,.84,36),t,{p:[0,.42,0]});for(let a of[.03,.1,.74,.81])n.add(Ce(.525,.024,36),e,{p:[0,a,0],r:[lt/2,0,0]});n.add(F.cyl(.535,.535,.55,36),i,{p:[0,.42,0]}),n.add(Ce(.51,.028,36),q.white,{p:[0,.845,0],r:[lt/2,0,0]}),n.add(F.cyl(.48,.48,.02,36),5661292,{p:[0,.845,0]});let s=[];for(let a=0;a<=20;a++){let o=a/20*lt*2;s.push([.07+Math.cos(o)*.25,Math.sin(o)*.15])}let r=(a,o,l)=>{let c=F.slab(a,.02),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getX(d)/.535,f=l+h.getZ(d);h.setXYZ(d,Math.sin(u)*f,h.getY(d)+.42,Math.cos(u)*f)}c.computeVertexNormals(),n.add(c,o)};for(let a=-.18;a<.32;a+=.05){let o=l=>.16*Math.sqrt(Math.max(0,1-((l-.07)/.25)**2));r([[a,-o(a)],[a+.051,-o(a+.051)],[a+.051,o(a+.051)],[a,o(a)]],16767050,.552)}for(let a=-.32;a<-.14;a+=.045){let o=l=>.025+(-.14-l)*.75;r([[a,-o(a)],[a+.046,-o(a+.046)],[a+.046,o(a+.046)],[a,o(a)]],16767050,.552)}return gt(n,ye,[.35,.46,.47],[.035,.04,.025],[0,.6,0]),wn(n,[0,.86,-.49],[-.35,0,0],a=>{a.add(F.cyl(.49,.49,.045,36),t,{p:[0,.47,0],r:[lt/2,0,0]});for(let o of[.44,.28])a.add(Ce(o,.02,32),e,{p:[0,.47,.035]});a.add(Ce(.09,.028,16),e,{p:[0,.75,.06]})}),xe(n,-.12)}function $1(){let n=new Ct,t=4168266,e=2846262,i=5223514,s=new xi(.64,.5,1.2,4,1,!1,lt/4);n.add(s,t,{p:[0,.74,0],flat:!0}),n.add(F.rbox(1.02,.12,1.02,.04),e,{p:[0,1.34,0]}),n.add(F.box(.8,.05,.8),ye,{p:[0,1.4,0]}),wn(n,[0,1.45,-.5],[-.3,0,0],r=>{r.add(F.rbox(1.06,.13,1.08,.05),i,{p:[0,.03,.53]}),r.add(F.rbox(.76,.08,.76,.03),t,{p:[0,.12,.54]}),r.add(F.rbox(.45,.08,.09,.03),e,{p:[0,.02,1.11]})});for(let r of[-.27,0,.27])ne(n,[r*.85,.24,.375],[r,1.18,.455],.04,e);for(let r of[-1,1])Xu(n,r*.42,.18,-.36,.18);return n.add(F.rbox(.56,.09,.12,.03),e,{p:[0,1.36,-.6]}),xe(n,-.45)}function J1(){let n=new Ct,t=14701626,e=11023394,i=9081498;n.add(F.lathe([[.001,0],[.56,0],[.66,.07],[.7,.2],[.7,.7],[.001,.7]],36),t),n.add(Ce(.7,.042,40),q.metal,{p:[0,.7,0],r:[lt/2,0,0]}),n.add(F.lathe([[.72,.73],[.7,.78],[.5,.9],[.22,.97],[.001,.98]],36),t),n.add(Ce(.715,.028,40),i,{p:[0,.755,0],r:[lt/2,0,0]}),n.add(F.cyl(.07,.1,.11,16),ye,{p:[0,1.01,0]}),gt(n,ye,[0,1.11,0],[.17,.09,.17]);for(let s of[-1,1])n.add(Ce(.17,.06,18,lt),ye,{p:[s*.69,.52,0],r:[lt/2,0,-s*lt/2]});for(let s of[.18,.27])n.add(Ce(.705,.02,40),e,{p:[0,s,0],r:[lt/2,0,0]});return xe(n,-.12)}function K1(){let n=new Ct,t=9065512,e=6371610,i=15781002,s=12157504;ne(n,[-.8,.4,0],[.8,.4,0],.4,t,.4,24);for(let r of[-1,1]){ne(n,[r*.79,.4,0],[r*.83,.4,0],.355,i,.355,28);for(let a of[.26,.16,.06])n.add(Ce(a,.018,28),s,{p:[r*.833,.4,0],r:[0,lt/2,0]})}for(let r=0;r<9;r++){let a=r/9*lt*2+.2,o=.4+Math.sin(a)*.395,l=Math.cos(a)*.395,c=(r*4%9-4)*.07;ne(n,[c-.33,o,l],[c+.33,o,l],.028,e)}ne(n,[-.15,.7,0],[-.28,.98,.08],.11,t,.09,14),ne(n,[-.278,.975,.078],[-.29,1,.085],.075,i,.075,14),ne(n,[.3,.75,.05],[.52,1.05,.12],.03,e);for(let[r,a,o]of[[.66,1.1,.25],[.44,1.15,1.9]])gt(n,q.leaf,[r,a,.13],[.18,.09,.035],[0,0,o]);return xe(n,-.65)}function Q1(){let n=new Ct,t=11561514,e=2829104,i=2771562,s=[[-.95,.12,0],[-.45,.68,0],[.05,1.18,0],[.45,1.45,0],[.8,1.52,0],[1.02,1.36,0]],r=[.055,.048,.04,.034,.03];for(let a=0;a<s.length-1;a++)un(n,s[a],s[a+1],r[a],t);return un(n,[-1.02,.04,0],[-.68,.42,0],.085,e),ne(n,[-.48,.64,0],[-.34,.51,0],.035,e),n.add(F.cyl(.2,.2,.14,24),q.red,{p:[-.29,.45,.02],r:[lt/2,0,0]}),n.add(F.cyl(.11,.11,.17,18),q.metal,{p:[-.29,.45,.02],r:[lt/2,0,0]}),un(n,[-.29,.45,.13],[-.14,.33,.14],.028,e),n.add(Dn(.055),e,{p:[-.14,.33,.15]}),ne(n,[1.02,1.36,0],[1.02,.36,0],.016,i),gt(n,q.red,[1.02,.74,0],[.13,.15,.13]),gt(n,q.white,[1.02,.66,0],[.133,.09,.133]),n.add(Ce(.11,.028,18,lt*1.35),5661292,{p:[.91,.26,0],r:[0,0,lt*.82]}),ne(n,[1.02,.37,0],[1.02,.25,0],.028,5661292),xe(n)}function j1(){let n=new Ct,t=[16050898,14865328,16775398];ne(n,[0,.62,0],[0,2.1,0],.055,3114704),n.add(Dn(.075),2056090,{p:[0,2.1,0]}),ne(n,[0,.5,0],[0,.72,0],.13,q.red,.09),ne(n,[-.24,.52,0],[.24,.52,0],.1,q.red);for(let e=0;e<2;e++)for(let i=0;i<9;i++){let s=(i-4)/4,r=e?.1:-.08;n.add(F.tube([[s*.24,.52,r*.6],[s*.4,.4,r*1.8],[s*.52,.16,r*2.2],[s*.62+.03*(i%2),.03,r*2.6]],.062,8,!1,6),t[(i+e)%3])}return xe(n,.35)}function tM(){let n=new Ct,t=16766514,e=16226846;n.add(F.cyl(.58,.58,.24,40),t,{r:[lt/2,0,0]}),gt(n,t,[0,0,.09],[.55,.55,.16]);for(let i=0;i<10;i++){let s=i/10*lt*2+lt/2;n.add(F.slab([[-.14,0],[.14,0],[.025,.34],[-.025,.34]],.1,.035),e,{p:[Math.cos(s)*.68,Math.sin(s)*.68,0],r:[0,0,s-lt/2]})}for(let i of[-1,1])qi(n,i*.19,.11,.235,.085,i*.15),gt(n,16218218,[i*.33,-.09,.2],[.09,.06,.04],[0,i*.5,0]);return n.add(Ce(.19,.033,20,lt),9059094,{p:[0,-.07,.25],r:[.2,0,lt]}),xe(n)}function eM(){let n=new Ct,t=16761631,e=12577525;n.add(F.rbox(2.2,.92,.82,.13),t,{p:[0,.75,0]}),n.add(F.rbox(.42,.45,.8,.09),t,{p:[1.2,.52,0]}),n.add(F.rbox(1.9,.12,.7,.05),q.white,{p:[-.05,1.23,0]});for(let i of[-1,1]){let s=i*.415;for(let r of[-.84,-.46,-.08,.3])n.add(F.rbox(.3,.32,.03,.012),e,{p:[r,.93,s]});n.add(F.rbox(.3,.72,.03,.012),e,{p:[.77,.74,s]}),n.add(F.box(.025,.72,.025),ye,{p:[.77,.74,s+i*.018]});for(let r of[.66,.48])n.add(F.box(1.65,.05,.025),ye,{p:[-.27,r,s]});for(let r of[-.65,.8])Xu(n,r,.27,i*.42,.27);gt(n,16774320,[1.41,.52,i*.24],[.035,.08,.09]),gt(n,q.red,[-1.1,.55,i*.27],[.03,.09,.07])}return n.add(F.box(.03,.4,.64),e,{p:[1.105,.94,0]}),n.add(F.rbox(.14,.13,.86,.04),ye,{p:[1.39,.31,0]}),n.add(F.rbox(.14,.13,.86,.04),ye,{p:[-1.11,.31,0]}),xe(n,-.45)}function nM(){let n=new Ct,t=3119064,e=q.white;n.add(F.lathe([[.001,0],[.4,0],[.47,.06],[.52,1],[.49,1.04],[.45,1],[.42,.8],[.001,.8]],36),t),n.add(Ce(.485,.035,36),e,{p:[0,1.015,0],r:[lt/2,0,0]}),n.add(F.cyl(.445,.445,.05,36),9062946,{p:[0,.905,0]}),n.add(Ce(.3,.085,24,lt*1.15),t,{p:[.5,.54,0],r:[0,0,-lt*.575]});for(let i of[-1,1])gt(n,e,[i*.085,.57,.49],[.11,.11,.035]);return n.add(F.slab([[-.19,.545],[.19,.545],[0,.32]],.05),e,{p:[0,0,.482]}),xe(n,-.15,.2)}function iM(){let n=new Ct,t=q.bamboo,e=q.bambooDark,i=12947260,s=10119720;for(let r of[-.6,.6])for(let a of[-.42,.42])ne(n,[r,0,a],[r,.6,a],.065,e);n.add(F.box(1.5,.12,1.1),e,{p:[0,.6,0]}),n.add(F.box(1.28,.64,.86),t,{p:[0,.98,-.02]});for(let r=-.62;r<=.63;r+=.155)ne(n,[r,.67,.42],[r,1.3,.42],.035,q.bambooLight);n.add(F.box(.36,.52,.06),4860948,{p:[-.05,.92,.45]}),n.add(F.box(.24,.22,.05),4860948,{p:[.41,1.05,.45]});for(let r of[-1,1])wn(n,[0,1.92,0],[r*.78,0,0],a=>{a.add(F.box(1.66,.11,.92),i,{p:[0,0,r*.45]});for(let[o,l]of[[.34,s],[.62,s],[.9,s]])a.add(F.box(1.7,.05,.09),l,{p:[0,.065,r*o]});for(let o=-.76;o<.8;o+=.19)a.add(F.cone(.085,.17,6),s,{p:[o,0,r*.97],r:[r*lt/2,0,0]})});for(let r of[-.6,.6])n.add(F.slab([[-.45,0],[.45,0],[0,.56]],.06),t,{p:[r,1.3,-.01],r:[0,lt/2,0]});ne(n,[-.88,1.94,0],[.88,1.94,0],.07,s);for(let r of[-.27,.17])ne(n,[r,0,.95],[r,.7,.54],.042,q.bambooLight);for(let r=1;r<=4;r++){let a=r/4.6;ne(n,[-.27,.7*a,.95-.41*a],[.17,.7*a,.95-.41*a],.035,q.bambooLight)}return xe(n,-.45)}function sM(){let n=new Ct,t=14659686,e=11961404,i=11555375,s=a=>{let o=a/.75;return Math.abs(o)>=1?.001:.36*Math.sqrt(1-Math.pow(Math.abs(o),2.6))*(1-.25*Math.exp(-o*o*14))},r=[];for(let a=0;a<=28;a++){let o=-.75*Math.cos(a/28*lt);r.push([Math.max(.001,s(o)),o])}return wn(n,[-.3,.75,-.12],[0,0,-.55],a=>{a.add(F.lathe(r,20),t);for(let o of[-.55,-.38,-.2,0,.2,.38,.55])a.add(Ce(s(o),.015,20),e,{p:[0,o,0],r:[lt/2,0,0]});for(let o=0;o<8;o++){let l=o/8*lt*2,c=[];for(let h=-.72;h<=.73;h+=.12)c.push([Math.sin(l)*s(h),h,Math.cos(l)*s(h)]);a.add(F.tube(c,.015,14,!1,4),e)}}),wn(n,[.33,.3,.34],[-.45,0,1.15],a=>{let o=new zi(r.map(l=>new nt(l[0],l[1])),20,lt/2,lt);a.add(o,t,{s:[1,1,.75]}),a.add(F.slab(r.map(l=>[l[0],l[1]]).concat(r.slice().reverse().map(l=>[-l[0],l[1]])),.03),16178340);for(let l of[-.33,.33])gt(a,i,[0,l,.07],[.215,.29,.17]);for(let l of[-.33,.33])gt(a,14715490,[-.07,l+.08,.232],[.035,.08,.015])}),xe(n)}var rM={cat:T1,bat:w1,rat:A1,hat:L1,bag:D1,pan:N1,map:U1,van:F1,yam:O1,hen:R1,bed:B1,pen:k1,net:z1,web:H1,leg:V1,ten:W1,jet:X1,pig:C1,lip:q1,pin:Y1,tin:Z1,bin:$1,dog:I1,pot:J1,log:K1,rod:Q1,mop:j1,sun:tM,bus:eM,cup:nM,bug:P1,hut:iM,nut:sM};function qu(n){let t=rM[n](),e=new Sn().setFromObject(t,!0),i=e.getSize(new L),s=e.getCenter(new L),r=1/Math.max(i.x,i.y,i.z),a=new pe;a.add(t),t.position.set(-s.x,-e.min.y,-s.z),a.scale.setScalar(r);let o=new pe;return o.add(a),o.name=n,kr(o)}var bi=[{id:"a",show:"cat",words:["cat","bat","hat","bag","pan","map","van","rat","dad","yam"]},{id:"e",show:"hen",words:["hen","bed","pen","net","web","leg","ten","jet"]},{id:"i",show:"pig",words:["pig","bin","lip","pin","tin","kid"]},{id:"o",show:"dog",words:["dog","pot","log","rod","mop"]},{id:"u",show:"sun",words:["sun","bus","cup","bug","hut","nut","mum"]},{id:"mix",show:"hut",words:[]}],qs=bi.flatMap(n=>n.words);bi[5].words=qs;var m0=[..."abcdefghijklmnopqrstuvwxyz"];if(qs.some(n=>!/^[bcdfghjklmnprstvwyz][aeiou][bcdfgklmnpstvz]$/.test(n)))throw new Error("not a simple CVC word");var dn='stroke="#3a2413" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',Nn=(n,t="0 0 100 100")=>`<svg viewBox="${t}" aria-hidden="true">${n}</svg>`,ps={play:Nn('<g stroke-linejoin="round" stroke-linecap="round"><path d="M30 25 L72 50 L30 75 Z" fill="#3a2413" stroke="#3a2413" stroke-width="26"/><path d="M30 25 L72 50 L30 75 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="10"/></g>'),next:Nn('<g stroke-linejoin="round" stroke-linecap="round"><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#3a2413" stroke="#3a2413" stroke-width="20"/><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="5"/></g>'),again:Nn(`<path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round"/><path d="M76 58 A28 28 0 1 1 67 29" fill="none" stroke="#fffaf0" stroke-width="11" stroke-linecap="round"/><path d="M58 38 L88 40 L80 11 Z" fill="#fffaf0" ${dn}/>`),home:Nn(`<path d="M22 82 V46 H78 V82 Z" fill="#d9ad66" ${dn}/><path d="M42 82 V58 H58 V82" fill="#5b3a20" ${dn}/><path d="M8 51 L50 14 L92 51 L80 55 L50 32 L20 55 Z" fill="#fffaf0" ${dn}/>`),ear:Nn(`<path d="M27 45 C24 12 76 8 75 42 C74 60 60 60 59 76 C57 94 34 94 33 76" fill="#d59a6c" ${dn}/><path d="M39 46 C38 28 62 26 61 43 C60 54 49 53 50 64" fill="none" ${dn}/>`),on:Nn(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${dn}/><path d="M64 36 Q74 50 64 64 M76 25 Q94 50 76 75" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>`),off:Nn(`<path d="M12 38 H30 L52 18 V82 L30 62 H12 Z" fill="#fffaf0" ${dn}/><path d="M66 38 L88 62 M88 38 L66 62" stroke="#ffd2c4" stroke-width="9" stroke-linecap="round"/>`),full:Nn('<path d="M18 38 V18 H38 M62 18 H82 V38 M82 62 V82 H62 M38 82 H18 V62" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'),lock:Nn(`<path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke="#3a2413" stroke-width="17"/><path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke="#e8dcc0" stroke-width="8"/><rect x="20" y="44" width="60" height="44" rx="10" fill="#e0a83c" ${dn}/><circle cx="50" cy="62" r="6" fill="#3a2413"/><path d="M50 62 V74" ${dn}/>`),star:Nn(`<path d="M50 8 L62 37 L93 39 L69 59 L77 90 L50 73 L23 90 L31 59 L7 39 L38 37 Z" fill="var(--c,#ffc933)" ${dn}/>`),fish:Nn(`<path d="M66 50 L94 28 Q86 50 94 72 Z" fill="var(--f,#ef7d3c)" ${dn}/><path d="M6 52 Q32 14 72 50 Q32 88 6 52 Z" fill="var(--b,#c9d6c0)" ${dn}/><circle cx="26" cy="46" r="5" fill="#3a2413"/>`),bubu:Nn(`<path d="M16 50 L30 32 Q60 16 82 20 V80 Q60 84 30 68 Z" fill="#dcb26a" ${dn}/><path d="M30 34 V66 M46 26 V74 M63 22 V78 M20 50 H80 M30 40 Q56 30 80 34 M30 60 Q56 70 80 66" fill="none" stroke="#8a5d28" stroke-width="3.5"/><ellipse cx="83" cy="50" rx="9" ry="31" fill="#6b4526" ${dn}/><path d="M34 30 Q52 -6 68 20" fill="none" ${dn}/>`),basket:Nn(`<path d="M22 46 Q50 -14 78 46" fill="none" stroke="#3a2413" stroke-width="13"/><path d="M22 46 Q50 -14 78 46" fill="none" stroke="#c18b45" stroke-width="5"/><path d="M12 46 H88 L78 88 H22 Z" fill="#dcb26a" ${dn}/><path d="M17 60 H83 M20 74 H80 M34 46 L38 88 M50 46 V88 M66 46 L62 88" stroke="#8a5d28" stroke-width="3.5"/>`),hand:Nn('<path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 Z" fill="#c98a5c" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M36 12 C44 6 51 11 51 20 V46 C55 41 62 42 64 48 C69 44 76 46 77 53 C83 50 89 54 88 62 C88 82 80 95 59 95 C42 95 35 85 26 71 C20 62 13 57 17 50 C22 44 30 49 34 55 V20 C34 16 34 14 36 12 Z" fill="#c98a5c" stroke="#3a2413" stroke-width="4.5" stroke-linejoin="round"/>')};var sd={};J0(sd,{blend:()=>nd,debug:()=>lM,fx:()=>tn,hush:()=>Ys,isMuted:()=>po,mute:()=>id,sound:()=>uo,start:()=>kc,word:()=>fo});var de,Gr,Wr,x0,Qu,ju=!1,_0=null,Yu=null,Si={ph:{},w:{}},Ju=[],aM=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer},Zu=n=>new Promise((t,e)=>de.decodeAudioData(aM(n),t,e));function g0(n,t){let e=n.getChannelData(0),i=n.sampleRate,s=Math.max(1,i*.005|0),r=0;for(let f=0;f<e.length;f++)r=Math.max(r,Math.abs(e[f]));let a=f=>{let m=0;for(let v=f;v<f+s&&v<e.length;v++)m=Math.max(m,Math.abs(e[v]));return m>r*(t?.03:.012)},o=0,l=e.length-s;for(;o<l&&!a(o);)o+=s;for(;l>o&&!a(l);)l-=s;o=Math.max(0,o-i*.01|0),l=Math.min(e.length,l+i*.03|0);let c=de.createBuffer(1,Math.max(1,l-o),i),h=c.getChannelData(0),d=r?Math.min(.85/r,t?5:1.5):1,u=i*.006;for(let f=0;f<h.length;f++)h[f]=e[o+f]*d*Math.min(1,f/u,(h.length-1-f)/(u*3));return c}function kc(n){if(Yu)return de.state!=="running"&&de.resume(),Yu;de=new(window.AudioContext||window.webkitAudioContext),de.resume();let t=(s,r)=>{let a=de.createGain();return a.gain.value=s,a.connect(r),a};Gr=t(ju?0:1,de.destination),Wr=t(1e-4,Gr),x0=t(.88,Gr),Qu=t(.5,Gr);let e=window.FT_SOUNDS,i=[];for(let s in e.ph)i.push(Zu(e.ph[s]).then(r=>{Si.ph[s]=g0(r,e.own.ph.includes(s))}));for(let s in e.w)i.push(Zu(e.w[s]).then(r=>{Si.w[s]=e.own.w.includes(s)?g0(r,!0):r}));return n||Zu(e.music.d).then(s=>{Si.music=s;let r=_0=de.createBufferSource();r.buffer=s,r.loop=!0,r.loopStart=e.music.start,r.loopEnd=e.music.start+e.music.len,r.connect(Wr),r.start(0,r.loopStart),Wr.gain.setTargetAtTime(Ku,de.currentTime,1.2)}).catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden?de.suspend():de.resume()}),Yu=Promise.all(i)}var Ku=.34;function td(n){if(!_0)return;let t=de.currentTime,e=Wr.gain;e.cancelScheduledValues(t),e.setTargetAtTime(Ku*.16,t,.05),e.setTargetAtTime(Ku,t+n+.35,.5)}function Ys(){if(!de)return;let n=de.currentTime;Ju.forEach(({s:t,g:e})=>{try{e.gain.setTargetAtTime(0,n,.006),t.stop(n+.04)}catch{}}),Ju=[]}function ed(n,t=0){if(!n)return 0;let e=de.createBufferSource(),i=de.createGain();return e.buffer=n,e.connect(i),i.connect(x0),e.start(de.currentTime+t),Ju.push({s:e,g:i}),n.duration}function uo(n){if(!de)return 0;Ys();let t=ed(Si.ph[n]);return td(t),t}function fo(n){if(!de)return 0;Ys();let t=ed(Si.w[n],.05);return td(t),t}function nd(n){if(!de)return{steps:[],total:0};Ys();let t=[],e=.05;for(let i of[.28,.02]){for(let[s,r]of[...n].entries()){let a=ed(Si.ph[r],e);t.push({i:s,at:e,len:a}),e+=a+i}e+=.35}return td(e),{steps:t,total:e}}function id(n){ju=n,Gr&&Gr.gain.setTargetAtTime(n?0:1,de.currentTime,.03)}var po=()=>ju;function oi(n,t,e,i,{type:s="sine",to:r=n,mod:a=0}={}){let o=de.currentTime+t,l=de.createOscillator(),c=de.createGain();l.type=s,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(Qu),l.start(o),l.stop(o+e+.02),a&&oi(n*2.76,t,e*.35,i*.3)}var Bc;function $u(n,t,e,i,s){if(!Bc){Bc=de.createBuffer(1,de.sampleRate,de.sampleRate);let c=Bc.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Math.random()*2-1}let r=de.currentTime+n,a=de.createBufferSource(),o=de.createBiquadFilter(),l=de.createGain();a.buffer=Bc,a.loop=!0,o.type="bandpass",o.Q.value=.8,o.frequency.setValueAtTime(i,r),o.frequency.exponentialRampToValueAtTime(s,r+t),l.gain.setValueAtTime(e,r),l.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(o),o.connect(l),l.connect(Qu),a.start(r),a.stop(r+t)}var oM={tap:()=>oi(392,0,.14,.4,{mod:1}),splash:()=>{$u(0,.35,.45,1800,500),oi(420,.02,.12,.2,{to:900}),oi(520,.13,.1,.14,{to:1150})},small:()=>{$u(0,.16,.2,1500,800),oi(600,0,.08,.14,{to:1100})},in:()=>{$u(0,.25,.3,900,400),[294,370].forEach((n,t)=>oi(n,.1+t*.08,.25,.4,{mod:1}))},yes:()=>[587,740,880,1175].forEach((n,t)=>oi(n,t*.09,.4,.34,{mod:1})),no:()=>{oi(294,0,.2,.3,{mod:1}),oi(247,.15,.28,.3,{mod:1})},star:()=>[880,1175,1480].forEach((n,t)=>oi(n,t*.06,.4,.26,{mod:1})),win:()=>[[294,0],[370,.14],[440,.28],[587,.42],[440,.62],[587,.76],[740,.76],[880,.76]].forEach(([n,t])=>oi(n,t,.6,.32,{mod:1}))};function tn(n){de&&de.state==="running"&&oM[n]()}var lM=()=>({state:de&&de.state,ph:Object.fromEntries(Object.entries(Si.ph).map(([n,t])=>[n,+t.duration.toFixed(2)])),w:Object.keys(Si.w).length,music:Si.music&&Si.music.duration,musicGain:Wr&&Wr.gain.value});var md=(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},E0=location.search==="?test",gd=(n,t)=>{if(!E0)try{localStorage.setItem(n,JSON.stringify(t))}catch{}},qr=Object.assign({},md("fishtrap-stars2",{})),rd=md("fishtrap-catch",[]),Yi=new Set((Array.isArray(rd)?rd:Object.keys(rd||{})).filter(n=>qs.includes(n))),mo=!!md("fishtrap-unlock-all",!1),v0=n=>mo||n===0||(qr[bi[n-1].id]||0)>0,Zi=(n,t=document)=>t.querySelector(n),T0=Zi("#ui");function Se(n,t="",e="",i=T0){let s=document.createElement(n);return s.className=t,s.innerHTML=e,i&&i.append(s),s}function nn(n,t,e,i,s,r=e){let a=Se("button",n,(t?`<i>${ps[t]}</i>`:"")+(e?`<span>${e}</span>`:""),i);return a.setAttribute("aria-label",r),a.addEventListener("click",o=>{kc(),wi=0,s(o,a)}),a}var Yn=null,w0=()=>{};function Yr(n){return Yn&&Yn.remove(),Yn=Se("div","layer "+n),T0.prepend(Yn),n==="title"&&(Se("div","ver","v"+13,Yn),w0()),Yn}var A0=Zi("#view"),li=new so({canvas:A0,antialias:!0,powerPreference:"high-performance"});li.shadowMap.enabled=!0;li.shadowMap.type=Fs;var Xr=Math.min(devicePixelRatio||1,2),ln=new yr,on=new _n(34,1,.5,260),Rn=s0(ln),Ei=f0(ln),Ue=Xs({}),Be=Xs({girl:!0});Ue.scale.setScalar(1.36);Be.scale.setScalar(1.36);ln.add(Ue,Be);var Gn=l0();ln.add(Gn);var gs=ho(.42,.42);ln.add(gs);var fn=d0();ln.add(fn);var hM=[0,1,2].map(n=>{let t=Wu(n);return t.scale.setScalar(.5),ln.add(t),t}),Oe=0,Wn=[],wi=0,Ie=(n,t)=>{let e={end:Oe+n,fn:t};return Wn.push(e),e},uM={io:n=>n*n*(3-2*n),out:n=>1-(1-n)**3,back:n=>1+2.2*(n-1)**3+1.2*(n-1)**2,line:n=>n},Ti=(n,t,e,i="io")=>{let s={start:Oe,end:Oe+n,sec:n,step:t,fn:e,ease:uM[i]};return Wn.push(s),t(0),s},dM=()=>{Wn=[]};function fM(){for(let n of Wn.slice())if(Wn.includes(n)&&(n.step&&n.step(n.ease(Ln((Oe-n.start)/n.sec))),Oe>=n.end)){let t=Wn.indexOf(n);t>=0&&Wn.splice(t,1),n.fn&&n.fn()}}var Un=0,Ai="title",An=null,R0=2.5,dd={title:()=>({t:[Ee(.4,.1,Un),Ee(1.75,1.9,Un),-.6],w:Ee(11,6.8,Un),h:7.2,d:[.05,.24,1]}),play:()=>({t:[0,Ee(.25,1,Un),Ee(1.15,1,Un)],w:Ee(9.8,6.7,Un),h:7.1,d:[0,.46,1]}),camp:()=>({t:[7.15,Tn(7.15,-3.4)+1.35,-3.4],w:Ee(5.4,4.3,Un),h:5,d:[-.1,.17,1]})};function pM(){let n=dd[Ai](),t=Ee(33,46,Un),e=Math.tan(t*Math.PI/360),i=Math.max(n.h/2/e,n.w/2/(e*on.aspect));return{t:new L(...n.t),d:new L(...n.d).normalize(),dist:i,fov:t}}function Hc(n,t){let e=pM();(!An||t)&&(An={t:e.t.clone(),d:e.d.clone(),dist:e.dist,fov:e.fov});let i=1-Math.exp(-n*2.6);An.t.lerp(e.t,i),An.d.lerp(e.d,i).normalize(),An.dist+=(e.dist-An.dist)*i,An.fov+=(e.fov-An.fov)*i,on.position.copy(An.t).addScaledVector(An.d,An.dist),on.position.x+=Math.sin(Oe*.25)*.12,on.position.y+=Math.sin(Oe*.32)*.06,on.lookAt(An.t),Math.abs(on.fov-An.fov)>.01&&(on.fov=An.fov,on.updateProjectionMatrix()),Rn.far(An.dist)}function Zr(){if(Ai==="camp"){Ue.position.set(6.25,Tn(6.25,-3.4),-3.4),Ue.rotation.y=.15,Be.position.set(8.05,Tn(8.05,-3.4),-3.4),Be.rotation.y=-.2,Ue.userData.pose("cheer"),Be.userData.pose("cheer"),Gn.position.set(7.1,Tn(7.1,-4.4)+.58,-4.4),Gn.rotation.set(0,-.35,0),gs.position.set(7.15,Tn(7.15,-2.7),-2.7),Rn.moveLegs(0,-99);return}let n=Ee(-3.7,-2.35,Un),t=Ee(3.9,2.35,Un),e=Ee(-1.3,-1.7,Un);Ue.position.set(n,-.42,-.35),Ue.rotation.y=.5,Rn.moveLegs(n,-.35),Be.position.set(t-.1,.44,e+.3),Be.rotation.y=-.38,Rn.moveSeat(t,e),gs.position.set(t+.78,.72,e+.12),Gn.position.set(n+1,.3,.62),Gn.rotation.set(0,-.16,.05)}function C0(){let n=innerWidth,t=innerHeight;li.setPixelRatio(Xr),li.setSize(n,t,!1),on.aspect=n/t,Un=Ln((1.3-on.aspect)/.7),R0=Ee(2.6,2,Un),on.updateProjectionMatrix(),Zr(),jt&&F0(),Hc(0,!0)}var xo={boy:Se("div","say"),girl:Se("div","say")},ad=Se("div","hand",ps.hand);for(let n of Object.values(xo))n.setAttribute("role","status");var go=null;function Fn(n,t){go=n;for(let i in xo)xo[i].classList.toggle("on",i===n&&!!t);if(!n)return;let e=xo[n];e.innerHTML=t,e.classList.remove("side"),e.tall=e.offsetHeight,e.classList.add("side"),e.classList.remove("wrap"),e.wide=e.offsetWidth,(n==="boy"?Ue:Be).userData.say(.5+t.length*.05)}var od=new L,vo=n=>(od.copy(n).project(on),[(od.x+1)/2*innerWidth,(1-od.y)/2*innerHeight]),fd=null,I0=0,sn=(n,t=3)=>{fd=n,I0=t,wi=0},_s=n=>()=>{if(!n.isConnected)return null;let t=n.getBoundingClientRect();return[t.left+t.width*.62,t.top+t.height*.62]},yo=(n,t=0)=>()=>n.parent?vo(new L(0,t,0).add(n.getWorldPosition(new L))):null;function mM(n,t){let e=innerHeight;if(!jt||!["listen","catch","read"].includes(jt.phase))return e;let i=jt.phase==="read";for(let s=0;s<3;s++){let r=vo(new L(Zs(s),i?1.62:1.66,xs)),a=vo(new L(Zs(s)+(i?.95:.62),1,xs)),o=Math.abs(a[0]-r[0]);r[0]+o>n&&r[0]-o<t&&(e=Math.min(e,r[1]))}return e}function gM(){if(go){let t=go==="boy"?Ue:Be,e=xo[go],[i,s]=vo(t.getWorldPosition(new L).add(new L(0,t.userData.poseName.startsWith("sit")?2.2:2.35,0))),r=e.offsetWidth,a=e.offsetHeight,o=innerWidth/100,l=Yn&&Zi(".bar",Yn)?Zi(".bar",Yn).getBoundingClientRect().bottom+6:8,c=Ln(i-r/2,o*1.5,innerWidth-r-o*1.5),h=Ai==="camp"&&Un<.5,d=s-e.tall-18>=l&&!h,u=go==="girl"&&!h,f=c,m=s-a-18;if(e.classList.toggle("side",!d),e.classList.toggle("left",!d&&u),!d){let v=vo(t.getWorldPosition(new L).add(new L(u?-.62:.62,1.35,0)));e.classList.toggle("wrap",e.wide>(u?v[0]:innerWidth-v[0])-24-o),f=Ln(u?v[0]-r-16:v[0]+16,o,innerWidth-r-o);let g=mM(f,f+r),x=Zi(".bar",Yn),_=x&&x.getBoundingClientRect(),b=_&&f<_.right+8&&f+r>_.left-8?l:8;m=Math.max(b,Math.min(v[1]-a*.62,g-a-8)),e.style.setProperty("--ty",Ln((v[1]-m)/a*100,22,78)+"%")}e.style.transform=`translate(${f|0}px,${m|0}px)`,e.style.setProperty("--tail",Ln((i-c)/r*100,14,86)+"%")}let n=fd&&wi>I0?fd():null;if(ad.classList.toggle("on",!!n),n){let t=Math.abs(Math.sin(Oe*3.4));ad.style.transform=`translate(${n[0]-ad.offsetWidth*.4+t*7}px,${n[1]-6+t*12}px) rotate(-14deg)`}}var zc={},en=null;function P0(n){let t=Oc[n](),e=new pe,i=new Sn().setFromObject(t),s=1/(i.max.y-i.min.y);return t.scale.setScalar(s*1.12),t.position.y=-i.min.y*s,e.add(t),e}var ld={},xM=n=>ld[n]||(ld[n]=Oc[n]?P0(n):qu(n));function L0(n){if(zc[n])return zc[n];if(!en){en=new so({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),en.setSize(200,200,!1),en.sc=new yr,en.sc.add(new Ns(15398655,10127962,1.7));let s=new Us(16773328,2.4);s.position.set(3,6,5),en.sc.add(s),en.cam=new _n(22,1,.1,20)}let t=Oc[n]?P0(n):qu(n);en.sc.add(t);let e=new Sn().setFromObject(t),i=e.getCenter(new L);return en.cam.position.set(i.x,i.y+.75,i.z+3.2),en.cam.lookAt(i),en.render(en.sc,en.cam),zc[n]=en.domElement.toDataURL(),en.sc.remove(t),t.traverse(s=>s.geometry&&s.geometry.dispose()),zc[n]}var D0=()=>{en&&(en.dispose(),en.forceContextLoss(),en=null)};function Vc(n){nn("btn round small",po()?"off":"on","",n,(t,e)=>{id(!po()),Zi("i",e).innerHTML=ps[po()?"off":"on"]},"Sound")}var jt=null;function $r(){dM(),Ys(),Fn(null),sn(null),fn.visible=!1,jt&&([...jt.fish,...jt.trays].forEach(n=>n.parent&&n.parent.remove(n)),jt=null),Gn.visible=!0}function xd(){$r(),Ai="title",Zr(),Ue.userData.pose("wave"),Be.userData.pose("sit"),[Ue,Be].forEach(o=>o.userData.look("smile"));let n=Yr("title"),t=Se("div","logo",'<h1><img src="logo.png" alt="Bubu Phonemes" draggable="false"></h1><p hidden></p>',n);Bd(o=>{n.isConnected&&nn("btn round small","home","",Se("div","corner l","",n),()=>{tn("tap"),o()},"All games")});let e=Se("div","menu","",n),i=nn("btn go","play","Play",e,()=>{tn("yes"),Gc()});nn("btn","ear","Letter sounds",e,N0);let s=Se("div","corner r","",n);Vc(s),zd(o=>nn("btn round small","full","",s,o,"Full screen"));let r=0,a=()=>clearTimeout(r);t.addEventListener("pointerdown",()=>{a(),r=setTimeout(()=>{mo=!mo,gd("fishtrap-unlock-all",mo),Zi("p",t).hidden=!1,Zi("p",t).textContent=mo?"All places are open.":"Places open one by one."},3e3)});for(let o of["pointerup","pointerleave","pointercancel"])t.addEventListener(o,a);sn(_s(i),1.5)}function N0(){$r(),Ai="title",Zr(),Ue.userData.pose("idle"),Be.userData.pose("sit");let n=Yr("board");Se("h2","","Tap a letter. Listen!",n);let t=Se("div","letters","",n),e=0,i=m0.map(s=>nn(`letter ${"aeiou".includes(s)?"v":""}`,null,s,t,(r,a)=>{let o=++e;kc().then(()=>{if(!(o!==e||!a.isConnected)){for(let l of t.children)l.classList.remove("lit");a.classList.add("lit","heard"),Ie(Math.max(.45,uo(s)),()=>{o===e&&a.classList.remove("lit")})}}),sn(null)},"letter "+s))[0];nn("btn round small","home","",Se("div","corner l","",n),xd,"Home"),Vc(Se("div","corner r","",n)),sn(_s(i),2)}var _M=n=>[0,1,2].map(t=>ps.star.replace("<svg",`<svg style="--c:${t<n?"#ffc933":"#d8cba6"}"`)).join("");function Gc(){$r(),Ai="title",Zr(),Ue.userData.pose("idle"),Be.userData.pose("sit");let n=Yr("board");Se("h2","","Pick a place to fish",n);let t=Se("div","cards","",n),e=bi.findIndex((a,o)=>v0(o)&&!qr[a.id]);e<0&&(e=bi.length-1);let i=null;bi.forEach((a,o)=>{let l=v0(o),c=a.id==="mix",h=nn(`card ${l?"":"shut"} ${c?"mix":""} ${o===e?"now":""}`,null,"",t,()=>{if(!l){tn("no"),h.classList.remove("shake"),h.offsetWidth,h.classList.add("shake"),wi=99;return}tn("tap"),_d(o)},l?`Letter ${a.id}`:`Letter ${a.id}, locked`);h.innerHTML=`<b>${c?"aeiou":a.id}</b><img alt="" src="${L0(a.show)}">`+(l?`<div class="st">${_M(qr[a.id]||0)}</div>`:`<u>${ps.lock}</u>`),o!==e?h.style.animationDelay=o*.05+"s":i=h}),D0();let s=Se("div","corner l","",n);nn("btn round small","home","",s,xd,"Home");let r=Se("div","corner r","",n);nn("btn round small","basket","",r,U0,"My catch"),Vc(r),sn(_s(i),2)}function U0(){tn("tap"),$r();let n=Yr("board");Se("h2","",`My catch: ${Yi.size}`,n);let t=Se("div","shelf","",n);[...qs].sort((s,r)=>Yi.has(r)-Yi.has(s)).forEach(s=>{if(!Yi.has(s))return Se("div","got none","",t).style.height="calc(var(--u) * 10.4)";let r=nn("got",null,"",t,()=>{fo(s)},s);r.innerHTML=`<img alt="" src="${L0(s)}"><span>${s}</span>`}),D0();let e=Se("div","corner l","",n),i=nn("btn round small","home","",e,Gc,"Back");sn(_s(i),9)}var y0=[["dad","mum","kid"],["tin","bin","pot"],["net","rod"],["bug","web"],["bus","van"],["pan","pot"],["pin","pen"],["rat","bat"]],_o=n=>{n=n.slice();for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n};function vM(n){let t=_o(n.words).sort((e,i)=>Yi.has(e)-Yi.has(i));return n.id!=="mix"?_o(t.slice(0,5)):_o([..."aeiou"].map(e=>t.find(i=>i[1]===e)))}function yM(n){let t=_o(qs.filter(s=>s!==n&&!y0.some(r=>r.includes(n)&&r.includes(s)))),e=t.find(s=>s[1]===n[1]),i=t.find(s=>s[1]!==n[1]&&!y0.some(r=>r.includes(e)&&r.includes(s)));return _o([n,e,i])}function _d(n){$r(),Ai="play",Zr(),Ue.userData.pose("hold"),Be.userData.pose("sit"),jt={li:n,level:bi[n],words:vM(bi[n]),n:0,slips:0,fish:[],trays:[],phase:""};let t=Yr("play"),e=Se("div","corner l","",t);nn("btn round small","home","",e,Gc,"Home"),Vc(Se("div","corner r","",t)),jt.bar=Se("div","bar",jt.words.map(()=>`<i>${ps.fish}</i>`).join(""),t),jt.dock=Se("div","dock","",t),Ie(.5,O0)}var Zs=n=>(n-1)*R0+.1,xs=2;function F0(){jt.fish.forEach((n,t)=>{n.userData.home&&(n.userData.home.x=Zs(t)),n.userData.rest&&(n.position.x=Zs(t))}),jt.trays.forEach((n,t)=>{n.userData.rest&&(n.position.x=Zs(t))})}function O0(){let n=jt;n.word=n.words[n.n],n.slip=!1,n.phase="listen",n.dock.innerHTML="",n.trays.forEach(t=>ln.remove(t)),n.trays=[],n.caught=0,Fn(null),sn(null),Ue.userData.pose("hold"),Be.userData.pose("sit"),[Ue,Be].forEach(t=>t.userData.look("smile")),n.fish=[...n.word].map((t,e)=>{let i=h0(t,(e+n.n)%3);return i.position.set(9+e*1.6,.12,xs+.4),i.userData.i=e,ln.add(i),Ie(.15+e*.28,()=>Ti(1.5,s=>{i.position.x=Ee(9+e*1.6,Zs(e),s),i.position.z=Ee(xs+.6,xs,s)},()=>{i.userData.rest=!0,Rn.splash(i.position.x,xs,.8)},"out")),i}),tn("small"),Ie(1.6,()=>{Fn("girl",n.n===0?"Tap a fish. <br>Listen!":"Listen to the fish."),B0(n.n===0?.6:3)})}function B0(n){let t=jt.fish.find(e=>!e.userData.heard);fn.visible=!1,t&&(fn.visible=!0,fn.userData.on=t,sn(yo(t,.55),n))}function cd(n,t=.75){if(uo(n.userData.ch),n.userData.mark(!0),n.userData.glow=Oe+.7,n.userData.hop)return;n.userData.hop=!0;let e=.12;Rn.splash(n.position.x,n.position.z,1),Ei.drops(n.position.x,n.position.z,12,.8),Ti(.55,i=>{n.position.y=e+Math.sin(i*Math.PI)*t,n.rotation.z=-Math.sin(i*6.28)*.25},()=>{n.userData.hop=!1,n.position.y=e,n.rotation.z=0,Ei.drops(n.position.x,n.position.z,10,.7)},"line")}function k0(n){let t=jt,e=n.userData;if(!e.rest)return;if(wi=0,t.phase==="listen"){cd(n),e.heard=!0,t.fish.every(a=>a.userData.heard)?t.ready||(t.ready=!0,fn.visible=!1,Ie(.8,()=>{if(t!==jt||t.phase!=="listen")return;Fn("boy","Tap again, <br>or catch!");let a=nn("btn go","bubu","Catch",t.dock,z0);sn(_s(a),4)})):B0(2.2);return}if(t.phase!=="catch"||e.taken)return;if(e.i!==t.caught){cd(n,.3),Fn("boy",t.caught?"Not yet. <br>Tap the ring.":"Start here. <br>Tap the ring."),sn(yo(t.fish[t.caught],.55),.7);return}e.taken=!0,e.rest=!1,t.caught++,cd(n,.2),fn.visible=!1;let i=n.position.clone(),s=e.i;Ie(.6,()=>{let a=new L;Ti(.75,o=>{a.copy(Gn.position).add(new L(1.25,-.05,.1)),n.position.lerpVectors(i,a,o),n.position.y+=Math.sin(o*3.14)*.9,n.scale.setScalar(Ee(1,.42,o)),e.sprite.material.opacity=1-me(.7,1,o)},()=>{ln.remove(n),tn("in"),Ei.drops(Gn.position.x+1.2,Gn.position.z,18),Rn.splash(Gn.position.x+1.1,Gn.position.z,1.2),Ue.userData.pose("pull"),Ie(.6,()=>{t.phase!=="end"&&Ue.userData.poseName==="pull"&&Ue.userData.pose("hold")}),bM(s)})});let r=t.caught;Ie(.7,()=>{t.caught===r&&(r<3?(fn.visible=!0,fn.userData.on=t.fish[t.caught],Fn("boy",t.caught===1?"Now this one.":"Last one!"),sn(yo(t.fish[t.caught],.55),2.5)):(Fn(null),sn(null),Ie(1.15,EM)))})}function MM(n){let t=jt;t.dock.innerHTML="";let e=Se("div","tiles","",t.dock);t.tiles=[...t.word].map((i,s)=>{let r=nn(`tile ${"aeiou".includes(i)?"v":""} ${n?"empty":""}`,null,n?"":i,e,()=>{r.classList.contains("empty")||(t.lit&&(t.lit.forEach(a=>{let o=Wn.indexOf(a);o>=0&&Wn.splice(o,1)}),t.lit=null,t.tiles.forEach(a=>a.classList.remove("lit"))),uo(i),SM(s,.5))},"letter "+i);return r})}function bM(n){let t=jt.tiles[n];t.classList.remove("empty"),t.innerHTML=`<span>${jt.word[n]}</span>`}function SM(n,t){let e=jt.tiles[n];e.classList.add("lit"),Ie(t,()=>e.classList.remove("lit"))}function z0(){let n=jt;n.phase==="listen"&&(n.phase="catch",tn("tap"),MM(!0),n.fish.forEach(t=>t.userData.mark(!1)),n.ready=!1,fn.visible=!0,fn.userData.on=n.fish[0],Fn("boy","Tap the first fish!"),sn(yo(n.fish[0],.55),1.2))}function pd(){let n=jt,t=nd(n.word);return n.lit&&n.lit.forEach(e=>{let i=Wn.indexOf(e);i>=0&&Wn.splice(i,1)}),n.tiles.forEach(e=>e.classList.remove("lit")),n.lit=t.steps.flatMap(e=>[Ie(e.at,()=>n.tiles[e.i].classList.add("lit")),Ie(e.at+e.len+.03,()=>n.tiles[e.i].classList.remove("lit"))]),t.total}function EM(){let n=jt;if(n.phase!=="catch")return;n.phase="read",n.done=!1;let t=nn("btn round","ear","",n.dock,()=>{pd()},"Listen again");n.dock.prepend(t),n.hear=t;let e=pd();Fn("girl","Read the word.");let i=yM(n.word);n.opts=i,n.trays=i.map((s,r)=>{let a=new pe,o=u0(),l=xM(s),c=new pe;l.scale.setScalar(1.42),c.add(l),c.position.y=.12,a.add(o,c);let h=new le(new Ge(1.12,8,6),new an({visible:!1}));return h.position.y=.7,h.userData.owner=a,a.add(h),a.userData={w:s,hold:c,m:l,hit:h,tray:o},a.position.set(10+r*2,.06,xs-.1),ln.add(a),Ie(.7+r*.2,()=>Ti(1.7,d=>{a.position.x=Ee(10+r*2,Zs(r),d)},()=>{a.userData.rest=!0,Rn.splash(a.position.x,xs,.9)},"out")),a}),Ie(Math.max(2.8,e),()=>{n.done||n.missed===n.word||(Fn("girl","Tap the picture!"),sn(_s(t),7))})}function H0(n){let t=jt,e=n.userData;if(t.phase!=="read"||!e.rest)return;if(wi=0,t.done){e.w===t.word&&(fo(t.word),M0(n));return}if(e.w!==t.word){if(e.busy)return;e.busy=!0,t.slip=!0,tn("no"),Be.userData.look("think"),Fn("girl","No. <br>Listen again.");let s=n.position.x;Ti(.5,r=>{n.position.x=s+Math.sin(r*18)*.13*(1-r)},()=>{e.busy=!1,F0()},"line"),Ie(.6,()=>{t.done||pd()}),Ie(2.4,()=>{t.done||Be.userData.look("smile")}),sn(yo(t.trays.find(r=>r.userData.w===t.word),.6),t.missed===t.word?2.5:8),t.missed=t.word;return}t.done=!0,t.lit&&(t.lit.forEach(s=>{let r=Wn.indexOf(s);r>=0&&Wn.splice(r,1)}),t.lit=null),t.slip&&t.slips++,sn(null),Ys();let i=fo(t.word);Ie(i+.15,()=>tn("yes")),Yi.add(t.word),gd("fishtrap-catch",[...Yi]),t.tiles.forEach((s,r)=>Ie(.35+r*.05,()=>s.classList.add("lit"))),Ie(1.7,()=>t.tiles.forEach(s=>s.classList.remove("lit"))),Ue.userData.pose("cheer"),Ue.userData.look("happy"),Be.userData.pose("sitcheer"),Be.userData.look("happy"),Fn("girl",`Yes! ${t.word}!`),Ei.stars(n.position.x,1,n.position.z),M0(n),t.trays.filter(s=>s!==n).forEach((s,r)=>{s.userData.rest=!1,Rn.splash(s.position.x,s.position.z,.8),Ti(.7,a=>{s.scale.setScalar(Math.max(.01,1-a))},()=>ln.remove(s))}),t.bar.children[t.n].classList.add("on"),Ie(1.7,()=>{Ue.userData.pose("hold"),Be.userData.pose("sit"),t.hear.remove();let s=nn("btn go","next","",t.dock,()=>{s.disabled=!0,tn("tap"),TM(n)},"Next");sn(_s(s),3)})}function M0(n){let t=n.userData.hold;n.userData.hop||(n.userData.hop=!0,Ti(.8,e=>{t.position.y=.12+Math.abs(Math.sin(e*6.28))*.6*(1-e*.4),t.rotation.y=e*6.283},()=>{n.userData.hop=!1,t.rotation.y=0,t.position.y=.12},"line"))}function TM(n){if(jt.phase!=="read")return;let t=jt,e=n.userData.hold;t.phase="stash",n.userData.rest=!1,t.dock.innerHTML="",Fn(null),sn(null);let i=e.getWorldPosition(new L),s=new L;Ti(.85,r=>{s.lerpVectors(i,gs.position,r),s.y+=Math.sin(r*3.14)*1.9+.2,n.worldToLocal(s),e.position.copy(s),e.scale.setScalar(Ee(1,.22,r)),e.rotation.y=r*7},()=>{e.visible=!1,tn("star"),Ei.stars(gs.position.x,gs.position.y+.5,gs.position.z,16),Ti(.3,r=>gs.scale.setScalar(1+Math.sin(r*3.14)*.25)),Ti(.6,r=>n.scale.setScalar(Math.max(.01,1-r)),()=>ln.remove(n))}),Ie(1.7,()=>{t.n++,t.n<t.words.length?O0():V0()})}function V0(){let{li:n,slips:t,level:e}=jt,i=t<=1?3:t<=3?2:1;qr[e.id]=Math.max(qr[e.id]||0,i),gd("fishtrap-stars2",qr),$r(),Ai="camp",Zr(),[Ue,Be].forEach(l=>l.userData.look("happy")),Hc(0,!0),tn("win");let s=Yr("end"),r=Se("div","stars",ps.star.repeat(3),s),a=Se("div","row","",s);[...r.children].slice(0,i).forEach((l,c)=>Ie(.5+c*.4,()=>{l.classList.add("on"),tn("star")})),Ie(.4,()=>Fn("girl","We did it!")),Ei.stars(7.1,2.6,-3.4,60),Ie(.8,()=>Ei.stars(6.2,2.9,-3.4,40)),Ie(1.5,()=>Ei.stars(8.1,2.9,-3.4,40));let o=n+1<bi.length;Ie(1.4,()=>{nn("btn","again","Again",a,()=>{tn("tap"),_d(n)});let l=nn("btn go",o?"next":"home",o?"Next":"Home",a,()=>{tn("tap"),Gc()});l.dataset.back="",sn(_s(l),2.5)})}var ms=new qa,b0=new nt;A0.addEventListener("pointerdown",n=>{if(wi=Math.min(wi,.5),b0.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ms.setFromCamera(b0,on),jt){let e=jt.phase==="read"?jt.trays:["listen","catch"].includes(jt.phase)?jt.fish:[],i=ms.intersectObjects(e.filter(s=>s.parent).map(s=>s.userData.hit))[0];if(i){let s=i.object.userData.owner;jt.phase==="read"?H0(s):k0(s);return}}let t=-ms.ray.origin.y/ms.ray.direction.y;if(t>0){let e=ms.ray.origin.x+ms.ray.direction.x*t,i=ms.ray.origin.z+ms.ray.direction.z*t;Tn(e,i)<-.1&&i<9&&(Rn.splash(e,i,.8),Ei.drops(e,i,7,.6),tn("small"))}});addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",()=>{wi=0});addEventListener("resize",C0);var S0=0,hd=0,ud=0;function vd(n){Oe+=n,wi+=n,fM(),Rn.tick(Oe,n),Ue.userData.tick(Oe,n),Be.userData.tick(Oe,n),Ei.tick(n),fn.userData.tick(Oe),Hc(n),fn.visible&&fn.userData.on&&fn.position.set(fn.userData.on.position.x-.05,.08,fn.userData.on.position.z),Ai!=="camp"&&(Gn.position.y=.3+Math.sin(Oe*1.7)*.035,Gn.rotation.z=.05+Math.sin(Oe*1.3)*.02),jt&&(jt.fish.forEach((t,e)=>{let i=t.userData;if(!t.parent)return;i.fish.position.y=Math.sin(Oe*2+e*1.7)*.05,i.sprite.position.y=.95+Math.sin(Oe*2+e*1.7)*.05;let s=1.12*(i.glow>Oe?1.22:1);i.sprite.scale.setScalar(Ee(i.sprite.scale.x,s,Math.min(1,n*14))),i.glow&&i.glow<Oe&&!(i.heard&&jt.phase==="listen")&&!i.taken&&(i.mark(!1),i.glow=0)}),jt.trays.forEach((t,e)=>{t.position.y=.06+Math.sin(Oe*1.6+e*2)*.03,t.rotation.z=Math.sin(Oe*1.2+e)*.025,!t.userData.hop&&jt.phase==="read"&&(t.userData.hold.rotation.y=Math.sin(Oe*.9+e)*.3)})),hM.forEach((t,e)=>{let s=8.5-(Oe*(.55+e*.14)+e*6)%17,r=[.9,-2.6,4.6][e];t.position.set(s,-.33,r+Math.sin(s+e)*.35),t.visible=Tn(t.position.x,t.position.z)<-.5}),gM()}function G0(n){requestAnimationFrame(G0);let t=(n-S0)/1e3||0;S0=n,vd(Math.min(t,.05)),li.render(ln,on),t<.5&&++ud>60&&(hd+=t>.03?1:0,ud>150&&(hd>45&&(Xr>.8?(Xr=Math.max(.75,Xr-.35),li.setPixelRatio(Xr),li.setSize(innerWidth,innerHeight,!1)):Rn.sun.castShadow?Rn.sun.castShadow=!1:Rn.lite()),ud=60,hd=0))}document.fonts.load("700 40px Readable").catch(()=>{}).then(()=>{C0(),xd(),vd(.016),li.render(ln,on),requestAnimationFrame(G0);let n=Zi("#load");n.style.opacity=0,setTimeout(()=>n.remove(),600)});E0&&(window.__ft={VIEWS:dd,look:n=>{dd.dbg=()=>n,Ai="dbg",Hc(0,!0),li.render(ln,on)},step:n=>{for(let t=0;t<n;t+=.03)vd(.03);li.render(ln,on)},info:()=>li.info.render,get game(){return jt},A:sd,tapFish:k0,tapTray:H0,start:_d,finish:V0,toCatch:z0,scene:ln,cam:on,get dpr(){return Xr},caught:Yi,shelf:U0,ALL_WORDS:qs,practice:N0,world:Rn,boy:Ue,girl:Be});w0=Pd(()=>!!Yn&&Yn.classList.contains("title"));})();
